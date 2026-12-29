// Run after converting filters: makes redirect paths relative and copies the files.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { basename } from "node:path";

const ext = "apps/browser-extension";
mkdirSync(`${ext}/resources`, { recursive: true });
for (const file of ["rules_1.json", "rules_2.json"]) {
  const rules = JSON.parse(readFileSync(`${ext}/${file}`, "utf8"));
  for (const { action } of rules) {
    const path = action.redirect?.extensionPath;
    if (!path) continue;
    const name = basename(path);
    // The converter writes "undefined" for resources it does not know: block instead.
    if (name === "undefined") {
      action.type = "block";
      delete action.redirect;
      continue;
    }
    copyFileSync(`node_modules/@adguard/scriptlets/dist/redirect-files/${name}`, `${ext}/resources/${name}`);
    action.redirect.extensionPath = `/resources/${name}`;
  }
  writeFileSync(`${ext}/${file}`, JSON.stringify(rules));
}
