"use strict";
chapters.inicio=()=>{
 const log="CloudWatch · startPortabilityOutgoing · requestId antes do protocolo, depois correlationId e protocolo";
 stageOf("consulta","origem","Consultas auxiliares","Contratos disponíveis com authVerifyHubExtranetPowerBi. A ordem das consultas no aplicativo não foi comprovada.","CloudWatch · getCustody, getBrokerages ou checkRestrictionsByCustomer · horário e requestId");
 step("fgc","Filtrar títulos bloqueados",O,"SQL Server","SQL","[dbo].[GetFGCBlockedAssets]","posrisk.service.ts:18–76 · assets-repository.ts:13–33",
 "Na custódia disponível, nós filtramos Tesouro e não integrados e consultamos códigos CETIP. Um retorno blocked para o mesmo código retira o título da posição elegível.",
 "O título aparece na B3 e não na Toro?","Compare o código CETIP com Ativos FGC encontrados. Diferencie exclusão confirmada de falha SQL ou posição vazia.");
 step("corretoras","Pesquisar instituições","Canal",O,"GET",api+"brokerages","getBrokerages.yml:8–12","A lista permite identificar a instituição. Não valida a conta individual no destino.","O cadastro contém a instituição?","Confronte o código institucional com o destino solicitado. Não use o nome comercial como chave de conta.");
 step("custodia","Ver posição","Canal",O,"GET",api+"custody/{cblc}","getCustody.yml:8–12","Nós consultamos a custódia por conta. Uma posição anterior não garante saldo na autorização.","Qual conta foi consultada?","Compare a conta selecionada com a conta autorizada no início e a data da posição, sem exportar identificadores.");
 step("posrisk","Consultar posição consolidada",O,"PosRisk","GET","{CONSOLIDATE_POSITION_API}/{cblc}","posrisk.proxy.ts:32–73","Nós lemos a posição consolidada pela CBLC. Quantidade em carteira não implica disponibilidade integral.","O saldo está disponível?","Compare posição, quantidade bloqueada e quantidade solicitada. Separe resposta vazia de falha na consulta.");
 step("restricao","Consultar restrições","Canal",O,"GET",api+"customer/restrictions/{cblc}","checkRestrictionsByCustomer.yml:8–12","A consulta expõe restrições do cliente; não é uma decisão operacional do painel.","A restrição já era visível?","Compare o retorno dessa consulta com a validação na criação; uma consulta anterior não substitui a nova verificação.");
 step("vf","Verificar restrição financeira",O,"Virtual Finance","GET","/transfer/withdrawal/customers-with-restrictions?cblc={cblc}","virtualfinance.proxy.ts:76–95","Nós consultamos restrições financeiras. O serviço é distinto da consulta de posição.","O serviço respondeu com restrição?","Confira o retorno de Virtual Finance antes de atribuir o impedimento a saldo ou a cadastro.");
 step("proventos","Ler proventos",O,"Virtual Finance","GET","/proceed/{cblc}/{data}","virtualfinance.proxy.ts:129–150","A consulta depende da conta e do dia. A posição do papel não comprova provisionamento do provento.","A data consultada é a da decisão?","Compare data e código do evento com o provisionamento. Não deduza elegibilidade só pelo ticker.");
 stageOf("pedido","origem","Início na instituição de origem","A Toro detém a posição. O contrato confirma a fronteira HTTP, não a sequência de telas do aplicativo.",log);
 step("auth","Autorizar acesso","API Gateway","authVerifyHub","Lambda","authVerifyHub · TTL 0","startPortabilityOutgoing.yml:10–16",
 "Antes de invocar o handler, o gateway exige autorização. A conta CBLC vem do contexto, não do corpo.",
 "A chamada passou pelo autorizador?","Compare o acesso no gateway com o requestId da Lambda. Uma negativa antes da função não é recusa da B3.");
 step("jwt","Verificar o contexto","authVerifyHub","Lambda de autenticação","Lambda","JWT_AUTHORIZER_FUNCTION_NAME","authHub.ts:12–28 · authVerifyHub.yml:4",
 "Nós invocamos o autorizador configurado e interpretamos o retorno. A identidade do investidor não vem de um campo livre do formulário.",
 "A conta veio no contexto?","Separe erro da invocação de uma autorização sem CBLC. A autorização de acesso não expressa uma decisão sobre a portabilidade.");
 step("api","Receber a solicitação","Canal digital",O,"POST",api+"custody/portability/outgoing","serverless.yml:31 · create-outgoing-portability-handler.ts:23–95",
 "Nós lemos o JSON, a conta autorizada e o IP. Na parcial, start-portability-outgoing.use-case.ts:601–620 rejeita quantidade menor ou igual a zero em ações, proventos, opções e RF. Não comprova saldo suficiente nem inclui fundos e estruturados nessa guarda.",
 "O pedido entrou com corpo válido?","Procure o início da solicitação e a validação do JSON. Separe HTTP 400 de 422 com mensagens e de falha 500; nenhum deles confirma liquidação.");
 step("usuario","Identificar as duas contas",O,"Cadastro","Serviço","loadValidUserByClientCode",start+"103–141",
 "A CBLC selecionada identifica a origem. destinationInvestorCode sem conteúdo interrompe a criação; não é o documento da corretora.",
 "Falta a conta do destino?","Na validação procure destinationInvestorCode. Se houver conta, confira a CBLC autorizada antes de investigar a posição.");
 step("travas","Consultar restrições",O,"Validação","Serviço","validateCanCreatePortability",start+"162–191",
 "Nós aguardamos a verificação de restrições e a montagem da posição em paralelo.",
 "A restrição impediu a criação?","Separe a exceção de restrição da montagem dos ativos pelo mesmo correlationId. Uma posição lida não comprova elegibilidade.");
 step("posicao","Montar os ativos",O,"Custódia","Serviço","portabilityBuildPromise",start+"166–221",
 "Sem ativo elegível não prosseguimos. A lista interna será comparada com os itens compatíveis após a resposta externa.",
 "Restou algum ativo?","Confronte os códigos solicitados com totalInternalAssets. Uma exclusão antes do POST não foi provocada pelo retorno da B3.");
 step("sobreposicao","Pesquisar pedido em aberto",O,"Pedidos ativos","Serviço","findOverlappingActivePortability",start+"247–280",
 "Quando a busca encontra sobreposição impeditiva, nós interrompemos antes da chamada à B3.",
 "É uma nova solicitação ou uma sobreposição?","Localize PortabilityAlreadyInProgress e o status anterior. Investigue o protocolo em andamento antes de repetir o envio.");
 step("oauth","Obter acesso quando necessário",O,"OAuth B3","POST","authConfig.urlToken · IMERCADO",proxy+"1441–1489, 1712–1730, 1972–1996",
 "Nós reutilizamos token válido por fonte. Sem ele, solicitamos acesso por formulário com certificado; no POST usamos Bearer. Uma falha elegível permite uma repetição.",
 "Duas tentativas são duas solicitações?","Compare REQUEST_ACCESS_TOKEN, retryAttempt e o POST de negócio. A renovação não é uma nova portabilidade.");
 step("b3","Informar ativos e categorias",O,B,"POST","assets-transactions/v1/transactions",proxy+"207–234 · "+start+"280–330, 773–810",
 "Com conexão habilitada, nós enviamos origem, destino, contas, modalidade e ativos. Para RF o montador exige código CETIP.",
 "Houve comunicação externa?","Procure POST_START_TRANSACTION e o número retornado. Em modo LOCAL, o número é gerado aqui e não comprova registro externo.","yes","11");
 step("retorno","Interpretar o retorno",B,O,"Resposta","data.protocolNumber · messages",start+"330–414",
 "Sem protocolo o fluxo conectado falha. Mesmo com número, nós aplicamos as mensagens e recontamos os ativos compatíveis antes de gravar.",
 "O HTTP 200 trouxe um pedido aproveitável?","Confira responseMessagesCount e os itens que restaram. Separe ausência de protocolo de exclusão dos últimos ativos.","yes","11");
 step("local","Gerar número local",O,O,"Alternativa","shouldClientConnect = false",start+"306–318",
 "Sem conexão para a conta nós geramos o protocolo. A disponibilidade desse ramo em produção está a confirmar.",
 "Quem emitiu o número?","Busque mode LOCAL na resposta da criação. Não use o formato do protocolo para atribuir autoria à B3.","maybe");
 stageOf("registro","registro","Persistência na origem","Este caminho corresponde ao pedido feito na Toro; o convite externo tem outra gravação.",log);
 step("gravar","Gravar pedido e ativos",O,"SQL Server","SQL","[dbo].[CreatePortabilityRequest]",start+"431–464 · portability-request.repository.ts:126–180",
 "A nova saída pelo POST da Toro começa em 4 (start-portability.service.ts:421–423). Se created for falso, nós devolvemos o protocolo existente sem repetir o bloqueio nem os eventos deste trecho.",
 "A gravação era inédita?","Procure alreadyExisted. Em duplicidade, verifique a primeira execução; a segunda não recupera uma publicação que falhou.");
 step("bloqueio","Solicitar bloqueio",O,"Custódia","Serviço","blockAfterPersistence","outgoing-portability-asset-blocking.service.ts:12–59",
 "Só após a nova gravação nós tentamos enfileirar o bloqueio. Isso não demonstra que a posição foi efetivamente reservada.",
 "Houve tentativa de bloqueio?","Verifique a CBLC e o resultado de blockAssetsAtQueue. Depois confira a posição no consumidor, não apenas o retorno do POST.");
 step("evento","Notificar recebimento",O,"Eventos","Evento","PortabilityReceiveEvent","outgoing-portability-event-publisher.service.ts:24–35, 68–95",
 "Nós publicamos protocolo e datas do pedido antes do evento de solicitação de RF.",
 "O primeiro envio terminou?","Compare início e sucesso do QueueSend pelo subtipo PortabilityReceiveEvent. Erro após a gravação não implica rollback.");
 step("rf","Pedir avaliação de RF",O,"Eventos","Evento","B3TransferSolicitationRequestedEvent","outgoing-portability-event-publisher.service.ts:24–61",
 "O segundo envio carrega protocolo e correlação. Cabe ao consumidor decidir se há título a lançar.",
 "O evento chegou à fila?","Localize o sucesso do segundo subtipo. Para provar lançamento procure a resposta da B3 Transfer, não o evento.");
 step("resposta","Devolver o número",O,"Canal digital","Resposta","HTTP 200 · protocolNumber",start+"464–495 · create-outgoing-portability-handler.ts:49",
 "Nós devolvemos o número do pedido. O investidor ainda não tem prova de transferência.",
 "O que o canal pode acompanhar?","Use o protocolo retornado para abrir o Painel Geral. Verifique cada item antes de interpretar o status global.");
};
