"use strict";
let selected=params.get("parte"),revision=0;
let focusRow=params.get("elo");
function chapterButton([id,label],current=false){
 return `<button data-chapter="${id}" aria-pressed="${current}">${label}</button>`;
}
async function refresh(){
 syncFilters();
 const version=++revision;
 const available=catalog.filter(([, ,scopes])=>scopes.some(inRoute));
 if(!available.some(([id])=>id===selected))selected=available[0][0];
 const searching=!!($("traceFind").value.trim()||$("medium").value||$("signal").value||(outgoing&&$("modality").value));
 const targets=searching?available:available.filter(([id])=>id===selected);
 $("chapters").innerHTML=available.map(c=>chapterButton(c,!searching&&c[0]===selected)).join("");
 $("traceCount").textContent="Carregando…";
 $("traceToggle").disabled=true;
 $("pager").replaceChildren();
 try{
  await Promise.all(targets.map(([id])=>loadChapter(id)));
  if(version!==revision)return;
  phases.length=0;
  for(const [id] of targets)chapters[id]();
  trace(searching? "Todos os capítulos":targets[0][1]);
  if(focusRow){
   const row=$("elo-"+focusRow);
   focusRow=null;
   if(row){row.querySelector(".check").click();row.scrollIntoView({block:"center"})}
  }
  if(!searching){
   const i=available.indexOf(targets[0]);
   const prev=available[i-1],next=available[i+1];
   $("pager").innerHTML=(prev?chapterButton([prev[0],"← "+prev[1]]):"")+
    (next?chapterButton([next[0],next[1]+" →"]):"");
  }
 }catch(error){
  if(version!==revision)return;
  for(const [id] of targets)if(!chapters[id])pending.delete(id);
  $("rail").replaceChildren();
  $("sample").hidden=true;
  $("traceCount").textContent="Conteúdo indisponível";
  $("journey").innerHTML=`<div class="sheet">Não foi possível abrir o capítulo. Confira a pasta ${area}/dados e tente novamente.</div>`;
  console.error(error);
 }
}
const routes={destino:"Pedido no destino",origem:"Pedido na origem",both:"Dois inícios digitais",manual:"Entrada manual no NoMe"};
if(outgoing)Object.assign(routes,{both:"Todos os inícios",b3:"Área do Investidor",origem:"Na Toro"});
function traceRow(p,r,index){
 const key=`review-${r.key}`;
 const diagnosis=diagnosisText(r);
 const page=r.pages?link(roteiro+"#p-"+parseInt(r.pages),"B3 · Roteiro 1.6 p. "+r.pages):"";
 const dlq=r.verb==="SQS"&&dlqs.get(r.path);
 const tag=r.tone==="local"?"":`<span class="tag verdict ${r.tone}">${meaning[r.tone]}</span>`;
 return `<div class="hop ${r.tone}" id="elo-${r.key}">
  <div class="pair"><b>${r.from}</b><i>→</i><b>${r.to}</b><small>${index} · ${r.medium}</small></div>
  <div><h3>${tituloSimples[r.key]||r.title}</h3>
  <p class="plain-lead">${leitura[r.key]||r.note}</p>
  <details class="technical" ${$("traceFind").value.trim()?"open":""}><summary>Ver comunicação técnica</summary><div class="inside">
  <b>${r.title}</b><div class="transport"><small class="${r.verb==="SQS"?"sqs":r.verb==="FIX"?"fix":""}">${r.verb}</small><code>${r.path}</code></div>
  <p>${r.note}</p>${dlq?`<div class="sourceLine">DLQ · ${dlq}</div>`:""}
  <div class="sourceLine">${r.source||p.source}${page?" · "+page:""}</div>
  </div></details>
  ${tag}<button class="check" aria-controls="${key}" aria-expanded="false" aria-label="Analisar ${index}: ${r.question}">Analisar etapa ↘</button>
  <a class="map-link" href="index.html?elo=${r.key}&origem=${$("route").value}&produto=${$("product").value}">Ver no diagrama ↗</a></div>
  <section class="review" id="${key}" hidden>
   <small>${index} · ${r.from} → ${r.to}</small><h3>${r.question}</h3>
   <div class="place"><strong>Onde acompanhar</strong><span>${r.where}</span></div>
   ${diagnosis}
   <div class="sourceLine"><strong>${meaning[r.tone]}</strong>${page?" · "+page:""} · ${r.source||p.source}</div>
  </section></div>`;
}
function trace(title){
 const route=$("route").value,medium=$("medium").value,signal=$("signal").value;
 const search=fold($("traceFind").value.trim());
 $("sample").hidden=outgoing||selected!=="inicio"||!["destino","both"].includes(route)||!!(medium||signal||search||$("product").value);
 const rail=[],content=[];
 let count=0;
 $("traceTitle").textContent=routes[route]+" · "+title;
 for(const [i,p] of phases.entries()){
  if(!inRoute(p.scope))continue;
  const rows=p.rows.filter(r=>(!medium||r.medium===medium)&&(!signal||r.tone===signal)&&
    (!outgoing||allowsModality(r.key,$("modality").value))&&matchesRow(p,r,search));
  if(!rows.length)continue;
  const number=String(content.length+1).padStart(2,"0");
  const hasError=rows.some(r=>r.tone==="no");
  rail.push(`<button data-phase="phase${i}"><b>${number}</b>${p.name}</button>`);
  content.push(`<details class="phase" id="phase${i}" data-step="${p.id}" open>
    <summary><span class="mono">${number}</span><strong>${p.name}</strong>${hasError?'<span class="tag verdict no">×</span>':""}<small>${rows.length}</small></summary>
    <p class="context">${p.context}</p>${rows.map((r,j)=>traceRow(p,r,number+"."+String(j+1).padStart(2,"0"))).join("")}</details>`);
  count+=rows.length;
 }
 $("rail").innerHTML=rail.join("");
 $("journey").innerHTML=content.join("")||'<div class="sheet">Nenhum elo neste recorte. Limpe os filtros ou escolha outra jornada.</div>';
 $("traceCount").textContent=`${count} elos · ${content.length} fases`;
 $("switchPage").href+=`&parte=${selected}`;
 $("traceToggle").disabled=!count;
 updateTraceToggle();
}
function updateTraceToggle(){
 $("traceToggle").textContent=$("journey").querySelector("details:not([open])")?"Expandir tudo":"Recolher tudo";
}
function resetTrace(){
 if(outgoing)$("modality").value="";
 for(const k of ["traceFind","medium","signal"])$(k).value="";
 refresh();
}
$("traceFind").oninput=refresh;
if(outgoing)$("modality").onchange=refresh;
$("medium").onchange=$("signal").onchange=refresh;
$("route").onchange=()=>{selected=null;$("product").value="";resetTrace()};
$("product").onchange=()=>{
 selected=productChapters[$("product").value]||"inicio";
 resetTrace();
};
$("traceReset").onclick=resetTrace;
$("traceToggle").onclick=()=>{
 const open=!!$("journey").querySelector("details:not([open])");
 $("journey").querySelectorAll("details").forEach(d=>d.open=open);
 updateTraceToggle();
};
$("journey").addEventListener("toggle",updateTraceToggle,true);
document.addEventListener("click",event=>{
 const b=event.target.closest("button");
 if(!b)return;
 if(b.dataset.chapter){
  selected=b.dataset.chapter;
  resetTrace();
  $("chapters").scrollIntoView({block:"start"});
  $("chapters").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  return;
 }
 if(b.classList.contains("check")){
  const panel=$(b.getAttribute("aria-controls"));
  panel.hidden=!panel.hidden;
  b.setAttribute("aria-expanded",String(!panel.hidden));
  b.textContent=panel.hidden?"Analisar etapa ↘":"Fechar análise ↑";
  if(!panel.hidden)panel.scrollIntoView({block:"nearest"});
  return;
 }
 if(b.dataset.phase){
  const phase=$(b.dataset.phase);
  phase.open=true;
  phase.scrollIntoView({block:"start"});
 }
});
refresh();
