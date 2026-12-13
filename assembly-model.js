(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ARQENTRA_ASSEMBLY_MODEL = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEFAULT_GAP_MM = 300;
  const MAX_COMPONENT_INSTANCES = 250;

  function finite(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }
  function positive(value) {
    const number = finite(value, 0);
    return number > 0 ? number : 0;
  }
  function round(value) {
    return Math.round(finite(value, 0));
  }
  function safePosition(value) {
    return Math.max(-100000, Math.min(100000, round(value)));
  }
  function normalizeRotation(value) {
    const number = finite(value, 0);
    return Math.round((((number % 360) + 360) % 360) * 100) / 100;
  }
  function text(value) {
    return String(value == null ? "" : value);
  }
  function csv(value) {
    return '"' + text(value).replace(/"/g, '""') + '"';
  }

  function placeDraftLayout(components) {
    let x = 0;
    let y = 0;
    let rowDepth = 0;
    let inRow = 0;
    components.forEach(function (component) {
      if (inRow >= 3) {
        y += Math.max(rowDepth, 100) + DEFAULT_GAP_MM;
        x = 0;
        rowDepth = 0;
        inRow = 0;
      }
      component.positionMM = { x:safePosition(x), y:safePosition(y), z:0 };
      component.rotationDeg = { x:0, y:0, z:0 };
      component.placementStatus = "draft";
      component.visible = true;
      x += component.sizeMM.x + DEFAULT_GAP_MM;
      rowDepth = Math.max(rowDepth, component.sizeMM.y);
      inRow += 1;
    });
    return components;
  }

  function create(parts, conceptId) {
    const components = [];
    const unresolved = [];
    let instanceCount = 0;
    (Array.isArray(parts) ? parts : []).forEach(function (part, partIndex) {
      const qty = Math.max(0, Math.min(MAX_COMPONENT_INSTANCES, Math.floor(finite(part && part.qty, 0))));
      const width = positive(part && part.width);
      const height = positive(part && part.height);
      const thickness = positive(part && part.thicknessMM);
      if (!qty || !width || !height || !thickness) {
        unresolved.push({
          partIndex:partIndex,
          name:text(part && part.name) || ("Part " + (partIndex + 1)),
          qty:qty,
          reason:!thickness ? "Thickness / frame envelope is not classified." : "Positive panel dimensions or quantity are missing."
        });
        return;
      }
      for (let instance = 1; instance <= qty && instanceCount < MAX_COMPONENT_INSTANCES; instance += 1) {
        instanceCount += 1;
        components.push({
          id:"component-" + (partIndex + 1) + "-" + instance,
          scheduleKey:String(partIndex + 1) + ":" + String(instance),
          partIndex:partIndex,
          instanceNumber:instance,
          name:text(part.name) || ("Part " + (partIndex + 1)),
          material:text(part.material),
          operation:text(part.operation),
          sizeMM:{ x:round(width), y:round(thickness), z:round(height) },
          positionMM:{ x:0, y:0, z:0 },
          rotationDeg:{ x:0, y:0, z:0 },
          visible:true,
          placementStatus:"draft"
        });
      }
    });
    if (instanceCount >= MAX_COMPONENT_INSTANCES) {
      unresolved.push({partIndex:-1,name:"Additional component instances",qty:0,reason:"The viewer instance safety limit of " + MAX_COMPONENT_INSTANCES + " was reached."});
    }
    return {
      schemaVersion:1,
      units:"mm",
      conceptId:text(conceptId),
      source:"preliminary-part-schedule",
      placementMode:"manual-schematic",
      components:placeDraftLayout(components),
      unresolved:unresolved,
      disclaimer:"Initial positions are a separated draft layout, not inferred assembly locations. This envelope viewer does not model joinery, holes, hardware, mechanisms, collisions, loads, stability or manufacturing tolerances."
    };
  }

  function reconcile(state, parts, conceptId) {
    const fresh = create(parts, conceptId);
    if (!state || state.conceptId !== fresh.conceptId) return fresh;
    const prior = new Map((Array.isArray(state.components) ? state.components : []).map(function (item) {
      return [item.scheduleKey, item];
    }));
    fresh.components = fresh.components.map(function (item) {
      const old = prior.get(item.scheduleKey);
      if (!old) return item;
      return Object.assign({}, item, {
        positionMM:{
          x:safePosition(old.positionMM && old.positionMM.x),
          y:safePosition(old.positionMM && old.positionMM.y),
          z:safePosition(old.positionMM && old.positionMM.z)
        },
        rotationDeg:{
          x:normalizeRotation(old.rotationDeg && old.rotationDeg.x),
          y:normalizeRotation(old.rotationDeg && old.rotationDeg.y),
          z:normalizeRotation(old.rotationDeg && old.rotationDeg.z)
        },
        visible:old.visible !== false,
        placementStatus:old.placementStatus === "user-positioned" ? "user-positioned" : "draft"
      });
    });
    return fresh;
  }

  function restore(saved, parts, conceptId) {
    if (!saved || saved.schemaVersion !== 1 || !Array.isArray(saved.components)) return create(parts, conceptId);
    return reconcile(saved, parts, conceptId);
  }

  function update(state, id, changes) {
    const component = state && Array.isArray(state.components)
      ? state.components.find(function (item) { return item.id === id; })
      : null;
    if (!component || !changes) return state;
    if (changes.positionMM) {
      ["x","y","z"].forEach(function (axis) {
        if (changes.positionMM[axis] !== undefined) component.positionMM[axis] = safePosition(changes.positionMM[axis]);
      });
    }
    if (changes.rotationDeg) {
      ["x","y","z"].forEach(function (axis) {
        if (changes.rotationDeg[axis] !== undefined) component.rotationDeg[axis] = normalizeRotation(changes.rotationDeg[axis]);
      });
    }
    component.placementStatus = "user-positioned";
    return state;
  }

  function setVisible(state, id, visible) {
    const component = state && Array.isArray(state.components)
      ? state.components.find(function (item) { return item.id === id; })
      : null;
    if (component) component.visible = visible === true;
    return state;
  }

  function resetLayout(state) {
    if (!state) return state;
    const copy = Object.assign({}, state, {
      components:(state.components || []).map(function (item) {
        return Object.assign({}, item, {
          positionMM:{x:0,y:0,z:0},
          rotationDeg:{x:0,y:0,z:0},
          visible:true,
          placementStatus:"draft"
        });
      }),
      unresolved:(state.unresolved || []).map(function (item) { return Object.assign({}, item); })
    });
    copy.components = placeDraftLayout(copy.components);
    return copy;
  }

  function summary(state) {
    const components = state && Array.isArray(state.components) ? state.components : [];
    const visible = components.filter(function (item) { return item.visible !== false; }).length;
    const edited = components.filter(function (item) { return item.placementStatus === "user-positioned"; }).length;
    return {
      componentCount:components.length,
      visibleCount:visible,
      editedCount:edited,
      unresolvedCount:state && Array.isArray(state.unresolved) ? state.unresolved.length : 0,
      status:"manual-review-required"
    };
  }

  function serialize(state) {
    if (!state) return null;
    return {
      schemaVersion:1,
      units:"mm",
      conceptId:text(state.conceptId),
      source:"preliminary-part-schedule",
      placementMode:"manual-schematic",
      components:(state.components || []).map(function (item) {
        return {
          id:item.id,
          scheduleKey:item.scheduleKey,
          partIndex:item.partIndex,
          instanceNumber:item.instanceNumber,
          name:item.name,
          material:item.material,
          operation:item.operation,
          sizeMM:{x:item.sizeMM.x,y:item.sizeMM.y,z:item.sizeMM.z},
          positionMM:{x:item.positionMM.x,y:item.positionMM.y,z:item.positionMM.z},
          rotationDeg:{x:item.rotationDeg.x,y:item.rotationDeg.y,z:item.rotationDeg.z},
          visible:item.visible !== false,
          placementStatus:item.placementStatus
        };
      }),
      unresolved:(state.unresolved || []).map(function (item) { return Object.assign({}, item); }),
      disclaimer:state.disclaimer
    };
  }

  function toCsv(state) {
    const rows = [[
      "Component ID","Part","Instance","Width X mm","Thickness Y mm","Height Z mm",
      "Position X mm","Position Y mm","Position Z mm","Rotate X deg","Rotate Y deg","Rotate Z deg",
      "Visible","Placement status","Material","Operation"
    ].map(csv).join(",")];
    (state && Array.isArray(state.components) ? state.components : []).forEach(function (item) {
      rows.push([
        item.id,item.name,item.instanceNumber,item.sizeMM.x,item.sizeMM.y,item.sizeMM.z,
        item.positionMM.x,item.positionMM.y,item.positionMM.z,
        item.rotationDeg.x,item.rotationDeg.y,item.rotationDeg.z,
        item.visible !== false,item.placementStatus,item.material,item.operation
      ].map(csv).join(","));
    });
    return "\ufeff" + rows.join("\r\n");
  }

  return Object.freeze({
    create:create,
    reconcile:reconcile,
    restore:restore,
    update:update,
    setVisible:setVisible,
    resetLayout:resetLayout,
    summary:summary,
    serialize:serialize,
    toCsv:toCsv
  });
});
