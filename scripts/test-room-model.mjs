import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const RoomModel = require("../room-model.js");

function model(elements, overrides = {}) {
  return RoomModel.createRoomModel({
    widthMM: 4000,
    depthMM: 3000,
    heightMM: 2800,
    dimensionSource: "user-provided",
    dimensionConfidence: "high",
    elements,
    ...overrides
  });
}
function statusFor(result, id) {
  return result.checks.find((check) => check.id === id)?.status;
}

const door = RoomModel.createRoomElement("door", "door-1");
Object.assign(door, { name:"South entry door", wall:"south", offsetMM:300, widthMM:900, heightMM:2100, source:"user-provided", confidence:"high" });
let result = RoomModel.validateRoomModel(model([door]));
assert.equal(statusFor(result, "room-envelope"), "passed");
assert.equal(statusFor(result, "door-1"), "passed");

const window = RoomModel.createRoomElement("window", "window-1");
Object.assign(window, { wall:"north", offsetMM:900, widthMM:1500, heightMM:1200, sillHeightMM:900, source:"user-provided", confidence:"high" });
result = RoomModel.validateRoomModel(model([window]));
assert.equal(statusFor(result, "window-1"), "passed");
window.sillHeightMM = 1900;
result = RoomModel.validateRoomModel(model([window]));
assert.equal(statusFor(result, "window-1"), "failed");
assert.match(result.checks.find((check) => check.id === "window-1").message, /ceiling height/);

door.offsetMM = 3500;
result = RoomModel.validateRoomModel(model([door]));
assert.equal(statusFor(result, "door-1"), "failed");
assert.match(result.checks.find((check) => check.id === "door-1").message, /beyond the selected wall/);

const overlappingDoor = RoomModel.createRoomElement("door", "door-2");
Object.assign(overlappingDoor, { wall:"south", offsetMM:800, widthMM:700, heightMM:2100, source:"user-provided", confidence:"high" });
door.offsetMM = 300;
door.widthMM = 900;
result = RoomModel.validateRoomModel(model([door, overlappingDoor]));
assert.equal(statusFor(result, "door-1"), "failed");
assert.equal(statusFor(result, "door-2"), "failed");

const column = RoomModel.createRoomElement("column", "column-1");
Object.assign(column, { xMM:500, yMM:600, widthMM:300, depthMM:400, heightMM:2800, elevationMM:0, source:"user-provided", confidence:"high" });
result = RoomModel.validateRoomModel(model([column]));
assert.equal(statusFor(result, "column-1"), "passed");
column.xMM = 3900;
result = RoomModel.validateRoomModel(model([column]));
assert.equal(statusFor(result, "column-1"), "failed");
assert.match(result.checks.find((check) => check.id === "column-1").message, /room width/);

const beam = RoomModel.createRoomElement("beam", "beam-1");
beam.xMM = 200;
beam.yMM = 250;
result = RoomModel.validateRoomModel(model([beam]));
assert.equal(statusFor(result, "beam-1"), "not_evaluated");
assert.match(result.checks.find((check) => check.id === "beam-1").message, /No missing dimensions were guessed/);

const estimated = RoomModel.createRoomElement("obstruction", "obstruction-1");
Object.assign(estimated, { xMM:100, yMM:100, widthMM:400, depthMM:300, heightMM:500, elevationMM:0, source:"image-estimated", confidence:"high" });
result = RoomModel.validateRoomModel(model([estimated]));
assert.equal(statusFor(result, "obstruction-1"), "warning");

result = RoomModel.validateRoomModel(model([door], { widthMM:null }));
assert.equal(statusFor(result, "room-envelope"), "not_evaluated");
assert.equal(statusFor(result, "door-1"), "not_evaluated");

const normalized = RoomModel.normalizeElements([{ id:"keep", kind:"window", widthMM:"1200" }, { kind:"unsupported" }, null]);
assert.equal(normalized.length, 1);
assert.equal(normalized[0].id, "keep");
assert.equal(normalized[0].widthMM, "1200");
assert.equal(RoomModel.wallLength("east", { widthMM:4000, depthMM:3000 }), 3000);

console.log("ARQENTRA room-model tests passed: provenance, opening bounds/overlap, fixed features, incomplete measurements and invalid records.");