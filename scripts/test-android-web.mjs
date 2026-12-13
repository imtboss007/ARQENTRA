import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const assets = ["index.html", "room-model.js", "room-geometry-ui.js", "design-visuals.js"];

for (const name of assets) {
  const source = resolve(root, name);
  const staged = resolve(root, "www", name);
  assert.ok(existsSync(source), "Missing source asset: " + name);
  assert.ok(existsSync(staged), "Missing staged Android asset: " + name);
  assert.equal(readFileSync(staged, "utf8"), readFileSync(source, "utf8"), "Staged asset is stale: " + name);
}

const html = readFileSync(resolve(root, "www", "index.html"), "utf8");
for (const name of ["room-model.js", "room-geometry-ui.js"]) {
  assert.ok(html.includes('src="./' + name + '"'), "index.html does not load " + name);
}
console.log("ARQENTRA Android web assets passed: index.html and both room geometry modules are staged exactly.");
