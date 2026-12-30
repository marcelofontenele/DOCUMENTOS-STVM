"use strict";
chapters.analise=()=>{
 const deliveryLog="CloudWatch · imercado-delivery-worker · protocolo, itemIndex e CommonID";
 stageOf("mensagem","gim","Entrega oficial e vínculo","Um protocolo pode ter vários itens e reentregas. A confirmação de recebimento não comprova elegibilidade.",deliveryLog);
 step("chave","Gravar a chave oficial",O,"SQL Server","SQL","[dbo].[UpdateAssetCommonId]","portability-request.repository.ts:732",
 "Quando aplicável, nós atualizamos a chave do ativo. O identificador provisório não comprova correspondência com a instrução recebida.",
 "O identificador continua provisório?","Confronte o título armazenado com o código e CommonID da mensagem original. Não vincule por semelhança do nome.");
 step("txid","Relacionar a transação",O,"SQL Server","SQL","[dbo].[UpdateAssetTxIdB3]","portability-request.repository.ts:696",
 "A referência de transação do ativo é distinta do protocolo do pedido e do identificador da mensagem.",
 "Qual TxId foi associado ao título?","Compare o identificador da transação com a referência usada no retorno da Depositária e verifique se o ativo é o mesmo.");
 step("fix","Receber XML da B3","B3",G,"FIX","PostTradingMessage · sese.037","GiM · FixApplication.cs:131–200, 265–299",
 "Nós identificamos o tipo da mensagem na sessão FIX e encaminhamos o conteúdo ao processamento do GiM.",
 "A sessão recebeu o item?","Compare o tipo XML e o horário de FromApp com o despacho. Mensagem desconhecida não equivale a item gravado.","yes","11–13","Kibana · Toro.iMercado.Gateway · FromApp e protocolo");
 step("fila","Entregar ao Orquestrador",G,"Delivery","SQS",delivery,"GiM · IMercadoDeliveryDispatcherService.cs:43–94",
 "O dispatcher publica na FIFO. O consumidor trata cada entrega; envio ao SQS não comprova o processamento.",
 "O consumidor iniciou?","Compare SendMessageAsync no GiM com a execução do delivery. Em repetição, confira a fila de falhas antes de classificar como perda.");
 step("status","Identificar a mensagem","Delivery",O,"Serviço","ProcessInboundSese037UseCase",sese+"348–382, 449–564",
 "Nós distinguimos solicitação, processamento, liquidação, rejeição e registro. Uma 0008 da contraparte sem categoria pode ser apenas registrada.",
 "É solicitação ou aviso da contraparte?","Confira categoria e status. Uma 0008 sem categoria não substitui a entrada oficial que vincula o ativo.");
 step("novo","Tratar pedido não localizado",O,"Repositório","Serviço","create · entrada oficial",sese+"1414–1480, 1823–1890, 2010",
 "A mensagem inicial pode criar o pedido em análise. Fora do prazo, existe criação cancelada. Confirme o sentido pelas instituições antes de atribuir à saída.",
 "O protocolo nasceu da mensageria?","Compare a primeira gravação com o webhook e o horário original da mensagem. Ausência de log do app não prova criação manual.","maybe");
 step("vinculo","Associar o CommonID",O,"Ativos","Serviço","processExistingPortabilityEntry",sese+"684–785, 861–948, 5951–5988",
 "Em pedido existente nós conferimos autorização pendente, reentrega e vínculo. Preservamos dados financeiros da saída; em listados, uma conta de destino válida pode substituir a provisória.",
 "O CommonID ficou no ativo correto?","Confronte código, lote e conta. SESE_037_0008_SKIPPED_ITEM_REDELIVERY indica repetição identificada, não uma nova transferência.");
 step("ausente","Avaliar item sem posição",O,"Revisão","Serviço","handleOutgoingItemWithoutAsset",sese+"1035–1140",
 "Na parcial elegível, RF ausente pode gerar recusa individual. COE sem correspondência pode ficar pendente. Não estenda essa regra a todo item ausente.",
 "O item ficou aguardando decisão?","Procure a observação do item no painel. Verifique autorização, estado, lote, requisição anterior e SESE037_OUTGOING_ITEM_REFUSAL_ENABLED antes de esperar 0006.","maybe");
 stageOf("responder","gim","Retorno ao iMercado","O fluxo de saída de mensagens serve a diferentes status e não é uma confirmação financeira.","CloudWatch · gatewayIMercadoWorker · messageId e protocolo");
 step("fila","Publicar resposta",O,"gatewayIMercadoWorker","SQS",gateway,sese+"712–726 · imercado-queue.service.ts:96–147",
 "Para recebimento elegível, a 0008 informa registro. Outras respostas usam a mesma infraestrutura, com finalidade diferente.",
 "A resposta saiu do delivery?","Associe o identificador do envio ao consumo da FIFO. Em ausência de nova 0008, descarte reentrega antes de investigar a DLQ.","yes","13");
 step("post","Encaminhar a notificação","gatewayIMercadoWorker",G,"POST","{IMERCADO_URL}/api/sese037","imercado.proxy.ts:27–100 · GiM · MessageController.cs:223–228",
 "Nós enviamos JSON com x-correlation-id. A aceitação HTTP do GiM não comprova aceite de negócio.",
 "O gateway aceitou o envio?","Compare status HTTP com a resposta do controlador. Havendo falha técnica, verifique as tentativas antes de responsabilizar a B3.");
 step("fix","Transmitir para a sessão",G,"B3","FIX","PostTradingMessage · XMLContent","GiM · MessageController.cs:42–130, 223–228",
 "O GiM delega o envio ao serviço FIX. Para concluir o diagnóstico ainda precisamos do retorno externo aplicável.",
 "A mensagem foi aceita pela contraparte?","Compare a sessão local e eventual tsmt.016. Não interprete a ausência de erro local como confirmação externa.","maybe","13","Kibana · Toro.iMercado.Gateway · envio FIX");
 step("processo","Transmitir processamento",G,"B3","FIX","sese.037 · 0001 · DELI","GiM · FixService.cs:384 · Lista externa 65 A5:B5",
 "O horário no XML de envio corresponde à sessão FIX, não à publicação anterior na FIFO. A 0001 informa processamento.",
 "Quando o GiM transmitiu a 0001?","Confronte o CommonID em imercado-fix-envio com o registro do gateway. Separe o primeiro processamento de uma nova emissão na conciliação.","maybe","13–15","Kibana · Toro.iMercado.Gateway · imercado-fix-envio");
 step("sucesso","Transmitir sucesso",G,"B3","FIX","sese.037 · 0004 · DELI","GiM · FixService.cs:384 · Lista externa 65 A8:B8",
 "O XML de envio informa sucesso. A mesma mensagem pode sair na aprovação antecipada ou após a conciliação de RF. A ordem depende do produtor.",
 "Qual etapa originou a 0004 no FIX?","Compare o horário deste envio com a publicação na FIFO e o resultado financeiro do mesmo item. O FIX pode sair depois de o produtor já ter solicitado desbloqueio.","maybe","14–16","Kibana · Toro.iMercado.Gateway · imercado-fix-envio");
 stageOf("decisao","aprovacao","Análise operacional","As consultas no Extranet não mudam o estado. Aprovar e revisar são alternativas, não etapas consecutivas.","Extranet · Painel Geral → detalhes do protocolo; CloudWatch · approveOperation, importOperations e revisão");
 step("listar","Consultar pedidos filtrados",O,"SQL Server","SQL","[dbo].[GetAllPortabilityRequests]","portability-request.repository.ts:255",
 "O repositório lista os pedidos conforme os filtros. O indicador de espera da contraparte pode coexistir com o status de análise.",
 "É um filtro ou uma transição?","Compare a resposta do GET com o histórico. O rótulo da aba não altera sozinho o status numérico do pedido.");
 step("sql","Persistir a revisão",O,"SQL Server","SQL","[dbo].[ReviewPortabilityRequest]","portability-request.repository.ts:1213 · review-portability.use-case.ts:172–229",
 "A decisão por item é gravada antes do envio em lote. Uma execução interrompida pode terminar entre as duas operações.",
 "A revisão foi gravada mas não publicada?","Compare o retorno da procedure com a tentativa de envio do lote e as mensagens efetivamente recebidas.");
 step("painel","Localizar a solicitação",X,O,"GET",ops,"Extranet · stvm-orchestrator.service.ts:92",
 "Nós consultamos o Painel Geral. A aba e o filtro podem ocultar um pedido sem que ele tenha sido excluído.",
 "A solicitação está visível?","Use a aba Todas e compare origem, produto e período. Só depois investigue a consulta de detalhe.");
 step("detalhe","Consultar detalhes",X,O,"GET",ops+"/{protocolNumber}","Extranet · stvm-orchestrator.service.ts:295",
 "Nós conferimos as contas, a modalidade e os ativos do pedido antes de decidir.",
 "Qual ativo está impedindo a decisão?","Compare os itens do detalhe com a mensagem por CommonID. Ativo ausente não é o mesmo que ativo recusado.");
 step("progresso","Consultar andamento",X,O,"GET",ops+"/internal/progress/{protocolNumber}","Extranet · stvm-orchestrator.service.ts:299",
 "O andamento interno ajuda a localizar o módulo pendente, sem modificar a transferência.",
 "O progresso explica a espera?","Cruze o estado mostrado com o último evento do módulo. Se houver diferença, procure a execução do consumidor.");
 step("importar","Importar aprovações",X,O,"POST",ops+"/import","import-portability-approvals.use-case.ts:65–79, 165–190",
 "Nós selecionamos pedidos em análise e aplicamos a aprovação por protocolo até o limite de execução. A planilha não cria saídas.",
 "A linha foi processada?","Procure o resultado individual do protocolo em importOperations. O sucesso do arquivo não prova execução de todas as linhas.");
 step("aprovar","Aprovar no painel",X,O,"POST",ops+"/{protocolNumber}","Extranet · stvm-orchestrator.service.ts:303 · riskApprovePortability.yml:9–14",
 "A ação passa por authVerify. A aprovação operacional não é o PATCH de autorização do investidor.",
 "Quem iniciou esta aprovação?","Diferencie uma requisição unitária de uma invocação por importação. Use a correlação para acompanhar a validação.");
 step("validar","Validar transição",O,"Risco","Serviço","canApproveBackOffice",approval+"201–297",
 "Nós verificamos estado, vínculo do investidor, itens aguardando decisão e RF. O alvo é Em processamento (5).",
 "Por que a aprovação não avançou?","Distinga transição inválida de divergência cadastral. Para ERR029 abra a revisão do item pendente em vez de repetir Aprovar.");
 step("revisar","Revisar por ativo",X,O,"POST",api+"custody/review/{protocolNumber}","review-portability.use-case.ts:109–231, 309–316",
 "Nós gravamos a revisão e publicamos eventos em lote antes de comunicar recusas individuais aplicáveis. Item especial pendente só admite recusa na revisão (ERR030).",
 "A revisão chegou aos módulos?","Verifique review e sendMessageBatch separadamente. Se o lote falhou, a decisão gravada não comprova envio da recusa individual.");
 step("block","Solicitar reserva da posição",O,"Fila de custódia","SQS",block,"asset-release.proxy.ts:240–312 · stvm-block.service.ts:96–112",
 "Na saída, nós agrupamos pela CBLC e deduplicamos por protocolo e indicador de bloqueio. A aplicação consumidora efetiva está a confirmar.",
 "A posição foi bloqueada duas vezes?","Compare os envios na criação e na aprovação, grupo e deduplicação. Duas tentativas não comprovam duas reservas; confira a posição.");
 step("eventos","Distribuir por produto",O,"applicationEventsWorker","SQS",events,approval+"367–538",
 "Nós publicamos eventos conforme ativos aptos: RF, comunicação, fundos e RV. A gravação de 5 pode ser adiada até depois do despacho.",
 "Qual publicação faltou?","Separe os subtipos pelo protocolo. Confira o consumidor de cada produto; uma execução bem-sucedida não comprova as demais.");
};
