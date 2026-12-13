(function(){
"use strict";
const $=id=>document.getElementById(id);
const money=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const roomNames={living:"Living room",bedroom:"Bedroom",dining:"Dining room",kitchen:"Kitchen",studio:"Studio / multipurpose",office:"Home office"};
const ROOM_MODEL=window.ARQENTRA_ROOM_MODEL;
const DESIGN_VISUALS=window.ARQENTRA_DESIGN_VISUALS;
const ASSEMBLY_MODEL=window.ARQENTRA_ASSEMBLY_MODEL;
const ASSEMBLY_VIEWER=window.ARQENTRA_ASSEMBLY_VIEWER;
const PLACEMENT_MODEL=window.ARQENTRA_PLACEMENT_MODEL;
const ENGINEERING_REVIEW=window.ARQENTRA_ENGINEERING_REVIEW;
let visualMode="concept";
let furniturePlacement=PLACEMENT_MODEL.create();
let furniturePlacementConceptId=null;
let savedFurniturePlacements={};
let assemblyState=null;
let assemblyCache={};
let savedAssemblyStates={};
let selectedAssemblyId="";
let assemblyDrag=null;
const ROOM_GEOMETRY=window.ARQENTRA_ROOM_GEOMETRY.createEditor({
  getContext:()=>({widthMM:+$("roomW").value||0,depthMM:+$("roomD").value||0,heightMM:+$("roomH").value||0,dimensionSource:$("roomDimensionSource").value,dimensionConfidence:$("roomDimensionConfidence").value}),
  onChange:()=>{renderFurniturePlacement();save()}
});
const library={
living:[
{id:"sofa-console",title:"Sofa with a hidden work + dining wing",type:"Transformable seating",tagline:"One side panel pivots into a laptop desk, then opens wider as a dinner tray.",base:64000,w:2200,d:900,h:820,materials:"Plywood carcass · hardwood / steel pivot support · upholstery",features:["Two-position swing-out wing","Concealed cable route","Storage in chaise module"],parts:["Sofa base panels","Seat support rails","Swing-out tabletop","Pivot cheek plates","Back and arm panels"],hardware:["Lockable pivot hinge pair","Heavy-duty drawer slides (optional)","Upholstery foam and fabric","Threaded inserts and bolts"]},
{id:"fold-dining",title:"Console-to-dining table",type:"Space-saving table",tagline:"A slim wall-side console opens into a full dining surface when guests arrive.",base:39000,w:1400,d:420,h:760,materials:"Birch / BWP plywood · hardwood lipping · steel folding legs",features:["Compact daily footprint","Drop-leaf expansion","Fold-away support legs"],parts:["Console top","Drop leaf","Wall cleat","Folding leg pair","Apron rails"],hardware:["Continuous hinge","Locking folding-leg brackets","Wall anchors selected for wall type","Edge band / solid lipping"]},
{id:"media-partition",title:"Media wall with a rotating work niche",type:"Hybrid storage + workspace",tagline:"A compact media wall hides a pivoting laptop shelf and divides the room without wasting depth.",base:58000,w:1800,d:420,h:2100,materials:"Plywood modules · powder-coated MS frame · laminate",features:["Rotating work shelf","Open display / closed storage mix","Cable and ventilation path"],parts:["Vertical gable panels","Fixed shelves","Pivot work shelf","Steel support frame","Back panels"],hardware:["Pivot set with positive stop","Soft-close hinges","Cable grommet","Adjustable feet"]}],
bedroom:[
{id:"wardrobe-desk",title:"Wardrobe with a swing-out work / bedside desk",type:"Transformable wardrobe",tagline:"A wardrobe side frame swings out into a work surface, then parks flush when not in use.",base:72000,w:1800,d:600,h:2200,materials:"BWP plywood · laminate / veneer · steel pivot reinforcement",features:["Swing-out 900 mm work surface","Integrated charging route","Wardrobe storage remains accessible"],parts:["Wardrobe gable panels","Top and bottom panels","Shelf set","Swing-out desk leaf","Pivot reinforcement plates","Back panels"],hardware:["Heavy-duty pivot / drop-leaf support","Soft-close wardrobe hinges","Cable grommet and clip channel","Adjustable levelling feet"]},
{id:"storage-bed",title:"Lift-up bed with a concealed day lounge",type:"Dual-use bed",tagline:"A shallow headboard console and lift-up platform create storage without adding a separate cabinet.",base:68000,w:1900,d:2100,h:1050,materials:"Plywood platform · reinforced steel bed frame · upholstery",features:["Under-bed storage volume","Headboard ledge for charging","Removable side cushion for lounge mode"],parts:["Bed side rails","Foot rail","Platform slats / panels","Headboard carcass","Lid support frame"],hardware:["Rated gas-lift mechanism (supplier selected)","Bed connectors","Ventilated support slats","Upholstery and foam"]},
{id:"dressing-tower",title:"Rotating dressing + accessory tower",type:"Compact storage mechanism",tagline:"A slim rotating unit combines mirror, accessories, laundry and a pull-out preparation shelf.",base:42000,w:650,d:650,h:1950,materials:"Plywood / MDF carcass · steel bearing base · mirror",features:["360° access","Hidden laundry compartment","Pull-out accessory shelf"],parts:["Tower side panels","Top and bottom discs","Internal shelves","Pull-out shelf","Mirror backing"],hardware:["Rated lazy-Susan bearing","Drawer runners","Mirror safety backing","Soft-close catch"]}],
dining:[
{id:"extend-dining",title:"Expandable dining table with nesting side wings",type:"Expandable dining",tagline:"A compact four-person table gains two side leaves that store within the base.",base:52000,w:1500,d:850,h:760,materials:"Solid wood / veneer top · steel telescopic frame",features:["Sliding extension rails","Stored leaf panels","Adjustable levelling feet"],parts:["Main tabletop","Extension leaves","Apron rails","Pedestal / leg frame","Rail mounting plates"],hardware:["Locking extension slides","Leaf alignment pins","Frame bolts","Floor glides"]},
{id:"banquette-store",title:"Storage banquette + fold-out serving table",type:"Dining nook system",tagline:"Built-in seating stores daily items and unfolds a serving surface for compact gatherings.",base:46000,w:1800,d:600,h:850,materials:"Plywood carcass · upholstery · laminate top",features:["Lift-up storage seat","Fold-down serving ledge","Replaceable seat cushions"],parts:["Seat box panels","Lid panels","Back support","Fold-down ledge","Divider panels"],hardware:["Soft-close lid stays","Locking fold-down brackets","Hinges","Upholstery foam"]}],
kitchen:[
{id:"island-table",title:"Kitchen island that extends into a dining table",type:"Convertible island",tagline:"A compact prep island slides out into a two- to four-person dining surface.",base:79000,w:1600,d:800,h:900,materials:"BWP plywood · compact laminate / stone option · steel slides",features:["Pull-out dining wing","Dedicated bin and tray storage","Service access kept separate"],parts:["Island gables","Base and top panels","Pull-out table leaf","Support leg","Shelf and drawer parts"],hardware:["Heavy-duty locking slide mechanism","Adjustable feet","Drawer runners","Edge protection"]},
{id:"pantry-pullout",title:"Tall pantry with appliance garage",type:"Vertical storage",tagline:"A narrow pull-out tower organises appliances and reveals a ready-to-use counter.",base:49000,w:600,d:650,h:2200,materials:"BWP plywood · aluminium shutter / hardware · laminate",features:["Full-extension pull-out trays","Appliance ventilation zone","Dedicated cable access"],parts:["Pantry side panels","Top and bottom","Pull-out trays","Ventilated back","Appliance shelf"],hardware:["Full-extension runners","Ventilation grille","Cable grommet","Soft-close hinges"]}],
studio:[
{id:"wall-bed-desk",title:"Wall bed + desk that stays level",type:"Transformable multipurpose wall",tagline:"A fold-down bed reveals a desk surface designed to remain horizontal when the bed moves.",base:118000,w:2200,d:450,h:2300,materials:"Engineered timber · reinforced steel mechanism · plywood panels",features:["Bed / desk transformation","Integrated shelving","Clearance zone planned around movement"],parts:["Side structure","Bed platform panels","Desk leaf","Support rails","Fixed shelving"],hardware:["Manufacturer-rated wall-bed mechanism","Structural wall fixings","Safety locks","Heavy-duty hinges"]},
{id:"modular-wall",title:"Reconfigurable storage + work partition",type:"Modular room divider",tagline:"A double-sided divider combines open shelves, concealed storage and a folding worktop.",base:63000,w:1800,d:400,h:2100,materials:"Plywood modules · MS frame option · adjustable feet",features:["Two-sided access","Repositionable shelves","Folding work surface"],parts:["Vertical panels","Shelf panels","Back braces","Worktop leaf","Base plinth"],hardware:["Connector bolts","Shelf pins","Folding support bracket","Levelling feet"]}],
office:[
{id:"office-wall",title:"Work wall with concealed meeting perch",type:"Compact workspace",tagline:"A storage wall hides a fold-out perch and a secondary screen / device shelf.",base:55000,w:1600,d:450,h:2100,materials:"Plywood · steel bracket · laminate / veneer",features:["Fold-out perch","Cable routing","Vertical document storage"],parts:["Side panels","Fixed shelves","Fold-out perch","Back stiffeners","Cable cover"],hardware:["Locking folding brackets","Cable grommet","Soft-close hinges","Wall anchors"]},
{id:"desk-credenza",title:"Desk that converts into a clean credenza",type:"Convertible workstation",tagline:"A hinged top closes over the work zone to create a calm, shallow storage unit.",base:48000,w:1500,d:650,h:760,materials:"Plywood · solid edge lipping · steel frame option",features:["Concealed work zone","Drop-front access","Ventilated electronics bay"],parts:["Desk top","Side panels","Back panel","Drop-front panel","Internal shelf"],hardware:["Drop-front stays","Hinges","Cable grommet","Ventilation grille"]}]
};
let concepts=[],selected=null,photoUrl=null,project={};
function selectedShops(){return Array.from(document.querySelectorAll('input[name="shop"]:checked')).map(x=>x.value)}
function readInputs(){return {name:$("projectName").value.trim()||"Untitled space",room:$("roomType").value,w:+$("roomW").value||0,d:+$("roomD").value||0,h:+$("roomH").value||0,budget:+$("budget").value,style:$("style").value,priority:$("priority").value,constraints:$("constraints").value.trim(),shops:selectedShops(),panelThickness:+$("panelThickness").value||18,dimensionSource:$("roomDimensionSource").value,dimensionConfidence:$("roomDimensionConfidence").value,roomElements:ROOM_GEOMETRY.getElements()}}
function validRoom(x){if(x.w<1200||x.d<1200||x.h<1800){alert("Please enter room dimensions in millimetres: width / depth at least 1200 mm and height at least 1800 mm.");return false}return true}
function updateRoom(){let x=readInputs();$("areaValue").textContent=((x.w*x.d)/1e6).toFixed(1)+" m²";$("heightValue").textContent=(x.h/1000).toFixed(2)+" m";$("budgetMini").textContent=x.budget>=100000?("₹"+(x.budget/100000).toFixed(1)+"L"):money(x.budget);$("budgetLabel").textContent=money(x.budget);$("roomOverlayLabel").textContent="SPACE MODEL · "+(x.w/1000).toFixed(1)+" × "+(x.d/1000).toFixed(1)+" M";ROOM_GEOMETRY.update()}
function buildRoomModel(x){return ROOM_MODEL.createRoomModel({widthMM:x.w,depthMM:x.d,heightMM:x.h,dimensionSource:x.dimensionSource,dimensionConfidence:x.dimensionConfidence,elements:x.roomElements})}
function costFor(c,x){let area=(x.w*x.d)/1e6;let sizeFactor=Math.max(.78,Math.min(1.35,Math.sqrt(area/15)));let workshopFactor=x.shops.includes("CNC router")?1.04:1;return Math.round(c.base*sizeFactor*workshopFactor/500)*500}
function generate(){let x=readInputs();if(!validRoom(x))return;concepts=(library[x.room]||library.living).map((c,i)=>({...c,cost:costFor(c,x),budgetFit:costFor(c,x)<=x.budget,rank:i}));if(x.room==="studio"||x.room==="living")concepts.push({...library.bedroom[0],id:"wardrobe-desk-extra",title:"Wardrobe edge that becomes a laptop desk",type:"Hybrid furniture",cost:costFor(library.bedroom[0],x),budgetFit:costFor(library.bedroom[0],x)<=x.budget,rank:concepts.length});const priorityWords={storage:["storage","wardrobe","pantry","shelf","accessory","cabinet"],work:["work","desk","laptop","study","office","workstation"],dining:["dining","table","serving","meal","kitchen"],guests:["bed","sleep","sofa","guest","lounge"],open:["fold","pull-out","rotat","compact","wall","transform","reconfig"]};function score(c){let t=(c.title+" "+c.tagline+" "+c.features.join(" ")).toLowerCase();return (priorityWords[x.priority]||[]).reduce((n,word)=>n+(t.includes(word)?1:0),0)}concepts.sort((a,b)=>(a.budgetFit===b.budgetFit?score(b)-score(a)||a.cost-b.cost:a.budgetFit?-1:1));renderConcepts();save();toast("Possibilities generated from your room brief.");let best=concepts.find(c=>selected&&c.id===selected.id)||concepts[0];selectConcept(best.id)}
function artSvg(c){let accent="#748064",wood="#b88e69",dark="#5a5044";let inner="";
if(c.id.includes("wardrobe")||c.id.includes("dressing"))inner='<rect x="130" y="28" width="95" height="120" rx="3" fill="'+wood+'" stroke="'+dark+'"/><path d="M175 28v120 M225 40h46v77h-46" fill="none" stroke="'+dark+'" stroke-width="4"/><path d="M271 117l42 20" stroke="'+dark+'" stroke-width="5"/><rect x="265" y="135" width="65" height="7" rx="2" fill="'+accent+'"/>';
else if(c.id.includes("bed"))inner='<rect x="88" y="78" width="240" height="65" rx="5" fill="'+wood+'" stroke="'+dark+'"/><rect x="88" y="35" width="240" height="50" rx="5" fill="'+accent+'"/><path d="M105 85v60 M310 85v60" stroke="'+dark+'" stroke-width="5"/><path d="M120 108h175" stroke="#e7ddcf" stroke-width="3"/>';
else if(c.id.includes("sofa"))inner='<rect x="85" y="80" width="225" height="65" rx="9" fill="'+accent+'"/><rect x="70" y="57" width="255" height="45" rx="10" fill="'+accent+'"/><rect x="72" y="98" width="18" height="54" rx="5" fill="'+dark+'"/><rect x="310" y="100" width="18" height="52" rx="5" fill="'+dark+'"/><path d="M305 60l56 -20 24 8 -65 28" fill="'+wood+'" stroke="'+dark+'"/>';
else if(c.id.includes("dining")||c.id.includes("extend")||c.id.includes("island"))inner='<rect x="95" y="75" width="235" height="15" rx="4" fill="'+wood+'" stroke="'+dark+'"/><path d="M118 90v70 M305 90v70 M212 90v70" stroke="'+dark+'" stroke-width="7"/><rect x="330" y="75" width="55" height="15" rx="3" fill="'+accent+'"/>';
else inner='<rect x="110" y="40" width="175" height="110" rx="4" fill="'+wood+'" stroke="'+dark+'"/><path d="M110 78h175 M198 40v110" stroke="'+dark+'" stroke-width="3"/><rect x="280" y="96" width="80" height="9" rx="3" fill="'+accent+'"/><path d="M300 105v48" stroke="'+dark+'" stroke-width="5"/>';
return '<svg viewBox="0 0 440 185" role="img" aria-label="'+c.title+' concept illustration"><path d="M35 150H405" stroke="#b9ae9e" stroke-width="2"/><path d="M40 25H400V150H40Z" fill="none" stroke="#d0c6b7" stroke-width="1.5"/><path d="M40 150l45 22h275l40 -22" fill="#d9d0c2" opacity=".55"/>'+inner+'<path d="M35 163h370" stroke="#a99d8d" stroke-width="1"/></svg>'}
function renderConcepts(){let grid=$("ideaGrid");grid.innerHTML="";$("resultCount").textContent=concepts.length+" ideas · sorted by budget fit";concepts.forEach(c=>{let el=document.createElement("article");el.className="idea"+(selected&&selected.id===c.id?" selected":"");el.tabIndex=0;el.setAttribute("role","button");el.setAttribute("aria-label","Select "+c.title);el.setAttribute("aria-pressed",String(!!(selected&&selected.id===c.id)));el.innerHTML='<div class="idea-art">'+artSvg(c)+'</div><div class="idea-body"><div class="idea-meta"><span class="tag">'+c.type+'</span><span class="tag '+(c.budgetFit?"":"over")+'">'+(c.budgetFit?"Within budget":"Over budget")+'</span></div><h3>'+c.title+'</h3><p>'+c.tagline+'</p><div class="idea-foot"><strong>'+money(c.cost)+'</strong><span>Planning estimate · Select ↗</span></div></div>';el.addEventListener("click",()=>selectConcept(c.id));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectConcept(c.id)}});grid.appendChild(el)})}
function makeParts(c,w,d,h){
let defaultT=+$("panelThickness")?.value||18,parts=[];
if(c.id.includes("wardrobe")||c.id.includes("dressing")||c.id.includes("pantry")||c.id.includes("media")){parts=[["Side / gable panel",2,h,d,"18 mm BWP plywood","CNC / saw cut · edge band"],["Top / bottom panel",2,w,d,"18 mm BWP plywood","Square cut · edge band"],["Shelf panel",4,Math.max(300,w-36),Math.max(250,d-36),"18 mm BWP plywood","Cut · edge band"],["Back panel",1,w,h,"6 mm plywood / HDF","Groove / screw fix"],["Moving work leaf",1,Math.min(900,w*.55),Math.min(550,d+120),"25 mm ply / solid core","Radius corners · reinforce"]]}
else if(c.id.includes("bed")){parts=[["Side rail",2,w*.92,180,"Plywood + steel support","Cut · reinforce"],["End rail",2,d*.09,180,"Plywood + steel support","Cut · joint"],["Platform panel / slat",8,w*.11,d*.82,"Plywood / timber","Cut · ventilate"],["Headboard panel",1,w,Math.min(350,h*.45),"18 mm plywood","Cut · edge finish"],["Storage lid frame",1,w*.92,d*.82,"Steel / timber frame","Fabricate · verify load"]]}
else if(c.id.includes("sofa")){parts=[["Base platform panel",2,w,d*.35,"18 mm plywood","Cut · assemble"],["Arm / side panel",2,d*.75,h*.55,"18 mm plywood","Cut · radius edges"],["Swing-out tabletop",1,Math.min(700,w*.32),Math.min(520,d*.58),"25 mm ply / solid core","Cut · seal edges"],["Support rail",2,w*.7,60,"Hardwood / MS tube","Cut · join / weld"],["Back panel",1,w*.86,h*.3,"Plywood / upholstery frame","Cut · upholster"]]}
else{parts=[["Main top / surface",1,w,d,"25 mm board / timber","Cut · edge finish"],["Side / support panel",2,d*.75,h*.75,"18 mm BWP plywood","Cut · drill"],["Shelf / extension leaf",2,w*.48,d*.38,"18 / 25 mm plywood","Cut · edge band"],["Cross rail / apron",2,w*.8,90,"Hardwood / MS tube","Cut · join / weld"],["Back / stiffener",1,w*.85,h*.35,"Plywood / steel strip","Cut · fix"]]}
return parts.map(p=>{let mat=p[4].toLowerCase(),explicit=/18\s*\/\s*25/.test(mat)?null:mat.match(/(\d+)\s*mm/i),name=p[0].toLowerCase(),isFrame=/(rail|frame|tube|support|apron|bracket)/.test(name)||/(steel|ms tube|metal)/.test(mat),isPanel=/(panel|leaf|top|shelf|slat|gable)/.test(name),thicknessMM=explicit?+explicit[1]:(isFrame&&!isPanel?null:defaultT);return {name:p[0],qty:p[1],width:Math.round(p[2]),height:Math.round(p[3]),thicknessMM,thicknessStatus:thicknessMM?"Nominal assumption":"Separate frame / fabrication detail required",material:p[4],operation:p[5]}})}
function hardware(c){let hs=c.hardware||[];return hs.map((x,i)=>({item:x,qty:i===0?"1 set":"As required",notes:"Confirm manufacturer rating, fixing and clearance"}))}
function renderVisualMode(){if(!selected)return;let w=+$("designW").value||selected.w,d=+$("designD").value||selected.d,h=+$("designH").value||selected.h,parts=makeParts(selected,w,d,h),info=DESIGN_VISUALS.modeInfo(visualMode);$("visualModeTitle").textContent=info.title;$("visualModeNote").textContent=info.note;if(visualMode==="blueprint")$("detailVisual").innerHTML=DESIGN_VISUALS.blueprint({title:selected.title,widthMM:w,depthMM:d,heightMM:h,parts});else if(visualMode==="parts")$("detailVisual").innerHTML=DESIGN_VISUALS.partsSpread({title:selected.title,parts});else $("detailVisual").innerHTML=artSvg(selected);document.querySelectorAll("[data-visual-mode]").forEach(button=>{let active=button.dataset.visualMode===visualMode;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))})}
function selectConcept(id){if(selected&&furniturePlacement)savedFurniturePlacements[selected.id]=PLACEMENT_MODEL.normalize(furniturePlacement);selected=concepts.find(c=>c.id===id);if(!selected)return;visualMode="concept";let w=selected.w,d=selected.d,h=selected.h;$("detailTitle").textContent=selected.title;$("detailDesc").textContent=selected.tagline;$("detailFacts").innerHTML='<div class="fact"><span>Planning estimate</span><strong>'+money(selected.cost)+'</strong></div><div class="fact"><span>Budget position</span><strong>'+(selected.budgetFit?"Within budget":"Over budget")+'</strong></div><div class="fact"><span>Build approach</span><strong>'+selected.materials+'</strong></div><div class="fact"><span>Mechanism</span><strong>'+selected.features[0]+'</strong></div>';$("detailNote").innerHTML="<b>Design intent · </b>"+selected.features.join(" · ")+". Priority: "+readInputs().priority+". Workshop capabilities: "+(readInputs().shops.join(", ")||"not specified")+". Style direction: "+readInputs().style+". Site notes: "+(readInputs().constraints||"none supplied")+". ";$("designW").value=w;$("designD").value=d;$("designH").value=h;if(!$("panelThickness").value)$("panelThickness").value="18";renderSchedule();renderVisualMode();renderAssembly();activateFurniturePlacement();renderFurniturePlacement();$("build-pack").classList.remove("hide");$("build-pack").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});renderConcepts()}
function renderSchedule(){if(!selected)return;let w=+ $("designW").value,d=+$("designD").value,h=+$("designH").value;if(w<=0||d<=0||h<=0)return;let rows=makeParts(selected,w,d,h);$("partsBody").innerHTML=rows.map(p=>"<tr><td>"+p.name+"</td><td>"+p.qty+"</td><td>"+p.width+" × "+p.height+" × "+(p.thicknessMM?p.thicknessMM+" mm nominal":"TBC · frame")+"</td><td>"+p.material+"</td><td>"+p.operation+"</td></tr>").join("");$("hardwareBody").innerHTML=hardware(selected).map(p=>"<tr><td>"+p.item+"</td><td>"+p.qty+"</td><td>"+p.notes+"</td></tr>").join("");let steps=["Confirm site dimensions, wall construction, skirting, doors, windows and service locations.","Approve material grade, finish, edge treatment and hardware manufacturer.","Create detailed joinery / weldment drawings with all offsets, clearances and fixing points.","Make a full-scale mechanism mock-up; verify travel, locking, pinch points and stability.","Cut, edge-finish and assemble the carcass / frame; dry-fit moving parts.","Install, level, test all movement under intended load and complete final inspection."];$("stepsList").innerHTML=steps.map(s=>"<li>"+s+"</li>").join("");$("detailNote").innerHTML="<b>Design intent · </b>"+selected.features.join(" · ")+". Current editable envelope: "+w+" × "+d+" × "+h+" mm."}
function escapeAssemblyText(value){return String(value==null?"":value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function currentAssemblyParts(){if(!selected)return [];let w=+$("designW").value||selected.w,d=+$("designD").value||selected.d,h=+$("designH").value||selected.h;return makeParts(selected,w,d,h)}
function ensureAssemblyState(){
if(!selected)return;
if(assemblyState&&assemblyState.conceptId!==selected.id)assemblyCache[assemblyState.conceptId]=ASSEMBLY_MODEL.serialize(assemblyState);
if(!assemblyState||assemblyState.conceptId!==selected.id){
let saved=assemblyCache[selected.id]||savedAssemblyStates[selected.id]||null;
assemblyState=saved?ASSEMBLY_MODEL.restore(saved,currentAssemblyParts(),selected.id):ASSEMBLY_MODEL.create(currentAssemblyParts(),selected.id);
selectedAssemblyId=assemblyState.components.length?assemblyState.components[0].id:"";
}else assemblyState=ASSEMBLY_MODEL.reconcile(assemblyState,currentAssemblyParts(),selected.id);
assemblyCache[selected.id]=ASSEMBLY_MODEL.serialize(assemblyState);
}
function activateFurniturePlacement(){
if(!selected)return;
if(furniturePlacementConceptId&&furniturePlacementConceptId!==selected.id)savedFurniturePlacements[furniturePlacementConceptId]=PLACEMENT_MODEL.normalize(furniturePlacement);
if(furniturePlacementConceptId!==selected.id){
furniturePlacement=PLACEMENT_MODEL.normalize(savedFurniturePlacements[selected.id]||PLACEMENT_MODEL.create());
furniturePlacementConceptId=selected.id;
}
}
function currentFurniturePlacementReview(){
if(!selected)return null;
activateFurniturePlacement();
let w=+$("designW").value||selected.w,d=+$("designD").value||selected.d,h=+$("designH").value||selected.h;
return PLACEMENT_MODEL.validate(buildRoomModel(readInputs()),{widthMM:w,depthMM:d,heightMM:h},furniturePlacement);
}
function renderFurniturePlacement(){
if(!selected)return;
activateFurniturePlacement();
$("placementX").value=furniturePlacement.xMM===null?"":furniturePlacement.xMM;
$("placementY").value=furniturePlacement.yMM===null?"":furniturePlacement.yMM;
$("placementRotation").value=String(furniturePlacement.rotationDeg);
$("placementWallClearance").value=furniturePlacement.wallClearanceMM===null?"":furniturePlacement.wallClearanceMM;
$("placementDoorwayClearance").value=furniturePlacement.doorwayClearanceMM===null?"":furniturePlacement.doorwayClearanceMM;
let roomModel=buildRoomModel(readInputs()),w=+$("designW").value||selected.w,d=+$("designD").value||selected.d,h=+$("designH").value||selected.h;
let design={widthMM:w,depthMM:d,heightMM:h};
let result=PLACEMENT_MODEL.validate(roomModel,design,furniturePlacement);
$("furniturePlacementPlan").innerHTML=PLACEMENT_MODEL.planSvg(roomModel,design,furniturePlacement);
let counts=result.counts;
$("furniturePlacementStatus").textContent="Placement review: "+result.status.replace("_"," ")+" · "+counts.passed+" passed · "+counts.failed+" failed · "+counts.warning+" warning · "+counts.not_evaluated+" not evaluated. This is a 2D footprint / bounding-volume check, not a structural or installation approval.";
$("furniturePlacementChecks").innerHTML=result.checks.map(check=>'<li data-status="'+check.status+'"><strong>'+escapeAssemblyText(check.label)+' · '+check.status.replace("_"," ")+'</strong>'+escapeAssemblyText(check.message)+'</li>').join("");
if(furniturePlacementConceptId)savedFurniturePlacements[furniturePlacementConceptId]=PLACEMENT_MODEL.normalize(furniturePlacement);
renderEngineeringReview(roomModel,design,result);
}
function updateFurniturePlacement(){
if(!selected)return;
activateFurniturePlacement();
furniturePlacement=PLACEMENT_MODEL.normalize({
xMM:$("placementX").value===""?null:$("placementX").value,
yMM:$("placementY").value===""?null:$("placementY").value,
rotationDeg:$("placementRotation").value,
wallClearanceMM:$("placementWallClearance").value===""?null:$("placementWallClearance").value,
doorwayClearanceMM:$("placementDoorwayClearance").value===""?null:$("placementDoorwayClearance").value,
elevationMM:furniturePlacement.elevationMM
});
savedFurniturePlacements[selected.id]=PLACEMENT_MODEL.normalize(furniturePlacement);
renderFurniturePlacement();
save();
}
function renderEngineeringReview(roomModel,design,placementReview){
if(!selected)return;
ensureAssemblyState();
let parts=currentAssemblyParts();
let review=ENGINEERING_REVIEW.build({
concept:{title:selected.title,type:selected.type,tagline:selected.tagline,features:selected.features,materials:selected.materials,hardware:hardware(selected).map(item=>item.item)},
design:design,
parts:parts,
placementReview:placementReview,
assembly:ASSEMBLY_MODEL.serialize(assemblyState),
roomModel:roomModel
});
$("engineeringReviewOverall").textContent=review.status.replace("_"," ");
$("engineeringReviewOverall").dataset.status=review.status;
$("engineeringReviewGrid").innerHTML=review.roles.map(role=>
'<article class="review-role" data-status="'+role.status+'"><div class="review-role-head"><div><strong>'+escapeAssemblyText(role.role)+'</strong><small>'+escapeAssemblyText(role.owner)+'</small></div><span class="review-role-status">'+role.status.replace("_"," ")+'</span></div><div class="review-finding">'+escapeAssemblyText(role.summary)+'</div><div class="review-role-findings">'+role.findings.map(item=>'<div class="review-finding"><strong>'+escapeAssemblyText(item.label)+' · '+item.status.replace("_"," ")+'</strong><div>'+escapeAssemblyText(item.detail)+'</div><em>Next: '+escapeAssemblyText(item.nextAction)+'</em></div>').join("")+'</div></article>'
).join("");
}
function renderAssembly(){
if(!selected)return;
ensureAssemblyState();
let components=assemblyState.components||[];
let active=components.find(c=>c.id===selectedAssemblyId);
if(!active&&components.length){active=components[0];selectedAssemblyId=active.id}
$("assemblyComponentSelect").innerHTML=components.map(c=>'<option value="'+escapeAssemblyText(c.id)+'">'+escapeAssemblyText(c.name)+' · '+c.instanceNumber+'</option>').join("");
$("assemblyComponentSelect").disabled=!components.length;
$("assemblyComponentSelect").value=active?active.id:"";
$("assemblyVisible").disabled=!active;
$("assemblyVisible").checked=active?active.visible!==false:false;
["x","y","z"].forEach(axis=>{$("assembly"+axis.toUpperCase()).disabled=!active;$("assembly"+axis.toUpperCase()).value=active?active.positionMM[axis]:0});
["x","y","z"].forEach(axis=>{$("assemblyR"+axis.toUpperCase()).disabled=!active;$("assemblyR"+axis.toUpperCase()).value=active?active.rotationDeg[axis]:0});
$("assemblyComponentMeta").textContent=active?(active.sizeMM.x+" × "+active.sizeMM.y+" × "+active.sizeMM.z+" mm · "+(active.material||"Material TBC")+" · "+(active.placementStatus==="user-positioned"?"Manually positioned":"Draft position")):"No solid component is available; unresolved schedule items are listed below.";
$("assemblyVisual").innerHTML=ASSEMBLY_VIEWER.render({components:components,selectedId:selectedAssemblyId});
let stats=ASSEMBLY_MODEL.summary(assemblyState);
$("assemblyStatus").textContent=stats.visibleCount+" visible / "+stats.componentCount+" component envelopes · "+stats.editedCount+" manually positioned · "+stats.unresolvedCount+" unresolved schedule types. Positions are editable draft transforms; no assembly fit or engineering validation is performed.";
let unresolved=assemblyState.unresolved||[];
$("assemblyUnresolved").innerHTML=unresolved.length?'<strong>Not represented as solids · separate engineering required</strong><ul>'+unresolved.map(item=>'<li>'+escapeAssemblyText(item.name)+' — '+escapeAssemblyText(item.reason)+'</li>').join("")+'</ul>':'All scheduled types have nominal rectangular envelopes; that does not validate their assembly or function.';
assemblyCache[selected.id]=ASSEMBLY_MODEL.serialize(assemblyState);
}
function updateAssemblyTransform(input){
if(!assemblyState||!selectedAssemblyId)return;
let inputId=input.id,parts=input.dataset.assemblyTransform.split("."),group=parts[0],axis=parts[1],value=input.value;
let changes={};changes[group]={};changes[group][axis]=value;
ASSEMBLY_MODEL.update(assemblyState,selectedAssemblyId,changes);
renderAssembly();
const next=$(inputId);if(next){next.focus();if(typeof next.select==="function")next.select()}
save();
}
function exportAssemblyCsv(){
if(!selected)return;
ensureAssemblyState();
blobDownload("arqentra-component-placement.csv",ASSEMBLY_MODEL.toCsv(assemblyState),"text/csv;charset=utf-8");
toast("Schematic component placement CSV exported.");
}
function bindAssemblyViewer(){
const host=$("assemblyVisual");
host.addEventListener("pointerdown",event=>{
const target=event.target.closest("[data-component-id]");
if(!target||!assemblyState)return;
const component=assemblyState.components.find(item=>item.id===target.dataset.componentId);
if(!component)return;
selectedAssemblyId=component.id;
const svg=host.querySelector("svg"),scale=svg?Number(svg.dataset.mmScale):0;
assemblyDrag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,startPosition:{x:component.positionMM.x,y:component.positionMM.y},scale:scale||0.1};
try{host.setPointerCapture(event.pointerId)}catch(error){}
renderAssembly();
});
host.addEventListener("pointermove",event=>{
if(!assemblyDrag||event.pointerId!==assemblyDrag.pointerId||!assemblyState)return;
const rect=host.getBoundingClientRect();
if(!rect.width||!rect.height)return;
const du=(event.clientX-assemblyDrag.startX)*840/rect.width;
const dv=(event.clientY-assemblyDrag.startY)*540/rect.height;
const a=du/(0.8660254038*assemblyDrag.scale);
const b=dv/(0.5*assemblyDrag.scale);
const dx=(a+b)/2,dy=(b-a)/2;
ASSEMBLY_MODEL.update(assemblyState,selectedAssemblyId,{positionMM:{x:assemblyDrag.startPosition.x+dx,y:assemblyDrag.startPosition.y+dy}});
renderAssembly();
});
function finishDrag(event){if(assemblyDrag&&event.pointerId===assemblyDrag.pointerId){assemblyDrag=null;save()}}
host.addEventListener("pointerup",finishDrag);
host.addEventListener("pointercancel",finishDrag);
host.addEventListener("keydown",event=>{
if(event.key!=="Enter"&&event.key!==" ")return;
const target=event.target.closest("[data-component-id]");
if(!target)return;
event.preventDefault();selectedAssemblyId=target.dataset.componentId;renderAssembly();
const next=Array.from(host.querySelectorAll("[data-component-id]")).find(item=>item.dataset.componentId===selectedAssemblyId);
if(next)next.focus();
});
}
function blobDownload(name,text,type){let blob=new Blob([text],{type:type||"text/plain"});let url=URL.createObjectURL(blob);let a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function buildData(){let x=readInputs(),w=+$("designW").value||selected.w,d=+$("designD").value||selected.d,h=+$("designH").value||selected.h,parts=makeParts(selected,w,d,h),roomModel=buildRoomModel(x);ensureAssemblyState();activateFurniturePlacement();let placementRecord=PLACEMENT_MODEL.normalize(furniturePlacement),placementReview=PLACEMENT_MODEL.validate(roomModel,{widthMM:w,depthMM:d,heightMM:h},placementRecord),engineeringReview=ENGINEERING_REVIEW.build({concept:{title:selected.title,type:selected.type,tagline:selected.tagline,features:selected.features,materials:selected.materials,hardware:hardware(selected).map(item=>item.item)},design:{widthMM:w,depthMM:d,heightMM:h},parts:parts,placementReview:placementReview,assembly:ASSEMBLY_MODEL.serialize(assemblyState),roomModel:roomModel});return {product:"ARQENTRA",version:"0.3.0",project:x,roomModel,furniturePlacement:placementRecord,placementReview,engineeringReview,selectedConcept:{id:selected.id,title:selected.title,type:selected.type,description:selected.tagline,planningEstimateINR:selected.cost,materials:selected.materials,features:selected.features,envelopeMM:{width:w,depth:d,height:h},defaultBoardThicknessMM:+$("panelThickness").value||18,parts,hardware:hardware(selected),assemblyModel:ASSEMBLY_MODEL.serialize(assemblyState),workshopSequence:Array.from($("stepsList").querySelectorAll("li")).map(li=>li.textContent),cadModel:{type:"flat-panel-envelope-layout",modelledPartCount:parts.filter(p=>p.thicknessMM).reduce((n,p)=>n+p.qty,0),unmodelledFrameParts:parts.filter(p=>!p.thicknessMM).map(p=>p.name),layoutSheetWidthMM:2440,layoutGapMM:30}},disclaimer:"Concept-level planning and schematic rectangular component placement only. No verified assembly positions, holes, joinery, edge-banding allowances, grain constraints, hardware clearances, mechanism geometry, collision analysis, structural validation, CAM toolpaths or manufacturing approval."}}
function csvCell(v){return '"'+String(v).replace(/"/g,'""')+'"'}
function downloadCsv(){let p=buildData().selectedConcept;let lines=[["Part","Quantity","Width mm","Length mm","Thickness mm","Thickness status","Material","Operation"].join(",")];p.parts.forEach(x=>lines.push([x.name,x.qty,x.width,x.height,x.thicknessMM??"",x.thicknessStatus,x.material,x.operation].map(csvCell).join(",")));blobDownload("arqentra-panel-schedule.csv","\ufeff"+lines.join("\r\n"),"text/csv;charset=utf-8")}
function downloadOpenPlan(){
let x=readInputs(),w=x.w/10,d=x.d/10,h=x.h/10,t=12,offset=t/2;
let wallIds=["arq-wall-north","arq-wall-east","arq-wall-south","arq-wall-west"];
let walls=[
{id:wallIds[0],start:{x:offset,y:offset},end:{x:w+offset,y:offset},thickness:t,height:h,color:"#444444",details:{material:"drywall",note:"Room shell generated from the user's internal clear dimensions; verify actual wall construction."}},
{id:wallIds[1],start:{x:w+offset,y:offset},end:{x:w+offset,y:d+offset},thickness:t,height:h,color:"#444444"},
{id:wallIds[2],start:{x:w+offset,y:d+offset},end:{x:offset,y:d+offset},thickness:t,height:h,color:"#444444"},
{id:wallIds[3],start:{x:offset,y:d+offset},end:{x:offset,y:offset},thickness:t,height:h,color:"#444444"}
];
let typeMap={living:"livingRoom",bedroom:"bedroom",dining:"diningRoom",kitchen:"kitchen",studio:"office",office:"office"};
let stamp=new Date().toISOString();
let plan={id:"arqentra-"+Date.now(),name:x.name,description:"ARQENTRA room shell. Internal clear dimensions: "+x.w+" × "+x.d+" × "+x.h+" mm. Assumed wall thickness: 120 mm. Site notes: "+(x.constraints||"None supplied")+". The OpenPlan3D shell handoff remains opening-free until its downstream opening schema is verified; ARQENTRA Project JSON preserves structured room measurements and provenance.",createdAt:stamp,updatedAt:stamp,activeFloorId:"arq-ground",floors:[{id:"arq-ground",name:"Ground Floor",level:0,elevation:0,slabThickness:5,walls:walls,doors:[],windows:[],furniture:[],rooms:[{id:"arq-room-1",name:roomNames[x.room],walls:wallIds,roomType:"indoor",floorTexture:"light-oak",details:{roomType:typeMap[x.room]||"livingRoom",ceilingHeight:h,note:"Site notes: "+(x.constraints||"None supplied")+". Add exact door, window, column and service positions before furniture layout."}}],stairs:[],columns:[],textAnnotations:[{id:"arq-note-openings",x:w/2+offset,y:d/2+offset,text:"Add measured doors, windows and columns before layout",fontSize:10,color:"#8e543f"}],annotations:[],measurements:[]}]};
blobDownload("arqentra-openplan3d-room.openplan.json",JSON.stringify(plan,null,2),"application/json");
toast("OpenPlan3D shell exported. Full ARQENTRA room geometry remains in Project JSON.");
}
function panelLayout(p){let x=0,y=0,rowH=0,gap=30,sheetW=2440,items=[],oversize=[];p.parts.filter(z=>z.thicknessMM).forEach(part=>{for(let i=0;i<part.qty;i++){let w=part.width,h=part.height;if(w>sheetW)oversize.push(part.name+" ("+w+" mm wide)");if(x+w>sheetW&&x>0){x=0;y+=rowH+gap;rowH=0}items.push({...part,instance:i+1,x,y});x+=w+gap;rowH=Math.max(rowH,h)}});return {items,oversize,sheetW,usedHeight:y+rowH,gap}}
function downloadPanelizer(){let p=buildData().selectedConcept,layout=panelLayout(p),materials=[{id:"plywood",name:"Plywood / sheet material",color:"#d9b380"}],panels=[],counter=0;layout.items.forEach(z=>{for(let i=0;i<1;i++){counter++;let grain=z.width>=z.height?"length":"width";panels.push({id:"arq-panel-"+String(counter).padStart(3,"0"),name:z.name+" · nominal "+z.thicknessMM+"mm"+(z.qty>1?" · "+z.instance:""),normal:"y",length:z.width,width:z.height,thickness:z.thicknessMM,position:[z.x+z.width/2,z.thicknessMM/2,z.y+z.height/2],materialId:"plywood",grain})}});let file={format:"panelizer",version:1,name:p.title+" — ARQENTRA panel layout",panels,materials,stocks:[],unit:"mm",precision:16,kerf:3,margin:10,cutStyle:"guillotine"};blobDownload("arqentra-panelizer-design.panelizer.json",JSON.stringify(file,null,2),"application/json");toast("Panelizer project exported. Add your actual sheet stock in Panelizer before nesting.");}
function dxfLine(x1,y1,x2,y2,layer="PANEL_OUTLINE"){return "0\nLINE\n8\n"+layer+"\n10\n"+x1+"\n20\n"+y1+"\n30\n0\n11\n"+x2+"\n21\n"+y2+"\n31\n0\n"}
function dxfText(x,y,size,value,layer="LABELS"){return "0\nTEXT\n8\n"+layer+"\n10\n"+x+"\n20\n"+y+"\n30\n0\n40\n"+size+"\n1\n"+String(value).replace(/[^\x20-\x7E]/g," ").replace(/[\r\n]/g," ")+"\n"}
function downloadDxf(){let p=buildData().selectedConcept,layout=panelLayout(p),s="0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n2\n0\nLAYER\n2\nPANEL_OUTLINE\n70\n0\n62\n7\n6\nCONTINUOUS\n0\nLAYER\n2\nLABELS\n70\n0\n62\n3\n6\nCONTINUOUS\n0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n";layout.items.forEach(z=>{let x=z.x,y=z.y,w=z.width,h=z.height;s+=dxfLine(x,y,x+w,y)+dxfLine(x+w,y,x+w,y+h)+dxfLine(x+w,y+h,x,y+h)+dxfLine(x,y+h,x,y);s+=dxfText(x+8,y+Math.min(h-8,28),Math.min(22,Math.max(8,h/8)),z.name+" "+z.width+"x"+z.height+"x"+z.thicknessMM+"mm")});s+=dxfText(0,layout.usedHeight+80,30,"ARQENTRA CONCEPT PANEL LAYOUT - NO HOLES / KERF / EDGE BAND / GRAIN / CAM");layout.oversize.forEach((z,i)=>s+=dxfText(0,layout.usedHeight+130+i*35,20,"OVERSIZE: "+z));s+="0\nENDSEC\n0\nEOF\n";blobDownload("arqentra-concept-panel-layout.dxf",s,"application/dxf");toast("Panel-outline DXF exported. Check sheet fit and engineering allowances before cutting.")}
function downloadAgentCad(){let data=buildData(),json=JSON.stringify(JSON.stringify(data)),script=[
'"""ARQENTRA generated panel-envelope model. Concept geometry only; not a validated assembly."""',
'import json',
'from build123d import Align, Box, Compound, Pos',
'',
'PROJECT_JSON = '+json,
'PROJECT = json.loads(PROJECT_JSON)',
'PARTS = PROJECT["selectedConcept"]["parts"]',
'SHEET_WIDTH_MM = 2440',
'GAP_MM = 30',
'solids = []',
'layout_x = 0',
'layout_y = 0',
'row_height = 0',
'',
'for part in PARTS:',
'    thickness = part.get("thicknessMM")',
'    if not thickness:',
'        print("NOT MODELLED (frame / mechanism requires engineering):", part["name"])',
'        continue',
'    width = float(part["width"])',
'    height = float(part["height"])',
'    for index in range(int(part["qty"])):',
'        if layout_x + width > SHEET_WIDTH_MM and layout_x > 0:',
'            layout_x = 0',
'            layout_y += row_height + GAP_MM',
'            row_height = 0',
'        if width > SHEET_WIDTH_MM:',
'            print("OVERSIZE PANEL — verify stock size:", part["name"], width)',
'        panel = Pos(layout_x, layout_y, 0) * Box(width, height, float(thickness), align=(Align.MIN, Align.MIN, Align.MIN))',
'        solids.append(panel)',
'        layout_x += width + GAP_MM',
'        row_height = max(row_height, height)',
'',
'if not solids:',
'    raise ValueError("No panel solids could be generated. Review the ARQENTRA part schedule.")',
'',
'# AgentCAD captures this Compound and writes a versioned STEP file.',
'show_object(Compound(children=solids))',
'',
'print("ARQENTRA project:", PROJECT["selectedConcept"]["title"])',
'print("Panel solids:", len(solids))',
'print("Layout sheet width (reference only):", SHEET_WIDTH_MM, "mm")',
'print("This is a flat panel-envelope layout, not an assembled furniture model or CAM program.")',
''].join("\n");blobDownload("arqentra-agentcad-panel-model.py",script,"text/x-python");toast("AgentCAD model script exported. Use the local steps in the AgentCAD guide.");}
function save(){let x=readInputs();try{if(selected&&furniturePlacement)savedFurniturePlacements[selected.id]=PLACEMENT_MODEL.normalize(furniturePlacement);if(assemblyState)assemblyCache[assemblyState.conceptId]=ASSEMBLY_MODEL.serialize(assemblyState);localStorage.setItem("arqentra-space-project",JSON.stringify({schemaVersion:4,inputs:x,roomModel:buildRoomModel(x),selectedId:selected?selected.id:null,assemblyStates:Object.assign({},savedAssemblyStates,assemblyCache),furniturePlacements:savedFurniturePlacements}))}catch(e){toast("Browser storage is unavailable; your brief will not persist after closing this tab.")}}
function restore(){try{let saved=JSON.parse(localStorage.getItem("arqentra-space-project")||"null");if(saved&&saved.inputs){$("projectName").value=saved.inputs.name;$("roomType").value=saved.inputs.room;$("roomW").value=saved.inputs.w;$("roomD").value=saved.inputs.d;$("roomH").value=saved.inputs.h;$("budget").value=saved.inputs.budget;$("style").value=saved.inputs.style;$("priority").value=saved.inputs.priority||"storage";$("constraints").value=saved.inputs.constraints||"";$("panelThickness").value=saved.inputs.panelThickness||18;$("roomDimensionSource").value=saved.inputs.dimensionSource||saved.roomModel?.dimensionProvenance?.source||"unknown";$("roomDimensionConfidence").value=saved.inputs.dimensionConfidence||saved.roomModel?.dimensionProvenance?.confidence||"unknown";ROOM_GEOMETRY.setElements(saved.roomModel?.elements||saved.inputs.roomElements||[]);savedAssemblyStates=saved.assemblyStates||{};savedFurniturePlacements=saved.furniturePlacements||{};if(saved.assemblyModel&&saved.assemblyModel.conceptId)savedAssemblyStates[saved.assemblyModel.conceptId]=saved.assemblyModel;let savedShops=Array.isArray(saved.inputs.shops)?saved.inputs.shops:[];document.querySelectorAll('input[name="shop"]').forEach(el=>el.checked=savedShops.includes(el.value));updateRoom()}}catch(e){ROOM_GEOMETRY.setElements([])}}
function toast(msg){let el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
$("addDoor").addEventListener("click",()=>ROOM_GEOMETRY.add("door"));$("addWindow").addEventListener("click",()=>ROOM_GEOMETRY.add("window"));$("addColumn").addEventListener("click",()=>ROOM_GEOMETRY.add("column"));$("addBeam").addEventListener("click",()=>ROOM_GEOMETRY.add("beam"));$("addObstruction").addEventListener("click",()=>ROOM_GEOMETRY.add("obstruction"));$("roomDimensionSource").addEventListener("change",()=>{ROOM_GEOMETRY.update();save()});$("roomDimensionConfidence").addEventListener("change",()=>{ROOM_GEOMETRY.update();save()});
$("generateBtn").addEventListener("click",generate);
document.querySelectorAll("[data-visual-mode]").forEach(button=>button.addEventListener("click",()=>{visualMode=button.dataset.visualMode;renderVisualMode()}));
$("assemblyComponentSelect").addEventListener("change",event=>{selectedAssemblyId=event.target.value;renderAssembly();$("assemblyComponentSelect").focus()});
$("assemblyVisible").addEventListener("change",event=>{ASSEMBLY_MODEL.setVisible(assemblyState,selectedAssemblyId,event.target.checked);renderAssembly();$("assemblyVisible").focus();save()});
document.querySelectorAll("[data-assembly-transform]").forEach(input=>input.addEventListener("change",()=>updateAssemblyTransform(input)));
$("resetAssembly").addEventListener("click",()=>{ensureAssemblyState();assemblyState=ASSEMBLY_MODEL.resetLayout(assemblyState);selectedAssemblyId=assemblyState.components[0]?.id||"";renderAssembly();save();toast("Draft component layout reset.")});
$("exportAssemblyCsv").addEventListener("click",exportAssemblyCsv);
["placementX","placementY","placementRotation","placementWallClearance","placementDoorwayClearance"].forEach(id=>$(id).addEventListener("change",updateFurniturePlacement));
bindAssemblyViewer();
["designW","designD","designH","panelThickness"].forEach(id=>$(id).addEventListener("change",renderVisualMode));
["roomW","roomD","roomH","budget","roomType"].forEach(id=>$(id).addEventListener("input",()=>{updateRoom();save()}));
$("style").addEventListener("change",save);$("priority").addEventListener("change",save);$("constraints").addEventListener("input",save);$("projectName").addEventListener("input",save);document.querySelectorAll('input[name="shop"]').forEach(el=>el.addEventListener("change",save));
$("roomPhoto").addEventListener("change",e=>{let file=e.target.files&&e.target.files[0];if(!file)return;if(!/^image\/(jpeg|png|webp)$/.test(file.type)){toast("Choose a JPG, PNG or WebP image.");return}if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl=URL.createObjectURL(file);let img=document.createElement("img");img.src=photoUrl;img.alt="Uploaded room photograph";let stage=$("roomStage");let old=stage.querySelector("img");if(old)old.remove();stage.appendChild(img);$("roomPlaceholder").classList.add("hide");$("removePhoto").classList.remove("hide");$("roomStatus").textContent="Photo preview · local only";toast("Room photo loaded on this device.")});
$("removePhoto").addEventListener("click",()=>{let img=$("roomStage").querySelector("img");if(img)img.remove();$("roomPlaceholder").classList.remove("hide");$("removePhoto").classList.add("hide");$("roomPhoto").value="";if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl=null;$("roomStatus").textContent="Illustrative room view"});
["designW","designD","designH"].forEach(id=>$(id).addEventListener("change",()=>{renderSchedule();renderAssembly();renderFurniturePlacement();save()}));$("panelThickness").addEventListener("change",()=>{renderSchedule();renderAssembly();renderFurniturePlacement();save()});
$("exportOpenPlan").addEventListener("click",downloadOpenPlan);$("exportAgentCad").addEventListener("click",downloadAgentCad);$("exportPanelizer").addEventListener("click",downloadPanelizer);$("exportJson").addEventListener("click",()=>{blobDownload("arqentra-project.json",JSON.stringify(buildData(),null,2),"application/json");toast("Project JSON exported.")});
$("exportCsv").addEventListener("click",()=>{downloadCsv();toast("Panel schedule exported.")});
$("exportDxf").addEventListener("click",()=>{downloadDxf();toast("Panel-outline DXF exported.")});
$("printPack").addEventListener("click",()=>window.print());
restore();ROOM_GEOMETRY.render();updateRoom();
window.ARQENTRA_EXPERIENCE_LAB_INSTANCE=window.ARQENTRA_EXPERIENCE_LAB.init(document.getElementById("experienceLab"));
})();
