"use strict";

const canvas=createCanvas($("viewport"),$("paper"),$("stage"),$("mini"));
let problemFocus="";
function markProblems(card,id){
 card.querySelector(".issue-marker")?.remove();
 if(!$("issueLayer").checked)return;
 const count=porElo(area,id,problemas,$("product").value).length;
 if(count)card.insertAdjacentHTML("beforeend",`<button class="issue-marker" data-issue="${id}" aria-label="Problemas de produção: ${count}">⚠ ${count}</button>`);
}
$("issueLayer").onchange=()=>{
 if(level==="jornada"&&$("issueLayer").checked){
  normalMode();
  setLevel("arquitetura","","todos");
  return;
 }
 for(const [id,row] of visibleNodes)if(!row.parent&&!row.expected)markProblems($("box-"+id),id);
};
const nodes=new Map(),loaded=new Set();
const collapsed=new Set();
const chapterOf=new Map(Object.entries(groups).flatMap(([chapter,names])=>names.map(name=>[name,chapter])));
const phaseKey=id=>id.split("-")[0];
const chapterFor=id=>chapterOf.get(phaseKey(id));
let level="jornada",currentChapter="inicio",currentSection="",chosen="",requestVersion=0;
let currentLinks=[],visibleNodes=new Map(),searchVersion=0;
const mediaTypes=["HTTP","SQS","FIX","SQL","Rotina","Interno"];
$("media").innerHTML=mediaTypes.map(m=>`<label><input type="checkbox" checked value="${m}">${m}</label>`).join("");
function options(el,pairs,value){
 el.replaceChildren(...pairs.map(([id,label])=>new Option(label,id)));
 if(pairs.some(([id])=>id===value))el.value=value;
}
function eligibleChapters(){
 return catalog.filter(([, ,scopes])=>scopes.some(inRoute));
}
async function readChapters(ids){
 await Promise.all(ids.map(loadChapter));
 for(const id of ids){
  if(loaded.has(id))continue;
  const start=phases.length;
  chapters[id]();
  for(const phase of phases.slice(start)){
   for(const row of phase.rows){
    nodes.set(row.key,{...row,phase,chapter:id,topic:row.topic||phase.id});
   }
  }
  loaded.add(id);
 }
}
function modalityAllows(id){
 if(outgoing)return allowsModality(id,$("modality").value);
 return !($("modality").value==="total"&&onlyPartial.has(id))&&
  !($("modality").value==="parcial"&&onlyTotal.has(id));
}
function passes(row){
 const id=row.key;
 return inRoute(row.phase.scope)&&modalityAllows(id)&&
  ($("alternatives").checked||!auxiliary.has(id))&&
  ($("failures").checked||!exceptions.has(id))&&
  ($("retries").checked||!retryKeys.has(id))&&
  (!$("severity").value||$("severity").value===row.tone)&&
  $("media").querySelector(`input[value="${row.medium}"]`).checked;
}
function mainSections(){
 if(currentChapter==="percurso"){
  const layout=journeys[$("route").value==="manual"?"manual":"digital"];
  const rows=layout.map(layer=>layer.split(" ").map(id=>nodes.get(id)).filter(r=>r&&passes(r))).filter(row=>row.length);
  const keys=new Set(rows.flat().map(r=>r.key));
  // Instâncias de uma mesma fila em momentos distintos não são um único passo da execução.
  const links=edges.filter(e=>keys.has(e.from)&&keys.has(e.to)&&
   (e.to!=="gateway-validar"||e.from==="aprovar-sucesso")&&
   !(e.from==="eventos-fila"&&e.to==="aprovar-estado"));
  if(level==="processamento"&&$("failures").checked){
   for(let i=rows.length-1;i>=0;i--){
    const end=rows[i].filter(r=>stops[r.key]).map(r=>haltFor(r,links));
    if(end.length)rows.splice(i+1,0,end);
   }
  }
  return rows.length?[{title:"Percurso principal · caminhos condicionais",rows,links}]:[];
 }
 const chaptersToShow=currentChapter==="todos"?eligibleChapters().map(c=>c[0]):[currentChapter];
 const result=[];
 for(const chapter of chaptersToShow){
  for(const key of groups[chapter]){
   if(currentSection&&currentSection!==key)continue;
   const phase=phases.find(p=>p.key===key);
   const rows=[],links=edges.filter(e=>phaseKey(e.from)===key&&phaseKey(e.to)===key);
   for(const layout of layouts[key]){
    const layer=layout.split(" ").map(id=>nodes.get(`${key}-${id}`)).filter(passes);
    if(!layer.length)continue;
    rows.push(layer);
    if(level==="processamento"&&$("failures").checked){
     const end=layer.filter(r=>stops[r.key]).map(r=>haltFor(r,links));
     if(end.length)rows.push(end);
    }
   }
   if(rows.length)result.push({key,title:phase.name,rows,links,collapsed:collapsed.has(key)});
  }
 }
 return result;
}
function haltFor(row,links){
 const [title,note]=stops[row.key],key="stop-"+row.key;
 links.push({from:row.key,to:key,label:"Se interromper",kind:"conditional"});
 return {...row,key,parent:row.key,title,note};
}
function normativeSections(){
 const result=[];
 for(const [,title,items,dependencies] of official){
  const rows=[];
  const links=dependencies.map(([from,to,label])=>({from,to,label,kind:"conditional"}));
  const ranks=new Map();
  for(const [key,scope,actor,name,pages] of items){
   if(!inRoute(scope)||!modalityAllows(key))continue;
   const rank=Math.max(0,...links.filter(e=>e.to===key&&ranks.has(e.from)).map(e=>ranks.get(e.from)+1));
   ranks.set(key,rank);
   const row=nodes.get(key);
   (rows[rank]??=[]).push({...row,actor,title:name,pages,expected:true});
  }
  if(rows.length)result.push({title,rows,links});
 }
 return result;
}
function topicFor(row){
 if(outgoing&&row.phase.key==="convite"&&$("route").value==="b3")return "b3";
 return row.topic;
}
function normFor(row){
 const reference=b3ByKey.get(row.parent||row.key);
 const topic=normTopic[row.parent||row.key]||topicFor(row);
 if(row.parent||(!reference&&!row.pages&&!normTopic[row.key]))return null;
 return {topic,text:obligations[row.key]||cards[topic].expected,pages:row.expected?row.pages:reference?.[4]||row.pages||cards[topic].page};
}
function evidenceFor(id){
 return productionCases[$("evidence").value]?.points[id];
}
function observed(point){
 if(!point)return "Sem evidência neste recorte";
 const state=point[2]||"registro";
 return `${point[0]} · ${outgoing&&state!==point[1]?state+" · ":""}${point[1]}`;
}
function renderBox(row){
 const point=evidenceFor(row.key),norm=normFor(row);
 const other=productionCases[$("compareCase").value]?.points[row.key];
 const card=document.createElement("div");
 const code=row.parent?"Interrupção":row.expected?"B3 · p. "+row.pages:row.verb;
 card.dataset.medium=row.medium;
 const icon={SQS:"≋",FIX:"↔",SQL:"▤",Rotina:"◷",HTTP:"⇄",Interno:"◇"}[row.medium];
 card.className="map-node "+(row.parent?"halt":row.expected?"expected":row.tone);
 const verdict=row.parent?"Condição":row.expected?"Referência":["aprovar-sucesso","fecho-cedo"].includes(row.key)?"× Sequência em PRD":meaning[row.tone];
 const actor=row.actor||`${row.from} → ${row.to}`;
 const note=row.expected?norm.text:leitura[row.key]||row.note;
 const showNote=row.expected||row.parent||level==="processamento";
 card.innerHTML=`<button class="node-main" data-inspect="${row.key}">
  <span class="node-meta"><span>${icon} ${code}</span><span>${verdict}</span></span>
  <span class="actor">${actor}</span><strong>${row.expected?row.title:tituloSimples[row.key]||row.title}</strong>
  ${row.parent||row.expected?"":`<code>${row.path.replaceAll("/","/<wbr>")}</code>`}
  ${showNote?`<span class="node-note">${note}</span>`:""}
  ${!row.expected&&statusHints[row.key]?`<span class="signal">${statusHints[row.key]}</span>`:""}
  ${$("mode").value==="comparar"&&!row.parent?`<span class="node-norm"><b>REFERÊNCIA B3</b><br>${norm?norm.text:"Etapa técnica sem obrigação específica demonstrada."}</span>`:""}
  ${point&&!row.parent&&!row.expected?`<span class="signal ${point[2]||"registro"}">A · ${observed(point)}</span>`:""}
  ${other&&!row.expected?`<span class="signal ${other[2]||"registro"}">B · ${observed(other)}</span>`:""}
 </button>`;
 if(!row.expected&&!row.parent){
  markProblems(card,row.key);
 const jumps=edges.filter(e=>e.from===row.key&&phaseKey(e.to)!==row.phase.key&&targetAllowed(e.to)&&
   (currentChapter!=="percurso"||!visibleNodes.has(e.to)));
  for(const jump of jumps){
  const title=nodes.get(jump.to)?.title||catalog.find(c=>c[0]===chapterFor(jump.to))[1];
   card.insertAdjacentHTML("beforeend",`<button class="portal" data-goto="${jump.to}">↗ ${jump.label} · ${title}</button>`);
  }
 }
 return card;
}
function targetAllowed(id){
 const row=nodes.get(id);
 if(row)return passes(row);
 return eligibleChapters().some(c=>c[0]===chapterFor(id))&&modalityAllows(id)&&
  (phaseKey(id)!=="rv"||inRoute("rv"))&&(phaseKey(id)!=="fundos"||inRoute("fundos"))&&
  (!["trava","acatar","conciliar"].includes(phaseKey(id))||inRoute("rf"));
}
function redraw(focus="",direction=0){
 closeInspector(false);
 const expected=$("mode").value==="b3";
 const sections=expected?normativeSections():mainSections();
 currentLinks=expected?sections.flatMap(s=>s.links):[...edges,...sections.flatMap(s=>s.links.filter(e=>e.to.startsWith("stop-")))];
 visibleNodes=new Map(sections.filter(s=>!s.collapsed).flatMap(s=>s.rows.flat()).map(r=>[r.key,r]));
 const count=[...visibleNodes.values()].filter(r=>!r.parent).length;
 $("mapCount").textContent=count?`${count} ${expected?"referências":"comunicações"} · ${sections.length} bloco${sections.length===1?"":"s"}`:"Nenhum item neste recorte";
 $("mapHelp").textContent=expected?
  "Roteiro 1.6 · os ramos representam comunicações da B3, não o desenho interno da Toro. Uma obrigação não comprova execução.":
  currentChapter==="percurso"&&!outgoing?"Seleção de caminhos entre capítulos. Ramos sem ligação são independentes. A fila do GiM aparece na comunicação da 0004 como exemplo, não como destino exclusivo. Para todos os elos, escolha Todos os capítulos.":
  "Somente as setas indicam relações. Sem seta, não há sequência afirmada. Os atalhos ↗ levam a outras fases. Selecione uma caixa para ver código, orientação e evidências.";
 canvas.draw(sections,renderBox,level==="processamento"||$("mode").value==="comparar");
 if(!sections.length){
  $("stage").innerHTML='<div class="section-band">Nenhum elo. Restaure os filtros.</div>';
 }
 if(sections.length&&!count)$("mapCount").textContent="Fases recolhidas · clique em + para abrir";
 if(focus&&visibleNodes.has(focus)){
  inspectBox(focus,focus===problemFocus?"prd":"como");
  problemFocus="";
  canvas.focus(focus,direction<0);
  if(direction&&canvas.motion()==="smooth"){
   $("stage").animate([{translate:`0 ${direction*100}px`,opacity:.4},{translate:"0 0",opacity:1}],
    {duration:480,easing:"ease-out"});
  }
 }
}
function resetLayers(){
 $("modality").value=$("severity").value="";
 $("layers").querySelectorAll("input").forEach(el=>el.checked=true);
}
async function showMap(id="",chapter=currentChapter,section=""){
 const ticket=++requestVersion;
 syncFilters();
 $("mapSearch").value="";
 $("mapMatches").replaceChildren();
 searchVersion++;
 const expected=$("mode").value==="b3";
 const available=eligibleChapters();
 if(id)chapter=chapterFor(id);
 const direction=id&&chapter!==currentChapter?
  Math.sign(catalog.findIndex(c=>c[0]===chapter)-catalog.findIndex(c=>c[0]===currentChapter)):0;
 if(id)collapsed.delete(phaseKey(id));
 if(!["todos","percurso"].includes(chapter)&&!available.some(c=>c[0]===chapter))chapter=available[0][0];
 currentChapter=chapter;
 options($("chapter"),[["percurso","Percurso principal"],...available,["todos","Todos os capítulos"]],chapter);
 $("chapter").disabled=expected;
 $("section").disabled=expected||chapter==="percurso";
 for(const control of $("layers").querySelectorAll("input,#severity"))control.disabled=expected;
 $("mapCount").textContent="Abrindo comunicações…";
 try{
  const ids=expected||["todos","percurso"].includes(chapter)?available.map(c=>c[0]):[chapter];
  await readChapters(ids);
  if(ticket!==requestVersion)return;
  const sections=ids.flatMap(k=>groups[k]).map(key=>phases.find(p=>p.key===key)).filter(p=>inRoute(p.scope));
  options($("section"),[["","Todas as fases"],...sections.map(p=>[p.key,p.name])],section);
  currentSection=$("section").value;
  $("switchPage").href+=`&parte=${ids[0]}`;
  const i=available.findIndex(c=>c[0]===chapter);
  $("mapPager").innerHTML=expected||i<0?"":[available[i-1],available[i+1]].map((c,j)=>
   c?`<button data-next="${c[0]}">${j?"":"← "}${c[1]}${j?" →":""}</button>`:"").join("");
  redraw(id,direction);
 }catch(error){
  if(ticket!==requestVersion)return;
  closeInspector(false);
  $("stage").replaceChildren();
  $("mini").replaceChildren();
  $("mapCount").textContent="Não conseguimos abrir o desenho. Confira os arquivos da pasta dados.";
  console.error(error);
 }
}
function setLevel(value,id="",chapter=currentChapter){
 level=value;
 for(const button of $("levels").querySelectorAll("button"))button.setAttribute("aria-pressed",String(button.dataset.level===level));
 $("overview").hidden=level!=="jornada";
 $("explorer").hidden=level==="jornada";
 if(level==="jornada"){
  requestVersion++;
  filter();
  return;
 }
 return showMap(id,chapter,id?"":currentSection);
}
function goTo(id,reload=false){
 if(!chapterFor(id))return;
 if(!reload&&level!=="jornada"&&visibleNodes.has(id)&&$("mode").value!=="b3"){
  activate(id);
  scrollToMap();
  return;
 }
 resetLayers();
 const key=phaseKey(id);
 if(outgoing){
  const scope=scopeByPhase[key];
  if(!inRoute(scope))$(branches.includes(scope)?"product":"route").value=branches.includes(scope)?scope:"both";
 }else if(["importar","manual"].includes(key))$("route").value="manual";
 else if(key==="cedente")$("route").value="origem";
 else if(["abrir","autorizar","desistir"].includes(key))$("route").value="destino";
 else if($("route").value==="manual"&&!["open","concluir","apoio"].includes(key))$("route").value="both";
 const product=outgoing?null:{rv:"rv",depositaria:"rv",fundos:"fundos",trava:"rf",acatar:"rf",conciliar:"rf",corrigir:"rf",open:"rf",apoio:"rf"}[key];
 if(product&&$("product").value&&product!==$("product").value)$("product").value="";
 normalMode();
 setLevel(level==="jornada"?"arquitetura":level,id);
 scrollToMap();
}
function scrollToMap(){
 if($("full").getAttribute("aria-pressed")!=="true")
  $("explorer").scrollIntoView({block:"start",behavior:canvas.motion()});
}

