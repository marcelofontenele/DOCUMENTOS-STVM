"use strict";
chapters.conciliacao=()=>{
phase("conciliar","rf","rf","Retentativas e conciliação","Em paralelo às decisões do backoffice, nós consultamos a situação na B3 e a comparamos com nossos registros. Chamamos essa comparação de conciliação. Os horários abaixo são de Brasília e dependem do calendário e das configurações.","reconcileExpiringPortabilities.yml:23–64 · process-b3-transfer-status-reconciliation.handler.ts:47–113");
hop("conciliar-lookup","Procurar contraparte","EventBridge",O,"Rotina","07:05–19:50 · minutos 05, 20, 35 e 50",{
 note:"Antes da aprovação, nós voltamos a consultar a origem a cada 15 minutos, das 07:05 às 19:50, sem depender de outra mensagem 0001.",
 where:"CloudWatch → reconcileExpiringPortabilities · scheduleIncomingCounterpartyTransferLookup",
 question:"Houve varredura pré-aprovação?",
 analysis:"Nós acompanhamos a seleção de pedidos nos minutos 05, 20, 35 e 50. Se o protocolo não aparece, o dia útil e a presença de títulos elegíveis ajudam a explicar a ausência."
});
hop("conciliar-agenda","Selecionar RF em 5","EventBridge",O,"Rotina","07:15–19:15 · minuto 15",{
 note:"Às 07:15 e depois a cada hora até 19:15, nós separamos os pedidos com renda fixa em 5, Em processamento. A rotina de vencimento roda em outro horário.",
 where:"CloudWatch → reconcileExpiringPortabilities · scheduleB3TransferStatusReconciliation",
 question:"O pedido ainda estava em processamento na hora da seleção?",
 analysis:"Nós consultamos o estado do pedido no momento da seleção. Se já estava em 12, o próximo passo é operacional no Virtual Open, não esperar que essa seleção volte a incluir o título."
});
hop("conciliar-fila","Consumir conciliação",O,"b3TransferStatusReconciliationWorker","SQS",recon,{
 note:"Nós usamos a mesma fila para pedir conciliação, localizar transferências e tratar liberações após recusa. Cada mensagem indica a tarefa a executar.",
 where:"CloudWatch → reconcileExpiringPortabilities e b3TransferStatusReconciliationWorker",
 question:"Qual rotina produziu a mensagem?",
 analysis:"Na mensagem B3TransferStatusReconciliationRequestedEvent, nós relacionamos requestedAt e correlationId à execução que publicou o evento. Uma mensagem de liberação de recusa não é uma tentativa de acatar."
},"schedule-incoming-counterparty-transfer-lookup.use-case.ts:108–124 · dependency-container.ts:1047–1073");
hop("conciliar-consultar","Consultar o NoMe",C,T,"GET","{B3_TRANSFER_API_URL}/operations",{
 note:"Nós consultamos a B3 Transfer para saber se há uma requisição que corresponda ao código e à conta do título.",
 where:"CloudWatch → b3TransferStatusReconciliationWorker · B3_TRANSFER_INCOMING_LOOKUP_BY_COMMON_ID",
 question:"A busca vazia persistiu?",
 analysis:"Até 09:40 de 30/12, nove protocolos somavam 113 consultas com a lista requisitions vazia. Dois deles tiveram aceite às 10:20:48 e 10:35:49. Uma lista vazia não prova que a origem deixou de lançar os títulos."
},"process-b3-transfer-status-reconciliation.use-case.ts:330–403");
hop("conciliar-auto","Reavaliar aprovação",C,O,"Direto","approveIfEligible → ApproveBackOfficePortabilityUseCase",{
 note:"Se a requisição apareceu, nós avaliamos se o pedido pode ser aprovado automaticamente. A localização sozinha não autoriza a movimentação.",
 where:"CloudWatch → b3TransferStatusReconciliationWorker · INCOMING_COUNTERPARTY_AUTO_APPROVAL_APPROVED",
 question:"A localização resultou em aprovação?",
 analysis:"Esse evento identifica a aprovação automática. Se não aparecer, nós comparamos a lista de títulos da origem com os ativos locais e observamos se há renda variável ou estruturados que exigem análise."
},"incoming-fixed-income-auto-approval.service.ts:200–239");
hop("conciliar-sync","Sincronizar pelo painel",X,O,"GET",api+"b3/transfer/operations/sync",{
 note:"No botão Sincronizar, nós pedimos uma conciliação naquele momento. A avaliação de aprovação pode continuar na fila depois da resposta da tela.",
 where:"Extranet → Painel Geral → Sincronizar · CloudWatch → b3TransferOperationsSync",
 question:"O clique disparou uma segunda etapa?",
 analysis:"Pelo protocolo e horário do clique, nós identificamos a execução da API. Se ela entregou o trabalho para a fila, o resultado aparece na execução seguinte, não na resposta do botão."
},"stvm-orchestrator.service.ts:346 · dependency-container.ts:981–996");
hop("conciliar-delegar","Delegar nova avaliação","Sync da API",C,"SQS",recon,{
 note:"Quando a automação está ativa, nós enviamos a avaliação da sincronização para a fila da conciliação de renda fixa.",
 where:"CloudWatch → b3TransferOperationsSync e b3TransferStatusReconciliationWorker",
 question:"A avaliação chegou ao consumidor?",
 analysis:"Nós relacionamos a hora da publicação à mensagem recebida. Isso ajuda a distinguir a solicitação do operador de uma execução agendada no mesmo minuto. Sem publicação, a configuração da fila é um ponto de análise."
},"incoming-fixed-income-auto-approval.service.ts:295–325");
hop("conciliar-privada","Solicitar conciliação","API privada",O,"POST",api+"portability/b3-transfer/status-reconciliation",{
 note:"Há também uma rota privada para nós solicitarmos conciliação. Não identificamos no código qual aplicação faz essa chamada.",
 where:"CloudWatch → enqueueB3TransferStatusReconciliation e fila indicada acima",
 question:"É possível identificar quem enfileirou?",
 analysis:"Nós relacionamos o requestId da chamada ao protocolo recebido na fila. O HTTP 202 informa que o pedido foi aceito para processamento; não indica quem chamou a rota."
},"enqueue-b3-transfer-status-reconciliation-handler.ts:17–31","maybe");
hop("conciliar-liquidacao","0004 · Liquidação recebida","B3 / contraparte",G,"FIX","sese.037 · 0004 → toro-imercado-delivery-prd.fifo",{
 note:"Quando chega a 0004 de um título, nós localizamos o ativo e comparamos a quantidade. Se estiver tudo certo, a RF pode ficar aprovada à espera do Virtual Open.",
 where:"CloudWatch → imercado-delivery-worker · sese.037 0004",
 question:"A quantidade confere?",
 analysis:"SESE_037_FIXED_INCOME_SETTLEMENT_QUANTITY_DIVERGENCE aponta quantidade diferente. SESE_037_FIXED_INCOME_SETTLEMENT_ASSET_NOT_FOUND indica que não encontramos o ativo. Em ambos os casos, o CommonID identifica o título a analisar."
},"process-sese-037.use-case.ts:2521–2629");
hop("conciliar-estado","Avançar para 12",C,"SQL Server","SQL","5 → 12 · Aguardando efetivação",{
 note:"Nós avançamos para 12 quando há pelo menos um título aprovado ou transferido, nenhum título em aberto e os demais produtos estão encerrados. Ainda falta a efetivação.",
 where:"CloudWatch → b3TransferStatusReconciliationWorker · INCOMING_FIXED_INCOME_AWAITING_EFFECTUATION",
 question:"Por que continuou em processamento?",
 analysis:"O final WAITING_OPEN_ASSETS aponta uma pendência de RF. WAITING_OTHER_ASSETS aponta outro produto. Em 30/12, duas entradas passaram a 12 cerca de dez minutos depois do aceite."
},"process-b3-transfer-status-reconciliation.use-case.ts:2275–2384");

phase("corrigir","rf","atraso","Correção de RF e retomada","Na tela de Renda Fixa, nós podemos corrigir dados, pedir uma nova tentativa ou registrar uma decisão. As três ações têm efeitos diferentes.","stvm-orchestrator.service.ts:364–427 · dependency-container.ts:748–760");
hop("corrigir-ler","Consultar título",X,O,"GET",api+"custody/portability/operations/{p}/assets/fixed-income",{
 note:"Nós abrimos o detalhe do título para entender o vínculo com a transferência e os dados que faltam.",
 where:"Extranet → STVM → Renda Fixa → dados do título",
 question:"Qual dado falta no título?",
 analysis:"Nós comparamos CommonID, código CETIP, taxa e situação individual com a requisição da origem. O número do protocolo representa o pedido inteiro e não substitui o CommonID."
});
hop("corrigir-editar","Corrigir dados",X,O,"PUT",api+"custody/portability/operations/{p}/assets",{
 note:"Quando alteramos um título, nós enviamos os campos corrigidos ao Orquestrador. O HTTP 202 confirma que o pedido de edição entrou na fila.",
 where:"Extranet → edição do ativo · CloudWatch → updatePortabilityOperationAssets",
 question:"O que foi solicitado na edição?",
 analysis:"Nós usamos o horário da edição e o protocolo para identificar o evento. O valor que aparece ao abrir o título novamente depois do processamento mostra se a alteração foi aplicada."
},"update-portability-operation-assets-handler.ts:26");
hop("corrigir-fila","Aplicar edição",O,E,"SQS",events,{
 note:"Pelo applicationEventsWorker, nós validamos o estado do ativo e aplicamos a edição que chegou pela fila.",
 where:"CloudWatch → applicationEventsWorker · PortabilityAssetOperationalUpdateRequested",
 question:"Por que uma edição aceita pela tela pode não aparecer?",
 analysis:"Se o título mudou entre o clique e o processamento, a edição pode deixar de ser permitida. Nós comparamos o estado no início da execução com a alteração solicitada."
},"process-application-events.handler.ts:233–234");
hop("corrigir-retomar","Retomar após taxa",E,C,"SQS",recon,{
 note:"Depois de uma correção de taxa, nós podemos recolocar o título na fila de conciliação para continuar o acatar.",
 where:"CloudWatch → applicationEventsWorker · INCOMING_FIXED_INCOME_RESUME_NOT_ENQUEUED",
 question:"A correção desbloqueou a taxa?",
 analysis:"Esse aviso significa que a retomada não foi enfileirada. Se o valor agora for válido, nós acompanhamos o mesmo CommonID na próxima rodada de conciliação."
},"process-portability-operation-assets-update.use-case.ts:232–368");
hop("corrigir-retry","Tentar acatar novamente",X,O,"POST",api+"custody/fixed-income/operations/{p}/b3-transfer/retry",{
 note:"Na entrada, o botão de nova tentativa pede que nós aceitemos o lançamento existente. Ele não cria outra solicitação de transferência.",
 where:"CloudWatch → retryFixedIncomeB3Transfer · origem RETRY",
 question:"O que está sendo repetido?",
 analysis:"Se o lançamento já aparece como finalizado no NoMe, nós acompanhamos a atualização pelo processo de conciliação. Repetir o acatar não cria uma nova pendência para a Toro."
},"fixed-income-operation-assets.use-case.ts:20–41");
hop("corrigir-direto","Decidir sem fila","API de decisão",O,"POST",api+"custody/fixed-income/operations/{p}/decision",{
 note:"Nesta rota, nós aplicamos a decisão na própria chamada e respondemos com HTTP 200. Não usamos a fila de resultados.",
 where:"CloudWatch → setFixedIncomePortabilityDecision",
 question:"Foi usada a rota de decisão direta?",
 analysis:"Nós ligamos FIXED_INCOME_DECISION_HANDLER_RECEIVED a FIXED_INCOME_DECISION_HANDLER_PROCESSED. Não esperamos registro no fixedIncomeModuleResultWorker para esta rota."
},"set-fixed-income-portability-decision-handler.ts:16–49");
hop("corrigir-tela","Enviar decisão pela tela",X,O,"POST",api+"portability/result/fixed-income/{p}",{
 note:"Na decisão individual da tela de RF, nós enviamos APPROVED ou REJECTED pelo CommonID. O HTTP 202 indica que a decisão entrou na fila.",
 where:"Extranet → Renda Fixa → decisão do item · CloudWatch → setPortabilityOutgoingResult",
 question:"O botão tinha um CommonID?",
 analysis:"Sem CommonID, a própria tela interrompe a ação. Com ele, nós identificamos o status enviado e acompanhamos a fila. A mensagem de sucesso da tela não significa que o NoMe já confirmou a transferência."
},"stvm-fixed-income-operations.component.ts:1225–1253");
hop("corrigir-resultado","Aplicar decisão de RF",O,"fixedIncomeModuleResultWorker","SQS",queue("fixed-income-module-result",true),{
 note:"No fixedIncomeModuleResultWorker, nós aplicamos o resultado ao título. O efeito depende de ele ainda precisar de aceite ou já estar aguardando o Virtual Open.",
 where:"CloudWatch → fixedIncomeModuleResultWorker · protocolo e CommonID",
 question:"Por que o resultado do título não encerrou a STVM?",
 analysis:"INCOMING_FIXED_INCOME_VIRTUAL_OPEN_SENT_WAITING_OTHER_ASSETS indica que a etapa desse título avançou, mas outros ativos ainda impedem a conclusão. Não é uma nova solicitação de acatar."
},"enqueue-portability-module-result.use-case.ts:24–43 · process-application-events.handler.ts:217–254");
};
