"use strict";
chapters.recusas=()=>{
phase("recusar","digital","recusa","Recusa e compensação","Uma recusa pode alcançar o pedido inteiro ou apenas um item. Nós separamos a decisão da equipe, o envio à B3 e a eventual liberação da renda fixa.","reject-backoffice.use-case.ts:248–414 · process-gateway-imercado.handler.ts:744–916");
hop("recusar-motivos","Listar motivos",X,O,"GET",api+"custody/operations/rejection-motives",{
 note:"No Extranet, nós oferecemos à equipe uma lista de motivos de recusa. O texto que aparece na tela precisa corresponder a um código externo.",
 where:"Extranet → Painel Geral → Recusar · GiM → XML da 0006",
 question:"O motivo tem tradução externa?",
 analysis:"Na recusa integral pelo painel, o código externo não reproduz necessariamente a opção escolhida. Nós enviamos 0005 (Outros) no campo de motivo. A explicação vai em outro campo, AddtlRsnInf."
});
hop("recusar-painel","Recusar protocolo",X,O,"POST",api+"custody/operations/reject/{p}",{
 note:"Por esta rota nós recusamos a STVM inteira. A recusa de um ativo durante a revisão usa outra rota.",
 where:"Extranet → Painel Geral → histórico · CloudWatch → rejectOperation",
 question:"É a primeira recusa ou um reenvio?",
 analysis:"Quando a STVM está em 11, nós já temos uma tentativa anterior de recusa. O histórico e o motivo gravado ajudam a distinguir um reenvio de uma nova decisão da equipe."
});
hop("recusar-integral","0006 · Recusa integral",O,W,"SQS",outbound,{
 note:"Na recusa integral pelo iMercado, nós comunicamos o processamento e depois o motivo da rejeição. A recusa não substitui a decisão específica de portabilidade total.",
 where:"GiM → envio FIX da 0006 · Catálogo RCVM 210, regra R8, página 31",
 question:"A 0006 contém motivo?",
 analysis:"O status continua 0006, mas o motivo é fixado em 0005 (Outros). Nós usamos a descrição da recusa ou, se vazia, apenas “Outros”. A regra R9 exige informação adicional nesse caso. Há risco de a explicação ser genérica demais; não comprovamos rejeição pela B3."
},"reject-backoffice.use-case.ts:294–325 · imercado-queue.service.ts:780–827 · Catálogo 1.7, R8/R9, pp. 31 e 36","maybe","17");
hop("recusar-item","0006 · Revisão parcial","Revisão parcial",W,"SQS",outbound,{
 note:"Quando a revisão parcial recusa um item elegível de RV ou Fundos, nós enviamos uma 0006 por item depois de avisar os módulos.",
 where:"CloudWatch → reviewOperation e gatewayIMercadoWorker · itemRejection",
 question:"A recusa atinge só o ativo aberto?",
 analysis:"Nós identificamos o CommonID que estava aberto antes da revisão. O código de motivo também é 0005, mas a descrição é preparada por item. A marca interna itemRejection impede que essa recusa libere a renda fixa do pedido inteiro."
},"review-portability.use-case.ts:229–231, 288–316");
hop("recusar-modulo","REJT · Motivo ausente","Resultado de módulo",W,"SQS",outbound,{
 note:"Na recusa de um item pelo módulo em uma entrada parcial, nós montamos REJT com status 0006. Nesse caminho, a lista de motivos usada pelo GiM fica vazia.",
 where:"CloudWatch → função de resultado do módulo · SESE037_REJT",
 question:"Por que o motivo pode não chegar ao XML?",
 analysis:"O Orquestrador informa externalReasonRejectionCode, mas o GiM monta PrtryRsn a partir de declineReasons. A regra R8 exige ao menos um motivo. Não vimos execução desse caminho no período pesquisado; a divergência está no código."
},"imercado-queue.service.ts:885–928 · MapperProfile.cs:219–227 · Catálogo 1.7, R8, pp. 31 e 35","no","17","motivo");
hop("recusar-email","Notificar recusa",O,E,"SQS",events,{
 note:"Na primeira recusa, nós avisamos o serviço de Comunicação. Ao repetir o envio de uma recusa que já estava em 11, evitamos duplicar o e-mail.",
 where:"CloudWatch → rejectOperation e applicationEventsWorker · PortabilityRejectEvent",
 question:"Por que não chegou outro aviso?",
 analysis:"Nós identificamos quando a primeira decisão foi tomada e se o evento foi processado. Não receber outro e-mail no reenvio pode ser o comportamento esperado."
},"reject-backoffice.use-case.ts:338–414");
hop("recusar-liberar","Solicitar liberação",W,C,"SQS",recon,{
 note:"Após enviar a 0006 do pedido inteiro, nós podemos pedir a liberação da RF no NoMe. Uma recusa isolada de item não inicia essa liberação.",
 where:"CloudWatch → gatewayIMercadoWorker · B3_TRANSFER_REJECTION_RELEASE_ENQUEUED",
 question:"A mensagem podia liberar RF?",
 analysis:"Nós relacionamos o status ao pedido inteiro. Mensagens com action preenchida ou itemRejection não entram nesse caminho. Sem elegibilidade, não esperamos um novo evento de liberação."
},"process-gateway-imercado.handler.ts:868–916");
hop("recusar-agenda","Retomar liberações","EventBridge",O,"Rotina","07:30–19:30 · minuto 30",{
 note:"A cada hora, no minuto 30, nós voltamos a avaliar liberações pendentes em dias úteis. Isso permite retomar casos cujo primeiro envio falhou.",
 where:"CloudWatch → reconcileExpiringPortabilities · scheduleB3TransferRejectionRelease",
 question:"A rotina retomou a liberação?",
 analysis:"Nós consultamos a rodada seguinte no intervalo de 07:30 a 19:30. NOTHING_PENDING significa que não havia ação pendente naquele momento, não que houve um POST bem-sucedido."
},"reconcileExpiringPortabilities.yml:30–36");
hop("recusar-nome","Recusar no NoMe",C,T,"POST","{B3_TRANSFER_API_URL}/refusals",{
 note:"Como instituição que recebe os ativos, nós podemos recusar uma requisição pendente no NoMe. Uma requisição já transferida precisa de outro tratamento.",
 where:"B3 Transfer → detalhe da requisição · CloudWatch → b3TransferStatusReconciliationWorker",
 question:"Ainda podemos recusar a requisição?",
 analysis:"Nós comparamos a conta da instituição que recebe os títulos com a conta da Toro. Se o ativo já foi transferido, a questão passa a ser a regularização da diferença entre os sistemas."
},"fixed-income-b3-transfer-release.service.ts:161");
hop("recusar-entrada","Tratar recusa recebida",G,D,"SQS",delivery,{
 note:"Quando a B3 devolve uma rejeição, nós distinguimos a recusa do item da recusa de toda a portabilidade. O código 0009 informa erro, não uma recusa definitiva.",
 where:"CloudWatch → imercado-delivery-worker · status da sese.037",
 question:"Qual é o alcance da recusa recebida?",
 analysis:"0005 ou 0006 iniciam o tratamento por item; 0017 trata a portabilidade total. No Extranet, nós identificamos se algum título já estava transferido antes da recusa."
},"process-sese-037.use-case.ts:365–382");

phase("desistir","destino","conta","Cancelamento solicitado no app","Este caminho se aplica a um pedido iniciado na Toro. O investidor pede o cancelamento pela interface original. Não se trata da autorização que a outra corretora solicita ao investidor.","rejectRequest.yml:11–16 · cancel-portability-handler.ts:15–49");
hop("desistir-app","Cancelar pelo app",A,O,"PATCH",api+"request/{p}/reject",{
 note:"Nós recebemos a CBLC do investidor na Toro. O código a compara com a conta de origem, que pode ter outro número. Essa diferença pode interromper o pedido antes de chegar à B3.",
 where:"CloudWatch → rejectRequest · Orquestrador → reject-request.use-case.ts",
 question:"A conta da origem difere da CBLC Toro?",
 analysis:"Se o protocolo foi localizado, nós distinguimos uma falha por conta diferente de uma recusa da B3. A mensagem “different client code” é gerada no código local. Ainda não confirmamos qual rota o app usa em produção."
},"reject-request.use-case.ts:22–43","maybe","16–17, 62");
hop("desistir-b3","Solicitar cancelamento",O,B,"POST","{B3_API_URL}/assets-transactions/v1/cancel",{
 note:"Se o pedido passar pelas validações e a comunicação estiver habilitada, nós solicitamos o cancelamento à B3. Na portabilidade total, a decisão é pelo protocolo inteiro.",
 where:"CloudWatch → rejectRequest · assets-transactions/v1/cancel",
 question:"O retorno da B3 confirmou o cancelamento?",
 analysis:"Pelo passo 6.2, só o HTTP 200 da B3i confirma o sucesso da solicitação. Hoje, quando fazemos a chamada, nós avaliamos o conteúdo sem exigir 200. O 202 devolvido ao app é outra resposta. Se shouldClientConnect bloquear a chamada, não há retorno externo. Não confirmamos incidente em produção por essa diferença."
},"portability-b3-cancel.service.ts:43–150 · b3.proxy.ts:260–270, 1964–1995","no","62–63","http200");

phase("cancelar","digital","cancelar","Cancelamento recebido e módulos","Quando a B3 nos encaminha um pedido de cancelamento, nós avaliamos o que ainda pode ser cancelado, respondemos à B3 e avisamos os módulos afetados.","process-sese-020.use-case.ts:174–305, 496–521, 653–716");
hop("cancelar-pedido","020 · Pedido recebido","B3 · iMercado",G,"FIX","sese.020 → toro-imercado-delivery-prd.fifo",{
 note:"Na mensagem sese.020, nós identificamos se o pedido trata do protocolo inteiro ou de um ativo e avaliamos o estado atual antes de responder.",
 where:"CloudWatch → imercado-delivery-worker · SESE_020_ITEM_CANCELLED",
 question:"Qual item o investidor cancelou?",
 analysis:"Em 30/12 às 07:14:29 e 07:14:30, nós registramos dois CommonIDs diferentes no mesmo protocolo. Eram dois itens da mesma entrada, não duas STVMs."
},"","yes","16–17");
hop("cancelar-nome","Cancelar requisição de RF",O,T,"POST","{B3_TRANSFER_API_URL}/cancellations",{
 note:"Se for necessário cancelar a requisição de RF, nós podemos chamar a B3 Transfer antes da resposta pelo iMercado.",
 where:"B3 Transfer → requisição e lista de operações · CloudWatch → imercado-delivery-worker",
 question:"Era possível cancelar isoladamente?",
 analysis:"Nós comparamos o código da requisição aos títulos solicitados. Se o NoMe aceitar somente o cancelamento do conjunto, nós podemos negar o pedido de um título isolado."
});
hop("cancelar-fila","Preparar resposta 027",D,W,"SQS",outbound,{
 note:"Nós colocamos a resposta sese.027 na fila de saída com os identificadores que permitem relacioná-la ao pedido original.",
 where:"CloudWatch → imercado-delivery-worker · sese027_dispatch",
 question:"A 027 corresponde à 020?",
 analysis:"Nós ligamos cancellationRequestId, transactionId e relatedTo à 020. Se a publicação não ocorreu, uma tentativa anterior de cancelamento no NoMe pode ter interrompido a execução."
},"process-sese-020.use-case.ts:213–274");
hop("cancelar-resposta","Enviar 027 ao GiM",W,G,"POST","{IMERCADO_URL}/api/sese027",{
 note:"Pelo GiM, nós comunicamos se aceitamos ou negamos o cancelamento. Uma resposta negativa também pode ser entregue com sucesso técnico.",
 where:"GiM → XML de envio da sese.027 e CloudWatch → gatewayIMercadoWorker",
 question:"O cancelamento foi aceito ou negado?",
 analysis:"No campo cancellationStatus, Canc indica aceite e Dnd indica negativa. O código HTTP da comunicação não permite distinguir essas duas decisões."
},"MessageController.cs:237–251","yes","16–17");
hop("cancelar-entrada","Tratar 027 recebida",G,D,"SQS",delivery,{
 note:"Nós também podemos receber uma 027. Quando a resposta aceita o cancelamento, o pedido pode ir para o status 8, Cancelada.",
 where:"CloudWatch → imercado-delivery-worker · Extranet → histórico da STVM",
 question:"A resposta recebida mudou o protocolo?",
 analysis:"Se o protocolo já estiver em 8, nós podemos atualizar o histórico sem uma nova mudança de estado. Isso diferencia uma resposta repetida da primeira confirmação e de uma negativa."
},"process-sese-027.use-case.ts:60–115, 142–173");
hop("cancelar-painel","Cancelar pelo painel",X,O,"POST",api+"custody/operations/status",{
 note:"Quando a equipe solicita o status 8 no Painel Geral, nós acionamos o cancelamento na B3i. No canal iMercado, também podemos enviar uma 027 com Canc.",
 where:"Extranet → Painel Geral → alteração de status · CloudWatch → updatePortabilityStatus",
 question:"De onde veio a decisão do painel?",
 analysis:"Nós relacionamos a decisão do operador à solicitação original pelo protocolo e transactionId. Uma 027 gerada pelo painel não comprova que recebemos uma 020."
},"update-portability-status.use-case.ts:257–261, 813–844","maybe","16–17");
hop("cancelar-propagar","Avisar módulos",O,E,"SQS",events,{
 note:"Nós enviamos uma mensagem interna aos módulos que precisam deixar de tratar os ativos cancelados.",
 where:"CloudWatch → applicationEventsWorker · PortabilityCancelledByModuleEvent",
 question:"O evento propagou a decisão?",
 analysis:"PROCESSING_PORTABILITY_CANCELLED_BY_MODULE_EVENT marca o início. PORTABILITY_CANCELLED_BY_MODULE_COMPLETED indica o fim desse tratamento. No caso dos dois itens, nós chegamos a esse ponto às 07:14:33."
},"process-application-events.handler.ts:211–216");
hop("cancelar-fundos","Cancelar no Funds",E,F,"POST","{FUND_API}/stvm-orchestrator/cancellation",{
 note:"Se houver fundos afetados, nós comunicamos o cancelamento ao Funds Core e recebemos uma resposta por ativo.",
 where:"CloudWatch → applicationEventsWorker · /stvm-orchestrator/cancellation",
 question:"Quais fundos aceitaram o cancelamento?",
 analysis:"NOT_FOUND significa que o módulo não localizou o item. NOT_CANCELLABLE indica que ele não podia ser cancelado. ERROR pode gerar nova tentativa. Nós não usamos apenas o HTTP para avaliar o lote."
},"process-portability-cancelled-by-module.use-case.ts:168–177");
hop("cancelar-rv","Atualizar ativos de RV",E,"stvmReceiverWorker","SQS",stockQueue,{
 note:"Nós avisamos a Renda Variável quais ativos já foram encerrados para que não voltem à análise. Não estamos criando outra operação.",
 where:"CloudWatch → stvmReceiverWorker · StvmAtivosAtualizados e Extranet → Renda Variável",
 question:"Os ativos foram retirados da revisão de RV?",
 analysis:"Nós relacionamos os CommonIDs da mensagem com os itens que deixaram de participar da revisão. A ausência desses itens no próximo retorno pode ser esperada."
},"process-portability-cancelled-by-module.use-case.ts:221–224");
};
