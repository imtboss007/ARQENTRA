import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
assert.match(html, /<title>ARQENTRA/);
assert.match(html, /<main[^>]+id="studio"/);
for (const id of ["roomType","roomW","roomD","roomH","roomDimensionSource","roomDimensionConfidence","geometryEditor","addDoor","addWindow","addColumn","addBeam","addObstruction","roomGeometryList","roomGeometryStatus","roomPlanSvg","visualModeTitle","visualModeNote","detailVisual","experienceLab","experienceLabHeading","experienceTitle","experienceDescription","experiencePreview","placementX","placementY","placementRotation","placementWallClearance","placementDoorwayClearance","furniturePlacementPlan","furniturePlacementStatus","furniturePlacementChecks","engineeringReview","engineeringReviewOverall","engineeringReviewGrid","assemblyComponentSelect","assemblyVisible","assemblyX","assemblyY","assemblyZ","assemblyRX","assemblyRY","assemblyRZ","assemblyVisual","assemblyStatus","assemblyUnresolved","resetAssembly","exportAssemblyCsv","budget","priority","constraints","roomPhoto","generateBtn","ideaGrid","build-pack","exportJson","exportCsv","exportDxf","printPack","exportOpenPlan","exportAgentCad","exportPanelizer","panelThickness"]) {
  assert.ok(html.includes('id="' + id + '"'), "Missing required UI element: " + id);
}
const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
new Function(appSource);
assert.ok(html.includes('src="./app.js"'), "index.html must load the extracted app controller");

const coreModules = ["../room-model.js", "../room-geometry-ui.js", "../design-visuals.js", "../assembly-model.js", "../assembly-viewer.js", "../experience-lab.js", "../placement-model.js", "../engineering-review.js"].map((path) => {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  new Function(source);
  return source;
}).join("\n");
const styleSources = ["../design-tokens.css", "../app.css", "../experience-lab.css"].map((path) =>
  readFileSync(new URL(path, import.meta.url), "utf8")
).join("\n");
assert.match(styleSources, /:root\s*\{/);
assert.match(styleSources, /prefers-reduced-motion/);

const applicationSources = [html, appSource, coreModules, styleSources].join("\n");
for (const token of ["localStorage", "URL.createObjectURL", "application/dxf", "text/csv", "prefers-reduced-motion","priorityWords","activeFloorId","rooms","walls","from build123d import Align, Box, Compound, Pos","show_object(Compound(children=solids))","format:\"panelizer\"","downloadPanelizer"]) {
  assert.ok(applicationSources.includes(token), "Missing expected implementation marker: " + token);
}
for (const token of ["ARQENTRA_ROOM_MODEL", "ARQENTRA_ROOM_GEOMETRY", "ARQENTRA_DESIGN_VISUALS", "validateRoomModel", "dimensionProvenance", "blueprint", "partsSpread", "ARQENTRA_ASSEMBLY_MODEL", "ARQENTRA_ASSEMBLY_VIEWER", "manual-schematic", "Schematic envelope assembly", "ARQENTRA_PLACEMENT_MODEL", "ARQENTRA_ENGINEERING_REVIEW", "deterministic-evidence-review", "validate", "planSvg", "ARQENTRA_EXPERIENCE_LAB", "Particle scatter", "Blueprint reveal", "Gravity page", "Exploded view", "Jelly scroll", "Page road", "Finish spin", "Photo tunnel", "Spiral gallery", "Letter portal"]) {
  assert.ok(applicationSources.includes(token), "Missing application module marker: " + token);
}
for (const name of ["design-tokens.css","app.css","experience-lab.css"]) {
  assert.ok(html.includes('href="./' + name + '"'), "index.html must load " + name);
}
for (const name of ["room-model.js","placement-model.js","engineering-review.js","room-geometry-ui.js","design-visuals.js","assembly-model.js","assembly-viewer.js","experience-lab.js"]) {
  assert.ok(html.includes('src="./' + name + '"'), "index.html must load " + name);
}
console.log("ARQENTRA static checks passed.");
