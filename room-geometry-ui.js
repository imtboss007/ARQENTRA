(function (root, factory) {
  if (root) root.ARQENTRA_ROOM_GEOMETRY = factory(root.ARQENTRA_ROOM_MODEL);
})(typeof globalThis !== "undefined" ? globalThis : this, function (Model) {
  "use strict";
  function createEditor(options) {
    const getContext = options.getContext;
    const onChange = options.onChange || function () {};
    const $ = function (id) { return document.getElementById(id); };
    let elements = [];
    const sourceOptions = [["unknown","Unknown"],["user-provided","User-provided"],["image-estimated","Image-estimated"],["ai-inferred","AI-inferred"]];
    const confidenceOptions = [["unknown","Not rated"],["low","Low"],["medium","Medium"],["high","High"]];
    const wallOptions = [["","Select wall"],["north","North"],["east","East"],["south","South"],["west","West"]];
    const swingOptions = [["unknown","Unknown"],["inward-start","Inward · hinge at wall start"],["inward-end","Inward · hinge at wall end"],["outward-start","Outward · hinge at wall start"],["outward-end","Outward · hinge at wall end"]];
    const textByKind = {door:"Door",window:"Window",column:"Column",beam:"Beam",obstruction:"Fixed obstruction"};

    function getModel() {
      return Model.createRoomModel(Object.assign({}, getContext(), { elements: elements }));
    }
    function statusText(status) {
      return status === "passed" ? "Passed" : status === "failed" ? "Failed" : status === "warning" ? "Warning" : "Not evaluated";
    }
    function field(parent, labelText, control) {
      const label = document.createElement("label");
      label.appendChild(document.createTextNode(labelText));
      label.appendChild(control);
      parent.appendChild(label);
      return control;
    }
    function inputControl(item, key, labelText, textMode) {
      const input = document.createElement("input");
      input.type = textMode ? "text" : "number";
      input.setAttribute("aria-label", labelText);
      if (textMode) {
        input.maxLength = 50;
        input.value = item[key] || "";
      } else {
        input.min = "0";
        input.step = "1";
        input.inputMode = "decimal";
        input.placeholder = "Not entered";
        input.value = item[key] === null || item[key] === undefined ? "" : String(item[key]);
      }
      input.addEventListener("input", function () {
        if (textMode) item[key] = input.value;
        else item[key] = input.value.trim() === "" ? null : Number(input.value);
        if (typeof item[key] === "number" && !Number.isFinite(item[key])) item[key] = null;
        update();
        onChange();
      });
      return input;
    }
    function selectControl(item, key, labelText, values) {
      const select = document.createElement("select");
      select.setAttribute("aria-label", labelText);
      values.forEach(function (pair) {
        const option = document.createElement("option");
        option.value = pair[0];
        option.textContent = pair[1];
        select.appendChild(option);
      });
      select.value = item[key] === null || item[key] === undefined ? "" : item[key];
      select.addEventListener("change", function () {
        item[key] = select.value;
        update();
        onChange();
      });
      return select;
    }
    function renderCard(item, index, check) {
      const card = document.createElement("section");
      card.className = "geometry-item";
      card.dataset.elementId = item.id;
      const header = document.createElement("div");
      header.className = "geometry-item-head";
      const title = document.createElement("strong");
      title.textContent = (item.name || textByKind[item.kind]) + " · " + (index + 1);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "quiet";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + (item.name || item.kind));
      remove.addEventListener("click", function () {
        elements = elements.filter(function (candidate) { return candidate.id !== item.id; });
        render();
        onChange();
      });
      header.append(title, remove);
      card.appendChild(header);

      const fields = document.createElement("div");
      fields.className = "geometry-fields";
      field(fields, "Feature name", inputControl(item, "name", "Feature name", true));
      if (item.kind === "door" || item.kind === "window") {
        field(fields, "Wall", selectControl(item, "wall", "Wall", wallOptions));
        field(fields, "Offset from wall start (mm)", inputControl(item, "offsetMM", "Wall offset"));
        field(fields, "Opening width (mm)", inputControl(item, "widthMM", "Opening width"));
        field(fields, "Opening height (mm)", inputControl(item, "heightMM", "Opening height"));
        if (item.kind === "window") field(fields, "Sill height from floor (mm)", inputControl(item, "sillHeightMM", "Window sill height"));
        if (item.kind === "door") field(fields, "Door swing (schematic)", selectControl(item, "swing", "Door swing", swingOptions));
      } else {
        field(fields, "X from south-west corner (mm)", inputControl(item, "xMM", "X position"));
        field(fields, "Y from south-west corner (mm)", inputControl(item, "yMM", "Y position"));
        field(fields, "Footprint width (mm)", inputControl(item, "widthMM", "Feature width"));
        field(fields, "Footprint depth (mm)", inputControl(item, "depthMM", "Feature depth"));
        field(fields, "Height (mm)", inputControl(item, "heightMM", "Feature height"));
        field(fields, "Bottom elevation from floor (mm)", inputControl(item, "elevationMM", "Bottom elevation"));
      }
      field(fields, "Measurement source", selectControl(item, "source", "Measurement source", sourceOptions));
      field(fields, "Confidence", selectControl(item, "confidence", "Measurement confidence", confidenceOptions));
      card.appendChild(fields);

      const status = document.createElement("div");
      status.className = "geometry-status";
      status.dataset.status = check ? check.status : "not_evaluated";
      status.textContent = check ? statusText(check.status) + " · " + check.message : "Not evaluated.";
      card.appendChild(status);
      return card;
    }
    function render() {
      const list = $("roomGeometryList");
      list.textContent = "";
      if (!elements.length) {
        const empty = document.createElement("p");
        empty.className = "geometry-empty";
        empty.textContent = "No openings or fixed features entered yet. Add only items with measurements you know.";
        list.appendChild(empty);
      }
      const model = getModel();
      const result = Model.validateRoomModel(model);
      elements.forEach(function (item, index) {
        const check = result.checks.find(function (candidate) { return candidate.id === item.id; });
        list.appendChild(renderCard(item, index, check));
      });
      update(model, result);
    }
    function update(model, result) {
      const currentModel = model || getModel();
      const validation = result || Model.validateRoomModel(currentModel);
      const counts = validation.counts;
      const summary = elements.length
        ? elements.length + " features · " + counts.passed + " passed · " + counts.failed + " failed · " + counts.warning + " warnings · " + counts.not_evaluated + " need data"
        : "Envelope only · no openings or fixed features entered";
      $("roomGeometrySummary").textContent = summary;
      $("roomGeometryStatus").textContent = statusText(validation.status) + " overall · " + summary + ". Geometric checks do not certify structural or installation safety.";
      document.querySelectorAll(".geometry-item[data-element-id]").forEach(function (card) {
        const check = validation.checks.find(function (candidate) { return candidate.id === card.dataset.elementId; });
        const status = card.querySelector(".geometry-status");
        if (check && status) {
          status.dataset.status = check.status;
          status.textContent = statusText(check.status) + " · " + check.message;
        }
      });
      drawPlan(currentModel);
      return { model:currentModel, validation:validation };
    }
    function svgNode(svg, tag, attrs, textValue) {
      const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
      Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, String(attrs[key])); });
      if (textValue !== undefined) node.textContent = textValue;
      svg.appendChild(node);
      return node;
    }
    function drawPlan(model) {
      const svg = $("roomPlanSvg");
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const dimensions = model.dimensions || {};
      const width = Number(dimensions.widthMM);
      const depth = Number(dimensions.depthMM);
      if (!(width > 0 && depth > 0)) {
        svgNode(svg, "text", { x:300, y:190, "text-anchor":"middle", fill:"#777" }, "Enter room width and depth to draw the plan.");
        return;
      }
      const scale = Math.min(470 / width, 270 / depth);
      const roomW = width * scale;
      const roomD = depth * scale;
      const originX = (600 - roomW) / 2;
      const originY = (340 - roomD) / 2;
      const point = function (x, y) { return { x:originX + x * scale, y:originY + (depth - y) * scale }; };
      const line = function (a, b, attrs) {
        svgNode(svg, "line", Object.assign({ x1:a.x, y1:a.y, x2:b.x, y2:b.y }, attrs));
      };
      svgNode(svg, "rect", { x:originX, y:originY, width:roomW, height:roomD, fill:"#f1eadf", stroke:"none" });

      const walls = {
        south:{ length:width, at:function (offset) { return [offset, 0]; }, inside:[0, 1] },
        north:{ length:width, at:function (offset) { return [offset, depth]; }, inside:[0, -1] },
        east:{ length:depth, at:function (offset) { return [width, offset]; }, inside:[-1, 0] },
        west:{ length:depth, at:function (offset) { return [0, offset]; }, inside:[1, 0] }
      };
      const openings = (model.elements || []).filter(function (item) { return item.kind === "door" || item.kind === "window"; });
      ["south", "east", "north", "west"].forEach(function (wallName) {
        const wall = walls[wallName];
        const onWall = openings.filter(function (item) {
          const offset = Number(item.offsetMM);
          const openingWidth = Number(item.widthMM);
          return item.wall === wallName && Number.isFinite(offset) && offset >= 0 && Number.isFinite(openingWidth) && openingWidth > 0 && offset + openingWidth <= wall.length;
        }).sort(function (a, b) { return Number(a.offsetMM) - Number(b.offsetMM); });
        let cursor = 0;
        function segment(start, end) {
          if (end <= start) return;
          const a = wall.at(start);
          const b = wall.at(end);
          line(point(a[0], a[1]), point(b[0], b[1]), { stroke:"#42483a", "stroke-width":8, "stroke-linecap":"square" });
        }
        onWall.forEach(function (item) {
          const start = Number(item.offsetMM);
          const end = start + Number(item.widthMM);
          segment(cursor, start);
          cursor = Math.max(cursor, end);
        });
        segment(cursor, wall.length);

        onWall.forEach(function (item) {
          const start = Number(item.offsetMM);
          const end = start + Number(item.widthMM);
          const first = wall.at(start);
          const last = wall.at(end);
          const p1 = point(first[0], first[1]);
          const p2 = point(last[0], last[1]);
          if (item.kind === "window") {
            line(p1, p2, { stroke:"#4c9c9a", "stroke-width":4 });
            const delta = { x:wall.inside[0] * 5, y:-wall.inside[1] * 5 };
            line({ x:p1.x + delta.x, y:p1.y + delta.y }, { x:p2.x + delta.x, y:p2.y + delta.y }, { stroke:"#4c9c9a", "stroke-width":2 });
            svgNode(svg, "text", { x:(p1.x + p2.x) / 2, y:(p1.y + p2.y) / 2 - 7, "text-anchor":"middle", "font-size":9, fill:"#286d6b" }, "W");
          } else {
            const swing = item.swing || "unknown";
            if (swing !== "unknown") {
              const hingeAtStart = swing.endsWith("start");
              const hinge = hingeAtStart ? p1 : p2;
              const inward = swing.startsWith("inward");
              const direction = inward ? 1 : -1;
              const leafEnd = {
                x:hinge.x + wall.inside[0] * direction * Number(item.widthMM) * scale,
                y:hinge.y - wall.inside[1] * direction * Number(item.widthMM) * scale
              };
              line(hinge, leafEnd, { stroke:"#bd815b", "stroke-width":3 });
              const mid = { x:(p1.x + p2.x) / 2, y:(p1.y + p2.y) / 2 };
              const control = { x:mid.x + wall.inside[0] * direction * Number(item.widthMM) * scale * 0.45, y:mid.y - wall.inside[1] * direction * Number(item.widthMM) * scale * 0.45 };
              svgNode(svg, "path", { d:"M " + p1.x + " " + p1.y + " Q " + control.x + " " + control.y + " " + p2.x + " " + p2.y, fill:"none", stroke:"#bd815b", "stroke-width":1.4, "stroke-dasharray":"3 3" });
            }
            svgNode(svg, "text", { x:(p1.x + p2.x) / 2, y:(p1.y + p2.y) / 2 - 7, "text-anchor":"middle", "font-size":9, fill:"#8e543f" }, "D");
          }
        });
      });

      (model.elements || []).filter(function (item) { return item.kind !== "door" && item.kind !== "window"; }).forEach(function (item) {
        const x = Number(item.xMM);
        const y = Number(item.yMM);
        const itemWidth = Number(item.widthMM);
        const itemDepth = Number(item.depthMM);
        if (Number.isFinite(x) && Number.isFinite(y) && itemWidth > 0 && itemDepth > 0) {
          const topLeft = point(x, y + itemDepth);
          const rect = { x:topLeft.x, y:topLeft.y, width:itemWidth * scale, height:itemDepth * scale, rx:2, fill:item.kind === "column" ? "#9a8667" : item.kind === "beam" ? "#6f8190" : "#b6a38c", stroke:"#5a554b", "stroke-width":1.3 };
          if (item.kind === "beam") rect["stroke-dasharray"] = "4 3";
          svgNode(svg, "rect", rect);
          svgNode(svg, "text", { x:topLeft.x + itemWidth * scale / 2, y:topLeft.y + itemDepth * scale / 2 + 3, "text-anchor":"middle", "font-size":8, fill:"#fff" }, item.kind === "column" ? "C" : item.kind === "beam" ? "B" : "O");
        } else if (Number.isFinite(x) && Number.isFinite(y)) {
          const p = point(x, y);
          svgNode(svg, "circle", { cx:p.x, cy:p.y, r:5, fill:"#bd815b", stroke:"#fff", "stroke-width":1 });
          svgNode(svg, "text", { x:p.x + 8, y:p.y - 6, "font-size":9, fill:"#8e543f" }, "?");
        }
      });

      svgNode(svg, "text", { x:originX + roomW / 2, y:Math.max(13, originY - 13), "text-anchor":"middle", "font-size":10, fill:"#575b50" }, "W " + width.toLocaleString("en-IN") + " mm");
      const dx = Math.max(10, originX - 11);
      const dy = originY + roomD / 2;
      svgNode(svg, "text", { x:dx, y:dy, transform:"rotate(-90 " + dx + " " + dy + ")", "text-anchor":"middle", "font-size":10, fill:"#575b50" }, "D " + depth.toLocaleString("en-IN") + " mm");
      svgNode(svg, "text", { x:originX + 3, y:originY + roomD + 17, "font-size":8, fill:"#777" }, "Origin (0,0) · south-west internal corner");
      const provenance = model.dimensionProvenance || {};
      if (provenance.source === "unknown" || provenance.confidence === "unknown") {
        svgNode(svg, "text", { x:originX + roomW - 2, y:originY + roomD + 17, "text-anchor":"end", "font-size":8, fill:"#8e543f" }, "SOURCE / CONFIDENCE NOT CONFIRMED");
      }
    }

    return {
      getElements:function () { return Model.normalizeElements(elements); },
      getModel:getModel,
      setElements:function (value) { elements = Model.normalizeElements(value); render(); },
      add:function (kind) {
        const item = Model.createRoomElement(kind);
        const count = elements.filter(function (candidate) { return candidate.kind === kind; }).length + 1;
        item.name = (textByKind[kind] || "Feature") + " " + count;
        elements.push(item);
        const editor = $("geometryEditor");
        if (editor) editor.open = true;
        render();
        onChange();
      },
      render:render,
      update:update
    };
  }
  return Object.freeze({ createEditor:createEditor });
});