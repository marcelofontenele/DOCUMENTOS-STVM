"use strict";
chapters.apoio=()=>{
phase("consultar","digital","fim","Consulta e acompanhamento","Nós usamos estas consultas para acompanhar os pedidos. Elas não transferem ativos e não são obrigatórias em todas as telas. A consulta geral de custódia para saída não faz parte da abertura da entrada.","serverless/functions/ · get-portability-operational-progress.use-case.ts:69–103");
hop("consultar-corretoras","Listar corretoras","Cliente da API",O,"GET",api+"brokerages",{
 note:"Nós fornecemos às aplicações a lista de corretoras cadastradas. Esta consulta não inicia uma portabilidade.",
 where:"Orquestrador → getBrokerages · resposta de /brokerages",
 question:"O cadastro retornou a instituição correta?",
 analysis:"Nós relacionamos o código da corretora escolhida ao participante indicado no pedido. A lista não demonstra, sozinha, que o app consultou essa rota naquela tentativa."
},"getBrokerages.yml · get-brokerages.use-case.ts:8");
hop("consultar-pedidos","Listar pedidos",A,O,"GET",api+"customer/{cblc}/requests",{
 note:"Nós listamos os pedidos associados à conta do cliente para que ele acompanhe as solicitações.",
 where:"CloudWatch → getUserRequests · filtro de conta da consulta",
 question:"O filtro está na conta do cliente?",
 analysis:"Nós distinguimos a CBLC do investidor da conta institucional de balcão. Se um pedido não aparece na lista, a consulta pelo protocolo ajuda a identificar um problema de filtro."
},"getUserRequests.yml");
hop("consultar-pedido","Abrir pedido",A,O,"GET",api+"customer/requests/{p}",{
 note:"Nós retornamos o detalhe da solicitação identificada pelo protocolo da B3.",
 where:"CloudWatch → getUserRequest · parâmetro protocolNumber",
 question:"O protocolo consultado é o base?",
 analysis:"O número usado aqui identifica a solicitação inteira. Se o código veio de uma mensagem por ativo, nós distinguimos o protocolo base do sufixo que identifica o item."
},"getUserRequest.yml");
hop("consultar-historico","Consultar histórico","API de consulta",O,"GET",api+"custody/operations/status/{p}",{
 note:"Nós disponibilizamos o histórico de mudanças do pedido. Esse histórico não é uma lista de todas as mensagens recebidas.",
 where:"Extranet → histórico do protocolo · CloudWatch → getPortabilityStatusHistory",
 question:"O que mudou no protocolo?",
 analysis:"Nós comparamos a hora das mudanças com a chegada de mensagens dos itens. Um ativo pode avançar sem alterar o status do pedido inteiro."
},"getPortabilityStatusHistory.yml");
hop("consultar-csv","Exportar lista",X,O,"GET",api+"custody/operations/download",{
 note:"No Painel Geral, nós podemos baixar uma lista para conferência. O arquivo não é a planilha usada para cadastrar posições no Virtual Open.",
 where:"Extranet → Painel Geral → filtros e download da lista",
 question:"A seleção da exportação é equivalente à tela?",
 analysis:"Nós mantemos o mesmo intervalo, produto e origem ao comparar a tela com o arquivo. Uma seleção diferente pode mudar o número de linhas sem que nenhum ativo tenha desaparecido."
},"getOperationDownload.yml");
hop("consultar-ativos","Consultar por categoria",X,O,"GET",api+"custody/portability/operations/{p}/assets/{assetCategory}",{
 note:"Nós consultamos os ativos do protocolo por produto. Um ativo recebido em uma categoria da B3 pode aparecer em outra categoria interna.",
 where:"Extranet → detalhes da operação → lista por produto",
 question:"O item está em outra categoria?",
 analysis:"Nós relacionamos o CommonID à categoria local. Um certificado com o prefixo COE+ deve ser pesquisado em renda fixa, mesmo quando a mensagem original dizia OUTROS."
},"getPortabilityOperationAssets.yml · stvm-orchestrator.service.ts:416–420");

phase("apoio","balcao","rf","Dados de apoio da RF","Estas consultas complementam dados dos títulos de renda fixa. Nós podemos usar uma ou várias delas, conforme a informação disponível. Consultar um cadastro não movimenta o ativo.","fixed-income-catalog.proxy.ts:78–81, 229–248, 313–316");
hop("apoio-api","Consultar operações","API de consulta",O,"GET",api+"b3/transfer/operations",{
 note:"Nós oferecemos uma rota para consultar operações de balcão sem iniciar automaticamente uma sincronização.",
 where:"Orquestrador → b3TransferOperations · endereço da requisição",
 question:"A chamada apenas leu os dados?",
 analysis:"Na chamada /operations nós lemos os dados. O caminho /operations/sync tem outra finalidade: pode solicitar uma atualização. Um retorno de leitura não demonstra que o estado local mudou."
},"b3TransferOperations.yml");
hop("apoio-operacoes","Buscar página no NoMe",O,T,"GET","{B3_TRANSFER_API_URL}/operations",{
 note:"Quando precisamos das operações do NoMe, nós enviamos filtros e recebemos a lista em páginas. A consulta começa na página 1 com 50 registros, salvo configuração da chamada.",
 where:"CloudWatch → B3_TRANSFER_OPERATIONS_LOOKUP · filtros page e page-size",
 question:"Todas as páginas foram lidas?",
 analysis:"Antes de concluir que a requisição não existe, nós consideramos todas as páginas consultadas. Um item que não aparece na primeira pode estar em outra página."
},"b3.proxy.ts:476–495");
hop("apoio-ativo","Consultar título",O,"BUS Fixed Income","GET","{BUS_FIXED_INCOME_PRIVATE_API}/api/fixedIncome?ID={id}",{
 note:"Nós usamos o identificador interno do título para buscar características no catálogo BUS Fixed Income.",
 where:"Orquestrador → fixed-income-catalog.proxy.ts · /api/fixedIncome",
 question:"O identificador é o interno do título?",
 analysis:"O parâmetro ID identifica o título no catálogo, não a transferência. Nós relacionamos o dado devolvido ao papel que está sendo completado, sem substituir o CommonID."
});
hop("apoio-catalogo","Listar títulos ativos",O,"RF Bonds","GET","{FIXED_INCOME_BONDS_API}/v1/bond?active=true",{
 note:"No catálogo RF Bonds, nós consultamos os títulos ativos para completar as características que faltam, inclusive na importação manual.",
 where:"Orquestrador → fixed-income-catalog.proxy.ts · /v1/bond",
 question:"O ativo aparece no catálogo ativo?",
 analysis:"O filtro active=true limita o retorno. Se o código CETIP não aparece nesse catálogo, isso não significa que a operação também esteja ausente no NoMe."
});
hop("apoio-cetip","Consultar por CETIP",O,"BUS Fixed Income","GET","{BUS_FIXED_INCOME_PRIVATE_API}/api/bonds?InstrumentID={cetipCode}",{
 note:"Nós também podemos consultar o catálogo pelo código do instrumento na CETIP.",
 where:"Orquestrador → fixed-income-catalog.proxy.ts · /api/bonds",
 question:"O código de instrumento está normalizado?",
 analysis:"Nós relacionamos InstrumentID ao CetipCode salvo. No COE, o código do instrumento usado no balcão pode aparecer sem o prefixo COE+ da mensagem original."
});
hop("apoio-stream","Consumir e-Watcher","StvmIntegration","e-Watcher","Streaming","Operações e características",{
 note:"Pelo StvmIntegration, nós recebemos operações e características do e-Watcher. Isso não significa que o fluxo antigo de pré-operações esteja ativo.",
 where:"StvmIntegration → rotina b3EWatcherCharacteristic · Orquestrador → stages/prd.stage.yml",
 question:"O evento pertence ao legado?",
 analysis:"A configuração USE_STVM_INTEGRATION_TRANSFER_FLOW está desligada no arquivo analisado. Ela se refere ao caminho antigo de pré-operações, não à chegada de características pela fila."
},"stages/prd.stage.yml:28 · fluxo/03-contratos-modulos.md §3.5");
hop("apoio-dados","Atualizar características","StvmIntegration","b3EWatcherCharacteristicsWorker","SQS",queue("b3-ewatcher-characteristics",true),{
 note:"Nós enviamos as características do título para uma fila separada, lida pelo b3EWatcherCharacteristicsWorker.",
 where:"CloudWatch → StvmIntegration e b3EWatcherCharacteristicsWorker · código do título",
 question:"O dado complementar foi recebido?",
 analysis:"Nós comparamos a publicação na origem com o processamento no Orquestrador. A gravação das características não registra liquidação nem confirma que o título foi transferido."
},"StvmIntegration · b3-e-watcher/handler.ts · serverless.yml:84–86, 321–322","maybe");
hop("apoio-fila","Receber evento de operação","Produtor não identificado","b3EWatcherOperationEventsWorker","SQS",queue("b3-ewatcher-operation-events"),{
 note:"Quando chega um aviso de operação, nós podemos pedir uma nova conciliação. Ainda não identificamos qual serviço publica o aviso inicial.",
 where:"CloudWatch → b3EWatcherOperationEventsWorker · AWS SQS → fila de conciliação",
 question:"Há prova de publicação na fila de operações?",
 analysis:"Nós distinguimos a mensagem recebida da mensagem que solicita a conciliação. O nome da função que leu o primeiro aviso não identifica quem o produziu."
},"serverless.yml:81–83, 293–294 · fluxo/04-fluxos.md §4.7","maybe");

phase("suporte","digital","falha","Exceções e monitoramento","Alguns caminhos só aparecem em falhas ou em atividades de suporte. Nós os mostramos à parte para não dar a impressão de que toda entrada passa por eles.","reconcileExpiringPortabilities.yml:23–64 · stages/prd.stage.yml:47–49");
hop("suporte-webhook","Entrada HTTP alternativa","Produtor não identificado",O,"POST",api+"webhooks/imercado",{
 note:"Nós oferecemos uma rota alternativa para colocar uma mensagem na fila de entrada. Ela não é o retorno da B3i nem comprova passagem pela conexão FIX do GiM.",
 where:"CloudWatch → iMercadoWebhookReceiver e imercado-delivery-worker",
 question:"Qual foi o canal de ingresso?",
 analysis:"Nós relacionamos o messageId recebido pela rota ao registro na fila. Se não houver evento no GiM, essa origem alternativa é uma possibilidade, não uma conclusão."
},"receive-imercado-webhook.use-case.ts:29–58","maybe");
hop("suporte-prazo","Avaliar vencimento","EventBridge",O,"Rotina","07:00–19:00 BRT · hora cheia",{
 note:"Na hora cheia, nós avaliamos os pedidos que chegaram ao prazo interno. O cálculo parte de 48 horas úteis e considera o fim do dia no horário de Brasília.",
 where:"CloudWatch → reconcileExpiringPortabilities · campo DueDate do pedido",
 question:"Qual prazo venceu?",
 analysis:"Nós comparamos a data usada na criação e o calendário local com o vencimento gravado. Esse prazo é diferente das quatro horas que o investidor tem para confirmar na origem."
},"portability-deadline.service.ts:15–36");
hop("suporte-sla","Sanear lote","API de suporte",O,"POST",api+"custody/operations/sla/remediation",{
 note:"Esta rota de suporte pode alterar pedidos de um lote. O painel apenas explica o caminho e não executa a operação.",
 where:"CloudWatch → remediatePortabilitySla · registro da solicitação e resultado por protocolo",
 question:"Houve apenas simulação ou alteração?",
 analysis:"No campo dryRun, nós identificamos se a execução simulou as mudanças. Depois, o resultado individual mostra o que aconteceu com cada pedido. Não é necessário repetir a operação para investigar."
},"remediatePortabilitySla.yml · remediate-portability-sla-handler.ts:37–45");
hop("suporte-sync","Sincronização B3i desativada","Rotina B3i",B,"GET","{B3_API_URL}/assets-transactions/v1/portabilities",{
 note:"Nós temos código para consultar o estado dos pedidos na B3i. Na configuração de produção analisada, essa sincronização está desligada e em modo de simulação.",
 where:"Orquestrador → stages/prd.stage.yml · CloudWatch → reconcileExpiringPortabilities",
 question:"A sincronização estava ativa?",
 analysis:"B3I_SYNC_ENABLED=false e B3I_SYNC_DRY_RUN=true descrevem o arquivo analisado. Para saber se houve correção real, precisamos de evidência da execução implantada. A existência da rota não garante recuperação."
},"b3.proxy.ts:172–190 · stages/prd.stage.yml:47–48");
hop("suporte-dlq","Monitorar filas de erro","EventBridge","Monitor DLQ","Rotina","09:00 BRT · segunda a sexta",{
 note:"De segunda a sexta, às 09:00 de Brasília, nós consultamos a idade das mensagens nas filas de erro e podemos avisar o time pelo Slack. O alerta não reprocessa a mensagem.",
 where:"AWS SQS → métricas da fila de erros e CloudWatch → reconcileExpiringPortabilities → monitorDeadLetterQueues",
 question:"Por que não houve alerta?",
 analysis:"Nós relacionamos a idade da mensagem ao limite configurado naquele horário. Se a falha encerrou o processamento sem chegar à DLQ, ela não aparece nesse monitor."
});
};
