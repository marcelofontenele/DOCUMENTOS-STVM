"use strict";

// Coordenadas do desenho são independentes da escala e da rolagem do navegador.
function createCanvas(view, paper, stage, mini){
 let width=1,height=1,zoom=1,drag,hovered;
 const shell=view.closest(".map-shell");
 const motion=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";
 const ns="http://www.w3.org/2000/svg";
 function svg(parent,name,attrs){
  const el=document.createElementNS(ns,name);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  parent.append(el);
  return el;
 }
 function resize(){
  paper.style.width=Math.max(view.clientWidth,width*zoom)+"px";
  paper.style.height=Math.max(view.clientHeight,height*zoom)+"px";
  stage.style.transform=`scale(${zoom})`;
  stage.style.left=Math.max(0,(view.clientWidth-width*zoom)/2)+"px";
  $("scale").textContent=Math.round(zoom*100)+"%";
  const windowBox=mini.lastElementChild;
  if(windowBox)for(const [key,val] of Object.entries({
   x:view.scrollLeft/zoom,y:view.scrollTop/zoom,
   width:Math.min(width,view.clientWidth/zoom),height:Math.min(height,view.clientHeight/zoom)
  }))windowBox.setAttribute(key,val);
 }
 function scale(next,x=view.clientWidth/2,y=view.clientHeight/2){
  const cx=(view.scrollLeft+x-stage.offsetLeft)/zoom,cy=(view.scrollTop+y)/zoom;
  zoom=Math.max(.005,Math.min(2,next));
  resize();
  view.scrollTo(cx*zoom-x+stage.offsetLeft,cy*zoom-y);
 }
 function center(){
  view.scrollTo((width*zoom-view.clientWidth)/2,0);
  resize();
 }
 function focus(key,fromBelow=false){
  const node=$("box-"+key);
  if(!node)return;
  const inset=$("inspector").hidden?0:$("inspector").offsetWidth;
  const visible=inset<view.clientWidth*.75?view.clientWidth-inset:view.clientWidth;
  const left=(node.offsetLeft+node.offsetWidth/2)*zoom-visible/2+stage.offsetLeft;
  const top=(node.offsetTop+node.offsetHeight/2)*zoom-view.clientHeight/2;
  if(fromBelow)view.scrollTo({left,top:top+view.clientHeight,behavior:"instant"});
  view.scrollTo({left,top,behavior:motion()});
  if(motion()==="smooth")node.animate([
   {boxShadow:"0 0 0 5px #74f1c3,0 0 32px #74f1c399"},{boxShadow:"0 0 0 1px #74f1c300"}
  ],{duration:900,delay:300});
 }
 function hover(edge){
  if(edge===hovered)return;
  hovered=edge;
  stage.querySelector(".edge-focus")?.remove();
  stage.querySelectorAll(".edge-source,.edge-target").forEach(el=>el.classList.remove("edge-source","edge-target"));
  $("edgeInfo").textContent="";
  if(!edge)return;
  const source=$("box-"+edge.dataset.from),target=$("box-"+edge.dataset.to);
  source.classList.add("edge-source");
  target.classList.add("edge-target");
  $("edgeInfo").textContent=source.querySelector("strong").textContent+" → "+target.querySelector("strong").textContent;
  // A cópia fica por cima das interseções, sem capturar o mouse.
  const overlay=edge.cloneNode(true);
  overlay.setAttribute("class","edge-focus");
  overlay.querySelector(".hit-area").remove();
  overlay.querySelector("path").setAttribute("marker-end","url(#focusArrow)");
  edge.ownerSVGElement.append(overlay);
 }
 stage.addEventListener("pointerover",event=>{
  if(event.pointerType!=="touch")hover(event.target.closest(".connection"));
 });
 stage.addEventListener("pointerleave",()=>hover(null));
 stage.addEventListener("pointerout",event=>{
  if(hovered&&(!(event.relatedTarget instanceof Node)||!hovered.contains(event.relatedTarget)))hover(null);
 });
 function lines(svgEl,links,positions){
  const defs=svg(svgEl,"defs",{});
  const marker=svg(defs,"marker",{id:"endArrow",viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:6,markerHeight:6,orient:"auto"});
  svg(marker,"path",{d:"M0 0 10 5 0 10z",fill:"#a0d4da"});
  const focusMarker=marker.cloneNode(true);
  focusMarker.id="focusArrow";
  focusMarker.firstElementChild.setAttribute("fill","#74f1c3");
  defs.append(focusMarker);
  const incoming=new Map(),outgoing=new Map(),lanes=[[],[]];
  const horizontal=new Map();
  function bend(y){
   const used=horizontal.get(y)||0;
   horizontal.set(y,used+1);
   return 15+used*10;
  }
  const visible=links.filter(e=>positions.has(e.from)&&positions.has(e.to));
  for(const e of visible){
   for(const [bag,k] of [[incoming,e.to],[outgoing,e.from]]){
    if(!bag.has(k))bag.set(k,[]);
    bag.get(k).push(e);
   }
  }
  const offset=(arr,e)=>Math.min(65,210/arr.length)*(arr.indexOf(e)-(arr.length-1)/2);
  for(const edge of visible){
   const a=positions.get(edge.from),b=positions.get(edge.to);
   const x=a.cx+offset(outgoing.get(edge.from),edge), y=a.bottom;
   const u=b.cx+offset(incoming.get(edge.to),edge),v=b.y-4;
   let d,labelX,labelY;
   if(b.rank===a.rank+1){
    const mid=(y+v)/2;
    d=`M${x} ${y} C${x} ${mid+18} ${u} ${mid-18} ${u} ${v}`;
    labelX=(x+u)/2;labelY=mid;
   }else{
    // Caminhos longos e retornos passam pelas laterais para não atravessar outras caixas.
    const side=a.cx+b.cx>width?1:0;
    // Reutilizar uma faixa lateral só quando os intervalos verticais não se cruzam.
    const start=Math.min(y,v)-35,end=Math.max(y,v)+35;
    let slot=lanes[side].findIndex(ranges=>ranges.every(([lo,hi])=>hi<start||lo>end));
    if(slot===-1)slot=lanes[side].push([])-1;
    lanes[side][slot].push([start,end]);
    const base=12+12*slot;
    const gutter=side?width-base:base;
    const turn=y+bend(y),arrival=v-bend(v);
    d=`M${x} ${y} V${turn} H${gutter} V${arrival} H${u} V${v}`;
    labelX=side?width-109:109;labelY=arrival;
   }
   const g=svg(svgEl,"g",{class:`connection ${edge.kind}`,"data-from":edge.from,"data-to":edge.to});
   svg(g,"path",{d,class:"hit-area"});
   svg(g,"path",{d,"marker-end":"url(#endArrow)"});
   if(edge.label){
    const w=edge.label.length*7+18;
    svg(g,"rect",{x:labelX-w/2,y:labelY-11,width:w,height:22,rx:6});
    svg(g,"text",{x:labelX,y:labelY+4,"text-anchor":"middle"}).textContent=edge.label;
    svg(g,"title",{}).textContent="Abrir destino: "+edge.label;
   }
  }
 }
 function draw(sections,render,wide=false){
  hover(null);
  stage.replaceChildren();
  const positions=new Map(),cardWidth=wide?418:314;
  const columns=Math.max(1,...sections.flatMap(s=>s.rows.map(row=>row.length)));
  width=(cardWidth+42)*columns+154;
  stage.style.width=width+"px";
  const wires=svg(stage,"svg",{class:"map-lines",width,"aria-hidden":true});
  let y=25,rank=0;
  const allLinks=[];
  for(const section of sections){
   const head=document.createElement(section.key?"button":"div");
   head.className="section-band";
   head.textContent=section.title;
   if(section.key){
    head.id="band-"+section.key;
    head.dataset.collapse=section.key;
    head.setAttribute("aria-expanded",String(!section.collapsed));
    head.textContent=`${section.collapsed?"+":"−"} ${section.title} · ${section.rows.flat().filter(r=>!r.parent).length}`;
   }
   head.style.top=y+"px";
   stage.append(head);
   y+=56;
   if(section.collapsed)continue;
   for(const row of section.rows){
    const elements=row.map((node,i)=>{
     const el=render(node);
     const cx=width/2+(i-(row.length-1)/2)*(cardWidth+42);
     el.id="box-"+node.key;
     Object.assign(el.style,{width:cardWidth+"px",left:(cx-cardWidth/2)+"px",top:y+"px"});
     stage.append(el);
     positions.set(node.key,{cx,y,rank,el});
     return el;
    });
    const h=Math.max(...elements.map(el=>el.offsetHeight));
    for(const item of row){
     const point=positions.get(item.key);
     point.el.style.height=h+"px";
     point.bottom=y+h;
    }
    y+=h+82;
    rank++;
   }
   allLinks.push(...section.links);
  }
  height=y;
  stage.style.height=height+"px";
  wires.setAttribute("height",height);
  lines(wires,allLinks,positions);
  mini.replaceChildren();
  mini.setAttribute("viewBox",`0 0 ${width} ${height}`);
  mini.setAttribute("preserveAspectRatio","none");
  for(const {cx,y,bottom,el} of positions.values()){
   svg(mini,"rect",{x:cx-cardWidth/2,y,width:cardWidth,height:bottom-y,fill:getComputedStyle(el).getPropertyValue("--accent")||"#aacad1"});
  }
  svg(mini,"rect",{class:"mini-window"});
  zoom=Math.min(1,Math.max(.85,view.clientWidth/width));
  resize();center();
 }
 view.addEventListener("scroll",resize,{passive:true});
 new ResizeObserver(resize).observe(view);
 view.addEventListener("pointerdown",e=>{
  if(e.button!==0||e.pointerType==="touch"||e.target.closest("button,a,.connection"))return;
  drag={x:e.clientX+view.scrollLeft,y:e.clientY+view.scrollTop};
  view.setPointerCapture(e.pointerId);
  view.classList.add("moving");
 });
 view.addEventListener("pointermove",e=>{
  if(drag)view.scrollTo(drag.x-e.clientX,drag.y-e.clientY);
 });
 view.addEventListener("lostpointercapture",()=>{drag=null;view.classList.remove("moving")});
 view.addEventListener("wheel",e=>{
  if(!e.ctrlKey)return;
  e.preventDefault();
  const rect=view.getBoundingClientRect();
  scale(zoom*(e.deltaY>0 ? .85 : 1.18),e.clientX-rect.left,e.clientY-rect.top);
 },{passive:false});
 view.onkeydown=e=>{
  if(e.key==="+"||e.key==="=")scale(zoom*1.2);
  if(e.key==="-")scale(zoom/1.2);
  if(e.key==="Home"){e.preventDefault();center()}
 };
 mini.onclick=e=>{
  const rect=mini.getBoundingClientRect();
  view.scrollTo({left:(e.clientX-rect.left)/rect.width*width*zoom-view.clientWidth/2,
   top:(e.clientY-rect.top)/rect.height*height*zoom-view.clientHeight/2,behavior:motion()});
 };
 $("plus").onclick=()=>scale(zoom*1.2);
 $("minus").onclick=()=>scale(zoom/1.2);
 $("scale").onclick=()=>scale(1);
 $("center").onclick=center;
 $("fit").onclick=()=>{scale(Math.min(view.clientWidth/width,view.clientHeight/height,1));center()};
 $("miniToggle").onclick=()=>{
  mini.toggleAttribute("hidden");
  $("miniToggle").setAttribute("aria-pressed",String(!mini.hasAttribute("hidden")));
 };
 function fullscreenLabel(){
  const active=document.fullscreenElement===shell||shell.classList.contains("maximized");
  $("full").textContent=active?"Sair da tela cheia":"Tela cheia";
  $("full").setAttribute("aria-pressed",String(active));
  const x=(view.scrollLeft+view.clientWidth/2-stage.offsetLeft)/zoom;
  resize();
  view.scrollLeft=x*zoom+stage.offsetLeft-view.clientWidth/2;
 }
 document.addEventListener("fullscreenchange",()=>{
  shell.classList.remove("maximized");
  fullscreenLabel();
 });
 function exitFull(){
  if(document.fullscreenElement===shell)return document.exitFullscreen();
  shell.classList.remove("maximized");
  fullscreenLabel();
 }
 $("full").onclick=async()=>{
  if(document.fullscreenElement===shell||shell.classList.contains("maximized"))return exitFull();
  if(document.fullscreenEnabled&&shell.requestFullscreen){
   try{
    await shell.requestFullscreen();
    if(document.fullscreenElement===shell)return;
   }catch{/* Em visualizações incorporadas o navegador pode bloquear a API. */}
  }
  shell.classList.add("maximized");
  fullscreenLabel();
 };
 return {draw,focus,center,exitFull,motion};
}
