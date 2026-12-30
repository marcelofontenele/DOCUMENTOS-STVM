"use strict";
chapters.rotinas=()=>{
 const due="reconcile-expiring-portabilities.use-case.ts:",schedule="reconcileExpiringPortabilities.yml:",b3sync="b3i-portability-status-sync.use-case.ts:";
 stageOf("prazo","prazo","Prazos diferentes, decisões diferentes","Use a data de vencimento do pedido e confira a janela do job. Não converta espera legítima em incidente por ausência de uma execução.","CloudWatch · reconcileExpiringPortabilities · job, horário, protocolo e resultado");
 step("agenda","Verificar vencimentos","EventBridge",O,"Rotina","cron(0 10-22 * * ? *)",schedule+"23–29 · "+due+"30–50, 163–231",
 "De hora em hora, 07:00–19:00 BRT, a rotina avalia os candidatos. Há limite de 100 expirações de saída sem autorização por execução.",
 "O pedido entrou no lote?","Compare DueDate com o horário da seleção e o limite do ciclo. Se não houve seleção, confira a próxima hora agendada.");
 step("recuperar","Registrar autorização indicada pela B3",O,"Repositório","Serviço","OUTGOING_AUTHORIZED_ON_B3_CLIENT_APPROVAL_RECORDED",due+"353–370, 499",
 "Na saída em 1 ainda dentro do prazo, GatewayReceivedAt válido permite registrar a autorização e levar a 4.",
 "O pedido já recebeu mensagem oficial?","Compare a data válida de recebimento com o vencimento. Não tome o horário de criação do pedido pelo da mensagem.");
 step("cancelar","Cancelar por falta de autorização",O,"Repositório","Serviço","OUTGOING_CLIENT_NOT_AUTHORIZED_DUE_DATE_CANCELLATION",due+"208–231, 513–545",
 "Sem mensagem da B3, saída em 1 vencida segue para desbloqueio e cancelamento (8). A regra por CreatedAt mais quatro horas restringe-se à entrada.",
 "Foi expiração ou rejeição explícita?","Procure o nome da regra no job. Compare com uma chamada do cliente a rejectPortabilityAuthorization e confira a liberação.");
 step("recusar","Recusar por prazo vencido",O,"Gateway","SQS",gateway,due+"31–45, 181–218, 401–428, 601–621",
 "Nos estados 2, 3 e 4 vencidos ou saída em 1 vencida com evidência da B3, a rotina segue para recusa. No caminho aplicável publica 0001 e 0006.",
 "A recusa se completou?","Compare DUE_DATE_EXPIRED_REJECTION e OUTGOING_AUTHORIZED_ON_B3_DUE_DATE_REJECTION. Verifique entrega, motivo e histórico.");
 step("sync","Sincronizar B3i · desabilitado","EventBridge",O,"Rotina","b3iPortabilityStatusSync · 18:10–23:10 BRT",schedule+"44–50 · prd.stage.yml:47–48",
 "Implementado, porém desabilitado na configuração PRD versionada. B3I_SYNC_ENABLED=false e B3I_SYNC_DRY_RUN=true. Não conte com recuperação automática por essa via.",
 "A sincronização realmente gravou algo?","Confira a versão implantada e dryRun. Uma decisão UPDATED em simulação não altera a STVM.","maybe");
 step("consultar","Comparar estado externo",O,B,"GET","assets-transactions/v1/portabilities",b3sync+"35–42, 388–394, 606–619 · b3.proxy.ts:174–183",
 "Quando habilitada, a rotina consulta a lista e pode carregar ativos. HTTP 403 ou 429 interrompe o ciclo. A simulação não escreve.",
 "A comparação foi interrompida?","Procure a primeira recusa de acesso ou limitação antes de interpretar SKIPPED. Não repita consultas transacionais.","maybe","84–85");
 step("sla","Remediação assistida","Operação",O,"POST",ops+"/sla/remediation","remediatePortabilitySla.yml:15–18 · remediate-portability-sla-handler.ts:43",
 "A rota de remediação é uma ação operacional distinta da agenda. Não foi executada nesta investigação.",
 "Houve ação manual?","Procure a chamada da função com o protocolo e verifique parâmetros, simulação e decisão antes de atribuir uma mudança ao job.");
 stageOf("apoioSaida","prazo","Exceções e observabilidade","Rotinas auxiliares não constituem uma etapa financeira obrigatória. A existência de configuração não comprova a execução.","CloudWatch · job, fila, idade da mensagem, ID de entrega e protocolo");
 step("resultado","Reconhecer o contrato legado","StvmIntegration",O,"POST","{ORCHESTRATOR_API_URL}/portability/result/fixed-income/{protocolNumber}","StvmIntegration · orquestrator.service.ts:35–66 · Orquestrador · stvm-integration.proxy.ts:22–38",
 "Existe callback legado com chave de API e resposta esperada 204. O proxy de pré-operações apenas registra STVM_INTEGRATION_PRE_OPERATIONS_SKIPPED. Não é um passo normal da saída digital.",
 "Este resultado veio do legado?","Identifique o emissor e a categoria fixed-income. Não atribua o retorno ao e-Watcher nem à conciliação sem evidência.","maybe");
 step("dlq","Monitorar filas de falha","EventBridge",O,"Rotina","monitorDeadLetterQueues",schedule+"58–64",
 "Segunda a sexta às 12:00 UTC, 09:00 BRT, o job monitora mensagens próximas da expiração. Alerta não executa redrive.",
 "Qual consumidor parou?","Localize a fila de origem, o último processamento e a idade da mensagem. Não reenvie sem verificar idempotência e estado do pedido.");
 step("watcher","Ler eventos de operação","e-Watcher","StvmIntegration","Rotina","b3EWatcherOperation","StvmIntegration · serverless/functions.yml:30–48",
 "Com B3_EWATCHER_OPERATION_ENABLED, a agenda prevê leitura a cada 5 min úteis da semana entre 08:00 e 20:55 BRT e outra janela às 02:30 UTC de segunda a sábado.",
 "É evento de operação ou de característica?","Compare isOperation e o processamento posterior. A operação recebida não comprova débito nem substitui o PU de aquisição.");
 step("processar","Distribuir evento e backup","StvmIntegration","Processador e arquivo","SNS","b3EWatcherOperationProcess / b3EWatcherBackup","StvmIntegration · serverless/functions.yml:30–70 · b3-e-watcher-backup/handler.ts:114",
 "O legado distribui o evento para processamento e cópia. Não atribuímos a ele a criação do pedido digital.",
 "A cópia prova processamento?","Compare a gravação no backup com a execução do consumidor de operações. Uma cópia em S3 não demonstra atualização do título.");
 step("evento","Receber evento de operação","Fila e-Watcher",O,"SQS","toro-stvm-orquestrador-b3-ewatcher-operation-events-prd","process-b3-ewatcher-operation-events.handler.ts:14–61",
 "O handler aceita referência de protocolo ou requisição e solicita conciliação. O produtor desta fila precisa ser identificado por evidência, não pelo nome.",
 "Como o evento se liga à STVM?","Compare operationRequestCode e protocolo com os dados da requisição. Não ligue automaticamente o backup legado a esta fila.","maybe");
 step("erro","Tratar erro de transporte",G,O,"FIX","tsmt.016 via delivery","process-tsmt-016.use-case.ts:26–106",
 "Quando o erro pode ser associado ao protocolo nós atualizamos o rastreamento de transporte. Sem correlação, o erro não identifica uma STVM.",
 "O erro pertence à mensagem investigada?","Cruze o identificador da mensagem e a direção. Falha técnica não comprova recusa de negócio nem ausência de movimentação.");
 step("registro","Registrar mensagem de acompanhamento",G,O,"FIX","sese.017 via delivery","process-sese-017.use-case.ts:55–106",
 "O handler pode marcar recebimento no gateway e registrar o estado atual no histórico. Isso não demonstra uma nova transição financeira.",
 "O estado mudou ou só foi registrado?","Compare o status anterior com o histórico e o campo gatewayDeliveryStatus antes de atribuir efeito à mensagem.");
};
