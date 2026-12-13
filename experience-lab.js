(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ARQENTRA_EXPERIENCE_LAB = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const EXPERIENCES = Object.freeze([
    {id:"particles",title:"Particle scatter",category:"Point-cloud reveal",description:"A dense point cloud assembles into a furniture silhouette. Desktop preview targets 90,000 points; smaller screens use a lower budget."},
    {id:"blueprint",title:"Blueprint reveal",category:"Drawing-to-render",description:"Wipe between a technical envelope drawing and a finished material concept."},
    {id:"gravity",title:"Gravity page",category:"Physics-inspired interaction",description:"Drop and restore an isolated mock page. The workspace itself never moves."},
    {id:"exploded",title:"Exploded view",category:"Component separation",description:"Inspect the selected schematic component envelopes as a separated product study."},
    {id:"jelly",title:"Jelly scroll",category:"Elastic interaction",description:"Cards respond with a restrained elastic motion and remain fully usable without animation."},
    {id:"road",title:"Page road",category:"Canvas fly-through",description:"Travel through a stylised spatial corridor toward a horizon. Animation runs only in this preview."},
    {id:"flavor",title:"Finish spin",category:"Material configurator",description:"Adapt the product spin idea to furniture finishes: switch wood, laminate and metal treatments."},
    {id:"photo",title:"Photo tunnel",category:"Local photo depth",description:"Create a tunnel from the room photo already previewed on this device. No network upload is performed."},
    {id:"spiral",title:"Spiral gallery",category:"Concept navigation",description:"Arrange available concept illustrations around a rotating spatial gallery."},
    {id:"letter",title:"Letter portal",category:"Typography transition",description:"Reveal the project brief as a full-screen typographic destination."}
  ]);

  function dotBudget(width) {
    return Number(width) >= 700 ? 90000 : 18000;
  }
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, Number(value) || 0));
  }
  function revealClip(percent) {
    const value=clamp(percent,0,100);
    return "inset(0 " + (100-value) + "% 0 0)";
  }
  function escapeText(value) {
    return String(value == null ? "" : value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }

  function init(rootNode) {
    const rootElement=rootNode || (typeof document!=="undefined" ? document.getElementById("experienceLab") : null);
    if(!rootElement) return Object.freeze({destroy:function(){},select:function(){}});
    const $=function(selector){return rootElement.querySelector(selector);};
    const preview=$("#experiencePreview");
    const heading=$("#experienceTitle");
    const description=$("#experienceDescription");
    const buttons=Array.from(rootElement.querySelectorAll("[data-experience]"));
    function prefersReducedMotion(){return typeof matchMedia==="function" && matchMedia("(prefers-reduced-motion: reduce)").matches;}
    let activeId="";
    let frameId=0;
    let canvas=null;
    let context=null;
    let lastFrame=0;
    let resizeHandler=null;
    let driveActive=false;
    let tunnelImage=null;
    let tunnelImageReady=false;

    function stopAnimation() {
      if(frameId && typeof cancelAnimationFrame==="function") cancelAnimationFrame(frameId);
      frameId=0; lastFrame=0;
      if(resizeHandler && typeof window!=="undefined") window.removeEventListener("resize",resizeHandler);
      resizeHandler=null;
      canvas=null;context=null;tunnelImage=null;tunnelImageReady=false;driveActive=false;
    }
    function trustedMarkup(id) {
      const scenes={
        particles:'<div class="experience-canvas-frame"><canvas class="experience-canvas" id="experienceCanvas" role="img" aria-label="Point cloud assembling into a furniture silhouette"></canvas><div class="experience-canvas-meta"><strong>90,000 POINTS</strong><span>Adaptive canvas budget · active preview only</span></div></div>',
        blueprint:'<div class="experience-reveal-wrap"><div class="experience-reveal-art experience-finished-art" aria-hidden="true"><div class="reveal-room"><span class="reveal-sofa"></span><span class="reveal-table"></span><span class="reveal-lamp"></span></div><div class="reveal-caption">MATERIAL CONCEPT</div></div><div class="experience-reveal-art experience-blueprint-art" aria-hidden="true"><svg viewBox="0 0 700 340"><g fill="none" stroke="#b5d7e1" stroke-width="2"><rect x="160" y="54" width="280" height="220"/><path d="M160 164h280M300 54v220M440 164h70M160 290v18h280v-18M145 54h-25m25 220h-25m-8 -220v220M460 54h26m-26 220h26m0 -220v220"/><path d="M180 78h240v172H180z" stroke-dasharray="5 5"/></g><g fill="#f2c295" font-size="12" font-family="system-ui"><text x="270" y="36">W 1800 mm</text><text x="92" y="168" transform="rotate(-90 92 168)">H 2200 mm</text><text x="285" y="330">SCHEMATIC ONLY</text></g></svg><div class="reveal-caption">BLUEPRINT / MM</div></div><input type="range" min="0" max="100" value="52" id="blueprintReveal" aria-label="Reveal finished concept over blueprint"><output id="blueprintRevealValue" for="blueprintReveal">52%</output></div>',
        gravity:'<div class="gravity-stage"><div class="gravity-page-card" id="gravityPage"><span class="eyebrow">ARQENTRA / PROJECT NOTE</span><h3>A room can do more.</h3><p>One space. Multiple possibilities. A practical route from idea to build.</p><div class="gravity-lines"><i></i><i></i><i></i></div><span class="gravity-page-stamp">SPACE TO MAKE</span></div><button type="button" class="secondary" id="gravityToggle">Drop page</button></div>',
        exploded:'<div class="experience-exploded-stage"><div class="experience-exploded-part part-top">TOP / SURFACE</div><div class="experience-exploded-part part-side">SIDE / GABLE</div><div class="experience-exploded-part part-shelf">SHELF</div><div class="experience-exploded-part part-base">BASE</div><div class="experience-exploded-caption">SCHEMATIC PANEL SEPARATION · NOT A VERIFIED ASSEMBLY</div></div>',
        jelly:'<div class="jelly-stage"><button type="button" class="jelly-card"><span class="jelly-number">01</span><strong>Space</strong><span>Room and site constraints</span></button><button type="button" class="jelly-card"><span class="jelly-number">02</span><strong>Transform</strong><span>Multi-use furniture concepts</span></button><button type="button" class="jelly-card"><span class="jelly-number">03</span><strong>Make</strong><span>Workshop planning handoff</span></button></div>',
        road:'<div class="experience-canvas-frame"><canvas class="experience-canvas" id="experienceCanvas" role="img" aria-label="Animated perspective road moving toward a sunset"></canvas><div class="experience-canvas-meta"><strong>SPATIAL DRIVE</strong><span>Concept fly-through · no route data</span></div><button type="button" class="secondary road-toggle" id="roadToggle">Pause journey</button></div>',
        flavor:'<div class="finish-spin-stage"><div class="finish-spin-object" id="finishSpinObject"><div class="finish-face finish-front"><span>ARQENTRA</span><strong>FORM / FUNCTION</strong></div><div class="finish-face finish-side"></div><div class="finish-face finish-top"></div></div><label class="finish-selector">Material finish<select id="finishSelector"><option value="oak">Natural oak</option><option value="walnut">Smoked walnut</option><option value="graphite">Graphite laminate</option><option value="clay">Warm clay laminate</option><option value="steel">Brushed metal</option></select></label><p class="finish-label" id="finishLabel">Natural oak · matte clear coat · illustrative only</p></div>',
        photo:'<div class="experience-canvas-frame"><canvas class="experience-canvas" id="experienceCanvas" role="img" aria-label="Tunnel effect using the locally previewed room photograph when available"></canvas><div class="experience-canvas-meta"><strong>LOCAL PHOTO TUNNEL</strong><span id="photoTunnelStatus">Checking local room preview…</span></div></div>',
        spiral:'<div class="spiral-gallery-stage"><div class="spiral-gallery" id="spiralGallery"><div class="spiral-card" style="--i:0">01 <strong>ROOM</strong></div><div class="spiral-card" style="--i:1">02 <strong>IDEA</strong></div><div class="spiral-card" style="--i:2">03 <strong>FORM</strong></div><div class="spiral-card" style="--i:3">04 <strong>DETAIL</strong></div><div class="spiral-card" style="--i:4">05 <strong>BUILD</strong></div><div class="spiral-card" style="--i:5">06 <strong>REFINE</strong></div></div><button type="button" class="secondary spiral-toggle" id="spiralToggle">Spin gallery</button><p>Concept sequence · drag to rotate manually</p></div>',
        letter:'<div class="letter-portal-stage"><div class="letter-portal-frame"><span class="letter-overline">A NOTE FROM THE STUDIO</span><div class="letter-portal-mark">A</div><h3 id="letterProjectName">A better use of space.</h3><p id="letterProjectBrief">Good design starts with a measured room, a clear intention and the freedom to rethink what one object can do.</p><span class="letter-signature">ARQENTRA / SPACE TO MAKE</span></div></div>'
      };
      return scenes[id] || '<div class="experience-placeholder">Choose an experience to preview.</div>';
    }
    function drawSofaParticles(ctx,w,h,time,count) {
      ctx.fillStyle="#e9e3d8";ctx.fillRect(0,0,w,h);
      const boxes=[
        [0.17,0.43,0.66,0.24],[0.17,0.2,0.18,0.27],[0.65,0.2,0.18,0.27],[0.23,0.67,0.08,0.16],[0.69,0.67,0.08,0.16]
      ];
      let seed=712367;
      function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
      ctx.fillStyle="#69745b";
      const pulse=prefersReducedMotion()?0:Math.sin(time/800)*1.8;
      for(let i=0;i<count;i++){
        const box=boxes[Math.floor(random()*boxes.length)];
        const x=(box[0]+random()*box[2])*w;
        const y=(box[1]+random()*box[3])*h;
        const size=0.65+random()*1.0;
        ctx.fillRect(x+pulse*Math.sin(i*.021),y,size,size);
      }
      ctx.fillStyle="#252821";ctx.font="600 11px system-ui";ctx.fillText("POINT-CLOUD FURNITURE STUDY",24,28);
    }
    function drawRoad(ctx,w,h,time) {
      const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,"#d3b8a0");sky.addColorStop(.55,"#e8c7a7");sky.addColorStop(1,"#4c554c");
      ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#d58d65";ctx.beginPath();ctx.arc(w*.72,h*.27,Math.min(w,h)*.09,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#65725f";ctx.beginPath();ctx.moveTo(0,h*.62);ctx.lineTo(w*.25,h*.45);ctx.lineTo(w*.43,h*.61);ctx.lineTo(w*.62,h*.43);ctx.lineTo(w,h*.62);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
      ctx.fillStyle="#5a5a50";ctx.beginPath();ctx.moveTo(w*.42,h*.58);ctx.lineTo(w*.58,h*.58);ctx.lineTo(w*1.03,h);ctx.lineTo(-w*.03,h);ctx.fill();
      ctx.strokeStyle="#f4e3c8";ctx.lineWidth=3;
      for(let i=0;i<9;i++){const t=((i/9+time/2400)%1);const y=h*.58+(t*t)*h*.42;const x=w/2;const dash=(2+t*30);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+dash);ctx.stroke();}
      ctx.strokeStyle="rgba(246,232,208,.6)";ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(w*.42,h*.58);ctx.lineTo(-w*.05,h);ctx.moveTo(w*.58,h*.58);ctx.lineTo(w*1.05,h);ctx.stroke();
      ctx.fillStyle="#fff1dc";ctx.font="600 10px system-ui";ctx.fillText("A JOURNEY THROUGH POSSIBILITY",24,28);
    }
    function drawTunnel(ctx,w,h,time) {
      ctx.fillStyle="#202b31";ctx.fillRect(0,0,w,h);
      const image=tunnelImageReady?tunnelImage:null;
      for(let i=10;i>=0;i--){
        const scale=1+i*.12+((time/14000)%1)*.08;
        const rw=w/scale,rh=h/scale,x=(w-rw)/2,y=(h-rh)/2;
        if(image&&image.complete&&image.naturalWidth){
          ctx.save();ctx.globalAlpha=.12+i*.055;ctx.drawImage(image,x,y,rw,rh);ctx.restore();
        }else{
          ctx.strokeStyle="rgba(201,185,157,"+(.13+i*.055)+")";ctx.lineWidth=2;
          ctx.strokeRect(x,y,rw,rh);
        }
      }
      ctx.fillStyle="#f2eee7";ctx.font="600 10px system-ui";ctx.fillText(image?"LOCAL ROOM PHOTO / DEPTH STUDY":"LOAD A ROOM PHOTO FOR A PERSONAL TUNNEL",24,28);
    }
    function initCanvas(id) {
      canvas=$("#experienceCanvas");
      if(!canvas)return;
      context=canvas.getContext("2d");
      if(!context)return;
      const stage=canvas.parentElement;
      if(resizeHandler)window.removeEventListener("resize",resizeHandler);
      function resize(){
        const width=Math.max(320,stage.clientWidth||720),height=Math.max(240,Math.min(440,width*.57));
        const ratio=Math.min(1.5,window.devicePixelRatio||1);
        canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
        canvas.style.width="100%";canvas.style.height=height+"px";
        context.setTransform(ratio,0,0,ratio,0,0);
        canvas.dataset.cssWidth=String(width);canvas.dataset.cssHeight=String(height);
        const meta=canvas.parentElement.querySelector(".experience-canvas-meta strong");if(meta&&id==="particles")meta.textContent=dotBudget(width).toLocaleString("en-IN")+" POINTS";
        paint(0);
      }
      function paint(time){
        const w=Number(canvas.dataset.cssWidth)||720,h=Number(canvas.dataset.cssHeight)||410;
        if(id==="particles")drawSofaParticles(context,w,h,time,dotBudget(w));
        else if(id==="road")drawRoad(context,w,h,time);
        else if(id==="photo")drawTunnel(context,w,h,time);
      }
      resizeHandler=resize;window.addEventListener("resize",resize,{passive:true});resize();
      const photo=document.querySelector("#roomStage img");
      if(id==="photo"&&photo&&photo.src){
        tunnelImage=new Image();tunnelImage.onload=function(){tunnelImageReady=true;paint(performance.now())};tunnelImage.src=photo.src;
        const status=$("#photoTunnelStatus");if(status)status.textContent="Using the existing local room-photo preview.";
      }else if(id==="photo"){
        const status=$("#photoTunnelStatus");if(status)status.textContent="No room photo loaded. Showing a neutral tunnel; add a photo in the room panel.";
      }
      if(prefersReducedMotion())return;
      function loop(time){
        if(!canvas || activeId!==id || document.hidden)return;
        if(time-lastFrame>=40){paint(time);lastFrame=time}
        frameId=requestAnimationFrame(loop);
      }
      frameId=requestAnimationFrame(loop);
    }
    function bindScene(id) {
      if(id==="blueprint"){
        const slider=$("#blueprintReveal"),output=$("#blueprintRevealValue"),overlay=$(".experience-blueprint-art");
        const apply=function(){overlay.style.clipPath=revealClip(slider.value);output.textContent=slider.value+"%"};
        slider.addEventListener("input",apply);apply();
      } else if(id==="gravity"){
        const card=$("#gravityPage"),button=$("#gravityToggle");
        button.addEventListener("click",function(){const fallen=card.classList.toggle("fallen");button.textContent=fallen?"Restore page":"Drop page"});
      } else if(id==="jelly"){
        rootElement.querySelectorAll(".jelly-card").forEach(function(card){card.addEventListener("click",function(){card.classList.toggle("jelly-active")})});
      } else if(id==="road"){
        const button=$("#roadToggle");button.addEventListener("click",function(){driveActive=!driveActive;button.textContent=driveActive?"Pause journey":"Resume journey";if(prefersReducedMotion())return;if(!driveActive){if(frameId)cancelAnimationFrame(frameId);frameId=0}else initCanvas("road")});
        driveActive=true;
      } else if(id==="flavor"){
        const select=$("#finishSelector"),object=$("#finishSpinObject"),label=$("#finishLabel");
        const names={oak:"Natural oak · matte clear coat · illustrative only",walnut:"Smoked walnut · low-sheen oil · illustrative only",graphite:"Graphite laminate · fine texture · illustrative only",clay:"Warm clay laminate · soft matte · illustrative only",steel:"Brushed metal · directional grain · illustrative only"};
        select.addEventListener("change",function(){object.dataset.finish=select.value;label.textContent=names[select.value]});
        object.addEventListener("pointermove",function(event){if(prefersReducedMotion())return;const rect=object.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;object.style.setProperty("--ry",(x-.5)*36+"deg");object.style.setProperty("--rx",(.5-y)*20+"deg")});
        object.addEventListener("pointerleave",function(){object.style.setProperty("--ry","-18deg");object.style.setProperty("--rx","-8deg")});
      } else if(id==="spiral"){
        const gallery=$("#spiralGallery"),toggle=$("#spiralToggle");let down=null;
        toggle.addEventListener("click",function(){const active=gallery.classList.toggle("spiral-spinning");toggle.textContent=active?"Pause spin":"Spin gallery"});
        gallery.addEventListener("pointerdown",event=>{gallery.classList.remove("spiral-spinning");toggle.textContent="Spin gallery";down={x:event.clientX,rotation:finiteStyle(gallery,"--spin")};gallery.setPointerCapture(event.pointerId)});
        gallery.addEventListener("pointermove",event=>{if(!down)return;gallery.style.setProperty("--spin",down.rotation+(event.clientX-down.x)*.5+"deg")});
        gallery.addEventListener("pointerup",()=>{down=null});gallery.addEventListener("pointercancel",()=>{down=null});
      } else if(id==="letter"){
        const name=document.getElementById("projectName"),project=$("#letterProjectName"),brief=$("#letterProjectBrief");
        if(name&&name.value)project.textContent=name.value;
        const constraints=document.getElementById("constraints");
        if(constraints&&constraints.value)brief.textContent="Design around this brief: "+constraints.value;
      }
    }
    function finiteStyle(element,property) {
      const value=parseFloat(getComputedStyle(element).getPropertyValue(property));
      return Number.isFinite(value)?value:0;
    }
    function select(id) {
      const item=EXPERIENCES.find(function(value){return value.id===id});
      if(!item)return;
      stopAnimation();activeId=id;
      heading.textContent=item.title+" / "+item.category;
      description.textContent=item.description+(prefersReducedMotion()?" Motion-reduction preference detected; previews use a static or low-motion state.":"");
      buttons.forEach(function(button){const active=button.dataset.experience===id;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))});
      preview.innerHTML=trustedMarkup(id);
      if(id==="exploded"){
        const source=document.querySelector("#assemblyVisual svg"),stage=$(".experience-exploded-stage");
        if(source&&stage){stage.innerHTML="";const clone=source.cloneNode(true);clone.classList.add("experience-exploded-real");stage.appendChild(clone);const note=document.createElement("p");note.className="experience-exploded-caption";note.textContent="Current component envelopes · their editable positions are shown above. Not a verified assembly.";stage.appendChild(note)}
      }
      if(id==="particles"||id==="road"||id==="photo")initCanvas(id);
      bindScene(id);
    }
    buttons.forEach(function(button){button.addEventListener("click",function(){select(button.dataset.experience)})});
    const first=EXPERIENCES[0];
    if(first){heading.textContent="Choose an experience";description.textContent="Ten optional visual techniques, kept separate from the primary room-planning flow.";preview.innerHTML='<div class="experience-placeholder">Select any visual experience. Heavy previews start only after selection.</div>'}
    const visibilityHandler=function(){if(document.hidden&&frameId){cancelAnimationFrame(frameId);frameId=0}else if(!document.hidden&&activeId&&(activeId==="particles"||activeId==="road"||activeId==="photo")&&!prefersReducedMotion()&&!frameId)initCanvas(activeId)};
    document.addEventListener("visibilitychange",visibilityHandler);
    return Object.freeze({
      select:select,
      destroy:function(){stopAnimation();document.removeEventListener("visibilitychange",visibilityHandler);buttons.forEach(function(button){button.replaceWith(button.cloneNode(true))})},
      getActive:function(){return activeId},
      list:EXPERIENCES
    });
  }

  return Object.freeze({experiences:EXPERIENCES,dotBudget:dotBudget,revealClip:revealClip,escapeText:escapeText,init:init});
});
