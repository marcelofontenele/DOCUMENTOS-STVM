"use strict";
const marca="<div class=\"brand\"><svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M1 20 20 1h12L13 20l7 7-6 6zm38 0L20 39H8l19-19-7-7 6-6z\"/></svg><b>STVM</b> / Atlas de custódia</div>";

const page=document.body.dataset.page;
const prefix=page==="atlas"?"":"../";
const main=document.querySelector("main");
const sections=[
 ["index","Diagrama","Na entrada, nós recebemos os ativos na Toro. O protocolo identifica o pedido inteiro. Cada item tem seu próprio código, o CommonID."],
 ["fluxo","Fluxo","Veja quem envia e quem recebe em cada etapa da entrada. Abra a comunicação técnica para consultar endereços e fontes."],
 ["producao","Produção","Evidências do CloudWatch e do Kibana. Os horários são de Brasília e não há atualização em tempo real."],
 ["diagnostico","Onde travou?","Identifique o último evento confirmado e entenda qual equipe ou sistema pode dar continuidade à entrada."],
 ["b3","B3 × código","Compare a regra da B3 com o que a Toro faz. Abra os detalhes para conferir a fonte e as condições de cada caso."],
 ["guia","Guia e fontes","Entenda o papel de cada sistema, os códigos dos pedidos e dos ativos e as fontes usadas nesta análise."]
];
const outgoing=document.body.dataset.area==="saida";
if(outgoing){
 sections[0][2]="Nós entregamos os ativos. O pedido pode começar na Toro, no destino ou na Área do Investidor da B3.";
 sections[1][2]="Veja como os ativos saem da Toro. Pesquise uma etapa ou abra a comunicação técnica para conferir os dados trocados.";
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
if(page==="producao")document.addEventListener("DOMContentLoaded",()=>{
 const headline=outgoing?"Em uma saída, a Toro avisou que o fundo havia sido transferido. Cinco segundos depois, o sistema de fundos devolveu uma recusa. Em outra saída, a análise das ações só terminou no dia seguinte.":"Em duas entradas, a Toro informou sucesso antes de verificar os dados dos fundos. Depois descobriu que nenhum dos oito itens tinha o número de cadastro necessário para seguir.";
 const intro=document.createElement("section");
 intro.className="sheet";
 intro.innerHTML=`<div class="label">O que aconteceu</div><h2>A Toro enviou o aviso de sucesso antes de conhecer o resultado</h2><p class="plain-lead">${headline}</p>
 <p>Para conferir, compare os horários do mesmo ativo. O número do pedido é o protocolo. O código do item é o CommonID. O aviso 0004 significa sucesso, mas o registro de envio pelo canal da B3 (FIX) não prova que o saldo mudou.</p>`;
 document.getElementById("prd").before(intro);
 const outcomes=outgoing?[
  "O sistema recebeu o fundo, mas não encontrou o cadastro da instituição de destino. Criar o registro não significou transferir as cotas.",
  "O aviso de sucesso saiu antes de a equipe receber o ativo para análise. O retorno positivo só veio no dia seguinte. A hora do débito ainda precisa ser conferida.",
  "A Toro aguardou a outra instituição aceitar o título. Depois de sete verificações com a resposta ainda pendente, a conferência automática encontrou a operação concluída.",
  "O cliente autorizou a saída, mas a equipe recusou o pedido. A tentativa posterior de desistência não foi aceita. Não houve dois encerramentos.",
  "O cliente tentou recusar mais de quatro horas após o convite. O sistema registrou erro, mas só o intervalo não confirma que o prazo venceu.",
  "A mensagem de sucesso chegou quando a transferência já constava como recusada. O extrato é necessário para descobrir quando o ativo realmente saiu.",
  "A rotina automática cancelou a saída porque o prazo venceu sem autorização. O cancelamento não prova que o saldo foi liberado."
 ]:[
  "Na aprovação pela planilha, a Toro avisou que a transferência terminou antes de descobrir que os cinco fundos não tinham cadastro válido para envio.",
  "Na aprovação automática, o mesmo problema atingiu três fundos. A mensagem foi enviada, mas os dados não passaram na conferência seguinte."
 ];
 const records=main.querySelectorAll(".incident article,#otherCases>details>.inside");
 const ids=outgoing?["fundo","listado","balcao","recusada","convite","tardio","vencida"]:["plano","entrega"];
 records.forEach(record=>{
  const launch=record.querySelector(".launch");
  if(!launch)return;
  const i=ids.indexOf(new URL(launch.href).searchParams.get("caso"));
  const title=record.querySelector("h3");
  if(!title||!outcomes[i])return;
  const detail=document.createElement("details");
  detail.className="technical";
  detail.innerHTML='<summary>Ver horários e registros técnicos</summary><div class="inside"></div>';
  while(title.nextSibling&&title.nextSibling!==launch)detail.lastChild.append(title.nextSibling);
  title.insertAdjacentElement("afterend",detail);
  title.insertAdjacentHTML("afterend",`<div class="case-reading">${outcomes[i]}</div>`);
 });
 if(!outgoing){
  const rf=main.querySelector("#prd>article.sheet");
  rf?.querySelector(".row")?.insertAdjacentHTML("afterend",'<p class="plain-lead">A Toro primeiro precisa localizar a operação registrada pela outra instituição. Quatro dos onze pedidos avançaram para o aceite. Nos outros sete, a consulta ainda não confirmava o aceite no horário do levantamento. Isso não prova atraso definitivo.</p>');
 }
});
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
document.addEventListener("DOMContentLoaded",()=>{
 const files=typeof problemas==="undefined"?["problemas/dados/catalogo.js","js/problemas.js"]:[];
 for(const file of [...files,"js/notificacoes.js"]){
  const script=document.createElement("script");
  script.async=false;
  script.src=prefix+file;
  document.head.append(script);
 }
});
