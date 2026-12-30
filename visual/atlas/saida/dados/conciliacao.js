"use strict";
chapters.conciliacao=()=>{
 const worker="CloudWatch · b3TransferStatusReconciliationWorker · protocolo, CommonID e operationRequestCode";
 const release="fixed-income-b3-transfer-release.service.ts:";
 stageOf("balcao","rf","Da posição à requisição","Para CDB, LCI, LCA e debêntures confirme primeiro o ambiente de negociação. RF listada segue a Depositária, não este comando. A importação manual do NoMe é de entrada.","CloudWatch · applicationEventsWorker · B3TransferSolicitationRequestedEvent e protocolo");
 step("evento","Verificar se é hora de lançar",O,"applicationEventsWorker","SQS",events,solicit+"137–217",
 "Ignoramos entrada, pedido já com código e estado diferente de 5. A criação, a aprovação e uma retomada não equivalem a três lançamentos.",
 "Por que o evento não gerou uma solicitação?","Procure B3_TRANSFER_SKIPPED_WAITING_OPERATIONAL_APPROVAL. Se o status já era 5, confira se havia código anterior.");
 step("lote","Preparar os lotes","PosRisk",O,"Serviço","fixedIncomeDto.unitPriceAcquire · rateReturn","fixed-income-asset-field.service.ts:83–149 · start-portability.service.ts:172",
 "Na criação, nós usamos PU positivo de aquisição do lote; sem ele, o PU da posição. Taxa do lote precede a do título. Não confunda PU de compra com valor atual ou financeiro total.",
 "O PU corresponde ao lote?","Compare a nota com data, quantidade disponível, indexador e taxa. Procure OUTGOING_RF_ACQUISITION_UNIT_PRICE_MISSING. Catálogo e e-Watcher não comprovam o preço pago.");
 step("itens","Preparar a operação",O,"Montador RF","Serviço","commonId · acquisitionDate · operationValue",solicit+"449–516, 1765–1799, 1930–1970",
 "Nós reunimos identificadores, quantidade, PU e data da operação de origem. A data de aquisição não é o vencimento. A deduplicação considera o CommonID quando presente.",
 "Dois lotes viraram uma operação?","Compare identificadores mantidos e descartados com cada lote. Não deduza duplicidade pela repetição do código CETIP.","maybe","15");
 step("conta","Selecionar o adquirente",O,"Cadastro / mensagens","Serviço","otcTransferAccountCode · otcAcquirerAccountCode",solicit+"1456–1538 · b3-transfer-acquirer-account.service.ts:55–118",
 "A conta transferidora é da origem. Para o adquirente priorizamos B3_NOTIFICATION, depois BROKERAGES por Sincad e por último DESTINATION_ACCOUNT. Em OUTROS pode faltar conta na mensagem.",
 "Foi usada uma conta de reserva?","Procure a fonte escolhida e avisos de ambiguidade ou indisponibilidade. Compare a conta da requisição com a da cessionária, não com a CBLC do investidor.");
 step("oauth","Autenticar a integração",O,"OAuth B3 Transfer","POST","integrationOauthUrl · alternativa /api/oauth/token",proxy+"1260–1313, 1339–1352, 1765–1788",
 "O proxy reutiliza o token da integração ou solicita outro com certificado. Essa credencial é distinta do token que representa a autorização do cliente.",
 "O erro ocorreu antes da solicitação?","Separe B3_INTEGRATION_OAUTH_TOKEN do POST financeiro. Falha ao obter acesso não demonstra recusa do título.");
 step("post","Lançar no NoMe",O,T,"POST","{B3_TRANSFER_API_URL}/solicitations",solicit+"217–257 · b3.proxy.ts:1826",
 "Nós enviamos a requisição com contas e operações pela integração autenticada da B3 Transfer. A resposta esperada contém operationRequestCode.",
 "O NoMe aceitou a requisição?","Compare data.operationRequestCode e o código no nível superior. Em timeout confirme o lançamento no NoMe antes de qualquer novo envio.","maybe","14–15");
 step("salvar","Guardar o código",T,O,"Resposta","operationRequestCode",solicit+"250–323",
 "Com código, registramos a referência e mantemos 5. No tratamento de erro, preservamos o código já recebido, se houver, e marcamos falha nos títulos afetados.",
 "O pedido tem código e item com falha?","Confira a ordem entre resposta, persistência e mudança de status. A presença do código não garante que a cessionária aceitou.");
 step("editar","Corrigir um título",X,O,"PUT",api+"custody/portability/operations/{protocolNumber}/assets","updatePortabilityOperationAssets.yml:8–12",
 "A edição de ativo é distinta do reenvio da solicitação. A alteração local não comprova mudança no NoMe.",
 "A correção foi aplicada no ativo certo?","Compare lote, data e preço após recarregar a tela. Verifique separadamente se já havia lançamento externo.");
 step("retry","Reenviar após conferência",X,O,"POST",api+"custody/fixed-income/operations/{protocolNumber}/b3-transfer/retry","fixed-income-operation-assets.use-case.ts:27–62",
 "Na saída existe caminho que limpa o rastreamento, atualiza itens elegíveis e volta à solicitação. Não é uma consulta nem uma ação segura para diagnóstico.",
 "É seguro solicitar nova tentativa?","Confirme com o operacional a situação da requisição anterior. Se ainda estiver ativa, interrompa a investigação antes de duplicar o lançamento.");
 stageOf("nome","nome","Conciliação por requisição e título","A consulta não depende de uma tela aberta. A cessionária pode acatar fora da Toro. O estado da requisição não substitui o detalhe das operações.",worker);
 step("privada","Solicitar conciliação","Consumidor não identificado",O,"POST",api+"portability/b3-transfer/status-reconciliation","enqueueB3TransferStatusReconciliation.yml:9–12",
 "A rota expõe o enfileiramento de conciliação. O chamador efetivo em produção não foi demonstrado.",
 "A execução veio da rota privada?","Compare a correlação de entrada com a publicação. Não atribua o evento a uma tela apenas pela proximidade do horário.","maybe");
 step("agenda","Selecionar pedidos","EventBridge",O,"Rotina","scheduleB3TransferStatusReconciliation","reconcileExpiringPortabilities.yml:51–57",
 "A agenda é horária, de 07:15 a 19:15 de Brasília. A execução depende do calendário operacional.",
 "Já houve oportunidade de conciliar?","Compare o horário do aceite com a próxima janela útil e a seleção do protocolo. Não confunda com o lookup de entrada.");
 step("fila","Distribuir conciliações",O,"Worker RF","SQS",recon,"serverless.yml:79–80, 265 · "+sync+"242–323",
 "O consumidor recupera os dados da STVM. Um código do evento diferente do código atual pode levar ao descarte da mensagem antiga.",
 "A fila trouxe uma referência obsoleta?","Compare eventOperationRequestCode e o código salvo. Uma mensagem ignorada por divergência não comprova indisponibilidade.");
 step("sync","Sincronizar pela tela",X,O,"GET",api+"b3/transfer/operations/sync","b3TransferOperationsSync.yml:14–16",
 "A sincronização operacional pode atualizar a base. Não é uma consulta passiva, apesar do verbo GET.",
 "Foi rotina ou sincronização assistida?","Cruze o horário da ação de tela com a execução. Não dispare a rota para reproduzir um incidente.");
 step("buscar","Recuperar o vínculo",O,T,"GET","{B3_TRANSFER_API_URL}/operations · commonId",sync+"343–390",
 "Na ausência do código nós tentamos resolvê-lo pelo identificador do item. Sem vínculo a consulta normal por requisição não prossegue.",
 "A pesquisa encontrou a mesma operação?","Confira o CommonID de cada título e o código persistido. Uma correspondência por emissor não basta.");
 step("consultar","Consultar operações",O,T,"GET","{B3_TRANSFER_API_URL}/operations · operationRequestCode",sync+"390–488 · b3.proxy.ts:1796",
 "Nós buscamos a requisição e lemos requestStatusCode e operationStatusCode. PEND. APR. CESSIONARIO pede conferência da contraparte; indisponibilidade não é recusa.",
 "A espera é legítima?","Confirme adquirente e horário com a contraparte. Para B3_TRANSFER_STATUS_RECONCILIATION_DEFERRED verifique a próxima janela e não trate a falha como status terminal.");
 step("agrupar","Conferir todos os lotes",T,O,"Resposta","operationsRequisitions → operations",sync+"1828–1846, 2448–2469, 2807–2845",
 "A normalização prioriza estado terminal das operações conhecidas, com preferência por finalizada. Sem esse resultado usa o estado da requisição. O cálculo é repetido para o título.",
 "Um lote foi aceito e outro não?","Confira cada operação vinculada, quantidade e situação. Uma FINALIZADA agregada não demonstra por si só que todo o volume saiu.","maybe");
 step("finalizar","Consolidar a saída",O,"Repositório","Serviço","changeStatusPreservingAssetStatuses",sync+"109–116, 2199–2269, 2478–2504",
 "Em 5 ou 12, com RF e ao menos um transferido, a conclusão exige os demais produtos encerrados. RF pendente, em processamento ou com falha impede avançar; aprovada exige finalização externa. Nós gravamos 6 antes dos envios.",
 "Por que a STVM não terminou?","Verifique RV, estruturados e fundos além da RF. Se o status já é 6, confira separadamente a entrega das mensagens e a baixa da posição.");
 step("sucesso","Informar os transferidos",O,"GiM via FIFO","SQS",gateway,sync+"2537–2550",
 "A rotina prepara 0001 e 0004 para os itens transferidos. O status local precede a confirmação de entrega.",
 "A conclusão saiu da fila?","Compare emittedSese037Statuses com as mensagens recebidas no GiM. Confirme o retorno de cada item, não só o primeiro envio.");
 step("recusado","Informar cada título fechado",O,"GiM via FIFO","SQS",gateway,sync+"2233–2248, 2551–2567",
 "A rotina prevê 0006 por título de RF fechado com itemRejection. Exclui o item ausente já recusado no tratamento específico.",
 "A 0006 era individual?","Confira o CommonID e a marca interna antes do proxy. A comunicação do título não deve cancelar a requisição inteira.");
 step("soltar","Liberar a reserva",O,"Fila de custódia","SQS",block,sync+"2487–2501",
 "Depois das mensagens, nós solicitamos desbloqueio e publicamos a conclusão. Este trecho não demonstra débito definitivo de RF.",
 "O saldo ainda aparece bloqueado?","Confronte publicação, consumo e posição. A equipe de custódia precisa confirmar a baixa; não reutilize o débito de listados como prova.");
 stageOf("liberar","nome","Após recusa integral","Não misture a recusa de um título com a recusa da STVM. A saída pede cancelamento, não o aceite ou a recusa de entrada.",worker);
 step("varrer","Revisitar recusas","EventBridge",O,"Rotina","scheduleB3TransferRejectionRelease","reconcileExpiringPortabilities.yml:30–36",
 "A janela configurada vai de 07:30 a 19:30 BRT, a cada hora. A varredura também procura divergência com transferência efetivada.",
 "A rotina encontrou a requisição?","Confira a seleção e o modo LOOKUP antes de esperar envio. A varredura não garante cancelamento.");
 step("ver","Revalidar pendência",O,T,"GET","{B3_TRANSFER_API_URL}/operations",release+"178–236",
 "Sem código válido o caminho de saída não consegue cancelar. Uma requisição finalizada retorna ALREADY_FINALIZED; outra terminal pode indicar NOTHING_PENDING.",
 "O NoMe já efetivou após a recusa?","Se ALREADY_FINALIZED, confronte títulos e posição e escale a divergência. Não presuma que a recusa local reverteu uma transferência.");
 step("cancelar","Pedir cancelamento no NoMe",O,T,"POST","{B3_TRANSFER_API_URL}/cancellations",release+"237–254 · b3.proxy.ts:1838",
 "Quando aplicável, nós enviamos o código da requisição no modo de liberação. /refusals é o ramo de entrada.",
 "A reserva externa foi liberada?","Verifique o resultado de B3_TRANSFER_REJECTION_RELEASE e a situação posterior no NoMe. Distingua cancelamento solicitado de saldo disponível.");
};
