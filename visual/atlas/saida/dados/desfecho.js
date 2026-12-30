"use strict";
chapters.desfecho=()=>{
 const update="update-portability-status.use-case.ts:",reject="reject-backoffice.use-case.ts:",cancel="process-sese-020.use-case.ts:";
 stageOf("fecho","fim","Resultado financeiro e estado interno","A seta para uma decisão não garante sucesso da operação. Uma comunicação antecipada pode impedir a conclusão posterior pelo painel.","Painel Geral · histórico e ativos; CloudWatch · updatePortabilityStatus e retorno por categoria");
 step("processo","Informar processamento na aprovação",O,"Gateway","SQS",gateway,approval+"298–322, 1043–1109",
 "No iMercado, inclusive em saída, nós enviamos 0001 antes do bloqueio desta aprovação. O método tem nome de entrada, mas a condição só verifica o canal.",
 "O envio ocorreu na aprovação ou na conciliação?","Localize a função produtora e compare SEND_SESE_037_APPROVAL_STATUS_START e SUCCESS, sem somar tentativas como operações.");
 step("cedo","Comunicar sucesso antes da execução",O,"Gateway","SQS",gateway,approval+"307–329, 367–523, 1043–1109 · Lista externa 65 A8:B8",
 "Sem RF a despachar, a aprovação iMercado enfileira 0004 antes de RV e fundos. Não aguarda o módulo nem o efeito financeiro. Não atribua essa ordem à revisão por item.",
 "O sucesso antecedeu o resultado real?","Cruze o mesmo CommonID no FIX de envio com o callback. Se o módulo recusar depois, escale o conflito. Não conclua que a B3 aceitou apenas pelo 204.","no","14–16","CloudWatch · importOperations ou approveOperation; Kibana · GiM, imercado-fix-envio");
 step("consolidar","Checar todos os produtos","Workers",O,"Serviço","countAssetsWaitingFinalIntegrationReturn",result+"439–591, 1640–1692",
 "Nós aguardamos itens em aberto. Em parcial, recusa sem outro aberto nem transferido pode recusar a STVM; com transferido e sem pendências pode avançar.",
 "Um módulo ainda deve resposta?","Busque PORTABILITY_WAITING_FINAL_INTEGRATION_RETURN. Compare por produto e estado, inclusive falhas e itens pendentes de decisão.");
 step("total","Encaminhar a total aprovada",O,"Gateway","SQS",gateway,"complete-approved-total-portability.service.ts:42–76 · "+result+"499–583",
 "O ramo de aprovação total pelo iMercado também prepara 0001 e 0004. Confirme se houve efetivação; aprovação conjunta não é evidência de movimentação.",
 "O segundo envio corresponde à mesma aprovação?","Confronte a origem do evento, os itens e a emissão anterior na aprovação operacional. Não diagnostique duplicidade apenas por protocolo.","maybe","14–16");
 step("estado","Aguardar efetivação",O,"Repositório","Serviço","updatePortabilityRequestAndSelectedAssetsStatus",result+"781–784, 1505–1521",
 "No resultado transferido, mantemos 6 se já finalizada; do contrário o alvo desse ramo é 12. Um protocolo em 12 pode exigir ação humana.",
 "O que impede o estado 6?","Separe a espera de efetivação da espera por retorno de outro módulo. No histórico confira qual componente gravou 12.");
 step("historico","Consultar transições",X,O,"GET",ops+"/status/{protocolNumber}","getPortabilityStatusHistory.yml:9–13",
 "O histórico do pedido não é a sequência de status de cada ativo. Nós consultamos os dois antes de decidir.",
 "Quem provocou a transição?","Cruze o horário do histórico com revisão, alteração manual e conciliação. Não conclua pelo rótulo da aba.");
 step("painel","Concluir pelo painel",X,O,"POST",ops+"/status",update+"257–300, 643–675",
 "No caminho digital validamos 0004 anterior, existência de ativo para concluir, item tardio e RF finalizada no NoMe. Não usamos mudança de status para contornar aprovação.",
 "O painel recusou a conclusão?","Procure a validação de 0004 já emitida e as guardas de título. Não tente repetir a conclusão antes de conciliar o evento anterior.");
 step("final","Notificar a finalização",O,"Gateway","SQS",gateway,update+"270–300, 936–999",
 "Na finalização iMercado aplicável, a rotina prepara 0001 e 0004 antes de alterar o estado e solicitar desbloqueio. A ordem difere da conciliação automática de RF.",
 "Houve envio sem gravação final?","Compare o retorno da FIFO com o histórico posterior. Se a escrita falhou, avalie o risco de reenvio antes de nova ação.");
 step("ack","Interpretar confirmação técnica","Gateway",O,"Evento","imercado.gateway.ack","process-imercado-gateway-ack.use-case.ts:93–122, 210–235",
 "SENT_TO_FIX apenas registra transporte. FAILED_TO_SEND e REJECTED_BY_B3 têm tratamento de erro. O ACK de 0004 verifica pendências. Produtor efetivo do ACK a confirmar.",
 "É confirmação de sessão ou de negócio?","Confira ackStatus, mensagem relacionada e estado anterior. Não transforme Accepted by session ou HTTP 204 em confirmação da transferência.","maybe");
 step("aviso","Comunicar ao cliente",O,"Communication","POST","{COMMUNICATION_DOMAIN}/api/send","complete-portability-outgoing.use-case.ts:50–87, 213",
 "O caminho de conclusão verifica ativos pendentes ou aprovados, pode liberar reserva e enviar comunicação. A notificação não movimenta saldo.",
 "O aviso representa qual conclusão?","Compare a data do evento com a última transição e a entrega da comunicação. Não infira crédito no destino a partir do e-mail.");
 stageOf("recusa","recusa","Recusa e recuperação","Uma recusa de ativo pode ser legítima. A falha de transporte de uma recusa exige outro diagnóstico.","CloudWatch · rejectOperation, gatewayIMercadoWorker e applicationEventsWorker · protocolo e CommonID");
 step("operador","Recusar pelo painel",X,O,"POST",ops+"/reject/{protocolNumber}",reject+"134–215, 246–275",
 "Nós validamos investidor, motivo e canal. Em 11 o reenvio não equivale a uma nova decisão nem exige repetir o e-mail.",
 "É a primeira recusa?","Confira o estado anterior e o código de motivo externo. Diferencie ausência de conta para envio de motivo inválido.");
 step("inteira","Comunicar recusa integral",O,"Gateway","SQS",gateway,reject+"294–381",
 "No caminho iMercado nós enviamos processamento e 0006 com motivo. Em falha de entrega a recusa pode exigir confirmação (11).",
 "A recusa foi entregue?","Compare a publicação e o envio real pelo gateway. Investigue o motivo de falha em vez de tratar o 11 como recusa já confirmada.");
 step("item","Recusar somente o item",O,"Gateway","SQS",gateway,"review-portability.use-case.ts:229–231, 309–316 · "+sese+"1116–1140",
 "Na parcial, recusas elegíveis de RV e fundos na revisão e RF ausente em ramo próprio podem emitir 0006 por CommonID. itemRejection não equivale à recusa do pedido.",
 "A outra posição continua válida?","Compare os CommonIDs antes e depois da revisão e os ativos restantes. Confira se houve uma mensagem individual, não uma liberação global.");
 step("modulo","Propagar a recusa da total","Worker",O,"Evento","ProcessTotalPortabilityRejectionUseCase","process-total-portability-rejection.use-case.ts:90–148, 500–564",
 "Na recusa integral por módulo, a rotina trata a rejeição, propaga cancelamentos aplicáveis e grava 7 ou 11 conforme confirmação.",
 "Quais produtos precisam interromper?","Confira targetModules e os itens ainda ativos. Verifique se houve transferência já efetivada antes de interpretar o cancelamento.");
 step("propagar","Notificar demais módulos",O,"applicationEventsWorker","SQS",events,"process-portability-cancelled-by-module.use-case.ts:173–226, 312–363",
 "O evento trata fundos, fechamento em RV ou RF conforme o módulo alvo. Sem operationRequestCode o cancelamento na B3 Transfer pode ser ignorado.",
 "O módulo conseguiu encerrar o item?","Investigue MODULE_REJECTION_CANCELLATION_ITEMS_NOT_CANCELLED e confira cada CommonID. Sucesso do processamento não apaga uma exceção por item.");
 step("confirmar","Conciliar a recusa","Gateway",O,"Serviço","confirmRejectionStatusIfDelivered","process-gateway-imercado.handler.ts:295–341, 748–835",
 "O worker diferencia confirmação e reversão de recusa integral. Uma recusa individual não deve levar o pedido inteiro a 7 ou 11.",
 "A STVM voltou a 11?","Compare falha de entrega com o histórico de 7 e 11. Se houve sucesso, procure a solicitação de liberação no NoMe.");
 step("liberar","Solicitar liberação integral",O,"Worker RF","SQS",recon,"process-gateway-imercado.handler.ts:295–301 · fixed-income-b3-transfer-release.service.ts:98–125",
 "Após entrega da recusa integral o worker pode publicar B3TransferRejectionReleaseRequestedEvent. Pedido sem RF não tem título a liberar.",
 "Foi necessário cancelar RF?","Diferencie B3_TRANSFER_REJECTION_RELEASE_ENQUEUED de NO_FIXED_INCOME_ASSETS. A publicação não garante cancelamento externo.");
 step("tardio","Conferir transferência tardia","Módulo ou Delivery",O,"Alerta","ASSET_TRANSFERRED_AFTER_PORTABILITY_CLOSED",result+"305–375 · "+sese+"2460–2478",
 "Uma transferência informada após recusa ou cancelamento pode ser registrada como alerta. Não reabra o pedido com base apenas no evento.",
 "Houve movimentação após encerramento?","Compare o horário da recusa com a prova de movimentação e o saldo. Escale divergência real ao operacional e ao responsável pelo módulo.","maybe");
 stageOf("desistirSaida","cancelamento","Cancelamento solicitado","Separe o pedido pelo canal original, a decisão da Toro e a liberação de cada produto.","CloudWatch · delivery, gatewayIMercadoWorker e updatePortabilityStatus · protocolo e relatedTo");
 step("canal","Pedir desistência no canal","Cliente",O,"PATCH",api+"request/{protocolNumber}/reject","rejectRequest.yml:11–12 · reject-request.use-case.ts:13–43",
 "Nós localizamos o pedido pelo protocolo e investidor e conferimos a conta de origem antes de delegar o cancelamento. Este não é o duplo comando.",
 "O pedido pertence à conta autorizada?","Confira a validação de originAccountNumber antes de procurar a tentativa externa. Conta divergente impede a delegação.","maybe","16–17");
 step("retorno","Receber resposta de cancelamento",G,O,"FIX","sese.027 · retorno","process-sese-027.use-case.ts:60–129, 150–167",
 "Nós diferenciamos cancelamento aceito de negativa. No aceite, se já cancelada, a rotina pode registrar histórico e desbloquear sem repetir a transição.",
 "A resposta é uma repetição?","Confirme o estado anterior e o código recebido. O registro de histórico não prova uma nova solicitação.");
 step("pedido","Receber cancelamento","B3",O,"FIX","sese.020 via GiM",cancel+"128–214",
 "Na parcial nós verificamos o item. Conflito de identificação ou item na B3 Transfer pode negar a ação. Na total, confira o pedido inteiro.",
 "A desistência é do protocolo ou do item?","Confira o identificador cancelado e o estado no recebimento. Não aplique automaticamente a todos os ativos.","maybe","16–17");
 step("nome","Cancelar requisição antes da resposta",O,T,"POST","{B3_TRANSFER_API_URL}/cancellations",cancel+"236–240",
 "Se aceito o cancelamento integral, nós avaliamos o cancelamento da operação externa antes da 027. Não é a liberação posterior à recusa.",
 "A resposta aguarda o NoMe?","Confronte o código da requisição com a tentativa de cancelamento e o início de sese027_dispatch.");
 step("resposta","Responder à desistência",O,"Gateway","SQS",gateway,cancel+"202–253",
 "Nós publicamos a sese.027 com Canc ou Dnd. Uma resposta negativa não significa que o pedido foi cancelado.",
 "Que resposta foi enfileirada?","Procure responseStatus e reasonCode. Depois confirme no GiM se houve encaminhamento da mesma mensagem.","yes","16–17");
 step("post","Entregar a resposta","Gateway",G,"POST","{IMERCADO_URL}/api/sese027","imercado.proxy.ts:327–337 · GiM · MessageController.cs:237–242",
 "O GiM recebe a resposta de cancelamento. Existe endpoint para 020, mas o serviço de fila do Orquestrador bloqueia o envio de 020.",
 "Que sentido tem esta mensagem?","Compare origem e relatedTo da 027 com a 020 recebida. Confira a sessão FIX após o HTTP.");
 step("aplicar","Cancelar de acordo com o alcance",O,"Repositório","Serviço","applyItemCancellation / completePortabilityCancellation",cancel+"282–293, 351–377, 496–503",
 "O ramo individual cancela o item e verifica se resta algum. Na integral nós gravamos 8, liberamos a reserva e propagamos a decisão.",
 "Restou algum ativo aberto?","Confira a atualização por CommonID e o estado global. Em aceite integral verifique se a liberação chegou aos consumidores.");
 step("api","Solicitar cancelamento via B3i",O,B,"POST","assets-transactions/v1/cancel",update+"257–261, 653–656 · b3.proxy.ts:263–282",
 "Na alteração operacional elegível, nós validamos emissões anteriores e chamamos o serviço de cancelamento. Não é o PATCH de rejeição da autorização.",
 "A API aceitou a solicitação?","Confira CANCEL_PORTABILITY e resposta externa. Validação local de 0004 ou 0006 anterior pode impedir a chamada.","maybe","16–17");
};
