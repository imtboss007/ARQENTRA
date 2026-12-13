import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const start = html.indexOf("function csvCell(");
const end = html.indexOf("\nfunction save()", start);
assert.ok(start >= 0 && end > start, "Expected export functions in the app");
const exportSource = html.slice(start, end);
const sample = {
  product: "ARQENTRA",
  selectedConcept: {
    title: "Test wardrobe with swing-out desk",
    parts: [
      { name: "Side panel", qty: 2, width: 2200, height: 600, thicknessMM: 18, thicknessStatus: "Nominal assumption", material: "BWP plywood", operation: "Saw cut" },
      { name: "Back panel", qty: 1, width: 1800, height: 2200, thicknessMM: 6, thicknessStatus: "Nominal assumption", material: "HDF", operation: "Groove" },
      { name: "Steel pivot frame", qty: 1, width: 800, height: 40, thicknessMM: null, thicknessStatus: "Separate frame / fabrication detail required", material: "Steel", operation: "Fabricate" }
    ]
  }
};
const downloads = {};
const api = new Function("buildData", "blobDownload", "toast", exportSource + "; return {downloadCsv,downloadDxf,downloadAgentCad,downloadPanelizer};");
const actions = api(() => sample, (name, content, type) => { downloads[name] = { content, type }; }, () => {});

actions.downloadCsv();
const csv = downloads["arqentra-panel-schedule.csv"];
assert.ok(csv, "CSV schedule export missing");
assert.equal(csv.content.charCodeAt(0), 0xfeff, "CSV should include UTF-8 BOM");
assert.match(csv.content, /Thickness mm/);
assert.match(csv.content, /18/);

actions.downloadDxf();
const dxf = downloads["arqentra-concept-panel-layout.dxf"];
assert.ok(dxf, "DXF export missing");
assert.match(dxf.content, /SECTION\n2\nENTITIES/);
assert.match(dxf.content, /PANEL_OUTLINE/);
assert.ok(dxf.content.includes("LINE\\n8\\nPANEL_OUTLINE"), "DXF should use actual group-code line breaks");

actions.downloadAgentCad();
const py = downloads["arqentra-agentcad-panel-model.py"];
assert.ok(py, "AgentCAD script export missing");
assert.match(py.content, /from build123d import Align, Box, Compound, Pos/);
assert.match(py.content, /show_object\(Compound\(children=solids\)\)/);
assert.match(py.content, /NOT MODELLED/);
assert.ok(py.content.split("\n").length > 25, "Generated Python should be a multiline script");
const jsonLine = py.content.split("\n").find((line) => line.startsWith("PROJECT_JSON = "));
assert.ok(jsonLine, "Generated script must embed project JSON");
const embedded = JSON.parse(jsonLine.slice("PROJECT_JSON = ".length));
assert.equal(JSON.parse(embedded).selectedConcept.title, sample.selectedConcept.title);

actions.downloadPanelizer();
const panelizer = downloads["arqentra-panelizer-design.panelizer.json"];
assert.ok(panelizer, "Panelizer export missing");
const design = JSON.parse(panelizer.content);
assert.equal(design.format, "panelizer");
assert.equal(design.version, 1);
assert.equal(design.unit, "mm");
assert.equal(design.panels.length, 3, "Only panels with explicit/assumed thickness should be exported");
assert.ok(design.panels.every((panel) => panel.normal === "y" && panel.position.length === 3 && panel.thickness > 0));
assert.equal(design.stocks.length, 0, "Do not invent available sheet stock");

const fixture = JSON.parse(readFileSync(new URL("../examples/panelizer/wardrobe.panelizer.json", import.meta.url), "utf8"));
assert.equal(fixture.format, "panelizer");
assert.ok(fixture.panels.length >= 1);
console.log("ARQENTRA export tests passed: CSV, DXF, AgentCAD script, Panelizer schema.");
