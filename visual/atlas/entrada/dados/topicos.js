"use strict";
const orq="process-sese-037.use-case.ts",approval="approve-backoffice.use-case.ts",result="set-portability-outgoing-result.use-case.ts";
const reconcile="process-b3-transfer-status-reconciliation.use-case.ts",update="update-portability-status.use-case.ts";
const cards={};
const manual=["manual","decidir","open"];
function step(id,title,actor,short,verdict,actual,expected,check,source,page){
 cards[id]={id,title,actor,short,verdict,actual,expected,check,source,page};
}
step("origem","Na outra corretora","Investidor","Origem → B3 · tipo 4","A confirmar",
 "Se o investidor começou na outra corretora, nós recebemos o pedido pelo iMercado. A primeira mensagem válida pode criar a STVM em 4, Em análise. As demais trazem os ativos desse pedido.",
 "A origem informa o pedido pela API. A B3 devolve o protocolo à origem e encaminha a solicitação por ativo às duas instituições até o próximo dia útil. O tipo 4 identifica o iniciador, não é status 4 nem valor esperado no endpoint de duplo comando.",
 "No Kibana, no serviço Toro.iMercado.Gateway, nós localizamos o recebimento pelo protocolo e horário. No CloudWatch, a função imercado-delivery-worker mostra o tratamento de cada ativo. Não precisamos encontrar um pedido no app da Toro.",
 `${orq}:348–354, 450–503, 1823–1870 · b3.common.ts:29–33 (enum da API)`, "11, 42");
step("destino","No app da Toro","Investidor","Destino → B3i · tipo 3","A confirmar",
 "No Orquestrador, nós identificamos o cliente, verificamos se há pedidos em aberto e enviamos a solicitação à B3i. Com o protocolo devolvido, nós registramos o pedido em análise e aguardamos a decisão do investidor na origem.",
 "O roteiro, p. 47, dá 4 horas para confirmação na origem. A B3 comunica a resposta ao destino e, após confirmação, encaminha a solicitação oficial pelo iMercado. Não confundir essa janela com o prazo de transferência.",
 "No CloudWatch, nós ligamos a criação em startPortabilityIncoming ao retorno em webhookStatusDestination pelo protocolo. Se faltar o ID oficial do título, o passo seguinte é a chegada da sese.037 em imercado-delivery-worker.",
 "start-portability-incoming.use-case.ts:73–244 · process-portability-incoming-created-event.use-case.ts:127 · incoming-portability-request.builder.ts:87 · status-webhook.use-case.ts:40–117", "12–13, 47, 59–60");
step("gim","Entrega por ativo","B3 ↔ GiM","sese.037 → FIFO","Compatível no trecho",
 "Pelo GiM, nós traduzimos as mensagens da B3 e as colocamos na fila de entrada do Orquestrador. Para responder, usamos outra fila, lida pelo gatewayIMercadoWorker. O GiM transforma a resposta da Toro em uma mensagem para a B3.",
 "A solicitação oficial chega por iMercado. O recebimento deve ser reportado automaticamente antes da análise. A arquitetura de filas é da Toro; o retorno HTTP do GiM não comprova aceite de negócio pela B3.",
 "No CloudWatch, nós relacionamos imercado-delivery-worker e gatewayIMercadoWorker pelo protocolo. Pelo messageId de cada envio, nós identificamos a resposta correspondente. Os registros FIX do GiM mostram a comunicação externa.",
 "GiM · IMercadoDeliveryDispatcherService.cs:43 · MessageController.cs:42–130, 223–251 · process-imercado-delivery.handler.ts:249–284, 403–447", "11–13");
step("registro","Vínculo do item","Orquestrador","04 · análise / 0008","Compatível no trecho",
 "Nós ligamos cada ativo da mensagem ao pedido pelo CommonID. Um aviso 0008 da outra corretora sem categoria pode ser apenas registrado. Se o pedido inicial chegar após o prazo interno, ele pode ser criado diretamente em 8, Cancelada.",
 "A B3 gera um identificador para cada ativo. O código 0008, chamado Entry na lista externa, informa recebimento antes da análise. Como os documentos mostram formatos diferentes de CommonID, um dígito isolado não identifica com segurança o produto.",
 "No CloudWatch, em imercado-delivery-worker, nós distinguimos o item inicial dos demais pelo itemIndex. O registro envio_outbound_sese037_0008_sucesso confirma a fila. A entrega ao GiM aparece em gatewayIMercadoWorker.",
 `${orq}:348–382, 512–564, 704–726, 1414–1480, 6442–6550 · Lista externa, aba 65 A11:B11`, "11–13");
