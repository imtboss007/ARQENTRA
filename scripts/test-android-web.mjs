import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const assets = ["index.html", "design-tokens.css", "app.css", "app.js", "room-model.js", "placement-model.js", "engineering-review.js", "room-geometry-ui.js", "design-visuals.js", "assembly-model.js", "assembly-viewer.js", "experience-lab.js", "experience-lab.css"];

for (const name of assets) {
  const source = resolve(root, name);
  const staged = resolve(root, "www", name);
  assert.ok(existsSync(source), "Missing source asset: " + name);
  assert.ok(existsSync(staged), "Missing staged Android asset: " + name);
  assert.equal(readFileSync(staged, "utf8"), readFileSync(source, "utf8"), "Staged asset is stale: " + name);
}

const html = readFileSync(resolve(root, "www", "index.html"), "utf8");
for (const name of ["app.js", "room-model.js", "placement-model.js", "engineering-review.js", "room-geometry-ui.js", "design-visuals.js", "assembly-model.js", "assembly-viewer.js", "experience-lab.js"]) {
  assert.ok(html.includes('src="./' + name + '"'), "index.html does not load " + name);
}
for (const name of ["design-tokens.css", "app.css", "experience-lab.css"]) assert.ok(html.includes('href="./' + name + '"'), "index.html must load " + name);
console.log("ARQENTRA Android web assets passed: app, room geometry, assembly and Experience Lab assets are staged exactly.");
