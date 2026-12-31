const assert=require("node:assert/strict");
const {execFileSync}=require("node:child_process");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const read=file=>fs.readFileSync(path.join(__dirname,file),"utf8").replace(/\r\n/g,"\n");
const git=(...args)=>execFileSync("git",args,{cwd:__dirname,encoding:"utf8"});
for(const file of git("ls-tree","-r","--name-only","cd04df5","--","entrada","saida").trim().split("\n")){
 const original=git("show",`cd04df5:visual/atlas/${file}`);
 const now=read(file).replace(/^.*(?:class="issue-toggle"|css\/problemas\.css|js\/problemas\.js|problemas\/dados\/catalogo\.js).*\n/gm,"");
 assert(now===original,`Conteúdo original alterado em ${file}`);
}
const ctx=vm.createContext({});
const run=code=>vm.runInContext(code,ctx);
for(const file of ["js/comum.js","problemas/dados/catalogo.js","js/problemas.js"])run(read(file));
assert(run(`porElo("entrada","rv-revisao").some(p=>p.id==="A21")`));
assert(!run(`porElo("saida","bolsa-callback").some(p=>p.id==="A21")`));
assert(run(`problemas.find(p=>p.id==="A21").evidence.includes("161 entradas e 247 saídas")`));
const ids=(query,filters)=>Array.from(run(`filterProblems(problemas,${JSON.stringify(query)},${JSON.stringify(filters)}).map(p=>p.id)`));
assert.deepEqual(ids("revisao",{scope:"Entrada",product:"RV",apps:"Extranet",severity:"Alta",status:"Aguardando validação operacional",recovery:"Intervenção humana"}),["A21"]);
assert.deepEqual(ids("revisao",{scope:"Saída",apps:"Extranet"}),[]);
assert.deepEqual(ids("0307",{scope:"Não identificado"}),["M19"]);
assert.deepEqual(ids("user-block",{scope:"Saída"}),["C2"]);
assert.deepEqual(ids("318",{scope:"Compartilhado"}),["C1"]);
assert(!run('porElo("saida","registro-bloqueio").some(p=>p.id==="C2")'));
const all=run("problemas");
for(const id of ["A5","A10","A13","A15","A21","C1","C2","M10","M15","M19","M26","FIX04","RV01","RV02","FUN01","SAL01","API01","API02","RF01","BD01"])
 assert(all.some(p=>p.id===id),id);
for(const [id,scope] of Object.entries({A5:"Saída",A10:"Saída",A15:"Entrada",M26:"Saída",M10:"Ambas",M19:"Não identificado"}))
 assert.equal(run(`problemScope(problemas.find(p=>p.id==="${id}"))`),scope);
assert.deepEqual(ids("antecipadamente",{scope:"Ambas"}),["A13"]);
for(const product of ["RV","Fundos"])assert(ids("FIX04",{product}).includes("FIX04"));
const rv={product:"RV",apps:"Renda Variável",status:"Divergência comprovada"};
assert.deepEqual(ids("",{...rv,scope:"Entrada"}),[]);
assert.deepEqual(ids("",{...rv,scope:"Ambas"}),[]);
assert.deepEqual(ids("",{...rv,scope:"Saída"}),["FIX04"]);
assert.deepEqual(ids("FIX04",{scope:"Entrada",product:"Fundos"}),["FIX04"]);
assert.deepEqual(ids("FIX04",{scope:"Saída",product:"RV",apps:"Funds Core"}),[]);
assert(!run(`porElo("entrada","aprovar-sucesso",problemas,"rv").some(p=>p.id==="FIX04")`));
assert.equal(run(`porElo("entrada","gateway-validar").some(p=>p.id==="A10")`),false);
assert.equal(run(`porElo("saida","mensagem-status").filter(p=>p.id==="M26").length`),1);
assert.deepEqual(ids("EBVMF0307",{scope:"Saída"}),[]);
assert(!/\b\d{11,}\b|\b\d{3}\.\d{3}\.\d{3}-\d{2}|\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/.test(JSON.stringify(all)));
function inventory(area){
 const context=vm.createContext({});
 const evaluate=code=>vm.runInContext(code,context);
 for(const file of ["contratos","topicos","relacoes","referencias"])evaluate(read(`${area}/dados/${file}.js`));
 evaluate(read("js/capitulos.js"));
 for(const [chapter] of evaluate("catalog"))evaluate(read(`${area}/dados/${chapter}.js`));
 return new Set(evaluate("catalog.forEach(([id])=>chapters[id]()); phases.flatMap(p=>p.rows.map(r=>r.key))"));
}
const inventoryByArea={entrada:inventory("entrada"),saida:inventory("saida")};
function checkLinks(list){
 const unique=new Set();
 for(const p of list){
  assert(!unique.has(p.id)&&/^[A-Z][A-Z0-9]+$/.test(p.id),p.id);
  unique.add(p.id);
  assert(run("situations").includes(p.status)&&run("severityOrder").includes(p.severity),p.id);
  assert(p.impact&&p.limit&&p.evidence&&p.next&&p.owner&&p.retry&&p.test&&p.source,p.id);
  const linked=new Set();
  for(const [area,key,label,kind] of p.links){
   assert(inventoryByArea[area]?.has(key),`${p.id}: ${area}/${key}`);
   assert(label&&!linked.has(key),key);
   linked.add(key);
   assert(!kind||["comparação","investigação"].includes(kind));
   if(!kind)assert(p.scope!=="Não identificado"&&["Entrada","Saída","Compartilhado","Ambas"].includes(run("problemScope")(p)));
  }
 }
}
checkLinks(all);
const a21=all.find(p=>p.id==="A21");
for(const links of [[["entrada","inexistente","Ausente"]],[["saida","rv-revisao","Trocado"]],[a21.links[0],a21.links[0]]])
 assert.throws(()=>checkLinks([{...a21,links}]));
const build=run("buildProblems");
assert.throws(()=>build([a21,a21],[]),/repetido/);
assert.throws(()=>build([], [{id:"ZZ"}]),/Histórico/);
const updates=[{id:"A21",date:"2027-01-01",source:"Teste local",evidence:"Simulação",status:"Resolvido",
 cause:"Causa simulada",fix:"Correção simulada",tow:"TOW-TESTE",test:"Caso de regressão"}];
const closed=build([a21],updates);
assert.equal(closed[0].history.length,2);
assert.equal(closed[0].history[0].evidence,a21.evidence);
assert.equal(closed[0].history[1].fix,updates[0].fix);
assert.equal(run("porElo")("entrada","rv-revisao",closed).length,0);
assert.equal(run("filterProblems")(closed,"TOW-TESTE",{status:"Resolvido"}).length,1);
assert.equal(run("porElo")("entrada","rv-revisao").length,1);
assert(all.find(p=>p.id==="M19").history.length===2);
assert.equal(run('porElo("saida","mensagem-status").length'),2);
assert(!run('porElo("entrada","depositaria-credito").some(p=>p.id==="SAL01")'));
assert(read("problemas/index.html").includes("relatorio-problemas-producao-2026-12-30.md"));
for(const [,href] of read("problemas/index.html").matchAll(/(?:src|href)="([^"]+)"/g)){
 assert(fs.existsSync(path.resolve(__dirname,"problemas",href)),href);
}
console.log(`${all.length} fichas, ${all.flatMap(p=>p.links).length} vínculos, ${all.flatMap(p=>p.history).length} registros históricos. Conteúdo de cd04df5 preservado.`);
