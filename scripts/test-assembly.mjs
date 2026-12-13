import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const model = require("../assembly-model.js");
const viewer = require("../assembly-viewer.js");

const schedule = [
  { name:"Left gable", qty:2, width:2200, height:600, thicknessMM:18, material:"BWP plywood", operation:"Edge band" },
  { name:"Shelf <A&B>", qty:3, width:700, height:450, thicknessMM:18, material:"Plywood", operation:"Cut" },
  { name:"Steel pivot frame", qty:1, width:800, height:40, thicknessMM:null, material:"MS tube", operation:"Weld / verify" }
];
let state = model.create(schedule, "wardrobe-desk");
assert.equal(state.schemaVersion, 1);
assert.equal(state.components.length, 5, "Quantities should expand into component instances");
assert.equal(state.unresolved.length, 1, "Unclassified frame stays unresolved");
assert.notDeepEqual(state.components[0].positionMM, state.components[1].positionMM, "Draft envelopes are initially separated");
assert.deepEqual(state.components[0].sizeMM, {x:2200,y:18,z:600});

const id = state.components[0].id;
model.update(state, id, { positionMM:{x:120,y:-45,z:80}, rotationDeg:{x:0,y:0,z:90} });
assert.deepEqual(state.components[0].positionMM, {x:120,y:-45,z:80});
assert.equal(state.components[0].rotationDeg.z, 90);
assert.equal(state.components[0].placementStatus, "user-positioned");
model.setVisible(state, id, false);
assert.equal(state.components[0].visible, false);

const changedSchedule = schedule.map(item => ({...item}));
changedSchedule[0].width = 2400;
state = model.reconcile(state, changedSchedule, "wardrobe-desk");
assert.equal(state.components[0].sizeMM.x, 2400, "Dimensions should refresh from the live schedule");
assert.deepEqual(state.components[0].positionMM, {x:120,y:-45,z:80}, "User transform must survive schedule refresh");
assert.equal(state.components[0].visible, false, "Visibility must survive schedule refresh");
state = model.resetLayout(state);
assert.equal(state.components[0].placementStatus, "draft");
assert.equal(state.components[0].visible, true);

const summary = model.summary(state);
assert.equal(summary.componentCount, 5);
assert.equal(summary.unresolvedCount, 1);
assert.equal(summary.status, "manual-review-required");

const serialized = model.serialize(state);
assert.equal(serialized.conceptId, "wardrobe-desk");
assert.equal(serialized.components.length, 5);
const csv = model.toCsv(state);
assert.match(csv, /Component ID/);
assert.match(csv, /"Shelf <A&B>"/);

const svg = viewer.render({components:state.components,selectedId:state.components[0].id});
assert.match(svg, /Schematic component envelopes/);
assert.match(svg, /data-component-id="component-1-1"/);
assert.match(svg, /Shelf &lt;A&amp;B&gt;/);
assert.match(svg, /assembly-face-top/);
assert.match(viewer.render({components:[],selectedId:""}), /No visible component envelopes/);
const rotated = viewer.corners({...state.components[0],rotationDeg:{x:0,y:0,z:90}});
assert.notDeepEqual(rotated[0], viewer.corners(state.components[0])[0], "Rotation should change the rendered envelope");
console.log("ARQENTRA assembly tests passed: schedule expansion, unresolved parts, editing, reconciliation, persistence, CSV and isometric rendering.");
