const vm=require("node:vm");
const assert=require("node:assert/strict");
const path=require("node:path");
const fs=require("node:fs");
const {execFileSync}=require("node:child_process");
const ctx=vm.createContext({});
const run=code=>vm.runInContext(code,ctx);
const read=file=>fs.readFileSync(path.join(__dirname,file),"utf8");
for(const file of ["js/comum.js","problemas/dados/catalogo.js","js/problemas.js"])run(read(file));
const {problemas,alertas,destinos,explicacoes}=run("({problemas,alertas,destinos,explicacoes})");
const get=id=>problemas.find(p=>p.id===id);
assert.equal(alertas(problemas).length,20);
assert.equal(alertas([get("A5"),get("A5")]).length,1);
assert.equal(destinos(get("A5")).length,1);
assert.equal(destinos(get("A5"))[0][1],"prazo-recusar");
assert.match(explicacoes.A5.join(" "),/cinco pedidos de saída.*570 registros.*Ainda não sabemos/);
const {gruposDeAvisos,linksDoAviso}=run("({gruposDeAvisos,linksDoAviso})");
assert.equal(alertas([]).length,0);
for(const status of ["Resolvido","Comportamento legítimo confirmado"])assert.equal(alertas([{...get("A5"),status}]).length,0);
assert(alertas(problemas).some(p=>p.id==="RV02"));
assert.equal(gruposDeAvisos(alertas(problemas)).reduce((n,g)=>n+g.items.length,0),20);
assert.equal(gruposDeAvisos(alertas(problemas)).find(g=>g.severity==="A confirmar").items.length,4);
assert.equal(linksDoAviso(get("M19"),"")[0].href,"problemas/index.html#M19");
assert.equal(linksDoAviso(get("SAL01"),"../")[0].href,"../problemas/index.html#SAL01");
assert(linksDoAviso(get("A21"),"").every(l=>l.href.startsWith("entrada/")));
assert.equal(linksDoAviso(get("FIX04"),"").length,4);
assert(linksDoAviso(get("FIX04"),"").filter(l=>l.href.startsWith("entrada/")).every(l=>l.label.includes("Fundos")&&!l.label.includes("RV")));
for(const p of problemas){
 assert(explicacoes[p.id]?.length===4,p.id);
 assert(explicacoes[p.id].slice(1).every(text=>text.length>38),p.id);
}
for(const area of ["entrada","saida"]){
 const context=vm.createContext({outgoing:area==="saida"});
 vm.runInContext(read(`${area}/dados/topicos.js`),context);
 vm.runInContext(read("js/cartoes.js"),context);
 const topics=vm.runInContext("order.map(id=>orientacoes[id])",context);
 assert.equal(topics.length,24);
 assert(topics.every(text=>text?.length>60));
 for(const file of ["contratos","referencias","relacoes"])vm.runInContext(read(`${area}/dados/${file}.js`),context);
 vm.runInContext(read("js/comum.js"),context);
 vm.runInContext(read("js/capitulos.js"),context);
 vm.runInContext(read(`js/leitura-${area}.js`),context);
 for(const [id] of vm.runInContext("catalog",context))vm.runInContext(read(`${area}/dados/${id}.js`),context);
 const {phases,leitura,tituloSimples,matchesRow}=vm.runInContext(`catalog.forEach(([key])=>chapters[key]());
  ({phases,leitura,tituloSimples,matchesRow})`,context);
 const ids=new Set();
 for(const p of phases)for(const r of p.rows){
  ids.add(r.key);
  assert(leitura[r.key]?.length>36,r.key);
  assert(matchesRow(p,r,run("fold")(leitura[r.key])),r.key);
  assert(matchesRow(p,r,run("fold")(r.path)),r.key);
 }
 assert.equal(ids.size,area==="entrada"?172:158);
 assert.equal(Object.keys(leitura).length,ids.size);
 assert.equal(new Set(Object.values(leitura)).size,ids.size);
 assert.equal(phases.length,area==="entrada"?27:21);
 assert.equal(vm.runInContext("edges.length",context),area==="entrada"?170:181);
 for(const key of Object.keys(tituloSimples))assert(key.includes("-"));
}
const diff=execFileSync("git",["diff","--name-only","6be9024","--","entrada","saida","problemas/dados"],{cwd:__dirname,encoding:"utf8"});
assert.equal(diff,"","Não alterar o acervo de jornadas, evidências e histórico.");
assert.equal(problemas.flatMap(p=>p.history).length,26);
assert.equal(problemas.flatMap(p=>p.links).length,59);
console.log("Linguagem e notificações OK");
