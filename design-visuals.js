(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ARQENTRA_DESIGN_VISUALS = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  function escapeXml(value) {
    return String(value == null ? "" : value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
  }
  function positive(value, fallback) {
    const n=Number(value); return Number.isFinite(n)&&n>0?n:fallback;
  }
  function fmt(value) { return Math.round(value).toLocaleString("en-IN"); }
  function blueprint(options) {
    const d=options||{}, title=escapeXml(d.title||"Furniture concept");
    const w=positive(d.widthMM,0), depth=positive(d.depthMM,0), h=positive(d.heightMM,0);
    if(!w||!depth||!h) return '<svg viewBox="0 0 720 420" role="img" aria-label="Blueprint unavailable"><text x="360" y="210" text-anchor="middle">Enter a valid furniture envelope to draw the blueprint.</text></svg>';
    const fs=Math.min(300/w,220/h), fw=w*fs, fh=h*fs, fx=62+(310-fw)/2, fy=94+(220-fh)/2;
    const ss=Math.min(120/depth,220/h), sw=depth*ss, sh=h*ss, sx=510+(140-sw)/2, sy=94+(220-sh)/2;
    const parts=Array.isArray(d.parts)?d.parts:[];
    const modelled=parts.filter(p=>positive(p.thicknessMM,0)>0).length;
    const unresolved=parts.length-modelled;
    return [
      '<svg class="blueprint-stage" viewBox="0 0 720 420" role="img" aria-label="Schematic envelope blueprint for '+title+'">',
      '<defs><pattern id="arq-bp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#28516b" stroke-width=".65"/></pattern><pattern id="arq-bp-major" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="#39718c" stroke-width="1"/></pattern></defs>',
      '<rect width="720" height="420" fill="#102b3a"/><rect width="720" height="420" fill="url(#arq-bp-grid)"/><rect width="720" height="420" fill="url(#arq-bp-major)"/>',
      '<text x="28" y="30" class="bp-kicker">ARQENTRA / DESIGN STUDY</text><text x="28" y="56" class="bp-title">'+title+'</text><text x="28" y="78" class="bp-subtitle">ENVELOPE PROJECTION · MILLIMETRES · CONCEPT LEVEL</text>',
      '<g><rect x="'+fx+'" y="'+fy+'" width="'+fw+'" height="'+fh+'" class="bp-outline draw" pathLength="1"/>',
      '<path d="M'+fx+' '+(fy+fh*.33)+'H'+(fx+fw)+' M'+fx+' '+(fy+fh*.67)+'H'+(fx+fw)+' M'+(fx+fw/3)+' '+fy+'V'+(fy+fh)+' M'+(fx+fw*2/3)+' '+fy+'V'+(fy+fh)+'" class="bp-detail draw" pathLength="1"/>',
      '<text x="'+(fx+fw/2)+'" y="'+(fy+fh/2)+'" class="bp-label" text-anchor="middle">FRONT ELEVATION</text>',
      '<rect x="'+sx+'" y="'+sy+'" width="'+sw+'" height="'+sh+'" class="bp-outline draw" pathLength="1"/><path d="M'+sx+' '+(sy+sh*.33)+'H'+(sx+sw)+' M'+sx+' '+(sy+sh*.67)+'H'+(sx+sw)+'" class="bp-detail draw" pathLength="1"/>',
      '<text x="'+(sx+sw/2)+'" y="'+(sy+sh/2)+'" class="bp-label" text-anchor="middle">SIDE</text>',
      '<path d="M'+fx+' '+(fy+fh+24)+'v15 M'+(fx+fw)+' '+(fy+fh+24)+'v15 M'+fx+' '+(fy+fh+32)+'H'+(fx+fw)+'" class="bp-dimension"/>',
      '<text x="'+(fx+fw/2)+'" y="'+(fy+fh+53)+'" class="bp-dim-label" text-anchor="middle">W '+fmt(w)+'</text>',
      '<path d="M'+(fx-22)+' '+fy+'h15 M'+(fx-22)+' '+(fy+fh)+'h15 M'+(fx-15)+' '+fy+'V'+(fy+fh)+'" class="bp-dimension"/>',
      '<text x="'+(fx-26)+'" y="'+(fy+fh/2)+'" class="bp-dim-label" text-anchor="middle" transform="rotate(-90 '+(fx-26)+' '+(fy+fh/2)+')">H '+fmt(h)+'</text>',
      '<path d="M'+sx+' '+(sy+sh+24)+'v15 M'+(sx+sw)+' '+(sy+sh+24)+'v15 M'+sx+' '+(sy+sh+32)+'H'+(sx+sw)+'" class="bp-dimension"/>',
      '<text x="'+(sx+sw/2)+'" y="'+(sy+sh+53)+'" class="bp-dim-label" text-anchor="middle">D '+fmt(depth)+'</text></g>',
      '<path d="M28 352H692" stroke="#46748b"/>',
      '<text x="28" y="374" class="bp-foot">PANEL TYPES: '+modelled+' CLASSIFIED · FRAME / MECHANISM: '+unresolved+' NOT MODELLED</text>',
      '<text x="28" y="394" class="bp-foot bp-muted">Not a production drawing. Confirm joinery, hardware, clearances and structure separately.</text></svg>'
    ].join("");
  }
  function partsSpread(options) {
    const d=options||{}, title=escapeXml(d.title||"Panel envelope overview");
    const parts=Array.isArray(d.parts)?d.parts:[];
    const panels=parts.filter(p=>positive(p.thicknessMM,0)>0);
    const unresolved=parts.filter(p=>!positive(p.thicknessMM,0));
    const cols=3, tileW=218, tileH=112, gap=12, rows=Math.max(1,Math.ceil(panels.length/cols));
    const top=86, unresolvedHeight=unresolved.length?56+unresolved.length*27:0;
    const height=top+rows*(tileH+gap)+46+unresolvedHeight+34;
    const svg=[
      '<svg class="parts-spread-stage" viewBox="0 0 720 '+height+'" role="img" aria-label="Separated panel envelopes for '+title+'">',
      '<defs><pattern id="arq-parts-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#e5e0d7" stroke-width=".8"/></pattern></defs>',
      '<rect width="720" height="'+height+'" fill="#f4f1e9"/><rect width="720" height="'+height+'" fill="url(#arq-parts-grid)"/>',
      '<text x="24" y="30" class="ps-kicker">ARQENTRA / COMPONENT STUDY</text><text x="24" y="57" class="ps-title">'+title+'</text><text x="24" y="76" class="ps-subtitle">SEPARATED PANEL ENVELOPES · SCHEMATIC · NOT NESTED</text>'
    ];
    if(!panels.length)svg.push('<text x="360" y="150" class="ps-empty" text-anchor="middle">No panel envelope has a classified thickness.</text>');
    panels.forEach((p,i)=>{
      const col=i%cols,row=Math.floor(i/cols),x=24+col*(tileW+gap),y=top+row*(tileH+gap);
      const pw=positive(p.width,1),ph=positive(p.height,1),scale=Math.min(166/pw,45/ph);
      const rw=Math.max(5,pw*scale),rh=Math.max(5,ph*scale),rx=x+12+(176-rw)/2,ry=y+8+(50-rh)/2;
      svg.push('<g class="ps-part"><rect x="'+x+'" y="'+y+'" width="'+tileW+'" height="'+tileH+'" rx="7" class="ps-tile"/>');
      svg.push('<rect x="'+rx+'" y="'+ry+'" width="'+rw+'" height="'+rh+'" rx="2" class="ps-panel"/>');
      svg.push('<path d="M'+rx+' '+ry+'l7 -4h'+Math.max(0,rw-7)+'l-7 4" class="ps-edge"/>');
      svg.push('<text x="'+(x+12)+'" y="'+(y+70)+'" class="ps-name">'+escapeXml(p.name)+'</text>');
      svg.push('<text x="'+(x+12)+'" y="'+(y+89)+'" class="ps-dim">'+fmt(pw)+' × '+fmt(ph)+' × '+fmt(p.thicknessMM)+' mm · QTY '+fmt(p.qty||1)+'</text></g>');
    });
    let footer=top+rows*(tileH+gap)+8;
    const units=panels.reduce((sum,p)=>sum+Math.max(0,Number(p.qty)||0),0);
    svg.push('<text x="24" y="'+footer+'" class="ps-count">'+panels.length+' PANEL TYPES · '+units+' PANEL UNITS</text>');
    footer+=30;
    if(unresolved.length){
      svg.push('<path d="M24 '+footer+'H696" stroke="#cfc7ba"/>');footer+=25;
      svg.push('<text x="24" y="'+footer+'" class="ps-tbc-title">SEPARATE ENGINEERING REQUIRED</text>');
      unresolved.forEach(p=>{footer+=25;svg.push('<text x="32" y="'+footer+'" class="ps-tbc">— '+escapeXml(p.name)+' · QTY '+fmt(p.qty||1)+' · thickness / frame detail TBC</text>')});
    }
    svg.push('<text x="24" y="'+(height-14)+'" class="ps-disclaimer">No assembly position, joint, hardware interface, stock size, grain, kerf or toolpath is inferred.</text></svg>');
    return svg.join("");
  }
  function modeInfo(mode) {
    const map={
      concept:{title:"Concept illustration",note:"Visual intent only. The illustration is not editable CAD geometry."},
      blueprint:{title:"Envelope blueprint",note:"Front and side envelope projections from the current editable dimensions. Not a production drawing or validated assembly."},
      parts:{title:"Separated panel envelopes",note:"Panel sizes come from the preliminary schedule. Not an assembled exploded view, nesting result or CNC-ready drawing."}
    };
    return map[mode]||map.concept;
  }
  return Object.freeze({escapeXml,blueprint,partsSpread,modeInfo});
});