step("aprovacao","Decisão de risco","Extranet / auto","04 → 05 · 0001","Controle interno",
 "Quando chega a última página, nós podemos aprovar automaticamente a entrada em análise se não houver RV nem estruturados e todos os itens esperados estiverem registrados. A conciliação de RF também pode retomar essa análise. No Extranet, a equipe pode aprovar, revisar ou recusar.",
 "A B3 exige análise pelas instituições. Risco, revisão e automação são mecanismos internos. A chamada local de bloqueio não publica para o PosRisk na entrada. Não foi demonstrada uma segunda aprovação humana universal de Custódia.",
 "No Painel Geral do Extranet, nós abrimos os ativos do protocolo. No CloudWatch, INCOMING_AUTO_APPROVAL_WAITING_ITEMS indica espera por itens. Em approveOperation ou importOperations, nós identificamos se o bloqueio veio de ERR021, ERR022 ou ERR023.",
 `${orq}:2132–2205 · incoming-fixed-income-auto-approval.service.ts:200–239 · ${approval}:260–390 · review-portability.use-case.ts:159–316 · Extranet: stvm-general-panel-details.component.ts`, "13–15");
step("rf","RF de balcão","NoMe / B3 Transfer","Localizar → acatar","A confirmar",
 "A origem registra a transferência no NoMe. Nós consultamos cada título pelo CommonID. Se a transferência ainda precisa do nosso aceite, está aprovada internamente e tem os dados necessários, nós chamamos /confirmations. Uma operação já finalizada não precisa de novo aceite.",
 "No balcão a operação 53 no NoMe pode usar API, arquivo ou tela. O lançamento inclui CommonID, PU e data de aquisição. O roteiro não substitui o contrato integral da API. A trava de taxa descrita aqui é do Orquestrador.",
 "Na tela de Renda Fixa, nós lemos o motivo do título. ERR021 indica lançamento não localizado, ERR022 indica consulta indisponível e ERR023 indica ID provisório. MISSING_REQUIRED_DATA ou ERR026 pode indicar taxa ausente. A validação de taxa tem exceção para COE.",
 "incoming-fixed-income-transfer-acceptance.service.ts:204–370, 825–904, 1714–1748 · validation-error-type.ts:132–154 · "+orq+":387–439 · "+reconcile+":330–403", "14–15");
step("rv","Listados e RV","Custódia / RV","Análise → resultado","A confirmar",
 "No módulo de Renda Variável, nós registramos uma operação para revisão. Quando a equipe decide, nós informamos ao Orquestrador os itens aprovados como TRANSFERRED e os recusados como REJECTED. Não reenviamos itens já encerrados.",
 "Nos listados, a origem comanda a transferência com sese.023 e CommonID. No sucesso, ambas recebem sese.025 da Depositária. RF listada tem uma etapa adicional de aprovação de destino, diferente de RF de balcão.",
 "No Extranet, a tela de Renda Variável mostra o resultado da análise. No CloudWatch, nós seguimos reviewOperation até variableIncomeModuleResultWorker. Para confirmar a transferência externa, a evidência é a sese.025 da Depositária.",
 "RV · orchestrator-handler.use-case.ts:29–45 · review-operation.use-case.ts:76–135 · process-sese-025.use-case.ts:97–204", "14");
step("fundos","Fundos","Funds Core","Criação ≠ retorno","Controle interno",
 "Nós validamos os fundos antes de chamar o Funds Core. Sem item válido, a chamada nem acontece. Quando há envio, created e failed dizem quais registros foram criados. O resultado final chega em outra comunicação, após a decisão do módulo.",
 "Para fundos não registrados com todos os participantes no Hub Fundos, a origem insere a solicitação na RTM, não a B3. A API de retorno do Funds Core é integração interna, não requisito de transporte da B3.",
 "No CloudWatch, em applicationEventsWorker, nós identificamos os itens enviados. No Funds Core, OrqId e CommonId ligam o fundo ao pedido e ao ativo. Em fundsModuleResultWorker, nós acompanhamos se o resultado voltou. Uma pendência aqui pode manter uma STVM mista em 5.",
 "process-portability-approved-event.use-case.ts:221–260, 447–466 · Funds 6e953178 · stvm-in.service.ts:18–57, stvm-in-integration-orchestrator.service.ts:11–55 e stvm-out-orchestrator-notification-retry.service.ts:81 · "+reconcile+":2325–2344", "15–16");
