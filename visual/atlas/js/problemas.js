"use strict";
const scopeName={entrada:"Entrada",saida:"Saída"};
const situations=["Em investigação","Divergência comprovada","Aguardando validação operacional",
 "Correção implementada","Em monitoramento","Resolvido","Comportamento legítimo confirmado"];
function buildProblems(base,updates){
 const index=new Map();
 for(const item of base){
  if(index.has(item.id))throw Error("ID repetido: "+item.id);
  index.set(item.id,{...item,history:[{...item,date:item.date||"2026-12-30"}]});
 }
 for(const update of updates){
  const p=index.get(update.id);
  if(!p||!update.date||!update.source||!update.evidence||update.date<p.history.at(-1).date)
   throw Error("Histórico inválido: "+update.id);
  p.history.push({...update,status:update.status||p.status});
  if(update.status)p.status=update.status;
 }
 return [...index.values()];
}
const problemas=buildProblems(levantamentoInicial,revisoes);
const problemScope=p=>p.scope||scopeName[p.links[0][0]];
const linkType=(p,l)=>l[3]||(problemScope(p)==="Compartilhado"?"infraestrutura comum":"evidência");
const isClosed=p=>["Resolvido","Comportamento legítimo confirmado"].includes(p.status);
const porElo=(area,id,list=problemas,product="")=>list.filter(p=>!isClosed(p)&&matchesProduct(p,area,product)&&p.links.some(l=>
 l[0]===area&&l[1]===id&&["evidência","infraestrutura comum"].includes(linkType(p,l))));
function matchesProduct(p,area,product){
 if(!product||p.product==="Multicategoria"||p.product==="Não identificado")return true;
 const selected={rv:"RV",rf:"RF",fundos:"Fundos"}[product];
 return p.contexts?p.contexts.some(c=>c.scope===scopeName[area]&&c.product===selected):fieldValues(p,"product").includes(selected);
}
const severityOrder=["Crítica","Alta","Média","Baixa","A confirmar"];
const fields={severity:"Criticidade",scope:"Jornada",product:"Produto",apps:"Aplicação",status:"Situação",recovery:"Recuperação"};
function fieldValues(p,key){
 if(key==="scope")return problemScope(p)==="Ambas"?["Ambas","Entrada","Saída"]:[problemScope(p)];
 if(key==="product")return p.product.split(" e ");
 return [p[key]].flat();
}
function filterProblems(list,query,filters){
 const words=fold(query.trim()).split(/\s+/);
 return list.filter(p=>{
  if(!Object.entries(filters).every(([key,value])=>!value||fieldValues(p,key).includes(value)))return false;
  // Jornada, produto e aplicação precisam coexistir no mesmo recorte.
  if(p.contexts){
   const matching=p.contexts.filter(c=>(!filters.product||c.product===filters.product)&&(!filters.apps||c.apps.includes(filters.apps)));
   const scopes=filters.scope==="Ambas"?["Entrada","Saída"]:[filters.scope];
   if(!scopes.every(scope=>matching.some(c=>!scope||c.scope===scope)))return false;
  }
  const text=fold([problemScope(p),...Object.values(p).flat(2),...p.history.flatMap(h=>Object.values(h))].join(" "));
  return words.every(word=>text.includes(word));
 }).sort((a,b)=>severityOrder.indexOf(a.severity)-severityOrder.indexOf(b.severity));
}
function problemUrl(problem,[journey,id]){
 return `../${journey}/index.html?elo=${id}&problema=${problem.id}`;
}
function problemPanel(id){
 return problemas.filter(p=>matchesProduct(p,area,$("product").value)&&p.links.some(([a,k])=>a===area&&k===id))
 .sort((a,b)=>Number(b.id===params.get("problema"))-Number(a.id===params.get("problema")))
 .map(p=>`<section class="issue-note">
  <small>${p.id} · ${linkType(p,p.links.find(([a,k])=>a===area&&k===id))} · ${p.severity}</small><h3>${p.title}</h3>
  <p><b>${p.status}</b> · ${p.history.at(-1).date.split("-").reverse().join("/")}</p><p>${p.history.at(-1).evidence}</p>
  <p>${p.limit}</p><a href="../problemas/index.html#${p.id}">Ver ficha ${p.id} ↗</a>
 </section>`).join("");
}
