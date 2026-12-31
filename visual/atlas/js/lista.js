"use strict";
const rules=document.body.dataset.page==="b3";
function list(){
 const query=fold($("find").value.trim());
 const ids=(rules?[...issues,...order.filter(id=>!issues.includes(id))]:order)
  .filter(id=>{
   const c=cards[id];
   return fold([orientacoes[id],c.title,c.actor,c.short,c.symptom,c.test,c.evidence,c.actual,c.source,c.verdict,c.expected,c.check].join(" ")).includes(query);
  });
 $("count").textContent=ids.length===1?"1 tópico":`${ids.length} tópicos`;
 $("results").innerHTML=ids.map((id,i)=>{
  const c=cards[id];
  return `<details id="topic-${id}" ${i===0?"open":""}><summary>${rules?badge(c.verdict):""}${!rules&&c.symptom?c.symptom:c.title} · ${c.actor}</summary><div class="inside">${body(c)}<div class="sources">${c.short}</div></div></details>`;
 }).join("")||"<p>Nenhum tópico encontrado. Tente um código ou produto.</p>";
 $("expand").disabled=!ids.length;
 if(query)$("results").querySelector(".technical")?.setAttribute("open","");
 syncExpand();
}
function syncExpand(){
 $("expand").textContent=$("results").querySelector("details:not([open])")?"Expandir tudo":"Recolher tudo";
}
$("find").oninput=list;
$("expand").onclick=()=>{
 const open=!!$("results").querySelector("details:not([open])");
 $("results").querySelectorAll("details").forEach(d=>d.open=open);
 syncExpand();
};
$("results").addEventListener("toggle",syncExpand,true);
function openTopic(){
 $("find").value="";
 list();
 const selected=$("topic-"+location.hash.slice(1));
 if(selected){
  for(const item of $("results").children)item.open=item===selected;
  selected.scrollIntoView({block:"start"});
 }
}
addEventListener("hashchange",openTopic);
openTopic();