step("fim","Consolidação","Orquestrador","05 / 12 → 06","Controle interno",
 "Na conciliação de RF, nós passamos de 5 para 12 quando há um título aprovado ou transferido e nenhuma pendência nos produtos. Em 12, ainda falta efetivar. Também podemos concluir diretamente de 5 após o retorno do Virtual Open se os itens estiverem encerrados. Para listados, há a confirmação sese.025.",
 "Uma confirmação por item não comprova o protocolo inteiro. A B3 distingue transferência de listados da operação no NoMe. Virtual Open, status 12 e baixa no painel são procedimentos internos.",
 "No CloudWatch, em b3TransferStatusReconciliationWorker, WAITING_OPEN_ASSETS indica RF aberta e WAITING_OTHER_ASSETS aponta outro produto. Em 12, nós acompanhamos a posição no Virtual Open. Em 6, o histórico do Extranet mostra o fechamento local, não necessariamente a entrega à B3.",
 `${reconcile}:2275–2384 · ${result}:899–1010, 1512 · ${update}:621–674, 936–1024`, "14–15");
step("total","Portabilidade total","Destino → origem","0016 / 0017","Lacuna no código",
 "Na aprovação e na recusa analisadas, nós encontramos envios de 0001, 0004, 0006 e 0008, mas não o envio da decisão específica de uma transferência total. O fato de sabermos receber 0017 não significa que a enviamos.",
 "Após análise da total, indicada pelo campo 2.9 do suplemento, o destino comunica à origem 0016 (aceita) ou 0017 (rejeita). Não há transferência parcial de uma total. Uma 0006 não demonstra esse retorno específico.",
 "No histórico FIX de saída do GiM, nós relacionamos o indicador de transferência total a 0016 no aceite ou 0017 na recusa. É preciso saber se outra aplicação emite a mensagem antes de concluir qual foi o efeito na B3.",
 `queue-xml-input.type.ts:32 · ${approval}:315–330, 1043–1085 · reject-backoffice.use-case.ts:294–314 · ${orq}:365–382 · Lista externa, aba 65 A19:B20`, "17");
step("cedo","Conclusão anunciada antes da validação","Orquestrador → GiM","0004 enviada","Sequência observada em produção",
 "Quando aprovamos o pedido inteiro pelo iMercado sem renda fixa para encaminhar, nós podemos enviar 0001 e 0004 antes de saber se os módulos de Fundos ou RV aceitarão os itens. A revisão parcial segue outro caminho.",
 "0004 significa transferido e finalizado com sucesso (lista externa, aba 65 A8:B8). Para listados, a Depositária confirma a transferência e a origem informa a atualização. No caso de Fundos, a resposta do GiM não comprova o que a B3 recebeu.",
 "Em 30/12, no CloudWatch e no Kibana, nós ligamos duas mensagens 0004 à sessão FIX local: às 09:24:33 e às 09:59:12. Depois, o applicationEventsWorker registrou cinco e três itens inválidos, respectivamente. A aba Produção mostra os dois percursos. Não confirmamos o aceite da B3.",
 `${approval}:290–390, 457–538, 1043–1085 · imercado-integration-channel.util.ts:21–39 · Lista externa, aba 65 A5:B11`, "14");
step("bvmf","RF listada sem rota no GiM","Depositária","BVMF.800","Lacuna no código",
 "Para renda fixa listada, nós temos código que chama /api/bvmf800 no GiM. Na versão examinada, não encontramos uma rota que receba essa chamada. Isso deixa uma lacuna no caminho da aprovação.",
 "Para a transferência de listados com característica de RF descrita no roteiro, o destino recebe sese.037, aprova com BVMF.800 e depois ambos recebem sese.025. Essa exigência não se estende por analogia ao balcão.",
 "No CloudWatch, em gatewayIMercadoWorker, nós identificamos se houve tentativa de envio para /api/bvmf800. A resposta HTTP e a configuração do endereço podem revelar outro intermediário. Não observamos um erro 404 que permita afirmar falha em produção.",
 `${result}:1921–1939 e shouldRouteApprovedAssetToBvmf800 · imercado.proxy.ts:393–405 · GiM MessageController.cs, b9a3b7c`, "14");
