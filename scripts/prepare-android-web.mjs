import { copyFile, mkdir, access } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const targetDir = resolve(root, "www");
const assets = ["index.html", "design-tokens.css", "app.css", "app.js", "room-model.js", "placement-model.js", "engineering-review.js", "room-geometry-ui.js", "design-visuals.js", "assembly-model.js", "assembly-viewer.js", "experience-lab.js", "experience-lab.css"];

await mkdir(targetDir, { recursive: true });
for (const name of assets) {
  const source = resolve(root, name);
  const target = resolve(targetDir, name);
  await access(source);
  await copyFile(source, target);
  console.log("Prepared ARQENTRA Capacitor asset:", target);
}