function closeInspector(restore=true){
 $("inspector").hidden=true;
 $("stage").querySelectorAll(".chosen,.faded,.hot").forEach(el=>el.classList.remove("chosen","faded","hot"));
 if(restore&&chosen)$("box-"+chosen)?.querySelector("button").focus({preventScroll:true});
 chosen="";
}
function highlight(){
 const focus=$("follow").getAttribute("aria-pressed")==="true";
 const path=new Set([chosen]);
 // Só realça relações que existem no recorte, sem inferir atalhos entre caixas ocultas.
 const links=Array.from($("stage").querySelectorAll(".connection"),el=>el.dataset);
 for(const [a,b] of [["from","to"],["to","from"]]){
  const seen=new Set([chosen]);
  for(const key of seen)for(const edge of links){
   if(edge[a]===key){seen.add(edge[b]);path.add(edge[b])}
  }
 }
 for(const key of visibleNodes.keys()){
  const box=$("box-"+key);
  box.classList.toggle("chosen",key===chosen);
  box.classList.toggle("faded",focus&&!path.has(key));
 }
 for(const line of $("stage").querySelectorAll(".connection")){
  const related=path.has(line.dataset.from)&&path.has(line.dataset.to);
  line.classList.toggle("hot",focus&&related);
  line.classList.toggle("faded",focus&&!related);
 }
}
function relations(id,direction){
 const buttons=currentLinks.filter(e=>e[direction]===id).map(edge=>{
  const key=direction==="from"?edge.to:edge.from;
  const row=visibleNodes.get(key)||nodes.get(key);
  if(!visibleNodes.has(key)&&($("mode").value==="b3"||!targetAllowed(key)))return "";
  const label=row?.title||catalog.find(c=>c[0]===chapterFor(key))[1];
  return `<button data-goto="${key}">${edge.label?edge.label+" · ":""}${label} ↗</button>`;
 }).join("");
 return buttons?`<h3>${direction==="from"?"Possíveis próximos passos":"De onde pode vir"}</h3><div class="relations">${buttons}</div>`:"";
}
function inspectBox(key,tab="como"){
 const row=visibleNodes.get(key);
 if(!row)return;
 const id=row.parent||row.key,source=nodes.get(id);
 const norm=normFor(row.expected?row:source),topic=cards[topicFor(source)];
 const point=evidenceFor(id);
 if(row.expected&&tab==="como")tab="regra";
 chosen=key;
 $("inspector").hidden=false;
 const tabs={como:"Fluxo",regra:"Regra B3",codigo:"Código",prd:"Produção",diagnostico:"Diagnóstico"};
 const copy={
  como:`<p>${leitura[key]||row.note}</p><h3>Contexto</h3><p>${source.phase.context}</p>
   ${relations(key,"to")}${relations(key,"from")}
   ${stops[id]?`<h3>${stops[id][0]}</h3><p>${stops[id][1]}</p>`:""}
   <p>As opções dependem das condições do pedido. Elas não representam uma sequência obrigatória.</p>`,
  regra:norm?`<h3>${cards[norm.topic].title}</h3><p>${norm.text}</p>
   <p>${link(roteiro+"#p-"+parseInt(norm.pages),"Roteiro 1.6 · p. "+norm.pages)}</p>
   <p><a href="b3.html#${norm.topic}">Confrontar regra e implementação →</a></p>
   <div class="sources">${cards[norm.topic].source}</div>`:
   `<p>Não associamos uma obrigação específica da B3 a esta etapa. O contrato interno não é uma regra oficial.</p>
    <a href="guia.html#basis">Consultar as fontes →</a>`,
  codigo:`<h3>${source.title}</h3><p>${source.from} → ${source.to}</p><code>${source.verb} ${source.path}</code>
   ${source.verb==="SQS"&&dlqs.has(source.path)?`<h3>Fila de erro</h3><code>${dlqs.get(source.path)}</code>`:""}
   <p>${source.note}</p><div class="sources">${source.source||source.phase.source}</div>`,
  prd:`<h3>${$("evidence").value?productionCases[$("evidence").value].name:"Evidências disponíveis"}</h3>
   ${problemPanel(id)}
   ${point?`<p>${observed(point)}</p>`:""}
   ${Object.entries(productionCases).filter(([,c])=>c.points[id]).map(([caseId,c])=>
    `<p><button data-case="${caseId}">${c.name} · ${observed(c.points[id])}</button></p>`).join("")||
    "<p>Não há linha do tempo individual para esta comunicação nos recortes disponíveis. Isso não comprova falha.</p>"}
   <a href="producao.html">Entender os recortes e os limites →</a>`,
  diagnostico:`<h3>${source.question}</h3><p><b>Onde acompanhar</b><br>${source.where}</p>
   ${diagnosisText(source)}<a href="diagnostico.html#${topic.id}">Diagnóstico da fase →</a>
   ${outgoing&&source.phase.key==="convite"&&$("route").value==="both"?'<p><a href="diagnostico.html#b3">Início na Área do Investidor →</a></p>':""}`
 };
 const earlySuccess=id==="aprovar-sucesso";
 const verdict=earlySuccess||id==="fecho-cedo"?"× Conclusão antecipada · observada em produção":
  source.tone==="no"?"× Divergência na implementação analisada":
  source.tone==="local"?"○ Etapa interna da Toro":meaning[source.tone];
 $("panelBody").innerHTML=`<h2>${row.expected?row.title:tituloSimples[key]||row.title}</h2><div class="tag verdict ${source.tone}">${verdict}</div>
  ${earlySuccess?`<p>Em duas entradas de Fundos, nós enviamos a 0004 antes de validar os itens. A sessão FIX local aceitou o envio, mas isso não comprova que a B3 aceitou a conclusão.</p>`:""}
  <p>${row.actor||`${source.from} → ${source.to}`}</p>
  <div class="map-tabs">${Object.entries(tabs).map(([t,label])=>`<button data-panel="${t}" aria-pressed="${tab===t}">${label}</button>`).join("")}</div>
  ${copy[tab]}<div class="sources">${id}</div>
  <p><a href="fluxo.html?parte=${source.chapter}&origem=${$("route").value}&produto=${$("product").value}&elo=${id}">Abrir comunicação completa ↗</a></p>
  <p><button data-goto="${id}" data-isolate="true">Isolar esta fase</button></p>`;
 $("inspector").scrollTop=0;
 highlight();
}
function activate(key){
 if(!visibleNodes.has(key)){goTo(key);return}
 inspectBox(key);
 canvas.focus(key);
 $("closePanel").focus({preventScroll:true});
}
function caseSummary(){
 const sample=productionCases[$("evidence").value],other=productionCases[$("compareCase").value];
 if(!sample){$("caseSummary").replaceChildren();return}
 const keys=[...new Set([...Object.keys(sample.points),...Object.keys(other?.points||{})])];
 const firstDifference=other&&keys.find(key=>{
  const a=sample.points[key],b=other.points[key];
  return !a||!b||(a[2]||"registro")!==(b[2]||"registro");
 });
 const rows=keys.map(key=>{
  const first=sample.points[key],second=other?.points[key];
  return `<div class="case-row"><button data-goto="${key}">${nodes.get(key)?.title||key} ↗</button>
    <span>A · ${observed(first)}</span>${other?`<span>B · ${observed(second)}</span>`:""}</div>`;
 });
 $("caseSummary").innerHTML=`<b>A · ${sample.name}${other?" / B · "+other.name:""}</b>
  <p>Horários de Brasília. Cada linha corresponde a uma etapa. A ausência de registro não significa falha. O aceite da sessão FIX local não comprova aceite da B3.</p>
  ${other?`<p>${firstDifference?`Primeira diferença de cobertura ou estado na ordem exibida: <b>${nodes.get(firstDifference)?.title||firstDifference}</b>. Não é uma causa comprovada.`:"As etapas registradas e os tipos de sinal coincidem. Compare os horários."}</p>`:""}
  ${rows.join("")}`;
}
function setCase(id){
 importError.textContent="";
 const sample=productionCases[id];
 $("evidence").value=id;
 options($("compareCase"),[["","Comparar com…"],...Object.entries(productionCases).filter(([k])=>k!==id).map(([k,c])=>[k,c.name])],"");
 $("compareCase").hidden=!sample;
 caseSummary();
 if(!sample){redraw();return}
 if(id==="plano"||id==="entrega"){$("product").value="fundos";$("route").value="both"}
 if(id==="rfA"||id==="rfB"){$("product").value="rf";$("route").value="both"}
 goTo(sample.start,true);
 const request=requestVersion;
 readChapters([...new Set(Object.keys(sample.points).map(chapterFor))]).then(()=>{
  if(request===requestVersion)caseSummary();
 }).catch(()=>{$("mapCount").textContent="Algumas referências do caso não puderam ser abertas."});
}
const importError=document.createElement("div");
importError.setAttribute("role","alert");
$("caseSummary").before(importError);
options($("evidence"),[["","Sem sobreposição de produção"],...Object.entries(productionCases).map(([k,c])=>[k,c.name])],"");
$("evidence").onchange=()=>setCase($("evidence").value);
$("compareCase").onchange=async()=>{
 const sample=productionCases[$("compareCase").value];
 if(sample)await readChapters([...new Set(Object.keys(sample.points).map(chapterFor))]);
 caseSummary();redraw();
};
$("loadCase").onclick=()=>$("caseFile").click();
$("caseFile").onchange=async()=>{
 const file=$("caseFile").files[0];
 if(!file)return;
 $("caseFile").value="";
 try{
  if(file.size>50000)throw Error();
  const records=JSON.parse(await file.text());
  if(!Array.isArray(records)||!records.length)throw Error();
  await readChapters(catalog.map(c=>c[0]));
  if(records.length>nodes.size)throw Error();
  const points=Object.create(null);
  for(const item of records){
   if(!nodes.has(item.elo)||points[item.elo]||Object.keys(item).length!==3||
    typeof item.hora!=="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(item.hora)||
    !["registro","alerta","falha"].includes(item.estado))throw Error();
   points[item.elo]=[item.hora,item.estado,item.estado];
  }
  const key=productionCases.localA?"localB":"localA";
  const name=key==="localA"?"Arquivo local A":"Arquivo local B";
  productionCases[key]={name,start:records[0].elo,points};
  if(![...$("evidence").options].some(o=>o.value===key))$("evidence").add(new Option(name,key));
  setCase(key);
 }catch{
  importError.textContent=`Arquivo inválido. Exemplo: [{"elo":"${outgoing?"pedido-api":"abrir-pedido"}","hora":"08:30:00","estado":"registro"}]. Use apenas IDs do diagrama, sem dados pessoais.`;
 }
};
function normalMode(){
 $("mode").value="codigo";
 $("mode").disabled=$("route").value==="manual";
}
// Captura antes da seleção: um clique em outra caixa abre seus detalhes sem fechá-los em seguida.
document.addEventListener("click",event=>{
 if(chosen&&!$("inspector").contains(event.target))closeInspector(false);
},true);
$("workspace").addEventListener("click",event=>{
 const connector=event.target.closest(".connection");
 if(connector){activate(connector.dataset.to);return}
 const button=event.target.closest("button");
 if(!button)return;
 const d=button.dataset;
 if(d.collapse){
  const top=button.getBoundingClientRect().top;
  const key=d.collapse;
  if(collapsed.has(key))collapsed.delete(key);else collapsed.add(key);
  const left=$("viewport").scrollLeft;
  redraw();
  const next=$("band-"+key);
  $("viewport").scrollTo(left,next.getBoundingClientRect().top-top);
  next.focus({preventScroll:true});
 }
 if(d.level){
  if(d.level==="jornada")canvas.exitFull();
  const focus=d.level!=="jornada"&&level!=="jornada"&&chosen&&!chosen.startsWith("stop-")?chosen:"";
  if(focus)setLevel(d.level,focus);
  else setLevel(d.level);
 }
 if(d.open)goTo(journeyTargets[d.open]);
 if(d.issue){inspectBox(d.issue,"prd");canvas.focus(d.issue);$("closePanel").focus({preventScroll:true})}
 if(d.inspect)activate(d.inspect);
 if(d.isolate){normalMode();showMap(d.goto,chapterFor(d.goto),phaseKey(d.goto))}
 else if(d.goto)activate(d.goto);
 if(d.panel){
  inspectBox(chosen,d.panel);
  $("panelBody").querySelector(`[data-panel="${d.panel}"]`).focus({preventScroll:true});
 }
 if(d.case)setCase(d.case);
 if(d.next){showMap("",d.next);scrollToMap()}
});
$("closePanel").onclick=()=>closeInspector();
$("follow").onclick=()=>{
 $("follow").setAttribute("aria-pressed",String($("follow").getAttribute("aria-pressed")!=="true"));
 highlight();
};
$("settings").onclick=()=>{
 $("layers").hidden=!$("layers").hidden;
 $("settings").setAttribute("aria-expanded",String(!$("layers").hidden));
};
$("layers").onchange=()=>showMap("",currentChapter,currentSection);
$("clearMap").onclick=()=>{collapsed.clear();resetLayers();showMap("",currentChapter,currentSection)};
$("chapter").onchange=()=>showMap("",$("chapter").value);
$("section").onchange=()=>showMap("",currentChapter,$("section").value);
$("mode").onchange=()=>showMap("",currentChapter,currentSection);
$("route").onchange=()=>{
 $("product").value="";normalMode();currentSection="";
 currentChapter=$("route").value==="manual"?"manual":"inicio";
 setLevel(level);
};
$("product").onchange=()=>{
 currentChapter=productChapters[$("product").value]||"inicio";
 currentSection="";setLevel(level);
};
$("mapSearch").oninput=async()=>{
 const version=++searchVersion;
 const text=fold($("mapSearch").value.trim());
 if(!text){$("mapMatches").replaceChildren();return}
 try{
  await readChapters(eligibleChapters().map(c=>c[0]));
  if(version!==searchVersion)return;
  const found=[...nodes.values()].filter(r=>(outgoing?passes(r):inRoute(r.phase.scope))&&matchesRow(r.phase,r,text));
  $("mapMatches").innerHTML=found.map(r=>`<button data-search-id="${r.key}">${r.title} · ${r.verb} ↗</button>`).join("")||"Nenhum resultado nesta jornada.";
 }catch{$("mapMatches").textContent="Não foi possível carregar todos os capítulos."}
};
$("mapMatches").onclick=e=>{
 if(e.target.dataset.searchId)goTo(e.target.dataset.searchId);
};
document.addEventListener("keydown",e=>{
 if(e.key!=="Escape")return;
 if(document.querySelector(".map-shell.maximized"))canvas.exitFull();
 else if(chosen)closeInspector();
});
normalMode();
const initial=params.get("elo")||journeyTargets[params.get("topico")];
if(problemas.some(p=>p.id===params.get("problema")&&p.links.some(([a,k])=>a===area&&k===initial))){
 problemFocus=initial;
 $("issueLayer").checked=true;
}
if(outgoing&&["b3","destino"].includes(params.get("topico")))$("route").value=params.get("topico");
if(Object.hasOwn(productionCases,params.get("caso")))setCase(params.get("caso"));
else if(typeof initial==="string"&&chapterFor(initial))goTo(initial);
else if(params.has("parte"))setLevel("arquitetura","",params.get("parte"));
