import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require=createRequire(import.meta.url);
const model=require("../placement-model.js");
const room={
 dimensions:{widthMM:4200,depthMM:3600,heightMM:2850},
 dimensionProvenance:{source:"user-provided",confidence:"high"},
 elements:[]
};
const design={widthMM:1800,depthMM:600,heightMM:2200};
let placement={xMM:100,yMM:100,rotationDeg:0,wallClearanceMM:100,doorwayClearanceMM:null};
const untouched=model.validate(room,design,model.create());
assert.equal(untouched.checks.find(c=>c.id==="room-boundary").status,"not_evaluated","Wall clearance must not default to zero");
let result=model.validate(room,design,placement);
assert.equal(result.status,"passed");
assert.equal(result.footprintMM.width,1800);
placement={...placement,xMM:4000};
result=model.validate(room,design,placement);
assert.equal(result.status,"failed","Room boundary crossing must fail");
placement={xMM:100,yMM:100,rotationDeg:90,wallClearanceMM:100};
result=model.validate(room,design,placement);
assert.equal(result.footprintMM.width,600);
assert.equal(result.footprintMM.depth,1800);

const withColumn={...room,elements:[{id:"column-1",kind:"column",name:"Column A",xMM:500,yMM:400,widthMM:300,depthMM:300,heightMM:2400,elevationMM:0}]};
result=model.validate(withColumn,design,{...placement,xMM:600,yMM:500,rotationDeg:0});
assert.equal(result.status,"failed");
const unknownFeature={...room,elements:[{id:"unknown",kind:"obstruction",name:"Unknown obstruction",xMM:500,yMM:null,widthMM:300,depthMM:null,heightMM:null,elevationMM:null}]};
result=model.validate(unknownFeature,design,placement);
assert.ok(result.checks.some(c=>c.label==="Unknown obstruction"&&c.status==="not_evaluated"));

const withDoor={...room,elements:[{id:"door",kind:"door",name:"Entry door",wall:"south",offsetMM:1000,widthMM:900,heightMM:2100}]};
result=model.validate(withDoor,design,{...placement,xMM:1100,yMM:100,doorwayClearanceMM:800,rotationDeg:0});
assert.equal(result.checks.find(c=>c.id==="doorway-approach").status,"failed");
result=model.validate(withDoor,design,{...placement,xMM:2500,yMM:1200,doorwayClearanceMM:800,rotationDeg:0});
assert.equal(result.checks.find(c=>c.id==="doorway-approach").status,"passed");
assert.match(model.planSvg(room,design,placement),/Schematic furniture placement/);
assert.match(model.planSvg(room,design,{...placement,rotationDeg:90}),/FURNITURE · 90°/);
assert.doesNotMatch(model.planSvg(room,design,{...placement,rotationDeg:90}),/transform="rotate/);
assert.match(model.planSvg({},design,placement),/Placement plan unavailable/);
const noRoom=model.validate({dimensions:{},elements:[]},design,placement);
assert.equal(noRoom.status,"not_evaluated");
console.log("ARQENTRA placement tests passed: measured room fit, rotation, wall clearance, fixed-feature collision, doorway approach and unknown-data handling.");
