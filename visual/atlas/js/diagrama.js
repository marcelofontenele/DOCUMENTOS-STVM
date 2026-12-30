"use strict";
const digital=["origem","destino","gim","registro","aprovacao","rf","rv","fundos","fim"];
let active,lastHop;
function inspect(id,move=true){
 active=id;
 const c=cards[id];
 $("detail").hidden=false;
 document.querySelectorAll(".stop").forEach(b=>{
  b.classList.toggle("active",b.dataset.id===id);
  b.querySelector(".summary-node").setAttribute("aria-pressed",String(b.dataset.id===id));
 });
 $("detail").innerHTML=`<div class="row"><div><div class="label">${c.actor} / ${c.short}</div><h2>${c.title}</h2></div>${badge(c.verdict)}</div>
 ${body(c)}<br><div class="row"><button class="strong" data-open="${id}">Expandir comunicações +</button><button id="back">Voltar ao diagrama</button><a href="diagnostico.html#${id}">Investigar este caso →</a></div>`;
 if(move){$("detail").focus({preventScroll:true});$("detail").scrollIntoView({block:"nearest",behavior:canvas.motion()});}
}
const layout={origem:[1,1],destino:[1,3],gim:[2,2],registro:[3,2],aprovacao:[4,2],rf:[5,1],rv:[5,2],fundos:[5,3],fim:[6,2]};
function draw(){
 const offline=$("route").value==="manual", product=$("product").value;
 syncFilters();
 $("net").classList.toggle("manual",offline);
 $("caption").textContent=outgoing?"SAÍDA / TORO COMO ORIGEM":offline?"CANAL NOME / SEM MENSAGERIA DIGITAL":"IMERCADO / ENTRADA DIGITAL";
 $("legend").textContent=offline?"Requisições já finalizadas podem entrar direto em 12.":"Ramos por produto, não etapas sucessivas. A cor indica a avaliação do trecho selecionável.";
 $("net").querySelectorAll(".stop").forEach(b=>b.remove());
 (outgoing?Object.keys(overviewLayout):offline?manual:digital).forEach((id,i)=>{
  const c=cards[id],b=document.createElement("div");
  const [x,y]=outgoing?overviewLayout[id]:offline?[i+1,1]:layout[id];
  const dim=((outgoing?x===1:i<2&&!offline)&&$("route").value!=="both"&&$("route").value!==id)||
    (product&&branches.includes(id)&&product!==id);
  b.className="stop"+(dim?" dim":"");
  b.dataset.id=id;
  b.onclick=e=>{if(!e.target.closest("button"))b.querySelector(".summary-node").click()};
  b.dataset.tone=toneOf(c.verdict);
  b.style.cssText=`--x:${x};--y:${y}`;
  b.innerHTML=`<button class="summary-node" data-id="${id}"><small>${c.actor}</small><strong>${c.title}</strong><span>${c.short}</span></button>
   <button class="zoom-in" data-open="${id}" aria-label="Expandir ${c.title}" title="Expandir comunicações">+</button>`;
  $("net").append(b);
 });
 $("hint").innerHTML=offline?"<b>Canal separado</b> Uma requisição mista não segue esta importação.":`<button class="tag verdict no" data-id="total">× Decisão da total</button>${inRoute("rv")?'<button class="tag verdict no" data-id="bvmf">× RF listada</button>':""}${inRoute("destino")?'<button class="tag verdict no" data-id="http200">× Validação HTTP 200</button>':""}<button class="tag verdict no" data-id="motivo">× Motivo da 0006</button><button class="tag verdict no" data-id="cedo">× 0004 antecipada · PRD</button><a class="action" href="b3.html">Comparar com a B3 ↗</a>`;
 if(outgoing)$("hint").innerHTML=`<button class="tag verdict no" data-id="cedoSaida">× 0004 antecipada · PRD</button>
  <button data-id="tardio">Liquidação em 7 ou 8</button><button data-id="recusa">Recusa</button>
  <button data-id="cancelamento">Cancelamento</button><button data-id="mista">Pedido misto</button>
  <a class="action" href="b3.html">Comparar com a B3 ↗</a>`;
 wire();
}
function wire(){
 const area=$("net").getBoundingClientRect();
 if(!area.width)return;
 const compact=matchMedia("(max-width:920px)").matches;
 const points={};
 $("net").querySelectorAll(".stop").forEach(b=>{
  const r=b.getBoundingClientRect();
  points[b.dataset.id]={x:r.left-area.left,end:r.right-area.left,y:r.top-area.top+r.height/2,dim:b.classList.contains("dim")};
 });
 const edges=outgoing?overviewLinks:points.manual?[["manual","decidir"],["decidir","open"]]:
  [["origem","gim"],["destino","gim"],["gim","registro"],["registro","aprovacao"],
  ...branches.flatMap(id=>[["aprovacao",id],[id,"fim"]])];
 let svg=`<defs><marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 8 4 0 8z" fill="#98c4d1"/></marker></defs>`;
 for(const [from,to] of edges){
  const a=points[from],b=points[to],mid=(a.end+b.x)/2;
  const rail=from==="aprovacao"?1:to==="fim"?16:8;
  const d=compact?`M${a.x} ${a.y}H${rail}V${b.y}H${b.x-2}`:
    `M${a.end} ${a.y}C${mid+5} ${a.y} ${mid-5} ${b.y} ${b.x-2} ${b.y}`;
  svg+=`<g opacity="${(a.dim||b.dim) ? 0.17 : 1}"><path class="track" marker-end="url(#arrow)" d="${d}"/><path class="pulse" d="${d}"/></g>`;
 }
 $("wires").innerHTML=svg;
}
function filter(){
 const route=$("route").value;
 lastHop=null;
 active=route==="manual"?"manual":$("product").value||(route==="both"?"registro":route);
 draw();
 if(outgoing&&!Object.hasOwn(cards,active))active="origem";
 inspect(active,false);
}
$("reset").onclick=()=>{$("route").value="both";$("product").value="";filter()};
document.addEventListener("click",event=>{
 const b=event.target.closest("button");
 if(!b)return;
 if(b.dataset.id){lastHop=b;inspect(b.dataset.id);}
 if(b.id==="back"){
  const target=lastHop?.isConnected?lastHop:document.querySelector(".stop.active button")||$("route");
  target.scrollIntoView({block:"center",behavior:canvas.motion()});
  target.focus({preventScroll:true});
 }
});
new ResizeObserver(wire).observe($("net"));
filter();
