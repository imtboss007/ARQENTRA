(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.ARQENTRA_PLACEMENT_MODEL=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  function num(value){if(value===null||value===undefined||value==="")return null;const n=Number(value);return Number.isFinite(n)?n:null}
  function pos(value){const n=num(value);return n!==null&&n>0?n:null}
  function nonNegative(value,fallback){const n=num(value);return n!==null&&n>=0?n:fallback}
  function safe(value){return String(value==null?"":value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}
  function create(){return {schemaVersion:1,units:"mm",xMM:null,yMM:null,rotationDeg:0,wallClearanceMM:null,doorwayClearanceMM:null,elevationMM:0,source:"user-editable"}}
  function normalize(value){
    const input=value||{},allowed=[0,90,180,270],rotation=num(input.rotationDeg);
    return {
      schemaVersion:1,units:"mm",
      xMM:num(input.xMM),yMM:num(input.yMM),
      rotationDeg:allowed.includes(rotation)?rotation:0,
      wallClearanceMM:nonNegative(input.wallClearanceMM,null),
      doorwayClearanceMM:nonNegative(input.doorwayClearanceMM,null),
      elevationMM:nonNegative(input.elevationMM,0),
      source:"user-editable"
    };
  }
  function intersects(a,b){
    return a.x < b.x+b.width && a.x+a.width > b.x &&
      a.y < b.y+b.depth && a.y+a.depth > b.y;
  }
  function wallLength(wall,room){
    return wall==="north"||wall==="south"?num(room.widthMM):
      wall==="east"||wall==="west"?num(room.depthMM):null;
  }
  function doorwayRect(door,room,clearance){
    const offset=num(door.offsetMM),width=pos(door.widthMM),length=wallLength(door.wall,room);
    if(offset===null||width===null||length===null||offset<0||offset+width>length)return null;
    if(door.wall==="south")return {x:offset,y:0,width:width,depth:clearance};
    if(door.wall==="north")return {x:offset,y:num(room.depthMM)-clearance,width:width,depth:clearance};
    if(door.wall==="west")return {x:0,y:offset,width:clearance,depth:width};
    if(door.wall==="east")return {x:num(room.widthMM)-clearance,y:offset,width:clearance,depth:width};
    return null;
  }
  function validate(roomModel,design,placement){
    const room=roomModel||{},dims=room.dimensions||{},provenance=room.dimensionProvenance||{};
    const input=normalize(placement),width=num(dims.widthMM),depth=num(dims.depthMM),ceiling=num(dims.heightMM);
    const source=input.xMM!==null&&input.yMM!==null&&width>0&&depth>0;
    const productW=pos(design&&design.widthMM),productD=pos(design&&design.depthMM),productH=pos(design&&design.heightMM);
    const rotated=input.rotationDeg%180!==0;
    const footprintW=rotated?productD:productW,footprintD=rotated?productW:productD;
    const x=input.xMM,y=input.yMM,z=input.elevationMM||0,clearance=input.wallClearanceMM;
    const rect={x:x,y:y,width:footprintW,depth:footprintD};
    const checks=[];
    function add(id,label,status,message,details){checks.push({id,label,status,message,details:details||null})}
    const roomReady=width!==null&&width>0&&depth!==null&&depth>0&&ceiling!==null&&ceiling>0;
    add("room-envelope","Measured room envelope",roomReady?"passed":"not_evaluated",
      roomReady?"Room width, depth and ceiling height are positive.":"Enter positive room width, depth and ceiling height before evaluating placement.");
    if(!productW||!productD||!productH){
      add("furniture-envelope","Furniture envelope","not_evaluated","A positive furniture width, depth and height are required.");
    }
    if(input.xMM===null||input.yMM===null){
      add("furniture-position","Furniture position","not_evaluated","Enter X and Y from the south-west internal room corner.");
    }
    let boundaryStatus="not_evaluated",boundaryMessage=input.wallClearanceMM===null?"Enter a surveyed wall/skirting clearance; zero must be entered explicitly if no clearance is required.":"Room, furniture envelope or placement coordinates are incomplete.";
    if(roomReady&&productW&&productD&&input.xMM!==null&&input.yMM!==null&&clearance!==null){
      const inBounds=x>=clearance&&y>=clearance&&x+footprintW<=width-clearance&&y+footprintD<=depth-clearance&&z>=0&&z+productH<=ceiling;
      boundaryStatus=inBounds?"passed":"failed";
      boundaryMessage=inBounds?"Furniture envelope is within the room and entered wall-clearance offset.":"Furniture envelope crosses the room boundary, violates the entered wall clearance or exceeds ceiling height.";
    }
    add("room-boundary","Room boundary and ceiling",boundaryStatus,boundaryMessage,{xMM:x,yMM:y,footprintWidthMM:footprintW,footprintDepthMM:footprintD,wallClearanceMM:clearance});
    const strong=provenance.source==="user-provided"&&provenance.confidence==="high";
    add("measurement-provenance","Room measurement confidence",strong?"passed":"warning",
      strong?"Room dimensions are marked as user-measured with high confidence.":"Room dimensions are not confirmed as high-confidence user measurements; verify on site.");
    const elements=Array.isArray(room.elements)?room.elements:[];
    const fixed=elements.filter(e=>e&&["column","obstruction","beam"].includes(e.kind));
    fixed.forEach((feature,index)=>{
      const fx=num(feature.xMM),fy=num(feature.yMM),fw=pos(feature.widthMM),fd=pos(feature.depthMM),fh=pos(feature.heightMM),fe=num(feature.elevationMM);
      const missing=fx===null||fy===null||fw===null||fd===null||fh===null||fe===null;
      if(missing||!roomReady||!productW||!productD||!productH||input.xMM===null||input.yMM===null){
        add("feature-"+(feature.id||index),feature.name||("Fixed feature "+(index+1)),"not_evaluated","Feature footprint, vertical position or furniture placement is incomplete. No missing dimensions were guessed.");
        return;
      }
      const verticalOverlap=z<fe+fh&&z+productH>fe;
      const horizontalOverlap=intersects(rect,{x:fx,y:fy,width:fw,depth:fd});
      const status=horizontalOverlap&&verticalOverlap?"failed":"passed";
      add("feature-"+(feature.id||index),feature.name||("Fixed feature "+(index+1)),status,
        status==="failed"?"Furniture footprint intersects a measured "+feature.kind+" volume.":"No overlap with this measured fixed feature was detected.");
    });
    const doors=elements.filter(e=>e&&e.kind==="door");
    if(doors.length){
      if(input.doorwayClearanceMM===null||input.doorwayClearanceMM<=0){
        add("doorway-approach","Doorway approach clearance","not_evaluated","Enter a doorway approach clearance to check access corridors. No standard clearance is assumed.");
      }else if(!roomReady||!productW||!productD||input.xMM===null||input.yMM===null){
        add("doorway-approach","Doorway approach clearance","not_evaluated","Room, furniture or placement dimensions are incomplete.");
      }else{
        let invalid=false,blocked=null;
        doors.forEach((door,index)=>{
          const corridor=doorwayRect(door,dims,input.doorwayClearanceMM);
          if(!corridor){invalid=true;return}
          if(intersects(rect,corridor))blocked=door.name||("Door "+(index+1));
        });
        const status=blocked?"failed":invalid?"not_evaluated":"passed";
        const message=blocked?"Furniture overlaps the user-defined approach zone for "+blocked+".":
          invalid?"At least one door lacks a valid wall, offset or width; approach clearance is not fully evaluated.":
          "No overlap with the user-defined doorway approach zones was detected.";
        add("doorway-approach","Doorway approach clearance",status,message);
      }
    }
    const windows=elements.filter(e=>e&&e.kind==="window");
    if(windows.length)add("window-access","Window access","not_evaluated","Window access, sill and furniture interaction need a separately specified access rule; no clearance was assumed.");
    const count={passed:0,failed:0,warning:0,not_evaluated:0};
    checks.forEach(c=>count[c.status]++);
    const status=count.failed?"failed":count.not_evaluated?"not_evaluated":count.warning?"warning":"passed";
    return {status:status,counts:count,checks:checks,footprintMM:{width:footprintW,depth:footprintD},placement:input};
  }
  function planSvg(roomModel,design,placement){
    const room=(roomModel||{}).dimensions||{},width=num(room.widthMM),depth=num(room.depthMM);
    if(!(width>0&&depth>0))return '<svg viewBox="0 0 720 440" role="img" aria-label="Placement plan unavailable"><text x="360" y="220" text-anchor="middle">Enter measured room width and depth.</text></svg>';
    const result=validate(roomModel,design,placement),p=result.placement,w=result.footprintMM.width,d=result.footprintMM.depth;
    const scale=Math.min(570/width,330/depth),rw=width*scale,rd=depth*scale,ox=(720-rw)/2,oy=(440-rd)/2;
    const hasPosition=p.xMM!==null&&p.yMM!==null&&w>0&&d>0;
    const fx=hasPosition?ox+p.xMM*scale:0,fy=hasPosition?oy+(depth-p.yMM-d)*scale:0;
    const out=[
      '<svg class="placement-plan-svg" viewBox="0 0 720 440" role="img" aria-label="Schematic furniture placement within measured room">',
      '<rect width="720" height="440" rx="12" fill="#f4f1e9"/>',
      '<rect x="'+ox+'" y="'+oy+'" width="'+rw+'" height="'+rd+'" fill="#fbfaf7" stroke="#495142" stroke-width="5"/>',
      '<text x="'+(ox+rw/2)+'" y="'+(oy-15)+'" text-anchor="middle" class="placement-room-label">ROOM · '+Math.round(width)+' × '+Math.round(depth)+' mm</text>'
    ];
    (roomModel.elements||[]).filter(e=>e&&["column","obstruction","beam"].includes(e.kind)).forEach(e=>{
      const ex=num(e.xMM),ey=num(e.yMM),ew=pos(e.widthMM),ed=pos(e.depthMM);
      if(ex===null||ey===null||!ew||!ed)return;
      out.push('<rect x="'+(ox+ex*scale)+'" y="'+(oy+(depth-ey-ed)*scale)+'" width="'+(ew*scale)+'" height="'+(ed*scale)+'" class="placement-obstacle"/>');
    });
    if(hasPosition){
      const cls=result.checks.some(c=>c.status==="failed")?"placement-furniture failed":"placement-furniture";
      out.push('<rect x="'+fx+'" y="'+fy+'" width="'+(w*scale)+'" height="'+(d*scale)+'" class="'+cls+'" />');
      out.push('<text x="'+(fx+w*scale/2)+'" y="'+(fy+d*scale/2)+'" text-anchor="middle" class="placement-furniture-label">FURNITURE · '+p.rotationDeg+'°</text>');
    }else out.push('<text x="360" y="220" text-anchor="middle" class="placement-muted">Enter X / Y to place the furniture envelope.</text>');
    out.push('<text x="20" y="420" class="placement-muted">Origin (0,0) · south-west internal corner · schematic plan only</text></svg>');
    return out.join("");
  }
  return Object.freeze({create:create,normalize:normalize,validate:validate,planSvg:planSvg});
});
