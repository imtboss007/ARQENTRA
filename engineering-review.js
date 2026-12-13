(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ARQENTRA_ENGINEERING_REVIEW = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function safeStatus(value) {
    const allowed = ["passed", "failed", "warning", "not_evaluated", "not_applicable"];
    return allowed.includes(value) ? value : "not_evaluated";
  }

  function finding(id, label, status, detail, nextAction) {
    return {
      id: id,
      label: label,
      status: safeStatus(status),
      detail: detail || "",
      nextAction: nextAction || ""
    };
  }

  function role(id, title, owner, status, summary, findings) {
    return {
      id: id,
      role: title,
      owner: owner,
      status: safeStatus(status),
      summary: summary,
      findings: findings
    };
  }

  function build(input) {
    const data = input || {};
    const concept = data.concept || {};
    const design = data.design || {};
    const parts = Array.isArray(data.parts) ? data.parts : [];
    const placement = data.placementReview || null;
    const assembly = data.assembly || null;
    const roomModel = data.roomModel || {};
    const roomDimensions = roomModel.dimensions || {};
    const hardware = Array.isArray(concept.hardware) ? concept.hardware : [];
    const descriptors = [concept.title || "", concept.tagline || "", concept.type || ""]
      .concat(Array.isArray(concept.features) ? concept.features : [])
      .concat(hardware)
      .join(" ");
    const moving = /pivot|fold|slide|lift|rotate|swing|extend|telescop|gas.?lift|hinge|runner|bearing|mechanis/i.test(descriptors);
    const unresolved = parts.filter(function (part) {
      return !(Number(part.thicknessMM) > 0) || !(Number(part.width) > 0) || !(Number(part.height) > 0);
    });
    const unresolvedQty = unresolved.reduce(function (sum, part) {
      return sum + Math.max(0, Number(part.qty) || 0);
    }, 0);
    const envelopeReady = Number(design.widthMM) > 0 && Number(design.depthMM) > 0 && Number(design.heightMM) > 0;
    const spatialStatus = placement ? safeStatus(placement.status) : "not_evaluated";
    const roles = [];

    roles.push(role(
      "spatial",
      "Spatial planning",
      "Room / space planning",
      spatialStatus,
      placement ? "Room envelope, recorded features and furniture footprint are evaluated from entered measurements." : "Furniture placement has not been evaluated.",
      [finding(
        "placement-summary",
        "Room and furniture fit",
        spatialStatus,
        placement ? ((placement.counts.failed || 0) + " failed · " + (placement.counts.warning || 0) + " warning · " + (placement.counts.not_evaluated || 0) + " not evaluated.") : "No placement review is available.",
        "Enter measured room coordinates and clearances; resolve failed boundaries or feature intersections."
      )]
    ));

    roles.push(role(
      "furniture",
      "Furniture design",
      "Product / furniture engineering",
      envelopeReady ? "warning" : "not_evaluated",
      envelopeReady ? "An editable envelope exists, but family-specific assembly interfaces remain incomplete." : "Furniture dimensions are incomplete.",
      [
        finding("furniture-envelope", "Furniture envelope", envelopeReady ? "passed" : "not_evaluated",
          envelopeReady ? (design.widthMM + " × " + design.depthMM + " × " + design.heightMM + " mm") : "Positive width, depth and height are required.",
          "Confirm final component dimensions against surveyed site measurements."),
        finding("furniture-joints", "Joinery and mating interfaces", "not_evaluated",
          "Joint types, mating faces, drilling and hardware coordinates are not defined.",
          "Create furniture-family joint and interface definitions.")
      ]
    ));

    roles.push(role(
      "fabrication",
      "Fabrication engineering",
      "Workshop / manufacturing",
      unresolved.length > 0 ? "warning" : "not_evaluated",
      unresolved.length > 0 ? (unresolved.length + " scheduled part types remain unresolved.") : "Panel envelopes exist, but manufacturing release data is incomplete.",
      [
        finding("fabrication-panels", "Preliminary panel schedule", parts.length > 0 ? "warning" : "not_evaluated",
          parts.length > 0 ? (parts.length + " schedule rows; " + unresolvedQty + " unresolved quantity across unclassified parts.") : "No part schedule is available.",
          "Verify material, board thickness, dimensions, grain, edge allowances, joints and stock."),
        finding("fabrication-cam", "Nesting, tooling and CAM", "not_evaluated",
          "No validated stock inventory, machine constraints, toolpaths or postprocessor are connected.",
          "Validate the cut layout against actual stock and the target machine.")
      ]
    ));

    roles.push(role(
      "cad",
      "CAD and drawing",
      "Design automation / CAD",
      "warning",
      "The browser model is a schematic envelope and handoff, not a verified parametric furniture assembly.",
      [
        finding("cad-assembly", "Parametric assembled CAD", "not_evaluated",
          "The SVG viewer stores manual rectangular transforms; AgentCAD still emits separate flat panel solids.",
          "Connect a verified furniture-family assembly to a geometry kernel and validate STEP dimensions."),
        finding("cad-drawing", "Production drawings and tolerances", "not_evaluated",
          "Full GD&T, tolerance stack, hole schedule and inspection drawings are not generated.",
          "Create controlled manufacturing drawings after the parametric assembly is verified.")
      ]
    ));

    roles.push(role(
      "mechanism",
      "Mechanism engineering",
      "Kinematics / hardware",
      "not_evaluated",
      moving ? "A moving mechanism is described, but there is no verified kinematic model." : "Mechanism applicability and required interfaces have not been established.",
      [finding("mechanism-kinematics", "Motion and hardware validation", "not_evaluated",
        moving ? "Movement or hardware appears in the concept, but travel, stops, ratings and pinch zones are not modelled." : "No verified mechanism data is attached to this concept.",
        "Specify hardware manufacturer, rated loads, travel, locking, clearances, access and safety zones.")]
    ));

    roles.push(role(
      "materials",
      "Materials and procurement",
      "Materials / sourcing",
      "warning",
      "Material labels and indicative planning costs exist; no sourced supplier quotation is attached.",
      [
        finding("material-spec", "Material specification", "warning",
          concept.materials || "Material grade, finish and supplier are not specified.",
          "Confirm grade, thickness, finish, fire / moisture class and supplier batch."),
        finding("procurement-quote", "Supplier pricing and availability", "not_evaluated",
          "Planning estimates are not live quotations and have no supplier / date provenance.",
          "Attach dated quotes, lead time, MOQ and local availability.")
      ]
    ));

    roles.push(role(
      "safety",
      "Safety and installation",
      "Structural / installation review",
      "not_evaluated",
      "No structural, anchoring, ergonomics or installation approval is available.",
      [
        finding("safety-load", "Load, stability and anchoring", "not_evaluated",
          "No load cases, deflection, tipping, fixing substrate or anchor calculations are performed.",
          "Obtain structural and site-specific fixing review."),
        finding("safety-human", "Human factors and moving-part safety", "not_evaluated",
          "Reach, circulation, pinch points, egress and service access are not validated.",
          "Check accessibility, ergonomics, egress and operating safety.")
      ]
    ));

    roles.push(role(
      "quality",
      "Quality and release",
      "QA / inspection",
      "not_evaluated",
      "No controlled release pack or independent inspection evidence exists.",
      [finding("qa-evidence", "Independent verification", "not_evaluated",
        "Browser tests do not replace CAD, workshop, fit-up or device acceptance evidence.",
        "Attach drawing review, dimensional inspection, assembly trial and signed release checklist.")]
    ));

    const counts = {passed: 0, failed: 0, warning: 0, not_evaluated: 0, not_applicable: 0};
    roles.forEach(function (item) {
      counts[item.status] += 1;
    });
    let overall = "passed";
    if (counts.failed > 0) overall = "failed";
    else if (counts.warning > 0) overall = "warning";
    else if (counts.not_evaluated > 0) overall = "not_evaluated";

    return {
      schemaVersion: 1,
      engine: "deterministic-evidence-review",
      isAI: false,
      disclaimer: "These are rule-based review roles, not autonomous AI agents or professional sign-offs. A passed status applies only to the named check and is not manufacturing approval.",
      status: overall,
      counts: counts,
      roles: roles,
      inputs: {
        roomDimensionsKnown: [roomDimensions.widthMM, roomDimensions.depthMM, roomDimensions.heightMM].every(function (value) { return Number(value) > 0; }),
        partRows: parts.length,
        unresolvedPartTypes: unresolved.length,
        componentInstances: Array.isArray(assembly.components) ? assembly.components.length : 0
      }
    };
  }

  return Object.freeze({build: build});
});
