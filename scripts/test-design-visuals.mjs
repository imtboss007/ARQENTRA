import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const visuals = require("../design-visuals.js");

const parts = [
  { name:"Side panel", qty:2, width:2200, height:600, thicknessMM:18 },
  { name:"Back panel", qty:1, width:1800, height:2200, thicknessMM:6 },
  { name:"Steel pivot frame <TBC>", qty:1, width:800, height:40, thicknessMM:null }
];
const blueprint = visuals.blueprint({title:"Wardrobe & desk <concept>",widthMM:1800,depthMM:600,heightMM:2200,parts});
assert.match(blueprint,/class="blueprint-stage"/);
assert.match(blueprint,/1,800/);
assert.match(blueprint,/2,200/);
assert.match(blueprint,/Wardrobe &amp; desk &lt;concept&gt;/);
assert.match(blueprint,/2 CLASSIFIED/);
assert.match(blueprint,/1 NOT MODELLED/);
assert.match(blueprint,/Not a production drawing/);

const spread = visuals.partsSpread({title:"Panel schedule",parts});
assert.match(spread,/class="parts-spread-stage"/);
assert.match(spread,/Side panel/);
assert.match(spread,/Back panel/);
assert.match(spread,/Steel pivot frame &lt;TBC&gt;/);
assert.match(spread,/2 PANEL TYPES/);
assert.match(spread,/3 PANEL UNITS/);
assert.match(spread,/SEPARATE ENGINEERING REQUIRED/);
assert.match(spread,/No assembly position/);

assert.match(visuals.blueprint({widthMM:0,depthMM:600,heightMM:2200}),/Blueprint unavailable/);
assert.equal(visuals.modeInfo("parts").title,"Separated panel envelopes");
assert.match(visuals.escapeXml("A&B <C>"),/A&amp;B &lt;C&gt;/);
console.log("ARQENTRA design visual tests passed: blueprint dimensions, unmodelled frames, panel spread, invalid envelopes and safe SVG labels.");