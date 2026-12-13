(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ARQENTRA_ASSEMBLY_VIEWER = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const SQRT3_2 = Math.sqrt(3) / 2;
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&apos;");
  }
  function finite(value, fallback) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }
  function rotate(point, angles) {
    const rx=finite(angles && angles.x,0)*Math.PI/180;
    const ry=finite(angles && angles.y,0)*Math.PI/180;
    const rz=finite(angles && angles.z,0)*Math.PI/180;
    let x=point.x, y=point.y, z=point.z;
    let nextY=y*Math.cos(rx)-z*Math.sin(rx), nextZ=y*Math.sin(rx)+z*Math.cos(rx);
    y=nextY; z=nextZ;
    let nextX=x*Math.cos(ry)+z*Math.sin(ry), nextZ2=-x*Math.sin(ry)+z*Math.cos(ry);
    x=nextX; z=nextZ2;
    let nextX2=x*Math.cos(rz)-y*Math.sin(rz), nextY2=x*Math.sin(rz)+y*Math.cos(rz);
    return {x:nextX2,y:nextY2,z:z};
  }
  function corners(component) {
    const size=component.sizeMM||{}, pos=component.positionMM||{};
    const w=Math.max(1,finite(size.x,1)), d=Math.max(1,finite(size.y,1)), h=Math.max(1,finite(size.z,1));
    const center={x:finite(pos.x,0)+w/2,y:finite(pos.y,0)+d/2,z:finite(pos.z,0)+h/2};
    const signs=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    return signs.map(function (sign) {
      const p=rotate({x:sign[0]*w/2,y:sign[1]*d/2,z:sign[2]*h/2},component.rotationDeg||{});
      return {x:p.x+center.x,y:p.y+center.y,z:p.z+center.z};
    });
  }
  function project(point) {
    return {x:(point.x-point.y)*SQRT3_2,y:(point.x+point.y)*0.5-point.z};
  }
  function render(options) {
    const data=options||{};
    const components=(Array.isArray(data.components)?data.components:[]).filter(function (item) {
      return item && item.visible !== false && item.sizeMM &&
        finite(item.sizeMM.x,0)>0 && finite(item.sizeMM.y,0)>0 && finite(item.sizeMM.z,0)>0;
    });
    const selectedId=String(data.selectedId||"");
    if (!components.length) {
      return '<svg class="assembly-svg" viewBox="0 0 840 540" role="img" aria-label="No visible component envelopes"><rect width="840" height="540" rx="14" fill="#f4f1e9"/><text x="420" y="265" text-anchor="middle" class="assembly-empty">No visible component envelopes. Select a component and turn visibility on.</text></svg>';
    }
    const records=components.map(function (component) {
      const points=corners(component);
      return {component:component,points:points.map(project),depth:component.positionMM.x+component.positionMM.y};
    }).sort(function (a,b) { return a.depth-b.depth; });
    const all=records.reduce(function (acc,record) { return acc.concat(record.points); },[]);
    const minX=Math.min.apply(null,all.map(function (p){return p.x;}));
    const maxX=Math.max.apply(null,all.map(function (p){return p.x;}));
    const minY=Math.min.apply(null,all.map(function (p){return p.y;}));
    const maxY=Math.max.apply(null,all.map(function (p){return p.y;}));
    const spanX=Math.max(1,maxX-minX), spanY=Math.max(1,maxY-minY);
    const scale=Math.max(0.0001,Math.min(700/spanX,405/spanY));
    const midX=(minX+maxX)/2, midY=(minY+maxY)/2;
    function screen(p) { return {x:420+(p.x-midX)*scale,y:282+(p.y-midY)*scale}; }
    function pointList(indices,pts) {
      return indices.map(function (index) { const p=screen(pts[index]); return p.x.toFixed(1)+","+p.y.toFixed(1); }).join(" ");
    }
    const svg=[
      '<svg class="assembly-svg" viewBox="0 0 840 540" role="img" aria-label="Editable schematic component envelopes in isometric view" data-mm-scale="'+scale.toFixed(6)+'">',
      '<defs><pattern id="arq-assembly-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#e6e0d5" stroke-width="1"/></pattern></defs>',
      '<rect width="840" height="540" rx="14" fill="#f4f1e9"/><rect width="840" height="540" rx="14" fill="url(#arq-assembly-grid)"/>',
      '<text x="24" y="30" class="assembly-kicker">ARQENTRA / MANUAL COMPONENT LAYOUT</text>',
      '<text x="24" y="52" class="assembly-heading">Schematic envelope assembly</text>',
      '<text x="24" y="72" class="assembly-subheading">X = WIDTH · Y = THICKNESS · Z = HEIGHT · UNITS: MM</text>'
    ];
    records.forEach(function (record) {
      const c=record.component, pts=record.points, active=c.id===selectedId;
      const rawLabel=String(c.name||"Component")+(c.instanceNumber>1?" · "+c.instanceNumber:"");
      const label=esc(rawLabel);
      const cls=active?"assembly-part selected":"assembly-part";
      const center=screen(project({
        x:finite(c.positionMM && c.positionMM.x,0)+finite(c.sizeMM.x,1)/2,
        y:finite(c.positionMM && c.positionMM.y,0)+finite(c.sizeMM.y,1)/2,
        z:finite(c.positionMM && c.positionMM.z,0)+finite(c.sizeMM.z,1)/2
      }));
      svg.push('<g class="'+cls+'" data-component-id="'+esc(c.id)+'" role="button" tabindex="0" aria-label="Select '+label+'">');
      svg.push('<title>'+label+' · '+finite(c.sizeMM.x,0)+' × '+finite(c.sizeMM.y,0)+' × '+finite(c.sizeMM.z,0)+' mm</title>');
      svg.push('<polygon points="'+pointList([0,3,7,4],pts)+'" class="assembly-face assembly-face-side"/>');
      svg.push('<polygon points="'+pointList([1,2,6,5],pts)+'" class="assembly-face assembly-face-front"/>');
      svg.push('<polygon points="'+pointList([4,5,6,7],pts)+'" class="assembly-face assembly-face-top"/>');
      svg.push('<text x="'+center.x.toFixed(1)+'" y="'+center.y.toFixed(1)+'" class="assembly-part-label" text-anchor="middle">'+esc(rawLabel.length>34?rawLabel.slice(0,31)+"…":rawLabel)+'</text>');
      svg.push('</g>');
    });
    svg.push('<g class="assembly-axis"><path d="M54 474l72 0m-72 0l-22 -18m22 18l0 -54"/>');
    svg.push('<text x="132" y="478">X</text><text x="23" y="451">Y</text><text x="43" y="408">Z</text></g>');
    svg.push('<text x="816" y="516" text-anchor="end" class="assembly-foot">Drag a component to adjust X / Y · edit XYZ and rotation numerically</text></svg>');
    return svg.join("");
  }
  return Object.freeze({render:render,project:project,corners:corners});
});
