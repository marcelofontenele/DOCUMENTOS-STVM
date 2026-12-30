"use strict";
for(const id of ["fundo","listado","balcao","recusada","convite","tardio","vencida"]){
 const item=productionCases[id],featured=["fundo","listado"].includes(id);
 const lines=Object.values(item.points).map(([time,text,state])=>
  `<p><code>${time}</code><span>${state==="falha"?"Falha · ":state==="alerta"?"Atenção · ":""}${text}</span></p>`).join("");
 const body=`<div class="label">${item.summary}</div><h3>${item.name}</h3>
  <div class="${featured?"":"timeline"}">${lines}</div><div>${item.proof}</div>
  <a class="launch" href="index.html?caso=${id}">Ver caso no diagrama ↗</a>`;
 if(featured)$("incidents").insertAdjacentHTML("beforeend",`<article>${body}</article>`);
 else $("otherCases").insertAdjacentHTML("beforeend",`<details ${id==="balcao"?"open":""}><summary>${item.summary} · ${item.name}</summary><div class="inside">${body}</div></details>`);
}
