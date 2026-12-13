import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
assert.match(html, /<title>ARQENTRA/);
assert.match(html, /<main[^>]+id="studio"/);
for (const id of ["roomType","roomW","roomD","roomH","roomDimensionSource","roomDimensionConfidence","geometryEditor","addDoor","addWindow","addColumn","addBeam","addObstruction","roomGeometryList","roomGeometryStatus","roomPlanSvg","visualModeTitle","visualModeNote","detailVisual","assemblyComponentSelect","assemblyVisible","assemblyX","assemblyY","assemblyZ","assemblyRX","assemblyRY","assemblyRZ","assemblyVisual","assemblyStatus","assemblyUnresolved","resetAssembly","exportAssemblyCsv","budget","priority","constraints","roomPhoto","generateBtn","ideaGrid","build-pack","exportJson","exportCsv","exportDxf","printPack","exportOpenPlan","exportAgentCad","exportPanelizer","panelThickness"]) {
  assert.ok(html.includes('id="' + id + '"'), "Missing required UI element: " + id);
}
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
assert.ok(scripts.length > 0, "Expected an inline application script");
for (const [index, match] of scripts.entries()) {
  // Parse only; do not execute browser code in CI.
  new Function(match[1]);
  console.log("Inline script " + (index + 1) + ": syntax OK");
}
for (const token of ["localStorage", "URL.createObjectURL", "application/dxf", "text/csv", "prefers-reduced-motion","priorityWords","activeFloorId","rooms","walls","from build123d import Align, Box, Compound, Pos","show_object(Compound(children=solids))","format:\"panelizer\"","downloadPanelizer"]) {
  assert.ok(html.includes(token), "Missing expected implementation marker: " + token);
}
const roomModuleSources = ["../room-model.js", "../room-geometry-ui.js", "../design-visuals.js", "../assembly-model.js", "../assembly-viewer.js"].map((path) => {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  new Function(source);
  return source;
}).join("\n");
for (const token of ["ARQENTRA_ROOM_MODEL", "ARQENTRA_ROOM_GEOMETRY", "ARQENTRA_DESIGN_VISUALS", "validateRoomModel", "dimensionProvenance", "blueprint", "partsSpread", "ARQENTRA_ASSEMBLY_MODEL", "ARQENTRA_ASSEMBLY_VIEWER", "manual-schematic", "Schematic envelope assembly"]) {
  assert.ok(html.includes(token) || roomModuleSources.includes(token), "Missing room geometry marker: " + token);
}
assert.ok(html.includes('src="./assembly-model.js"') && html.includes('src="./assembly-viewer.js"'), "Assembly modules must be loaded by the app");
console.log("ARQENTRA static checks passed.");
