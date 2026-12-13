import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const start = html.indexOf("function csvCell(");
const end = html.indexOf("\nfunction save()", start);
if (start < 0 || end <= start) throw new Error("Could not locate the ARQENTRA export functions.");
const source = html.slice(start, end);
const sample = {
  product: "ARQENTRA",
  version: "0.2.0",
  selectedConcept: {
    title: "CI smoke — wardrobe with swing-out desk",
    parts: [
      { name: "Wardrobe gable", qty: 2, width: 2200, height: 600, thicknessMM: 18, thicknessStatus: "Nominal assumption", material: "BWP plywood", operation: "Saw cut" },
      { name: "Wardrobe shelf", qty: 4, width: 1764, height: 564, thicknessMM: 18, thicknessStatus: "Nominal assumption", material: "BWP plywood", operation: "Cut" },
      { name: "Back panel", qty: 1, width: 1800, height: 2200, thicknessMM: 6, thicknessStatus: "Nominal assumption", material: "HDF", operation: "Groove" },
      { name: "Swing-out work leaf", qty: 1, width: 900, height: 550, thicknessMM: 25, thicknessStatus: "Nominal assumption", material: "Solid core", operation: "Cut" },
      { name: "Steel pivot frame", qty: 1, width: 800, height: 40, thicknessMM: null, thicknessStatus: "Separate frame / fabrication detail required", material: "Steel", operation: "Fabricate separately" }
    ]
  }
};
let generated = "";
const api = new Function("buildData", "blobDownload", "toast", source + "; return {downloadAgentCad};");
const actions = api(() => sample, (name, content) => {
  if (name === "arqentra-agentcad-panel-model.py") generated = content;
}, () => {});
actions.downloadAgentCad();
if (!generated.includes("show_object(Compound(children=solids))")) throw new Error("Generated AgentCAD script is incomplete.");
writeFileSync(new URL("../arqentra-agentcad-smoke.py", import.meta.url), generated, "utf8");
console.log("Generated an AgentCAD smoke script from ARQENTRA's actual browser export function.");
