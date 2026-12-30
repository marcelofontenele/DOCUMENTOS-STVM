const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

module.exports=entry=>{
 const ctx=vm.createContext({});
 const run=text=>vm.runInContext(text,ctx);
 const load=name=>run(fs.readFileSync(path.join(__dirname,name+".js"),"utf8"));
 for(const name of ["contratos","topicos","relacoes","referencias"])load("saida/dados/"+name);
 load("js/capitulos");
 for(const [name] of run("catalog"))load("saida/dados/"+name);
 const d=run(`catalog.forEach(([id])=>chapters[id]());
 ({cards,phases,edges,groups,layouts,journeyTargets,journeys,official,productionCases,overviewLayout,overviewLinks,stops})`);
 const rows=new Map(),notes=new Set();
 for(const p of d.phases){
  assert(d.cards[p.id]&&p.scope,p.key);
  assert.equal(Object.values(d.groups).flat().filter(k=>k===p.key).length,1);
  assert.deepEqual(Array.from(p.rows,r=>r.key).sort(),d.layouts[p.key].join(" ").split(" ").map(code=>p.key+"-"+code).sort());
  for(const r of p.rows){
   assert(!entry.has(r.key)&&!rows.has(r.key)&&!notes.has(r.analysis),r.key);
   assert(r.where&&r.question.endsWith("?")&&r.note&&r.path&&r.analysis.length>40&&/:\d+/.test(r.source),r.key);
   if(r.tone==="yes"||r.tone==="no")assert(r.pages,r.key);
   rows.set(r.key,r);notes.add(r.analysis);
  }
 }
 const known=id=>assert(rows.has(id),id);
 for(const {from,to,label} of d.edges){known(from);known(to);assert(from!==to&&label)}
 for(const key of rows.keys())assert(d.edges.some(e=>e.from===key||e.to===key),key);
 for(const [id,card] of Object.entries(d.cards)){
  known(d.journeyTargets[id]);
  assert(card.symptom&&card.test&&card.check&&card.expected&&card.actual,id);
  if(card.caseId)assert(d.productionCases[card.caseId],id);
 }
 for(const row of rows.values())assert(d.cards[row.topic],row.key);
 assert.equal(new Set(d.edges.map(e=>e.from+">"+e.to)).size,d.edges.length);
 for(const id of Object.keys(d.stops))known(id);
 for(const id of d.overviewLinks.flat())assert(d.overviewLayout[id]&&d.cards[id],id);
 d.journeys.digital.join(" ").split(" ").forEach(known);
 for(const [, ,items,links] of d.official){
  items.forEach(([id])=>known(id));
  for(const [a,b] of links)for(const id of [a,b])assert(items.some(([k])=>id===k),id);
 }
 assert.equal(rows.get("pedido-api").path,"/stvm/orquestrador/api/v1/custody/portability/outgoing");
 for(const sample of Object.values(d.productionCases)){
  assert.equal(sample.direction,"saida");
  assert(sample.points[sample.start]&&sample.proof);
  Object.keys(sample.points).forEach(known);
  const times=Object.values(sample.points).map(([time])=>time);
  assert.deepEqual(times,[...times].sort());
 }
 assert.match(d.productionCases.fundo.points["notificar-post"][1],/REJECTED/);
 assert(d.productionCases.fundo.points["fecho-cedo"][0]<d.productionCases.fundo.points["cotas-post"][0]);
 assert(!d.productionCases.balcao.points["fecho-cedo"]);
 assert(!d.edges.some(e=>e.from==="registro-bloqueio"&&e.to==="decisao-block"));
 for(const id of ["balcao","fundo","listado"]){
  const points=d.productionCases[id].points;
  for(const key of ["responder-processo","responder-sucesso"]){
   assert.equal(rows.get(key).verb,"FIX");
   assert.match(points[key][1],/envio FIX|FIX de saída/);
  }
  for(const [key,[,text]] of Object.entries(points))if(rows.get(key).verb==="SQS")assert(!/FIX/.test(text));
 }
 assert.equal(d.productionCases.balcao.points["responder-sucesso"][0],"29/12 16:16:48");
 assert(!d.productionCases.balcao.points["nome-sucesso"]);
 assert.match(d.productionCases.fundo.points["fecho-cedo"][1],/SQS/);
 assert(!d.edges.some(e=>e.from==="pedido-local"&&e.to==="pedido-b3"));
 assert.match(rows.get("registro-gravar").note,/sem repetir/);
 assert.match(rows.get("cliente-persistir").note,/Cancelada \(8\)/);
 assert.equal(rows.get("cliente-aceitar").verb,"PATCH");
 assert.equal(rows.get("convite-web").path,"/webhook/api/request-authorizations/v2/investors");
 assert(!d.edges.some(e=>e.from==="cliente-negar"&&e.to==="mensagem-fix"));
 assert.match(rows.get("bolsa-callback").note,/aprovado vira TRANSFERRED/);
 assert(!d.edges.some(e=>e.from.startsWith("bolsa-")&&e.to==="deposito-ordem"));
 assert.match(rows.get("deposito-debito").path,/DEBIT/);
 assert.match(rows.get("balcao-conta").note,/B3_NOTIFICATION.*BROKERAGES.*DESTINATION_ACCOUNT/);
 assert.match(rows.get("liberar-cancelar").path,/cancellations$/);
 assert.match(rows.get("rtm-detalhe").note,/TRANSFERENCIA_CONCLUIDA vira AwaitingPositionClearance/);
 assert.match(rows.get("notificar-post").note,/Finished envia TRANSFERRED/);
 assert(!d.edges.some(e=>e.from==="cotas-post"&&e.to==="notificar-post"));
 assert.equal(rows.get("fecho-cedo").tone,"no");
 assert.match(rows.get("prazo-cancelar").note,/CreatedAt.*entrada/);
 assert.match(rows.get("prazo-sync").note,/B3I_SYNC_ENABLED=false/);
 for(const [id,mode,expected] of [["recusa-item","total",false],["recusa-item","parcial",true],["fecho-total","parcial",false],["fecho-total","total",true],["fecho-total","",true]])
  assert.equal(run(`allowsModality("${id}","${mode}")`),expected);
 assert(!d.edges.some(e=>e.from==="nome-recusado"&&e.to.startsWith("liberar-")));
 console.log(`Saída: ${rows.size} elos, ${d.phases.length} fases, ${d.edges.length} relações, ${Object.keys(d.cards).length} tópicos, ${d.official.flatMap(s=>s[2]).length} passos normativos, ${Object.keys(d.productionCases).length} casos, ${Object.values(d.productionCases).reduce((n,c)=>n+Object.keys(c.points).length,0)} pontos.`);
};
