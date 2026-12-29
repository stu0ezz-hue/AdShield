// Builds element-hiding data from filters/*.txt. Run: node scripts/build-cosmetic.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const out = "apps/browser-extension/cosmetic";
const generic = new Set(), specific = {}, exceptions = {}, noGeneric = new Set(), noHide = new Set();
const excluded = {}; // generic selector -> domains where it must not apply
const add = (map, key, value) => (map[key] ??= new Set()).add(value);
const unsupported = /[{}]|:-abp-|:style\(|:remove\(|:has-text\(|:contains\(|:matches-|:upward\(|:xpath\(|^\+js\(|^\^/;

for (const file of readdirSync("filters").filter((f) => f.endsWith(".txt"))) {
  for (const line of readFileSync(`filters/${file}`, "utf8").split(/\r?\n/)) {
    if (!line || line.startsWith("!") || line.startsWith("[")) continue;

    const allow = line.match(/^@@\|\|([a-z0-9.-]+)\^?.*\$(?:.*,)?(generichide|ghide|elemhide|ehide)(?:,|$)/i);
    if (allow) {
      (/^e/i.test(allow[2]) ? noHide : noGeneric).add(allow[1]);
      continue;
    }

    const m = line.match(/^([^#\/|@"]*)#(@?)#(.+)$/);
    if (!m || unsupported.test(m[3])) continue;
    const [, domainList, isException, selector] = m;
    const domains = domainList.split(",").filter(Boolean);
    const include = domains.filter((d) => !d.startsWith("~"));
    const exclude = domains.filter((d) => d.startsWith("~")).map((d) => d.slice(1));

    if (isException) include.forEach((d) => add(exceptions, d, selector));
    else {
      if (include.length) include.forEach((d) => add(specific, d, selector));
      else generic.add(selector);
      exclude.forEach((d) => add(excluded, selector, d));
    }
  }
}
for (const [domain, set] of Object.entries(exceptions))
  set.forEach((s) => generic.has(s) && add(excluded, s, domain));
for (const [selector, set] of Object.entries(excluded))
  set.forEach((d) => add(exceptions, d, selector));

// One rule per selector: an invalid selector then cannot break the others.
const toCss = (list) => list.map((s) => `${s}{display:none!important}`).join("\n");
const conditional = [...generic].filter((s) => excluded[s]);
writeFileSync(`${out}/generic.css`, toCss([...generic].filter((s) => !excluded[s])));
writeFileSync(`${out}/specific.json`, JSON.stringify(
  { specific, exceptions, conditional, noGeneric: [...noGeneric], noHide: [...noHide] },
  (_, v) => (v instanceof Set ? [...v] : v)
));
console.log({ generic: generic.size, sites: Object.keys(specific).length });
