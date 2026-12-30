"use strict";
const $=id=>document.getElementById(id);
const root="../../../../Toro.STVM.Orquestrador/docs/fontes-oficiais-md/";
const roteiro="certificacao/Roteiro de certificação v.1.6.md";
const lista="imercado/listas-externas/ExternalCodeLists_iMERCADO - RCVM 210.md";
const catalogo="imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md";
const link=(file,text)=>`<a href="${root+file}" target="_blank" rel="noopener">${text}</a>`;
const fold=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const meaning={yes:"✓ Conforme no trecho",maybe:"? A confirmar",no:"× Divergência",local:"○ Interno"};
