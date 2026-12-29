import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { isDomainBlocked } from "../packages/core/dist/index.js";

const ext = "apps/browser-extension";
const json = (f) => JSON.parse(readFileSync(`${ext}/${f}`, "utf8"));
const manifest = json("manifest.json");

test("files referenced by the manifest exist", () => {
  const files = [manifest.background.service_worker, manifest.action.default_popup,
    ...manifest.declarative_net_request.rule_resources.map((r) => r.path)];
  for (const f of files) assert.ok(existsSync(`${ext}/${f}`), f);
});

test("rulesets have unique ids and valid redirects", () => {
  for (const { path } of manifest.declarative_net_request.rule_resources) {
    const rules = json(path);
    assert.equal(new Set(rules.map((r) => r.id)).size, rules.length, path);
    for (const { action } of rules) {
      const target = action.redirect?.extensionPath;
      if (target) assert.ok(target.startsWith("/resources/") && existsSync(ext + target), target);
    }
  }
});

test("domain matching covers subdomains only", () => {
  assert.ok(isDomainBlocked("https://a.doubleclick.net/x", ["doubleclick.net"]));
  assert.ok(!isDomainBlocked("https://notdoubleclick.net/x", ["doubleclick.net"]));
});
