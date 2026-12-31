"use strict";
(()=>{
 const items=alertas(problemas);
 const date=problemas.map(p=>p.history.at(-1).date).sort().at(-1);
 const titles={
  C2:"Bloqueio de ativos sem confirmação",C1:"Mensagens na fila de falhas",
  A21:"Análise de entrada sem retorno",A13:"Aviso após encerramento",
  A10:"Ativo sem código oficial",A15:"Dados inválidos de fundos",A5:"Recusa sem conta de destino válida",
  FIX04:"Sucesso avisado antes da hora",RV01:"Revisão sem prova de transferência",
  RV02:"Identificação de ativos e proventos",FUN01:"Fundo registrado e recusado",
  SAL01:"Saldo a conferir após a conclusão",API01:"Demora ao abrir a saída",
  API02:"Demora na resposta da B3",RF01:"Falhas de acesso à B3 Transfer",
  BD01:"Erro ao interromper consulta ao banco",M19:"Mensagem recusada sem pedido identificado",
  M10:"Listas de ativos diferentes",M26:"Ativo não localizado na transferência",M15:"Operação manual não localizada"
 };
 function notice(p){
  const targets=linksDoAviso(p,prefix);
  const title=`<span class="notice-id">${p.id}</span> ${titles[p.id]||p.title}`;
  if(targets.length===1)return `<a data-notice="${p.id}" href="${targets[0].href}">${title}&nbsp;↗</a>`;
  return `<details><summary data-notice="${p.id}">${title}</summary>
   ${targets.map(({href,label})=>`<a href="${href}">${label} ↗</a>`).join("")}</details>`;
 }
 const groups=gruposDeAvisos(items).map(({severity,items:group})=>`
  <div class="notice-group" data-priority="${severityOrder.indexOf(severity)}">
   <h4>${severity==="A confirmar"?"Criticidade a confirmar":"Prioridade "+severity.toLowerCase()} <b>${group.length}</b></h4>
   ${group.map(notice).join("")}
  </div>`).join("");
 const menu=document.createElement("div");
 menu.className="notices";
 menu.innerHTML=`<button id="bell" type="button" aria-label="Notificações: ${items.length} problemas no levantamento" aria-expanded="false" aria-controls="noticePanel">
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10a7 7 0 0 1 14 0c0 6 2 6 2 8H3c0-2 2-2 2-8M10 21q2 2 4 0M12 2V1"/></svg><b>${items.length}</b></button>
  <section id="noticePanel" hidden aria-label="Notificações">
   <div class="row"><h3>Notificações</h3><button aria-label="Fechar notificações" type="button">×</button></div>
   <p>Levantamento local${date?" · "+date.split("-").reverse().join("/"):""}<br>Uma ficha por aviso. Sem atualização ao vivo.</p>
   <div class="notice-list">${groups||"Nenhum aviso em aberto."}</div>
   <a href="${prefix}problemas/index.html">Ver todos os problemas →</a>
  </section>`;
 document.querySelector("header .areas").append(menu);
 const button=menu.querySelector("button"),panel=menu.querySelector("section");
 function toggle(open){
  button.setAttribute("aria-expanded",String(open));
  panel.hidden=!open;
 }
 button.onclick=()=>toggle(panel.hidden);
 panel.querySelector("button").onclick=()=>{toggle(false);button.focus()};
 panel.addEventListener("click",e=>{
  const link=e.target.closest("a");
  if(!link)return;
  toggle(false);
  if(page==="problemas"&&link.hash&&location.hash===link.hash)openProblem();
 });
 menu.addEventListener("focusout",e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))toggle(false)});
 document.addEventListener("click",e=>{if(!menu.contains(e.target))toggle(false)});
 menu.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!panel.hidden){toggle(false);button.focus();e.stopPropagation()}
 });
})();
