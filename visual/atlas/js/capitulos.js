"use strict";
const chapters={};
const pending=new Map();
// Aceitamos só nomes do catálogo local. Scripts clássicos também funcionam por file://.
function loadChapter(id){
 if(!catalog.some(([key])=>key===id))throw Error("Capítulo desconhecido");
 if(!pending.has(id)){
  pending.set(id,new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   script.src=`dados/${id}.js`;
   script.onload=()=>chapters[id]?resolve():reject(new Error(id));
   script.onerror=()=>reject(new Error(id));
   document.head.appendChild(script);
  }).catch(error=>{pending.delete(id);throw error}));
 }
 return pending.get(id);
}
function matchesRow(p,r,search){
 return fold([p.name,r.key,r.title,r.source||p.source,r.from,r.to,r.verb,r.path,r.note,r.where,
  r.question,r.analysis,r.medium,r.verb==="SQS"?dlqs.get(r.path):""].join(" ")).includes(search);
}
function diagnosisText(row){
 return row.analysis.split("\n").map(line=>{
  const status=/^(ACCEPTED|UNAVAILABLE|FAILED): (.+)$/.exec(line);
  return status?`<p class="outcome"><code>${status[1]}</code><span>${status[2]}</span></p>`:`<p>${line}</p>`;
 }).join("");
}
