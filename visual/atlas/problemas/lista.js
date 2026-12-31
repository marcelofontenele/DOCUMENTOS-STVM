"use strict";
function historyBlock(p){
 const items=p.history.map((h,i)=>`<p><code>${h.date.split("-").reverse().join("/")}</code>
  <b>${h.status}</b> · ${h.source}<br>${i?h.evidence:"Levantamento inicial descrito na ficha."}
  ${h.cause?`<br>Causa: ${h.cause}`:""}${h.fix?`<br>Correção: ${h.fix}`:""}
  ${h.tow?` · ${h.tow}`:""}${i&&h.test?`<br>Regressão: ${h.test}`:""}</p>`).join("");
 return `<div class="timeline"><b>Histórico · ${p.history.length} ${p.history.length===1?"registro":"registros"}</b>${items}</div>`;
}
function ficha(p){
 const links=p.links.map(l=>`<a href="${problemUrl(p,l)}"><b>${scopeName[l[0]]} · ${linkType(p,l)}</b>${l[2]} ↗</a>`).join("");
 const coverage=p.contexts?p.contexts.map(c=>`${c.scope}: ${c.product}`).join(" · "):`${problemScope(p)} · ${p.product}`;
 return `<details id="${p.id}">
  <summary><span class="mono">${p.id}</span><span>${explicacoes[p.id]?.[0]||p.title}<small>${coverage} · ${p.status}</small></span>
   <span class="tag priority-${severityOrder.indexOf(p.severity)}">${p.severity}</span></summary>
  <div class="inside">
   <div class="label">${p.status} · ${p.apps.join(" / ")}</div>
   ${leituraProblema(p)}
   ${links?`<div class="index">${links}</div>`:"<p>Sem elo confirmado. O problema permanece apenas no catálogo.</p>"}
   ${explicacoes[p.id]?`<details class="technical"><summary>Ver evidências técnicas e histórico</summary><div class="inside"><b>${p.title}</b>`:""}
   <h3>${p.impact}</h3>
   <p>${p.evidence}</p>${p.detail?`<p>${p.detail}</p>`:""}
   <div class="clue">${p.limit}</div>
   <div class="cols">
    <div><h3>Investigar · ${p.owner}</h3><p>${p.next}</p></div>
    <div><h3>Antes de repetir</h3><p>${p.retry}</p></div>
    <div><h3>Teste sugerido</h3><p>${p.test}</p></div>
   </div>
   <div class="sources">Recuperação · ${p.recovery} · Fonte inicial: ${p.source}</div>
   ${historyBlock(p)}
   ${explicacoes[p.id]?"</div></details>":""}
  </div></details>`;
}
for(const [key,label] of Object.entries(fields)){
 const options=[...new Set(problemas.flatMap(p=>fieldValues(p,key)))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
 const field=document.createElement("label");
 field.textContent=label;
 const select=document.createElement("select");
 select.id="filter-"+key;
 select.add(new Option("Todos",""));
 for(const value of options)select.add(new Option(value,value));
 field.append(select);
 $("facets").append(field);
}
function render(){
 const filters=Object.fromEntries(Object.keys(fields).map(k=>[k,$("filter-"+k).value]));
 const found=filterProblems(problemas,$("query").value,filters);
 $("matches").textContent=`${found.length} de ${problemas.length} problemas`;
 $("issues").innerHTML=found.map(ficha).join("")||'<p class="sheet">Nenhum problema neste recorte. Limpe os filtros para rever o catálogo.</p>';
}
$("issueFilters").oninput=render;
$("issueFilters").onsubmit=e=>e.preventDefault();
$("issueFilters").onreset=()=>setTimeout(render);
render();
function openProblem(){
 const id=location.hash.slice(1);
 if(!problemas.some(p=>p.id===id))return;
 if(!$(id)){
  $("query").value="";
  for(const el of $("facets").querySelectorAll("select"))el.value="";
  render();
 }
 $(id).open=true;
 $(id).querySelector("summary").focus({preventScroll:true});
 $(id).scrollIntoView();
}
addEventListener("hashchange",openProblem);
openProblem();