step("liquidacao","Recebi 0004. E agora?","GiM → Orquestrador","Liquidação de item","Controle interno",
 "Quando recebemos 0004, nós tratamos o ativo identificado na mensagem. Em RF, o título pode ficar aprovado à espera do Virtual Open. Para uma STVM já recusada ou cancelada, há um alerta. Já na sese.025, nós tratamos a liquidação e avaliamos a conclusão.",
 "A lista externa descreve 0004 como transferência concluída. A regra R15 da variante RCVM 210 exige campos específicos quando se combinam balcão (OTC), 0004 e entrega (DELI), não em toda entrada. Para listados, uma 0004 não substitui a confirmação sese.025.",
 "No Extranet, nós abrimos o ativo pelo CommonID. No CloudWatch, imercado-delivery-worker mostra se houve diferença de quantidade ou item ausente. Para a 025, nós também relacionamos o registro da liquidação ao crédito no Virtual Finance.",
 `${orq}:2324–2444, 2469–2473, 2598–2629 · process-sese-025.use-case.ts:111–204, 638 · Catálogo RCVM 210 1.7 R15, pp. 32, 36 e 46`, "14");
step("falha","Mensagem sem ativo","Delivery","FAILED sem DLQ","Controle interno",
 "Alguns erros na sese.037 encerram o tratamento sem nova tentativa. É o caso de certas falhas de conta, categoria não suportada ou ausência de ativo válido. Uma cópia ignorada é uma situação diferente.",
 "O recebimento oficial e o vínculo ao ativo são essenciais. O roteiro não define o descarte do worker nem a política de DLQ da Toro.",
 "No CloudWatch, em imercado-delivery-worker, nós usamos terminal_business_failure para identificar a causa. No banco, com acesso de leitura, ProcessingStatus e HeaderId em [dbo].[IMercadoDeliveryMessages] ajudam a distinguir falha de duplicidade.",
 "process-imercado-delivery.handler.ts:279–284, 403–447, 989–1017 · "+orq+":512–564", "13");
step("atraso","Voltou de 12 para 5","Backoffice","Item tardio","Controle interno",
 "Quando chega um novo ativo para uma entrada em 2, 5, 10 ou 12, nós podemos registrá-lo como Pendente. Se o pedido estava em 12, pode voltar para 5. Receber outra cópia de um ativo existente não é o mesmo caso.",
 "A referência para o envio inicial pela B3 não é, por si só, o vencimento interno do protocolo. A regra de reabertura é local.",
 "No CloudWatch, em imercado-delivery-worker, SESE_037_LATE_ITEM_AWAITING_BACKOFFICE_DECISION indica que faltou uma decisão. SESE_037_LATE_PORTABILITY_CREATED_CANCELED indica criação fora do prazo. No Extranet, o histórico mostra qual dessas situações afetou o pedido.",
 `${orq}:202–207, 704–726, 928–1022, 1414–1480 · ${update}:663–674`, "11–13");
step("recusa","Recusada ou aguardando?","Backoffice / GiM","07 ↔ 11 · 0006","A confirmar",
 "Numa recusa integral, se o envio falhar, nós podemos voltar de 7, Recusada, para 11, Aguardando confirmação de recusa. Uma nova entrega pode confirmar 7. A recusa de um único ativo não tem automaticamente esse efeito.",
 "O catálogo exige motivo na 0006. O impedimento da origem e a comunicação específica da decisão de uma total pelo destino são cenários diferentes. Não há equivalência automática entre o estado interno 7 e um ACK da B3.",
 "No CloudWatch, em gatewayIMercadoWorker, nós identificamos a entrega por REJECTION_CONFIRMED_AFTER_DELIVERY. Se aparecer ASSET_TRANSFERRED_AFTER_PORTABILITY_CLOSED, o saldo do ativo e o histórico do Extranet precisam ser conciliados.",
 `${orq}:365–382, 2469–2473, 2630 em diante · process-gateway-imercado.handler.ts:744–851 · Catálogo RCVM 210 1.7, p. 31, R8 e campo 4.6.1.2.1.1`, "17");
