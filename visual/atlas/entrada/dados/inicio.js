"use strict";
chapters.inicio=()=>{
phase("abrir","destino","destino","Pedido no app da Toro","Quando o investidor pede a transferência pelo app da Toro, nós somos o destino dos ativos. Conhecemos a rota que recebe o pedido na Toro, mas não temos o código do app para confirmar se ele passa por outro serviço antes do Hub.","startPortabilityIncoming.yml:12–19 · serverless.yml:29–32");
hop("abrir-pedido","Iniciar no app",A,O,"POST",api+"custody/portability/incoming",{
 note:"No Orquestrador, nós recebemos a instituição de origem e os ativos escolhidos. A conta do investidor na Toro vem da autorização de acesso.",
 where:"CloudWatch · Orquestrador → startPortabilityIncoming",
 question:"A requisição chegou à Lambda?",
 analysis:"Na hora da tentativa, nós buscamos “Nova solicitação de portabilidade”. O requestId identifica essa execução. Se não houver registro, o histórico de chamadas do API Gateway ajuda a descobrir se o pedido parou antes de chegar à função."
},"create-incoming-portability-handler.ts:20–47","maybe","46–47");
hop("abrir-auth","Autorizar acesso","API Gateway","authVerifyHub","Lambda","verify → JWT_AUTHORIZER_FUNCTION_NAME",{
 note:"Antes de receber os dados do pedido, nós validamos quem está usando o app. O API Gateway chama o autorizador authVerifyHub para isso.",
 where:"CloudWatch · Orquestrador → authVerifyHub e startPortabilityIncoming",
 question:"Como sabemos qual conta fez o pedido?",
 analysis:"A função verify chama o serviço configurado em JWT_AUTHORIZER_FUNCTION_NAME. Se o acesso foi permitido, a próxima função lê o campo CBLC. A conta da outra corretora não substitui essa informação."
},"authHub.ts:12–28");
hop("abrir-usuario","Identificar investidor",O,"ToroUser","SDK","loadValidUserByClientCode → getUsersByCblc",{
 note:"Com a CBLC, nós consultamos o ToroUser, nosso serviço de cadastro, para identificar o investidor.",
 where:"CloudWatch · startPortabilityIncoming → consulta ao ToroUser",
 question:"O cadastro corresponde à conta Toro?",
 analysis:"Na mesma execução, nós distinguimos uma conta sem cadastro válido de uma falha de comunicação com getUsersByCblc. No segundo caso, ainda não sabemos se o cadastro é válido."
},"user.service.ts:115–201");
hop("abrir-sobreposicao","Já existe pedido?",O,"SQL Server","SQL","findOverlappingActivePortability",{
 note:"Antes de solicitar uma nova transferência à B3, nós identificamos outros pedidos em aberto para os mesmos ativos.",
 where:"Orquestrador → start-portability-incoming.use-case.ts · findOverlappingActivePortability",
 question:"Existe outro pedido ativo para os mesmos itens?",
 analysis:"No resultado da consulta, nós comparamos os ativos em comum e o protocolo anterior. Se a validação interromper o pedido aqui, não esperamos o registro POST_START_TRANSACTION."
},"start-portability-incoming.use-case.ts:73–219");
hop("abrir-oauth","Obter acesso B3i",O,"OAuth B3i","POST","{urlToken configurada}",{
 note:"Para conversar com a B3i, nós usamos uma credencial temporária. Enquanto ela for válida, podemos usá-la de novo.",
 where:"CloudWatch · startPortabilityIncoming → REQUEST_ACCESS_TOKEN",
 question:"Foi necessário renovar o acesso?",
 analysis:"O evento REQUEST_ACCESS_TOKEN indica uma tentativa de obter acesso técnico. Se a chamada seguinte à B3 funcionou sem esse evento, nós podemos ter reutilizado a credencial. Isso não representa autorização do investidor."
},"b3.proxy.ts:1465–1503, 1708–1729");
hop("abrir-transacao","Solicitar portabilidade",O,B,"POST","{B3_API_URL}/assets-transactions/v1/transactions",{
 note:"Nós informamos à B3 que os ativos virão para a Toro. Nesta etapa, o investidor ainda vai confirmar o pedido na origem, por isso não enviamos o bloco authorization.",
 where:"Orquestrador → b3.proxy.ts · buildStartTransactionBody",
 question:"Como a B3 sabe que a Toro vai receber os ativos?",
 analysis:"No corpo da chamada, transactionLocationTypeCode deve indicar STVM_DESTINO. Para listados, nós informamos as contas de origem e destino. Para balcão, informamos a conta CETIP de destino. O verde se aplica a esse trecho, não ao conteúdo completo."
},"incoming-portability-b3-request.builder.ts:22–53 · b3.proxy.ts:204–240, 747–780","yes","47–52");
hop("abrir-protocolo","Receber protocolo",B,O,"HTTP","200 · data.protocolNumber · data.messages",{
 note:"A B3 devolve o protocolo que nós usamos para acompanhar a transferência. Esse número identifica a solicitação, não o aceite do investidor.",
 where:"CloudWatch · startPortabilityIncoming → B3_START_TRANSACTION_HTTP_RESPONSE",
 question:"A resposta identifica o pedido?",
 analysis:"Em 29/12, às 14:00:26, nós registramos HTTP 200 e protocolNumber. Se o número existe na resposta, mas não aparece no Extranet, a próxima etapa é a criação local, não um novo pedido à B3."
},"b3.proxy.ts:220–239","yes","12, 47");
hop("abrir-invalido","Resposta diferente de 200",B,O,"HTTP","Desvio · 201 ou 202 com protocolo",{
 note:"O roteiro exige HTTP 200. A biblioteca Axios também aceita outras respostas de sucesso, como 201 e 202, e nós não restringimos esse retorno a 200 no código analisado.",
 where:"Teste local do Orquestrador → b3.proxy.ts · startPortabilityAsync",
 question:"Por que outro código de sucesso pode ser um problema?",
 analysis:"Em um teste sem conexão com a B3, nós podemos simular o mesmo protocolo com HTTP 200 e depois 202. Pelo roteiro, só o primeiro deveria seguir. No caso observado em produção, a resposta foi 200."
},"b3.proxy.ts:204–239, 1708–1730, 1963–1995","no","47","http200");
hop("abrir-criacao","Criar na mesma execução",O,"Criação local","Direto","ProcessPortabilityIncomingCreatedEventUseCase.execute",{
 note:"Assim que recebemos o protocolo, nós chamamos a criação local na mesma execução. No fluxo normal, não há uma fila entre essas duas etapas.",
 where:"CloudWatch · startPortabilityIncoming → mesmo requestId da resposta da B3",
 question:"Onde a Toro começa a registrar o pedido?",
 analysis:"Nós acompanhamos o evento criando_portabilidade_entrada nessa função. A alternativa publishAfterB3Start só é usada sem o serviço de criação que a master fornece. Por isso não esperamos PORTABILITY_INCOMING_CREATED em applicationEventsWorker."
},"dependency-container.ts:663–675 · start-portability-incoming.use-case.ts:235–250");
hop("abrir-inserir","Registrar em análise","Criação local","SQL Server","SQL","[dbo].[CreatePortabilityRequest]",{
 note:"Nós calculamos o prazo e gravamos o novo pedido como tipo 3, iniciado no destino, e status 4, Em análise. Alguns títulos ainda têm identificadores provisórios.",
 where:"Banco do Orquestrador → [dbo].[PortabilityRequests] e ativos do protocolo",
 question:"O protocolo já existia quando o evento chegou?",
 analysis:"Em uma consulta autorizada, nós relacionamos ProtocolNumber e RequestedTransactionId. Se já há um registro, a ausência de nova inclusão pode evitar duplicidade. O identificador provisório da RF não significa que haja um segundo título."
},"process-portability-incoming-created-event.use-case.ts:45–178 · portability-request.repository.ts:148");
hop("abrir-resposta","Devolver protocolo",O,A,"HTTP","200 · { protocolNumber }",{
 note:"Nós devolvemos o protocolo ao app depois do tratamento local. O cliente pode receber um erro mesmo que a B3 já tenha gerado o número.",
 where:"CloudWatch · startPortabilityIncoming e resposta da rota do app",
 question:"O app recebeu o número que a B3 devolveu?",
 analysis:"Na mesma tentativa, nós relacionamos o número da resposta B3i com o retorno ao app. O handler pode devolver 400 por validação ou 500 por falha. Antes de repetir, precisamos saber se o primeiro pedido já existe."
},"create-incoming-portability-handler.ts:37–64 · start-portability-incoming.use-case.ts:259");

phase("autorizar","destino","destino","Autorização na outra instituição","A B3 encaminha o pedido à corretora de onde os ativos vão sair. A confirmação acontece lá. Nós só recebemos a resposta depois. As duas primeiras comunicações seguem o roteiro da B3 e dependem da outra instituição.","Roteiro 1.6 · pp. 12, 27, 37, 47, 59–60");
hop("autorizar-convite","Solicitar confirmação",B,"Custodiante origem","POST","{host da origem}/api/request-authorizations/v2/investors",{
 note:"A B3 solicita que a corretora de origem apresente o pedido ao investidor para confirmação.",
 where:"Corretora de origem → canal em que o investidor recebeu o pedido",
 question:"Em qual corretora o investidor confirma o pedido?",
 analysis:"O investidor ou a corretora de origem pode confirmar se o convite apareceu. Nós não esperamos uma chamada a webhookConfirmation na Toro neste cenário, porque somos o destino."
},"","maybe","27–31");
hop("autorizar-decisao","Informar decisão","Custodiante origem",B,"POST","{B3_API_URL}/response-authorizations/v2/tokens",{
 note:"A corretora de origem envia a decisão do investidor à B3. Para um pedido iniciado no destino, o roteiro prevê quatro horas para a confirmação.",
 where:"Corretora de origem → registro da resposta à B3i",
 question:"A decisão voltou à B3 dentro da janela?",
 analysis:"A evidência externa é o horário da resposta e o HTTP 200 da B3. Nós não temos acesso a esse registro da outra corretora. Só o tempo decorrido não permite concluir que houve recusa ou expiração."
},"","maybe","37, 47");
hop("autorizar-token","Autenticar webhook",B,"Webhook Toro","POST",webhook+"v1/token",{
 note:"Nós disponibilizamos um serviço de autenticação para a B3 nos enviar o resultado. Esse acesso é separado da credencial que usamos para iniciar o pedido.",
 where:"CloudWatch · webhook da Toro → webhookAuthentication e webhookAuthVerify",
 question:"A B3 conseguiu se identificar para enviar a resposta?",
 analysis:"Se o serviço de status não foi chamado, nós distinguimos a autenticação do bloqueio antes da função. Em caso de HTTP 403, os registros do API Gateway e da proteção waf-b3-stvm ajudam a identificar onde o acesso parou."
},"serverless-webhook.yml:25–31, 65–74");
hop("autorizar-retorno","Receber decisão",B,"Webhook Toro","POST",webhook+"assets-transactions/v1/transactions/status",{
 note:"Por esta rota de retorno, chamada webhook, nós recebemos a decisão que o investidor tomou na origem.",
 where:"CloudWatch · webhook → webhookStatusDestination · [WebhookStatus]",
 question:"Esse retorno pertence a qual solicitação?",
 analysis:"Nós usamos protocolNumber para ligar o retorno à criação. Em 29/12, o pedido das 14:00:26 teve retorno às 18:00:33. Não identificamos o valor da decisão nesse recorte."
},"serverless-webhook.yml:89–101 · process-b3-status-webhook-worker.ts:40–77","yes","59–60");
hop("autorizar-salvar","Gravar autorização","Webhook Toro","SQL Server","SQL","[dbo].[SetPortabilityAuthorization]",{
 note:"Nós registramos a autorização no banco. Uma resposta positiva leva ao status 4, e uma negativa ao 9. A mensagem de erro tsmt.016 tem tratamento próprio e pode levar a 7 ou 9.",
 where:"Banco do Orquestrador → [dbo].[PortabilityRequests] e [dbo].[PortabilityRequestStatusHistory]",
 question:"A atualização chegou fora de ordem?",
 analysis:"Com acesso autorizado, nós comparamos AuthorizedIndicator e IdStatus com o histórico anterior. A atualização usa só o protocolo como filtro. Um retorno tardio pode sobrescrever um estado mais avançado, e o log de sucesso mostra o status lido antes da gravação."
},"status-webhook.use-case.ts:39–143 · portability-request.repository.ts:1631–1665 · dbo.SetPortabilityAuthorization.sql:16–22","maybe","59–60");
hop("autorizar-http","Responder à B3","Webhook Toro",B,"HTTP","200 · data.protocolNumber / 422",{
 note:"Nós respondemos à B3 depois de tratar a mensagem. HTTP 200 confirma o processamento do retorno, não que o investidor concordou com a transferência.",
 where:"CloudWatch · webhookStatusDestination → [WebhookStatus] e httpStatusCode",
 question:"O que o HTTP confirma?",
 analysis:"Em 422, nós lemos o motivo registrado nessa execução: pode faltar o protocolo local ou a autorização. Se a mensagem for tsmt.016, acompanhamos o tratamento de erro, não a confirmação normal."
},"process-b3-status-webhook-worker.ts:46–84");

phase("cedente","origem","origem","Pedido na outra corretora","Quando o investidor começa na outra corretora, ela já recebe a autorização dele. Nós continuamos sendo o destino. O roteiro descreve os passos externos, mas não temos acesso aos sistemas dessa instituição.","Roteiro de certificação 1.6 · pp. 11, 42 e 47");
hop("cedente-canal","Pedido na origem","Investidor","Custodiante origem","Interface","Canal autenticado da outra corretora",{
 note:"O investidor escolhe os ativos e autoriza a saída no ambiente da corretora de origem.",
 where:"Comprovante ou histórico do pedido na corretora de origem",
 question:"Onde localizar a solicitação original?",
 analysis:"Nós precisamos do protocolo gerado pela B3 para acompanhar essa entrada. Não haverá necessariamente um registro de início no aplicativo da Toro."
},"","maybe","11, 46–47");
hop("cedente-transacao","Enviar com autorização","Custodiante origem",B,"POST","{B3_API_URL}/assets-transactions/v1/transactions",{
 note:"A corretora de origem envia as categorias de ativos e a autorização à B3. Não há um segundo convite de confirmação como no pedido iniciado no destino.",
 where:"B3i → dados da solicitação fornecidos pela origem",
 question:"Foi realmente iniciada na origem?",
 analysis:"A localização STVM_ORIGEM e o tipo de início 4 identificam quem recebeu a solicitação. Na Toro, o status interno 4 tem outro significado: o pedido está em análise."
},"","maybe","11, 47–51");
hop("cedente-protocolo","Receber protocolo",B,"Custodiante origem","HTTP","Protocolo da solicitação",{
 note:"A B3 devolve o protocolo à origem. Para nós, a primeira evidência do pedido costuma ser a mensagem de cada ativo no GiM.",
 where:"Kibana → serviço Toro.iMercado.Gateway · recebimentos FIX",
 question:"Quando começar a procurar a mensagem?",
 analysis:"Com o protocolo da origem, nós acompanhamos os recebimentos até o próximo dia útil, prazo de encaminhamento indicado no roteiro. Não esperamos o webhook de confirmação de um pedido iniciado na Toro."
},"","maybe","11–13");

phase("receber","digital","registro","Solicitação oficial por ativo","Aqui os dois caminhos se encontram. A B3 envia uma mensagem por ativo. Se já temos a solicitação, nós ligamos os itens a ela. Caso contrário, uma mensagem válida pode iniciar o registro local.","FixApplication.cs:117–150 · process-imercado-delivery.handler.ts · process-sese-037.use-case.ts");
hop("receber-fix","Receber formulário por ativo","B3 · iMercado",G,"FIX","sese.037.001.06 · XMLContent",{
 note:"Pelo GiM, nosso serviço de mensagens com a B3, nós recebemos a solicitação oficial do ativo. O CommonID identifica o item dentro do pedido.",
 where:"GiM → registro FIX de recebimento · mensagem sese.037",
 question:"É uma solicitação inicial ou atualização?",
 analysis:"No XML recebido, o status e a categoria ajudam a distinguir pedido inicial de atualização. Se o código começa por COE+, nós tratamos o certificado como renda fixa mesmo quando veio em OUTROS. Nem todo OUTROS é fundo."
},"FixApplication.cs · Roteiro 1.6","yes","11–13");
hop("receber-fila","Publicar entrega",G,"imercado-delivery-worker","SQS",delivery,{
 note:"Nós convertemos a mensagem para JSON e a colocamos na fila de entrada. O serviço imercado-delivery-worker lê uma mensagem por vez de cada grupo.",
 where:"AWS SQS → fila de entrada acima · CloudWatch → imercado-delivery-worker",
 question:"Uma mensagem anterior está segurando as demais?",
 analysis:"Com o protocolo antes do primeiro hífen, nós identificamos o grupo MessageGroupId. Se uma mensagem falha várias vezes, ela pode atrasar as seguintes do mesmo grupo. Isso não significa que cada ativo falhou."
},"MessageGroupIdResolver.cs:12–44 · imercadoDeliveryWorker.yml");
hop("receber-copia","É uma cópia?",D,"SQL Server","SQL","[dbo].[GetIMercadoDeliveryMessageStatusByMessageId] · [dbo].[HasIMercadoDeliveryTerminalRecordByHeaderId]",{
 note:"Antes de aplicar a mensagem, nós consultamos se já tratamos o mesmo envio ou cabeçalho.",
 where:"Banco do Orquestrador → [dbo].[IMercadoDeliveryMessages]",
 question:"É nova entrega ou cópia?",
 analysis:"Com acesso de leitura, nós relacionamos MessageId, HeaderId e MessageType. Se a nova entrega foi ignorada por ser uma cópia, o resultado da primeira tentativa mostra se o item chegou a ser vinculado."
},"imercado-delivery-message.repository.ts:31–76");
hop("receber-gravar","Registrar processamento",D,"SQL Server","SQL","[dbo].[UpsertIMercadoDeliveryMessage] · [dbo].[UpdateIMercadoDeliveryMessageStatus]",{
 note:"Nós registramos a chegada e o resultado do processamento. Algumas falhas de negócio encerram a tentativa sem mandar a mensagem para a fila de erros.",
 where:"CloudWatch → imercado-delivery-worker · terminal_business_failure",
 question:"Por que há falha no banco, mas nada na fila de erros?",
 analysis:"No banco, ProcessingStatus = FAILED indica falha. No log, terminal_business_failure explica por que não houve nova tentativa. Conta ausente, categoria inválida ou nenhum ativo válido podem gerar esse resultado."
},"process-imercado-delivery.handler.ts:249–284, 403–447, 989–1017","local","","falha");
hop("receber-conta","Resolver conta ausente",D,"ToroUser","SDK","loadValidUserByCpfCnpj → getActiveUser",{
 note:"Se faltar a conta da Toro, nós podemos tentar recuperar o cadastro do investidor pelo documento. Isso não recupera a conta da outra instituição.",
 where:"Orquestrador → imercado-delivery-worker e cadastro ToroUser",
 question:"Qual conta está faltando?",
 analysis:"Na notificação, nós distinguimos as partes de origem e destino. Para identificar o tipo de documento, usamos primeiro o tamanho do número normalizado e, se ele não bastar, o campo scheme."
},"user.service.ts:295–415 · process-sese-037.use-case.ts");
hop("receber-ativo","Vincular CommonID",D,"SQL Server","SQL","Protocolo → ativos → commonId oficial",{
 note:"Nós ligamos o CommonID oficial ao título e ao lote correspondentes. Se for um ativo novo após a aprovação, pode ser necessária uma nova decisão.",
 where:"Extranet → Painel Geral → detalhes do protocolo · CloudWatch → imercado-delivery-worker",
 question:"É item novo ou substituição de identificador?",
 analysis:"Na lista de ativos, nós distinguimos a troca de um ID provisório de uma nova inclusão. SESE_037_LATE_ITEM_AWAITING_BACKOFFICE_DECISION indica que o novo item aguarda o backoffice e pode explicar a volta de 12 para 5."
},"process-sese-037.use-case.ts:450–564, 704–1022");
hop("receber-entrada","0008 · Recebimento",D,W,"SQS",outbound,{
 note:"Nós enviamos a 0008 para informar que recebemos a solicitação. Isso acontece no início da análise, não na conclusão.",
 where:"CloudWatch → imercado-delivery-worker → gatewayIMercadoWorker",
 question:"Por que não vemos outra confirmação de recebimento?",
 analysis:"O campo itemIndex deve ser 1 ou estar ausente. Um pedido encerrado ou uma reentrega podem impedir o envio. Depois de envio_outbound_sese037_0008_sucesso, nós seguimos o messageId no gateway para saber se a mensagem chegou ao GiM."
},"process-sese-037.use-case.ts:6442–6550","yes","13, 16");
hop("receber-recusa","Recusa imediata de conta",D,W,"SQS",outbound,{
 note:"Se a validação imediata da conta falhar, nós podemos enviar 0008, 0001 e 0006 em sequência, sem passar por uma aprovação do time de Risco.",
 where:"CloudWatch → imercado-delivery-worker · immediate_account_validation",
 question:"A conta causou recusa imediata?",
 analysis:"Esse motivo identifica uma recusa automática. Pelo mesmo protocolo, nós acompanhamos a sequência de mensagens; a 0001 entre o registro e a recusa não significa aprovação humana."
},"process-sese-037.use-case.ts:6191–6215, 6337–6412","local","","recusa");

phase("gateway","digital","gim","Trajeto de saída para o iMercado","Sempre que precisamos informar um status à B3, nós usamos a fila de saída e o GiM. A fila abaixo é a que recebeu o status na etapa anterior, não uma segunda publicação.","serverless.yml:72–77, 380–382 · imercado.proxy.ts");
hop("gateway-validar","Revalidar mensagem","SQS FIFO",W,"Consumo",outbound,{
 note:"No gatewayIMercadoWorker, nós avaliamos se a mensagem ainda vale e se o item tem o identificador correto antes de chamar o GiM.",
 where:"CloudWatch → gatewayIMercadoWorker · protocolo e messageId",
 question:"A mensagem seguiu para o GiM ou parou na validação?",
 analysis:"SESE_037_OUTBOUND_OBSOLETE_DISCARDED indica mensagem desatualizada. SESE_037_OFFICIAL_COMMON_ID_UNAVAILABLE indica falta do ID oficial. Os cinco protocolos desse segundo caso, no recorte de 30/12, eram de saída."
});
hop("gateway-post","Enviar status ao GiM",W,G,"POST","{IMERCADO_URL}/api/sese037",{
 note:"Nós enviamos o status ao GiM pela rota sese037. A resposta HTTP do GiM confirma o recebimento técnico, mas não o aceite da B3.",
 where:"CloudWatch → gatewayIMercadoWorker · GATEWAY_ENVIANDO e GATEWAY_SUCESSO",
 question:"Qual resposta pertence a qual status?",
 analysis:"Nós ligamos os dois registros pelo mesmo messageId. Em 30/12, as mensagens 0001 e 0004 de um protocolo receberam respostas 204 distintas. Usar só o horário poderia misturá-las."
},"imercado.proxy.ts:53–81 · MessageController.cs:223–228");
hop("gateway-fix","Transmitir pela sessão FIX",G,"B3 · iMercado","FIX","PostTradingMessage · XML ISO 20022",{
 note:"No GiM, nós enviamos o XML à B3 pela conexão de mensagens FIX. Essa é uma etapa diferente da chamada HTTP que chegou ao GiM.",
 where:"GiM → histórico de envio FIX · arquivo fix_.json ou índice imercado-fix-envio",
 question:"A mensagem saiu na sessão FIX?",
 analysis:"Pelo identificador do cabeçalho, nós localizamos o XML e lemos participantes, sentido, status e CommonID. O registro SENT no Orquestrador não substitui a evidência de recebimento pela B3."
},"FixService.cs · MessageController.cs:113–130","maybe","13");
hop("gateway-erro","Erro técnico da B3","B3 / GiM",D,"FIX","tsmt.016 → toro-imercado-delivery-prd.fifo",{
 note:"Quando a B3 devolve um erro técnico tsmt.016, nós o relacionamos com a mensagem anterior. Não é uma confirmação de transferência.",
 where:"GiM → recebimento FIX e CloudWatch → imercado-delivery-worker",
 question:"Qual envio provocou o erro?",
 analysis:"O campo relatedTo aponta para a mensagem de referência. Nós o relacionamos ao motivo recebido. Existe tratamento para imercado.gateway.ack no Orquestrador, mas não identificamos quem produz essa confirmação."
},"process-imercado-gateway-ack.use-case.ts · fluxo/03-contratos-b3.md","maybe");
};
