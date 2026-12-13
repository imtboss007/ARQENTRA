(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ARQENTRA_ROOM_MODEL = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const WALLS = ["north", "east", "south", "west"];
  const KINDS = ["door", "window", "column", "beam", "obstruction"];
  const SOURCES = ["unknown", "user-provided", "image-estimated", "ai-inferred"];
  const CONFIDENCE = ["unknown", "low", "medium", "high"];
  const LABELS = { door:"Door", window:"Window", column:"Column", beam:"Beam", obstruction:"Fixed obstruction" };

  function numberOrNull(value) {
    if (value === null || value === undefined || value === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }
  function choice(value, allowed, fallback) {
    return allowed.indexOf(value) >= 0 ? value : fallback;
  }
  function createRoomElement(kind, id) {
    const safeKind = choice(kind, KINDS, "obstruction");
    const item = {
      id: id || ("room-item-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8)),
      kind: safeKind,
      name: LABELS[safeKind],
      source: "unknown",
      confidence: "unknown"
    };
    if (safeKind === "door" || safeKind === "window") {
      return Object.assign(item, {
        wall: null,
        offsetMM: null,
        widthMM: null,
        heightMM: null,
        sillHeightMM: null,
        swing: "unknown"
      });
    }
    return Object.assign(item, {
      xMM: null,
      yMM: null,
      widthMM: null,
      depthMM: null,
      heightMM: null,
      elevationMM: null
    });
  }
  function normalizeElements(elements) {
    if (!Array.isArray(elements)) return [];
    return elements.filter(function (item) {
      return item && KINDS.indexOf(item.kind) >= 0;
    }).map(function (item) {
      const normalized = Object.assign(createRoomElement(item.kind, item.id), item);
      normalized.source = choice(normalized.source, SOURCES, "unknown");
      normalized.confidence = choice(normalized.confidence, CONFIDENCE, "unknown");
      return normalized;
    });
  }
  function createRoomModel(input) {
    const data = input || {};
    return {
      schemaVersion: 1,
      units: "mm",
      coordinateSystem: {
        origin: "south-west internal floor corner",
        xAxis: "east across room width",
        yAxis: "north across room depth"
      },
      dimensions: {
        widthMM: numberOrNull(data.widthMM),
        depthMM: numberOrNull(data.depthMM),
        heightMM: numberOrNull(data.heightMM)
      },
      dimensionProvenance: {
        source: choice(data.dimensionSource, SOURCES, "unknown"),
        confidence: choice(data.dimensionConfidence, CONFIDENCE, "unknown")
      },
      elements: normalizeElements(data.elements)
    };
  }
  function wallLength(wall, dimensions) {
    if (wall === "north" || wall === "south") return numberOrNull(dimensions.widthMM);
    if (wall === "east" || wall === "west") return numberOrNull(dimensions.depthMM);
    return null;
  }
  function strongProvenance(source, confidence) {
    return source === "user-provided" && confidence === "high";
  }
  function validateRoomModel(model) {
    const room = model || {};
    const dimensions = room.dimensions || {};
    const provenance = room.dimensionProvenance || {};
    const width = numberOrNull(dimensions.widthMM);
    const depth = numberOrNull(dimensions.depthMM);
    const height = numberOrNull(dimensions.heightMM);
    const ready = width !== null && width > 0 && depth !== null && depth > 0 && height !== null && height > 0;
    const elements = normalizeElements(room.elements);
    const checks = [];

    if (!ready) {
      checks.push({ id:"room-envelope", label:"Room envelope", status:"not_evaluated", message:"Enter positive room width, depth and ceiling height before checking fit." });
    } else if (strongProvenance(provenance.source, provenance.confidence)) {
      checks.push({ id:"room-envelope", label:"Room envelope", status:"passed", message:"Positive room dimensions and measurement provenance are recorded. Recheck the site before installation." });
    } else {
      checks.push({ id:"room-envelope", label:"Room envelope", status:"warning", message:"Room dimensions are available, but their source or confidence is not fully confirmed." });
    }

    elements.forEach(function (element, index) {
      const label = element.name || (LABELS[element.kind] + " " + (index + 1));
      const missing = [];
      const failures = [];
      if (element.kind === "door" || element.kind === "window") {
        if (WALLS.indexOf(element.wall) < 0) missing.push("wall");
        const offset = numberOrNull(element.offsetMM);
        const openingWidth = numberOrNull(element.widthMM);
        const openingHeight = numberOrNull(element.heightMM);
        const sill = numberOrNull(element.sillHeightMM);
        const length = wallLength(element.wall, dimensions);
        if (offset === null) missing.push("wall offset");
        if (openingWidth === null) missing.push("opening width");
        if (openingHeight === null) missing.push("opening height");
        if (element.kind === "window" && sill === null) missing.push("sill height");
        if (offset !== null && offset < 0) failures.push("Wall offset cannot be negative.");
        if (openingWidth !== null && openingWidth <= 0) failures.push("Opening width must be greater than zero.");
        if (openingHeight !== null && openingHeight <= 0) failures.push("Opening height must be greater than zero.");
        if (offset !== null && openingWidth !== null && length !== null && offset + openingWidth > length) failures.push("Opening extends beyond the selected wall.");
        if (openingHeight !== null && height !== null && openingHeight > height) failures.push("Opening height exceeds the room ceiling height.");
        if (element.kind === "window" && sill !== null && sill < 0) failures.push("Window sill height cannot be negative.");
        if (element.kind === "window" && sill !== null && openingHeight !== null && height !== null && sill + openingHeight > height) failures.push("Window top exceeds the room ceiling height.");
      } else {
        const x = numberOrNull(element.xMM);
        const y = numberOrNull(element.yMM);
        const itemWidth = numberOrNull(element.widthMM);
        const itemDepth = numberOrNull(element.depthMM);
        const itemHeight = numberOrNull(element.heightMM);
        const elevation = numberOrNull(element.elevationMM);
        if (x === null) missing.push("X position");
        if (y === null) missing.push("Y position");
        if (itemWidth === null) missing.push("footprint width");
        if (itemDepth === null) missing.push("footprint depth");
        if (itemHeight === null) missing.push("height");
        if (elevation === null) missing.push("bottom elevation");
        if (x !== null && x < 0) failures.push("X position cannot be negative.");
        if (y !== null && y < 0) failures.push("Y position cannot be negative.");
        if (itemWidth !== null && itemWidth <= 0) failures.push("Width must be greater than zero.");
        if (itemDepth !== null && itemDepth <= 0) failures.push("Depth must be greater than zero.");
        if (itemHeight !== null && itemHeight <= 0) failures.push("Height must be greater than zero.");
        if (x !== null && itemWidth !== null && width !== null && x + itemWidth > width) failures.push("Feature extends beyond the room width.");
        if (y !== null && itemDepth !== null && depth !== null && y + itemDepth > depth) failures.push("Feature extends beyond the room depth.");
        if (elevation !== null && elevation < 0) failures.push("Bottom elevation cannot be negative.");
        if (elevation !== null && itemHeight !== null && height !== null && elevation + itemHeight > height) failures.push("Feature exceeds the room ceiling height.");
      }

      let status = "passed";
      let message = "";
      if (!ready) {
        status = "not_evaluated";
        message = "Room envelope dimensions are incomplete; fit has not been evaluated.";
      } else if (failures.length) {
        status = "failed";
        message = failures.join(" ");
      } else if (missing.length) {
        status = "not_evaluated";
        message = "Needs " + missing.join(", ") + ". No missing dimensions were guessed.";
      } else if (!strongProvenance(element.source, element.confidence)) {
        status = "warning";
        message = "Entered geometry is within the room bounds, but its source/confidence is not confirmed as a high-confidence user measurement. Verify on site.";
      } else {
        message = "Entered geometry is within the room bounds. Verify physical dimensions and site conditions before installation.";
      }
      checks.push({
        id:element.id, label:label, kind:element.kind, status:status, message:message,
        missing:missing, failures:failures, source:element.source, confidence:element.confidence
      });
    });

    // Two separately entered openings cannot occupy the same wall interval.
    for (let i = 0; i < elements.length; i += 1) {
      const a = elements[i];
      if (a.kind !== "door" && a.kind !== "window") continue;
      const aStart = numberOrNull(a.offsetMM);
      const aWidth = numberOrNull(a.widthMM);
      if (WALLS.indexOf(a.wall) < 0 || aStart === null || aWidth === null || aWidth <= 0) continue;
      for (let j = i + 1; j < elements.length; j += 1) {
        const b = elements[j];
        if ((b.kind !== "door" && b.kind !== "window") || a.wall !== b.wall) continue;
        const bStart = numberOrNull(b.offsetMM);
        const bWidth = numberOrNull(b.widthMM);
        if (bStart === null || bWidth === null || bWidth <= 0) continue;
        if (Math.max(aStart, bStart) < Math.min(aStart + aWidth, bStart + bWidth)) {
          [a, b].forEach(function (item) {
            const check = checks.find(function (candidate) { return candidate.id === item.id; });
            if (check) {
              check.status = "failed";
              check.failures.push("Opening overlaps another recorded opening on the same wall.");
              check.message = check.failures.join(" ");
            }
          });
        }
      }
    }

    const counts = { passed:0, failed:0, warning:0, not_evaluated:0 };
    checks.forEach(function (check) { counts[check.status] += 1; });
    let status = "passed";
    if (counts.failed) status = "failed";
    else if (counts.warning) status = "warning";
    else if (counts.not_evaluated) status = "not_evaluated";
    return { status:status, counts:counts, checks:checks, elementCount:elements.length, roomEnvelopeReady:ready };
  }

  return Object.freeze({
    walls:WALLS.slice(), kinds:KINDS.slice(), sources:SOURCES.slice(), confidenceLevels:CONFIDENCE.slice(),
    createRoomElement:createRoomElement, normalizeElements:normalizeElements, createRoomModel:createRoomModel,
    wallLength:wallLength, validateRoomModel:validateRoomModel
  });
});