step("motivo","Qual motivo segue na recusa?","Orquestrador → GiM","0006 / REJT","Lacuna no código · REJT",
 "Na recusa pelo painel, nós enviamos o status 0006 com o motivo 0005 (Outros) e uma descrição. Na revisão parcial, a descrição pode vir do item. Já no caminho REJT do resultado de módulo, nós preenchemos externalReasonRejectionCode, mas não a lista declineReasons que o GiM usa para montar o XML.",
 "O Catálogo iMercado STVM e OTA 1.7, regra R8, exige pelo menos um motivo na 0006. Pela R9, o motivo 0005 exige informação adicional. Usar 0005 não é, por si só, uma violação. O risco é perder a explicação ou deixar o bloco de motivos vazio.",
 "No CloudWatch, SESE037_REJT identifica o caminho do módulo. No XML de saída do GiM, a evidência seria o bloco PrtryRsn, com Rsn/Id e, para Outros, AddtlRsnInf. Não encontramos execução REJT nos registros pesquisados de 29/12 a 30/12 às 10:40. O alerta vem do código, não de uma rejeição observada na B3.",
 "Catálogo RCVM 210 1.7, pp. 31, 35–36 · imercado-queue.service.ts:780–827, 885–928 · transfer-notification-request.builder.ts:135, 505 · MapperProfile.cs:219–227", "17");
step("cancelar","Cancelamento do investidor","GiM ↔ Toro","sese.020 → sese.027","Compatível no trecho",
 "Quando recebemos uma sese.020, nós avaliamos se o cancelamento é permitido e respondemos com sese.027. Canc indica aceite; Dnd, negativa. Na parcial, um único item pode sair. Na total, nós consideramos o conjunto.",
 "Enquanto o pedido está em análise (0008), o investidor solicita o cancelamento pelo mesmo canal em que iniciou a transferência. O roteiro descreve pedido sese.020 e resposta sese.027. O código que recebe a mensagem não comprova se a opção ficou disponível ao investidor durante todo o prazo exigido.",
 "No CloudWatch, em imercado-delivery-worker, nós ligamos cancellationRequestId e relatedTo ao evento sese027_dispatch. Na RF, uma chamada ao NoMe pode ocorrer antes dessa resposta. O Extranet mostra quais ativos foram efetivamente cancelados.",
 "process-sese-020.use-case.ts:174–305, 351–377, 496–521, 653–716 · MessageController.cs:237–251", "16–17");
step("painel","Painel impede a conclusão","Extranet","Validação de 0004","Risco interno",
 "Antes de finalizar, nós verificamos se há ativos pendentes, RF ainda aberta no NoMe ou uma 0004 anterior. Para essa última verificação, o código usa o tipo literal sese.037 e procura os dígitos em todo o texto.",
 "O status é um campo específico da mensagem, não qualquer ocorrência dos mesmos dígitos. Trata-se de risco da validação local, não de uma violação B3 demonstrada.",
 "Na consulta [dbo].[GetIMercadoDeliveryMessagesByProtocolNumber], nós distinguimos os dígitos no campo de status de uma ocorrência em outro campo. Também comparamos o tipo curto com o tipo completo da mensagem. Esses detalhes podem explicar uma divergência na tela.",
 `${update}:669–674, 778–811 · dbo.GetIMercadoDeliveryMessagesByProtocolNumber.sql:15–29 · Catálogo RCVM 210 1.7, campo 4.6.1.1.1`, "16–17");
step("manual","Importar do NoMe","B3 Transfer","Sem CommonID informado","Controle interno",
 "Na importação manual, nós selecionamos transferências em que a Toro é apenas destino, com a conta correspondente, tipo IF, mesmo titular, motivo 4 e nenhum CommonID informado. O código da requisição vira o protocolo.",
 "Este é o canal interno NOME. Não é a criação digital no app nem uma autorização para omitir CommonID em uma portabilidade digital.",
 "No NoMe, nós abrimos todas as operações da requisição. Se uma delas tiver CommonID, o conjunto não entra nesta importação. No CloudWatch, manualIncomingNoMeImport mostra o tratamento da data consultada.",
 "manual-incoming-nome-criteria.service.ts:19 em diante · manual-incoming-nome-mapper.service.ts:61–107", "14–15");
