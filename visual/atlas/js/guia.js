"use strict";
main.querySelector("nav").insertAdjacentHTML("afterend",`<section class="sheet">
 <div class="label">Como acompanhar uma transferência</div>
 <h2>${outgoing?"O investimento já saiu da conta?":"O investimento já chegou à conta?"}</h2>
 <p class="plain-lead">O protocolo identifica o pedido inteiro. Um único pedido pode incluir vários investimentos.
 A B3 identifica cada item com um código chamado CommonID. Confira primeiro o pedido e depois cada item no Painel Geral do Extranet, a ferramenta da equipe da Toro.</p>
 <p>${outgoing?"Para confirmar a saída, compare a decisão da equipe com a movimentação na B3 e a baixa na conta. Um ativo liberado para movimentação não é necessariamente um ativo transferido.":"Para confirmar a entrada, compare a confirmação da outra instituição com o crédito na conta. Na renda fixa, a equipe ainda pode precisar registrar o título no Virtual Open, o sistema que controla essa posição."}</p>
 <p><a href="diagnostico.html">Descobrir quem precisa agir →</a></p>
 </section>`);
$("docs").innerHTML=[link("README.md","Índice e ressalvas"),link(roteiro,"Roteiro de certificação 1.6"),link(lista,"Lista externa RCVM 210 · 1.39 (a definir), aba 65"),link(catalogo,"Catálogo iMercado RCVM 210 1.7")].join(" · ");
$("states").innerHTML=`<p><b>Protocolo</b> · 1 Aguardando aprovação · 2 Solicitação aprovada · 3 Solicitação recebida · 4 Em análise · 5 Em processamento · 6 Finalizada · 7 Recusada · 8 Cancelada · 9 Autorização rejeitada · 10 Aguardando aprovação contraparte · 11 Aguardando confirmação de recusa · 12 Aguardando efetivação.</p><br>
 <p><b>Ativo</b> · 1 Pendente · 2 Cancelado · 3 Aprovado · 4 Recusado · 5 Em processamento · 6 Transferido · 7 Falha.</p><br>
 <p>Os números não representam uma sequência obrigatória. No Painel Geral, nós podemos exibir “Aguardando contraparte” sobre os estados 2, 3 ou 4, sem mudar para 10. O número 4 pode significar três coisas: no pedido, Em análise; no tipo de início, pedido feito na origem; na mensagem 0004, transferência concluída.</p>
 <div class="sources">portability.type.ts:1–23 · Extranet: painel-geral.md:7–13 · [dbo].[GetAllPortabilityRequests]</div>`;
if(!outgoing)$("messages").innerHTML=`<p><b>O que recebemos pelo GiM.</b> Na sese.037, 0008 indica registro, 0001 processamento, 0004 liquidação, 0005 falha, 0006 rejeição e 0009 erro. O erro não equivale a recusa. Para a transferência total, 0016 indica aceite e 0017 rejeição. Nós registramos a 0016 recebida sem aprovar automaticamente a STVM.</p><br>
 <p><b>Como respondemos.</b> Pela fila de saída, nós enviamos ao GiM os status 0008, 0001, 0004 ou 0006, conforme a situação. A sese.020 pede cancelamento e a sese.027 traz a resposta. A sese.024 informa andamento e a sese.025 confirma a transferência. A tsmt.016 indica erro. Não identificamos quem envia a confirmação técnica imercado.gateway.ack.</p><br>
 <div class="index">
 <a href="diagnostico.html#total"><b>0016 / 0017</b>Portabilidade total ↗</a>
 <a href="diagnostico.html#bvmf"><b>BVMF.800</b>RF listada ↗</a>
 <a href="diagnostico.html#cedo"><b>0004 enviada</b>Conclusão antecipada ↗</a>
 <a href="diagnostico.html#liquidacao"><b>0004 recebida</b>Liquidação de item ↗</a>
 <a href="diagnostico.html#cancelar"><b>sese.020 → sese.027</b>Cancelamento ↗</a>
 <a href="diagnostico.html#recusa"><b>07 ↔ 11 · 0006</b>Recusa ↗</a></div>
 <div class="sources">${link(lista+"#aba-65","Lista externa · aba 65, A5:B20")} · b3.constants.ts:536–569 · process-sese-037.use-case.ts:348–382 · <a href="../../../fluxo/03-contratos-b3.md">Contratos 3.1 e 3.2</a></div>`;
if(location.hash==="#basis")$("basis").open=true;
