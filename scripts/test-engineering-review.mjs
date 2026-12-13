import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require=createRequire(import.meta.url);
const engine=require("../engineering-review.js");
const empty=engine.build({});
assert.equal(empty.isAI,false);
assert.equal(empty.status,"not_evaluated");
assert.equal(empty.roles.length,8);
const review=engine.build({
 concept:{title:"Wardrobe with swing-out desk",type:"Transformable wardrobe",materials:"BWP plywood / steel",features:["Swing-out desk","Pivot mechanism"],hardware:["Rated hinge pair"]},
 design:{widthMM:1800,depthMM:600,heightMM:2200},
 parts:[{name:"Side panel",qty:2,width:2200,height:600,thicknessMM:18},{name:"Steel frame",qty:1,width:800,height:40,thicknessMM:null}],
 placementReview:{status:"failed",counts:{passed:1,failed:1,warning:0,not_evaluated:0}},
 assembly:{components:[{id:"panel-1"}]},
 roomModel:{dimensions:{widthMM:4200,depthMM:3600,heightMM:2850}}
});
assert.equal(review.status,"failed");
assert.equal(review.roles.find(r=>r.id==="spatial").status,"failed");
assert.equal(review.roles.find(r=>r.id==="mechanism").status,"not_evaluated");
assert.equal(review.roles.find(r=>r.id==="fabrication").status,"warning");
assert.equal(review.roles.find(r=>r.id==="cad").status,"warning");
assert.equal(review.roles.find(r=>r.id==="safety").status,"not_evaluated");
assert.equal(review.roles.find(r=>r.id==="materials").status,"warning");
const noMovement=engine.build({concept:{title:"Fixed shelf"},design:{widthMM:1000,depthMM:300,heightMM:800}});
assert.equal(noMovement.roles.find(r=>r.id==="mechanism").status,"not_evaluated");
assert.match(review.disclaimer,/not autonomous AI agents/);
console.log("ARQENTRA engineering review tests passed: eight deterministic discipline roles, evidence states and explicit no-AI boundary.");