step("decidir","Acatar ou recusar","Backoffice RF","05 · decisão manual","Controle interno",
 "Na tela de RF, nós analisamos a requisição manual por título. Um pedido pendente pode começar em 5. Se a recusa integral for permitida, pode ir para 7. Uma recusa local de itens não equivale a uma recusa no NoMe.",
 "O roteiro admite a operação no NoMe. As condições do lote, a importação e os números de status internos não são prescritos pelo roteiro.",
 "No Extranet, em Renda Fixa, nós lemos o resultado de cada protocolo selecionado. No NoMe, verificamos se o aceite já ocorreu. NOT_PROCESSED na tela significa que o pedido não foi processado naquele lote.",
 "decide-manual-incoming-nome-batch.use-case.ts · manual-incoming-nome-decision.service.ts:154–208 · "+update+":621–638", "14–15");
step("open","Efetivar no Virtual Open","Backoffice RF","12 → 06","Controle interno",
 "Quando uma requisição manual chega FINALIZADA no NoMe, nós a registramos em 12 com o título aprovado. Recusas e cancelamentos podem levar a 7 ou 8. Depois da efetivação, nós podemos concluir em 6 pelo Extranet.",
 "O registro de posição no Virtual Open é interno. A confirmação no NoMe não é, sozinha, uma confirmação desse registro.",
 "No Virtual Open, nós conferimos a conta e a posição registrada. Na tela de Renda Fixa, a ação Concluir STVM atualiza o estado local. Se o pedido já nasceu em 12, não precisa ter passado por 5.",
 `manual-incoming-nome-mapper.service.ts:61–82 · ${update}:94–95, 621–638`, "14–15");

step("http200","Só o HTTP 200 confirma a chamada à B3i","B3i → Toro","Criação e cancelamento","Lacuna no código",
 "Ao criar ou cancelar, nós usamos o Axios, que aceita outros códigos 2xx. Na criação, um protocolo válido pode seguir com 201 ou 202. No cancelamento, nós verificamos se veio um resultado, sem exigir explicitamente o código 200.",
 "O roteiro exige HTTP 200 tanto no envio do pedido (passo 4.2) quanto no cancelamento (passo 6.2). Essa regra se aplica à resposta da B3i. O HTTP 204 do GiM e o HTTP 202 que o Orquestrador pode devolver ao app pertencem a outras comunicações.",
 "No CloudWatch, a criação observada em startPortabilityIncoming teve resposta 200. Para cancelamento, a rota é /assets-transactions/v1/cancel. Não confirmamos incidente por outro código HTTP em nenhum dos dois caminhos.",
 "b3.proxy.ts:204–239, 260–270, 1708–1730, 1963–1995 · portability-b3-cancel.service.ts:74–150 · Axios defaults.validateStatus", "47, 62");
step("conta","Cancelar pelo app de destino","App / Hub","PATCH reject","Risco de divergência",
 "No cancelamento pelo app, nós comparamos a CBLC da pessoa na Toro com a conta de origem gravada no pedido. Quando os ativos vêm de outra instituição, esses números podem ser diferentes.",
 "O investidor deve poder pedir cancelamento pela interface da solicitação original durante a janela aplicável. Na total, apenas por protocolo. O roteiro não exige comparar a conta da outra instituição com a CBLC da Toro.",
 "No CloudWatch, em rejectRequest, nós distinguimos pedido não localizado de erro por conta diferente. No segundo caso, o código termina antes de chamar a B3. Ainda não confirmamos se a versão do app usa essa rota.",
 "cancel-portability-handler.ts:15–49 · reject-request.use-case.ts:22–43 · incoming-portability-request.builder.ts:72–76", "16–17, 62–63");
const issues=["cedo","motivo","http200","total","bvmf","conta","painel","falha","atraso","liquidacao","recusa","cancelar"];
const order=["destino","http200","origem","gim","falha","registro","aprovacao","rf","rv","fundos","bvmf","cedo","total","liquidacao","fim","atraso","painel","recusa","motivo","conta","cancelar",...manual];
