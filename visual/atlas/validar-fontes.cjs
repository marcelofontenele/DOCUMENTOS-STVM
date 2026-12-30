const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {execFileSync}=require("node:child_process");
const vm=require("node:vm");

// Lemos as árvores da versão estudada, não o checkout atual do desenvolvedor.
const repositories=[
 ["Toro.STVM.Orquestrador","6986d0e1"],["Toro.STVM.RendaVariavel","8d9494c"],
 ["Toro.Funds.Core","6e953178"],["ExtranetClient","fb7a0b86a"],
 ["Toro.iMercado.Gateway","b9a3b7c"],["Toro.StvmIntegration","b877a08"]
];
const code=new Map();
const ctx=vm.createContext({});
const run=text=>vm.runInContext(text,ctx);
function load(name){
 run(fs.readFileSync(path.join(__dirname,"saida/dados",name+".js"),"utf8"));
}
for(const file of ["contratos","topicos","referencias"])load(file);
run("const chapters={}");
for(const [key] of run("catalog"))load(key);
const sources=run(`catalog.forEach(([key])=>chapters[key]());
 [...phases.flatMap(p=>p.rows),...Object.values(cards)]`);
const refs=[];
for(const {source} of sources){
 for(const match of source.matchAll(/([\w./-]+\.(?:ts|cs|yml|sql)):(\d+)(?:[–-](\d+))?((?:, \d+(?:[–-]\d+)?)*)/g)){
  const nums=[match[2],match[3]||match[2],...match[4].match(/\d+/g)||[]].map(Number);
  refs.push([match[1],Math.max(...nums)]);
 }
}
for(const [repo,sha] of repositories){
 const cwd=path.resolve(__dirname,"../../..",repo);
 const git=(args,input)=>execFileSync("git",args,{cwd,input,maxBuffer:32*1024*1024});
 const tree=git(["ls-tree","-r","--name-only",sha]).toString().split("\n");
 const files=tree.filter(f=>refs.some(([name])=>f.endsWith("/"+name)||f===name));
 if(!files.length)continue;
 const data=git(["cat-file","--batch"],files.map(f=>sha+":"+f+"\n").join(""));
 let pos=0;
 for(const file of files){
  const end=data.indexOf(10,pos);
  const length=Number(data.toString("utf8",pos,end).split(" ").at(-1));
  assert(Number.isInteger(length),file);
  const lines=data.toString("utf8",end+1,end+1+length).trimEnd().split("\n").length;
  code.set(repo+"/"+file,lines);
  pos=end+length+2;
 }
}
const missing=new Set();
for(const [name,line] of refs){
 const matches=Array.from(code).filter(([file])=>file.endsWith("/"+name));
 if(!matches.some(([,size])=>size>=line))missing.add(`${name}:${line} (${matches.map(([,n])=>n)})`);
}
assert.deepEqual([...missing],[]);
const docs=path.resolve(__dirname,"../../../Toro.STVM.Orquestrador/docs/fontes-oficiais-md");
const roteiro=fs.readFileSync(path.join(docs,"certificacao/Roteiro de certificação v.1.6.md"),"utf8");
for(const r of sources){
 for(const page of (r.pages||r.page||"").match(/\d+/g)||[])assert(roteiro.includes(`id="p-${page}"`),page);
}
for(const area of ["entrada","saida"]){
 const dir=path.join(__dirname,area);
 for(const file of fs.readdirSync(dir).filter(name=>name.endsWith(".html"))){
  const html=fs.readFileSync(path.join(dir,file),"utf8");
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(!url.startsWith("http"))assert(fs.existsSync(path.resolve(dir,decodeURI(url.split(/[?#]/)[0]))),url);
  }
 }
}
console.log(`${refs.length} localizadores de código, páginas do roteiro e arquivos vinculados verificados.`);
