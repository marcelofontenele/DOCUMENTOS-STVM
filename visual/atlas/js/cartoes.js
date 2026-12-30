"use strict";
function toneOf(v){
 return v.startsWith("Lacuna")||v.startsWith("Sequência observada")?"no":v==="Controle interno"?"local":v.startsWith("Compatível")?"yes":"maybe";
}
function badge(v){
 const tone=toneOf(v);
 return `<span class="tag verdict ${tone}">${meaning[tone][0]} ${v}</span>`;
}
function body(c){
 const actual=`<div><h3>Como nós tratamos essa etapa</h3><p>${c.actual}</p></div>`;
 const expected=`<div><h3>O que a B3 estabelece</h3><p>${c.expected}</p></div>`;
 const check=`<div><h3>Onde e como acompanhar</h3><p>${c.check}</p></div>`;
 const contents=page==="b3"?expected+actual+(outgoing?check:""):page==="diagnostico"?actual+check:actual+expected+check;
 const sample=c.caseId?productionCases[c.caseId]:null;
 const related=page==="b3"
  ? `<a href="diagnostico.html#${c.id}">Onde investigar este caso →</a>`
  : `<a href="b3.html#${c.id}">Comparar este caso com a B3 →</a>`;
 return `<div class="cols ${toneOf(c.verdict)}">${contents}</div>
 <div class="sources">${link(roteiro+"#p-"+parseInt(c.page),"Roteiro 1.6 · p. "+c.page)} · ${c.source}</div>
 ${c.evidence?`<p>${c.evidence} <a href="producao.html">Ver linhas do tempo ↗</a></p>`:""}
 ${outgoing&&page==="b3"?`<p><b>Teste sugerido · </b>${c.test}</p>`:""}
 ${sample?`<p><b>Produção · </b>${sample.proof} <a href="index.html?caso=${c.caseId}">Abrir recorte: ${sample.name} ↗</a></p>`:outgoing&&page==="b3"?"<p>Sem recorte específico validado para esta condição.</p>":""}
 <div class="related">${related}${page==="index"?"":` · <a href="index.html?topico=${c.id}">Ver no diagrama ↗</a>`}</div>`;
}
