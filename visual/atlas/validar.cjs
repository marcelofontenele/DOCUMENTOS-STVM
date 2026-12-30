const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Usa o mesmo carregamento de scripts clássicos do atlas, sem DOM nem rede.
const context = vm.createContext({});
function load(file) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context, {filename: file});
}
const read = expression => vm.runInContext(expression, context);
for (const name of ["contratos", "topicos", "relacoes", "referencias"]) {
  load(`entrada/dados/${name}.js`);
}
load("js/capitulos.js");
for (const [name] of read("catalog")) load(`entrada/dados/${name}.js`);
const data = read(`catalog.forEach(([key])=>chapters[key]());
 ({phases,cards,groups,layouts,edges,official,productionCases,stops,journeys,journeyTargets})`);
const ids = new Set();
const notes = new Set();
for (const p of data.phases) {
  assert.equal(Object.values(data.groups).flat().filter(key=>key===p.key).length,1,p.key);
  const drawn = data.layouts[p.key].join(" ").split(" ").map(code=>`${p.key}-${code}`);
  assert.deepEqual(Array.from(drawn).sort(),Array.from(p.rows,r=>r.key).sort(),p.key);
  for (const r of p.rows) {
    assert(!ids.has(r.key), r.key);
    assert(!notes.has(r.analysis), r.key);
    ids.add(r.key);
    notes.add(r.analysis);
    assert(r.path && r.title && r.where && r.question && r.analysis && r.note, r.key);
    assert(data.cards[r.topic || p.id], r.key);
  }
}
const known = key => assert(ids.has(key), `Elo ausente: ${key}`);
for (const {from,to} of data.edges) {
  known(from);
  known(to);
  assert.notEqual(from,to);
}
for (const [, ,items,links] of data.official) {
  const keys = items.map(item=>item[0]);
  keys.forEach(known);
  for (const [from,to] of links) assert(keys.includes(from)&&keys.includes(to),from);
}
for (const sample of Object.values(data.productionCases)) {
  assert(sample.points[sample.start]);
  Object.keys(sample.points).forEach(known);
}
for (const layout of Object.values(data.journeys)) layout.join(" ").split(" ").forEach(known);
for (const id of Object.keys(data.cards)) known(data.journeyTargets[id]);
Object.keys(data.stops).forEach(known);
assert(ids.size>=172 && data.phases.length>=27 && Object.keys(data.cards).length>=24);
console.log(`${ids.size} elos, ${data.phases.length} fases, ${data.edges.length} relações, ${Object.keys(data.cards).length} tópicos.`);
assert.deepEqual([ids.size,data.phases.length,data.edges.length,Object.keys(data.cards).length],[172,27,170,24]);
require("./validar-saida.cjs")(ids);
