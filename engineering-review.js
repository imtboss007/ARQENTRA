(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.ARQENTRA_ENGINEERING_REVIEW=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const MOVEMENT_TERMS=/pivot|fold|slide|lift|rotate|swing|extend|telescop|gas.?lift|hinge|runner|bearing|mechanis/i;
  function status(value){
    return ["passed","failed","warning","not_evaluated","not_applicable"].includes(value)?value:"not_evaluated";
  }
  function finding(id,label,value,detail,nextAction){
    return {id,label,status:status(value),detail:detail||"",nextAction:nextAction||""};
  }
  function build(input){
    const data=input||{},concept=data.concept||{},design=data.design||{},parts=Array.isArray(data.parts)?data.parts:[];
    const unresolved=parts.filter(p=>!Number(p.thicknessMM)||!Number(p.width)||!Number(p.height));
    const placement=data.placementReview||null,assembly=data.assembly||null;
    const rooms=data.roomModel||{},roomDimensions=rooms.dimensions||{};
    const hardware=Array.isArray(concept.hardware)?concept.hardware:[];
    const text=[concept.title,concept.tagline,concept.type].concat(concept.features||[],hardware).join(" ");
    const moving=MOVEMENT_TERMS.test(text);
    const roles=[];

    const spatialStatus=placement?status(placement.status):"not_evaluated";
    roles.push({
      id:"spatial",role:"Spatial planning",owner:"Room / space planning",
      status:spatialStatus,
      summary:placement?"Room envelope, recorded features and furniture footprint are evaluated using entered measurements.":"Furniture placement has not been evaluated.",
      findings:[
        placement?finding("placement-summary","Room and furniture fit",placement.status,
          (placement.counts?.failed||0)+" failed · "+(placement.counts?.warning||0)+" warning · "+(placement.counts?.not_evaluated||0)+" not evaluated.",
          "Enter measured room coordinates and clearances; resolve failed boundaries or feature intersections.") :
          finding("placement-missing","Furniture placement","not_evaluated","No placement review is available.","Enter room and furniture placement data.")
      ]
    });

    const envelopeReady=Number(design.widthMM)>0&&Number(design.depthMM)>0&&Number(design.heightMM)>0;
    roles.push({
      id:"furniture",role:"Furniture design",owner:"Product / furniture engineering",
      status:envelopeReady?"warning":"not_evaluated",
      summary:envelopeReady?"An editable envelope exists, but assembly interfaces and parametric family rules remain incomplete.":"Furniture dimensions are incomplete.",
      findings:[
        finding("furniture-envelope","Furniture envelope",envelopeReady?"passed":"not_evaluated",
          envelopeReady?design.widthMM+" × "+design.depthMM+" × "+design.heightMM+" mm":"Positive width, depth and height are required.",
          "Confirm final component dimensions against site measurements."),
        finding("furniture-joints","Joinery and mating interfaces","not_evaluated","Joint types, mating faces, drilling and hardware coordinates are not defined.","Create furniture-family joint and interface definitions.")
      ]
    });

    const frameCount=unresolved.reduce((n,p)=>n+(Math.max(0,Number(p.qty)||0)),0);
    roles.push({
      id:"fabrication",role:"Fabrication engineering",owner:"Workshop / manufacturing",
      status:unresolved.length?"warning":"not_evaluated",
      summary:unresolved.length?unresolved.length+" scheduled part types remain unresolved.":"Panel envelopes exist, but manufacturing release data is incomplete.",
      findings:[
        finding("fabrication-panels","Preliminary panel schedule",parts.length?"warning":"not_evaluated",
          parts.length?parts.length+" schedule rows; "+frameCount+" unresolved quantity across unclassified parts.":"No part schedule is available.",
          "Verify panel material, board thickness, dimensions, grain, edge allowances, joints and stock."),
        finding("fabrication-cam","Nesting, tooling and CAM","not_evaluated","No validated stock inventory, machine constraints, toolpaths or postprocessor are connected.","Validate the cut layout against actual stock and the target machine.")
      ]
    });

    roles.push({
      id:"cad",role:"CAD and drawing",owner:"Design automation / CAD",
      status:"warning",
      summary:"The browser model is a schematic envelope and handoff, not a verified parametric furniture assembly.",
      findings:[
        finding("cad-assembly","Parametric assembled CAD","not_evaluated","The SVG viewer stores manual rectangular transforms; AgentCAD export still emits separate flat panel solids.","Connect a verified furniture-family assembly to a geometry kernel and validate STEP dimensions."),
        finding("cad-drawing","Production drawings and tolerances","not_evaluated","No full GD&T, tolerance stack, hole schedule or inspection drawing is generated.","Create controlled manufacturing drawings after the parametric assembly is verified.")
      ]
    });

    roles.push({
      id:"mechanism",role:"Mechanism engineering",owner:"Kinematics / hardware",
      status:"not_evaluated",
      summary:moving?"A transformable or moving mechanism is described, but no verified motion model is available.":"No verified mechanism data is attached to this concept.",
      findings:[
        finding("mechanism-kinematics","Motion and hardware validation","not_evaluated",
          moving?"Movement language or hardware appears in the concept, but travel, stops, ratings and pinch zones are not modelled.":"Mechanism applicability and required interfaces have not been established.",
          "Specify hardware manufacturer, rated loads, travel, locking, clearances, access and safety zones.")
      ]
    });

    roles.push({
      id:"materials","Materials and procurement",owner:"Materials / sourcing",
      status:"warning",
      summary:"Material labels and indicative local planning costs exist; no sourced supplier quote is attached.",
      findings:[
        finding("material-spec","Material specification","warning",
          concept.materials||"Material grade, finish and supplier are not specified.",
          "Confirm grade, thickness, finish, fire/moisture class and supplier batch."),
        finding("procurement-quote","Supplier pricing and availability","not_evaluated","Planning estimates are not live quotations and have no supplier/date provenance.","Attach dated quotes, lead time, MOQ and local availability.")
      ]
    });

    roles.push({
      id:"safety","Safety and installation",owner:"Structural / installation review",
      status:"not_evaluated",
      summary:"No structural, anchoring, ergonomics or installation approval is available.",
      findings:[
        finding("safety-load","Load, stability and anchoring","not_evaluated","No load cases, deflection, tipping, fixing substrate or anchor calculations are performed.","Obtain structural and site-specific fixing review."),
        finding("safety-human","Human factors and moving-part safety","not_evaluated","Reach, circulation, pinch points, egress and service access are not validated.","Check accessibility, ergonomics, egress and operating safety.")
      ]
    });

    roles.push({
      id:"quality",role:"Quality and release",owner:"QA / inspection",
      status:"not_evaluated",
      summary:"No controlled release pack or independent inspection evidence exists.",
      findings:[
        finding("qa-evidence","Independent verification","not_evaluated","Browser and unit tests do not replace CAD, workshop, fit-up or device acceptance evidence.","Attach drawing review, dimensional inspection, assembly trial and signed release checklist.")
      ]
    });

    const counts={passed:0,failed:0,warning:0,not_evaluated:0,not_applicable:0};
    roles.forEach(role=>{counts[role.status]=(counts[role.status]||0)+1});
    const overall=counts.failed?"failed":counts.warning?"warning":counts.not_evaluated?"not_evaluated":"passed";
    return {
      schemaVersion:1,
      engine:"deterministic-evidence-review",
      isAI:false,
      disclaimer:"These are rule-based review roles, not autonomous AI agents or professional sign-offs. A status of passed applies only to the named check and is not manufacturing approval.",
      status:overall,
      counts:counts,
      roles:roles,
      inputs:{roomDimensionsKnown:Object.values(roomDimensions).every(v=>Number(v)>0),partRows:parts.length,unresolvedPartTypes:unresolved.length,componentInstances:assembly?.components?.length||0}
    };
  }
  return Object.freeze({build:build});
});
