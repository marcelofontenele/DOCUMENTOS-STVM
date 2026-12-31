"use strict";
const marca="<div class=\"brand\"><svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M1 20 20 1h12L13 20l7 7-6 6zm38 0L20 39H8l19-19-7-7 6-6z\"/></svg><b>STVM</b> / Atlas de custódia</div>";

const page=document.body.dataset.page;
const prefix=page==="atlas"?"":"../";
const main=document.querySelector("main");
const sections=[
 ["index","Diagrama","Na entrada, nós recebemos os ativos na Toro. O protocolo identifica o pedido inteiro. Cada item tem seu próprio código, o CommonID."],
 ["fluxo","Fluxo","Acompanhe as comunicações da entrada por capítulo ou pesquise em toda a jornada selecionada."],
 ["producao","Produção","Evidências do CloudWatch e do Kibana. Os horários são de Brasília e não há atualização em tempo real."],
 ["diagnostico","Onde travou?","Identifique o último evento confirmado e entenda qual equipe ou sistema pode dar continuidade à entrada."],
 ["b3","B3 × código","Compare o comportamento do Orquestrador com as fontes oficiais e veja o que ainda precisa de confirmação."],
 ["guia","Guia e fontes","Entenda o papel de cada sistema, os códigos dos pedidos e dos ativos e as fontes usadas nesta análise."]
];
const outgoing=document.body.dataset.area==="saida";
if(outgoing){
 sections[0][2]="Nós entregamos os ativos. O pedido pode começar na Toro, no destino ou na Área do Investidor da B3.";
 sections[1][2]="Siga a saída por capítulo ou pesquise uma comunicação em toda a jornada.";
 sections[3][2]="Localize o último evento confirmado e quem pode dar continuidade à saída.";
}
const entry=sections.find(([id])=>id===page);
const area=outgoing?"saida":entry?"entrada":page;
const direction=outgoing?"saída":"entrada";
document.body.insertAdjacentHTML("afterbegin",`
 <header>
  <a class="home" href="${prefix}index.html" aria-label="Início do atlas">${marca}</a>
  <div class="areas">
   <a href="${prefix}entrada/index.html" ${area==="entrada"?'aria-current="true"':""}>Entrada</a>
   <a href="${prefix}saida/index.html" ${area==="saida"?'aria-current="true"':""}>Saída</a>
   <a href="${prefix}problemas/index.html" ${area==="problemas"?'aria-current="page"':""}>Problemas conhecidos</a>
  </div>
 </header>`);
if(entry){
 main.insertAdjacentHTML("afterbegin",`
  <div class="intro">
   <div><div class="label">STVM de ${direction} · Toro como ${outgoing?"origem":"destino"}</div><h1>${entry[1]}</h1></div>
   <p>${entry[2]}</p>
  </div>
  <nav aria-label="Páginas da ${direction}">${sections.map(([id,label])=>
   `<a href="${id}.html" ${id===page?'aria-current="page"':""}>${label}</a>`).join("")}</nav>`);
}
main.insertAdjacentHTML("beforeend",`<footer>
 <a href="${prefix}index.html">Início do atlas</a>
 ${entry?'<a href="guia.html#basis">Fontes e versões</a>':""}
 <a href="${prefix}../index.html">Mapa geral de integrações ↗</a>
</footer>`);
