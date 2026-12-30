"use strict";
const cards={},order=[],issues=[];
function topic(id,title,actor,short,actual,expected,check,source,page,verdict="A confirmar"){
 cards[id]={id,title,actor,short,actual,expected,check,source,page,verdict};
 order.push(id);
 if(verdict.startsWith("Lacuna"))issues.push(id);
}
topic("origem","Pedido na Toro","Investidor","Posição e destino",
 "Nós identificamos a conta pelo autorizador, conferimos o destino e cruzamos os ativos com pedidos abertos. O contrato do backend não comprova quais telas o app exibe.",
 "No pedido digital na origem pela solução B3, a instituição informa os ativos e suas categorias. Não há prescrição do nosso autorizador.",
 "No CloudWatch, procure Nova solicitação de portabilidade em startPortabilityOutgoing. Siga o requestId até a chamada externa. Se o destino estiver vazio, corrija a conta antes de procurar uma mensagem no GiM.",
 "startPortabilityOutgoing.yml:10–16 · start-portability-outgoing.use-case.ts:103–280","11");
topic("registro","Protocolo","B3i / Toro","Pedido ≠ transferência",
 "Nós lemos o protocolo devolvido, aplicamos mensagens por ativo e tentamos gravar o pedido. No caminho local, o próprio Orquestrador gera o número.",
 "Na solicitação pela origem, a B3 devolve o número de controle e encaminha as mensagens às duas instituições até o próximo dia útil.",
 "Compare POST_START_TRANSACTION com a persistência pelo correlationId. Se o número veio da B3, mas falta gravação, investigue a transação local antes de sugerir outro pedido.",
 "b3.proxy.ts:207–234 · start-portability-outgoing.use-case.ts:306–495","11","Compatível no trecho");
topic("destino","Na outra corretora","Investidor","Tipo 3",
 "A outra instituição solicita a saída. Nós recebemos o convite na Toro, não a chamada inicial do destino. A interface externa não foi inspecionada.",
 "O destino informa os ativos ou a totalidade. A B3 pede confirmação à origem e informa o destino. O custodiante informa o prazo, inicialmente quatro horas como padrão. Na total autorizada a origem informa ativos e categorias.",
 "Busque transactionTypeCode 3 no webhookConfirmation. Siga o protocolo até a decisão do cliente; não procure startPortabilityOutgoing como pré-requisito.",
 "b3.common.ts:29–33 · portability-confirmation.use-case.ts:31–165","12–13, 31, 47");
topic("b3","Área do Investidor","Investidor","1 listados · 2 balcão",
 "Nós distinguimos o tipo 1 (listados e proventos) do 2 (balcão). Tipo 3 é destino. STVM_ORIGEM e STVM_DESTINO descrevem a localização da instituição, não o tipo da transação.",
 "No duplo comando a B3 não envia o tipo 4, reservado ao início na origem. Na Área do Investidor a janela de confirmação é de quatro horas desde o registro do pedido.",
 "No webhook confira o tipo, o horário e o canal. Não use o número do status interno para inferir quem iniciou. Confirmação expirada ou repetida pode encontrar pedido não pendente.",
 "b3.common.ts:29–33 · b3.constants.ts:252–254 · portability.type.ts:40–46","8–10, 31, 42");
topic("cliente","Decisão na Toro","Cliente","Autorizar ou rejeitar",
 "O webhook pode criar o pedido em 1 mesmo com itens não conciliados. Na saída, sem destinationInvestorCode, podemos guardar a própria CBLC. Isso não comprova a conta no destino.",
 "A origem oferece uma decisão digital segura e responde à B3 com o token. A tela e a notificação efetiva ao investidor não foram comprovadas.",
 "Compare a conta recebida com o Painel Geral. Em listados a mensagem pode substituir uma conta vazia ou igual à origem por outra válida. Confira o destino antes de aprovar.",
 "portability-confirmation.service.ts:49–60, 179–198 · process-sese-037.use-case.ts:5892–5988","10, 12, 31");
topic("gim","Mensagem por item","GiM / Toro","sese.037 · CommonID",
 "Nós recebemos pelo GiM a mensagem oficial, buscamos o pedido e tentamos ligar o item à posição. Uma reentrega identificada não cria outra etapa financeira.",
 "A comunicação oficial vai às duas instituições por ativo. O recebimento precede a análise; o aceite da fila interna não é o recebimento pela B3.",
 "No Kibana, serviço Toro.iMercado.Gateway, confira a sessão FIX. Depois procure o mesmo protocolo e CommonID em imercado-delivery-worker. Compare itemIndex, reentrega e resposta 0008.",
 "FixApplication.cs:131–200 · process-sese-037.use-case.ts:449–503, 688–785","10–13");
topic("aprovacao","Risco e custódia","Extranet","Decisão operacional",
 "No Painel Geral nós podemos aprovar, importar decisões ou revisar itens. A autorização do cliente não substitui essa análise. O bloqueio em fila não prova reserva nem débito.",
 "As instituições analisam a solicitação. Telas, filas e divisão entre equipes são controles da Toro. Uma segunda decisão humana universal de Custódia não foi demonstrada.",
 "Confira o histórico, o progresso e os itens. ERR029 exige decidir o item pendente na revisão. Verifique cada envio por produto mesmo quando o pedido já aparece em processamento.",
 "approve-backoffice.use-case.ts:201–538 · review-portability.use-case.ts:109–231","13–15","Controle interno");
const overviewLayout={origem:[1,1],destino:[1,2],b3:[1,3],registro:[2,1],cliente:[2,3],gim:[3,2],aprovacao:[4,2]};
const overviewLinks=[["origem","registro"],["destino","cliente"],["b3","cliente"],["cliente","gim"],["registro","gim"],["gim","aprovacao"]];
topic("rv","Listados","Renda Variável","Revisão ≠ liquidação",
 "Na revisão do módulo, uma contingência força Completed. Um ativo aprovado sai como TRANSFERRED, não APPROVED. O retorno observado no código não exige uma sese.025. O ramo de aprovados na origem envia MATCH; a chamada a sese.023 no despachante isolado é do destino. Não identificamos nesta revisão o comando automático da origem. Pode existir execução operacional externa.",
 "Para listados elegíveis, a origem deve comandar a transferência na Depositária com o CommonID (sese.023). O sucesso é comunicado por sese.025. Atualizar o iMercado não substitui o comando.",
 "Comece no Extranet em Renda Variável. Compare a revisão e o callback com a instrução na Depositária, a confirmação por item e o débito. Se houver apenas TRANSFERRED, peça à Custódia o comprovante externo antes da conclusão. Lacuna do caminho automatizado, não prova de falta de transferência em produção.",
 "RV · review-operation.use-case.ts:55–101, 133–136 · Orquestrador · set-portability-outgoing-result.use-case.ts:1563–1663, 1807–1864, 1955–1966","14","A confirmar · execução externa");
topic("liquidacao","Débito definitivo","Depositária","DELI · sese.025",
 "Na confirmação nós localizamos o item, registramos a liquidação e só depois tentamos o efeito financeiro. O histórico de conclusão, desbloqueio e aviso dependem do resultado. Uma falha entre gravação e débito exige conciliação.",
 "A Depositária confirma sucesso aos dois participantes. Para RF listada a origem pode receber pendência em sese.024 até o destino aprovar com BVMF.800. Não é o aceite no NoMe.",
 "No delivery confira TxId, CommonID e direção DELI. No Virtual Finance confirme o lançamento efetivo e compare o saldo. Se o item já estiver liquidado, a reentrega pode ser ignorada; não presuma que ela refaz o débito.",
 "process-sese-025.use-case.ts:106–204, 617–632 · asset-release.proxy.ts:132–157","14");
overviewLayout.rv=[5,1];
overviewLinks.push(["aprovacao","rv"]);
topic("rf","RF de balcão","NoMe","Operação 53",
 "Como cedente, nós lançamos a solicitação pela B3 Transfer. A destinatária precisa acatar quando a operação está pendente dela. Um evento na criação pode ser ignorado até a aprovação operacional.",
 "No balcão a operação de Transferência Sem Financeiro (53) pode usar API, arquivo ou tela. O lançamento inclui CommonID, PU e data de aquisição. Não confunda a tela IMBW com o sistema transacional.",
 "Na tela de RF confira o título e o lote. No CloudWatch busque o retorno de solicitations. Sem operationRequestCode, diferencie espera da aprovação de falha técnica e de uma resposta sem código.",
 "process-b3-transfer-solicitation-requested.use-case.ts:153–323, 1930–1970","14–15");
topic("adquirente","Conta da cessionária","B3 Transfer","PEND. APR. CESSIONARIO",
 "A conta CETIP do adquirente vem primeiro da notificação de balcão válida, depois de Brokerages e por último da conta de destino normalizada. Ambiguidade não autoriza escolher qualquer mensagem.",
 "O roteiro trata da vinculação Sincad e NoMe. A precedência entre as três fontes é nossa. O contrato do adquirente deve ser conferido separadamente.",
 "Compare otcAcquirerAccountCode da requisição com o Sincad e a notificação sem status. Divergência pode explicar a espera; confirme com a cessionária antes de sugerir reenvio.",
 "b3-transfer-acquirer-account.service.ts:55–118 · process-b3-transfer-solicitation-requested.use-case.ts:1487–1538","14","Controle interno");
topic("coe","COE sem correspondência","Backoffice","ERR029 / ERR030",
 "COE em OUTROS, inclusive com prefixo COE+, não deve virar fundo pelo rótulo. Se faltar o ativo e o ramo especial for elegível, nós gravamos pendência sem 0006 imediata. Aprovar fica bloqueado e Revisar permite apenas recusar o item.",
 "A categoria da mensagem não estabelece por si só como o nosso painel decide sobre um COE. Não deduzimos tratamento de balcão apenas pelo ticker.",
 "Compare o código sem o prefixo com a posição. Confira se a RF ficou fora por bloqueio, inclusive FGC, ou se é outro lote do mesmo título. Não force aprovação para eliminar o alerta.",
 "process-sese-037.use-case.ts:1035–1140 · approve-backoffice.use-case.ts:256–257","11, 15","Controle interno");
topic("nome","Conciliação de saída","Orquestrador","5 ou 12 → 6",
 "A rotina confronta pedido e operações por título. Para concluir a saída com RF, exige estado elegível, outros produtos encerrados, nenhum título em aberto e ao menos um ativo transferido. Para RF aprovada verifica finalização no NoMe.",
 "O roteiro descreve o lançamento e a atualização do processo, não o agendamento interno. Uma consulta indisponível não equivale a operação recusada.",
 "Procure a requisição por código e confronte todas as operações do CommonID. Compare o histórico local, 0004, 0006 de cada título fechado e o desbloqueio. A baixa da posição não é demonstrada pela simples liberação.",
 "process-b3-transfer-status-reconciliation.use-case.ts:2199–2269, 2448–2567","14–15","Controle interno");
overviewLayout.rf=[5,2];
overviewLinks.push(["aprovacao","rf"]);
topic("fundos","Fundos","Funds Core","Posição e cessionária",
 "FUNDOS_NAO_REGISTRADOS e OUTROS convergem no mapeamento de categoria, mas COE tem tratamento próprio. Para cada fundo nós precisamos do CommonID, da posição e dos dados da cessionária. Um lote HTTP pode incluir falhas e criações.",
 "O fluxo RTM descrito para fundos não registrados na B3 pressupõe adesão dos participantes. Não o aplique automaticamente a todo fundo registrado, FII listado ou a qualquer item OUTROS.",
 "No applicationEventsWorker confronte o total de itens, created e failed. Sem posição única, investigue a custódia. No Funds Core procure orqId e CommonId, não apenas a resposta HTTP.",
 "imercado-portability-mapper.service.ts:641–662 · process-portability-approved-event.use-case.ts:181–284, 488–585","15–16");
topic("rtm","Arquivo ou contraparte?","Hub Fundos","RTM e baixa",
 "Na autorização do fundo, nós verificamos os contratos da administradora e da cessionária. Transferência concluída na RTM mapeia para AwaitingPositionClearance, não Finished. Só Finished retorna TRANSFERRED. Não transportar para a saída a hipótese de sucesso antecipado da entrada.",
 "Quando o fluxo RTM é aplicável, cabe à origem inserir a solicitação no Hub Fundos. A tela IMBW não efetua movimentação. A baixa interna e o callback não são estados definidos pelo roteiro.",
 "Confira a situação do arquivo de posição e movimentação, o protocolo RTM e o lançamento de baixa. Em seguida procure a reserva de notificação. A exigência universal de carta de transferência não foi comprovada.",
 "Funds Core · stvm-out-status.service.ts:51–100 · stvm-out-portability.service.ts:264–275 · stvm-status.enum.ts:51–54","15–16");
topic("mista","Pedido com vários produtos","Orquestrador","Total ou parcial",
 "RF, RV e fundos podem evoluir separadamente. A recusa na total pode encerrar todo o pedido. Na parcial, se outro ativo segue aberto, o protocolo continua; com um transferido e nenhum aberto pode avançar para efetivação.",
 "Cada categoria tem meio de efetivação próprio. Não identificamos uma sequência universal entre Depositária, NoMe e RTM.",
 "Monte uma linha por CommonID. Em RF + RV, confira 025 e requisição do NoMe; em RF + fundo, a baixa e o callback; em RV + fundo, a revisão e o último estado do fundo. Nos três juntos, verifique todos antes de concluir.",
 "set-portability-outgoing-result.use-case.ts:439–591, 1640–1692 · process-b3-transfer-status-reconciliation.use-case.ts:2199–2269","14–16","Controle interno");
overviewLayout.fundos=[5,3];
overviewLinks.push(["aprovacao","fundos"]);
topic("cedoSaida","0004 antes dos módulos","Orquestrador","Sucesso antecipado",
 "Na aprovação operacional pelo iMercado, o método chamado shouldSendIncomingApprovalStatuses verifica só useImercado, não o sentido. Sem RF a despachar, nós enfileiramos 0004 antes de distribuir RV e fundos. A aprovação por planilha usa esse mesmo caminho. Revisão por item é outro fluxo.",
 "Na Lista externa RCVM 210, aba 65 A8:B8, 0004 significa transferido e finalizado com sucesso. Para listados, a origem reporta a atualização da Depositária; para fundos, verificar o desfecho do canal aplicável. Aprovar não equivale a transferir.",
 "Em importOperations ou approveOperation compare SEND_SESE_037_APPROVAL_STATUS_SUCCESS com o evento por produto. No GiM confirme direção DELI, status e CommonID. Compare a hora com o resultado do módulo e a prova financeira. Verifique bloqueio por 0004 já emitida na conclusão manual.",
 "approve-backoffice.use-case.ts:298–329, 441–523, 1043–1109 · update-portability-status.use-case.ts:669–675 · Lista externa 65 A8:B8","14–16","Sequência observada · 0004 antecipada");
cards.cedoSaida.evidence="Em duas saídas parciais, o GiM registrou 0004 antes da resposta do módulo. No fundo o mesmo item voltou REJECTED. Em RV voltou TRANSFERRED no dia seguinte.";
topic("fim","Conclusão","Backoffice","Verificar cada ativo",
 "O resultado transferido sem pendências pode levar a 12, não necessariamente 6. O Painel Geral, a conciliação de RF e a confirmação da Depositária são caminhos distintos. Uma 0004 emitida anteriormente pode impedir nova emissão no painel.",
 "A origem deve comunicar o resultado da transferência. O estado interno não substitui a confirmação própria de cada produto.",
 "Confira o histórico e a posição. Para listados, peça a confirmação da Depositária e o lançamento financeiro; para balcão, o detalhe final no NoMe; para fundos, a baixa e o estado final. Se a transferência ocorreu após recusa, escale o conflito.",
 "set-portability-outgoing-result.use-case.ts:1505–1521, 1640–1663 · update-portability-status.use-case.ts:653–675","14–16");
topic("recusa","Recusa integral ou do item?","Risco / módulos","7 ↔ 11 · 0006",
 "Na total, a recusa pode cancelar itens dos outros módulos. Na parcial, uma recusa isolada não encerra automaticamente o restante. Estado 11 pede confirmação da recusa, não nova análise do cliente.",
 "O motivo da recusa é distinto do código de transferência 0006. Uma falha de envio não é recusa de negócio da contraparte.",
 "Confira o motivo e o CommonID. No gateway separe itemRejection de recusa integral. Só nesta última investigue a liberação global no NoMe. Compare 7, 11 e o histórico de reenvios.",
 "process-total-portability-rejection.use-case.ts:90–148, 543–564 · process-gateway-imercado.handler.ts:748–821","16–17");
topic("cancelamento","Desistência do investidor","B3 / Toro","020 → 027",
 "Quando a B3 pede cancelamento, nós validamos o pedido e o item. Em aceite integral, pode haver cancelamento na B3 Transfer antes da resposta. O ramo de envio de sese.020 no serviço de fila está bloqueado.",
 "A solicitação de cancelamento parte do canal original. Na Área do Investidor, o roteiro associa o pedido à análise (0008) e prevê resposta sese.027. Confira as condições de prazo e efetivação antes de decidir.",
 "No delivery compare cancellationRequestId, relatedTo e itemCommonId. Dnd é negativa, Canc é aceite. Verifique o estado gravado depois da resposta e os itens restantes.",
 "process-sese-020.use-case.ts:202–293, 351–377, 496–503 · imercado-queue.service.ts:119–126","16–17");
topic("prazo","Prazo e recuperação","Agenda","DueDate ≠ 4 horas",
 "O job de saída avalia DueDate. Em 1, GatewayReceivedAt válido pode recuperar uma autorização antes do vencimento. Vencida, essa situação segue para recusa; sem mensagem, cancelamento. A regra local por CreatedAt + 4 h é de entrada.",
 "A janela de quatro horas para decisão digital em pedido externo não é o SLA de transferência. Não aplicar a regra da Área do Investidor ao agendamento interno sem conferir o canal.",
 "Compare a hora original em Brasília, GatewayReceivedAt em UTC, vencimento e execução seguinte. Verifique a configuração implantada antes de contar com a sincronização B3i.",
 "reconcile-expiring-portabilities.use-case.ts:30–50, 181–231, 332–390 · prd.stage.yml:47–48","8–10, 47");
overviewLayout.fim=[6,2];
for(const id of ["rv","rf","fundos"])overviewLinks.push([id,"fim"]);
topic("tardio","Liquidação após encerramento","Delivery","0004 em 7 ou 8",
 "Ao receber uma 0004 com o pedido recusado ou cancelado, nós registramos ASSET_TRANSFERRED_AFTER_PORTABILITY_CLOSED. A mensagem pode chegar depois do efeito financeiro. Não sabemos a hora da movimentação apenas pelo alerta.",
 "0004 indica transferência concluída com sucesso (Lista externa, aba 65 A8:B8). Compare com a recusa 0006 ou a resposta ao cancelamento do mesmo item. O aviso isolado não atribui responsabilidade.",
 "No delivery confirme source B3_SETTLEMENT_0004, status local e CommonID. Em seguida peça ao operacional a hora de liquidação, o extrato e o histórico do pedido. Não reenvie a instrução.",
 "process-sese-037.use-case.ts:2460–2478 · set-portability-outgoing-result.use-case.ts:305–375","14–17");
topic("fila","Mensagem não consumida","Operação","SQS / DLQ",
 "A Lambda pode ter publicado a mensagem antes de o consumidor iniciar. A fila de falhas só recebe o que atende à política configurada. O monitor não reprocessa mensagens.",
 "O uso de filas e os limites de tentativas são internos. O prazo de resposta ou transferência não é reiniciado por uma falha técnica.",
 "Na comunicação identifique a fila e sua DLQ. No CloudWatch compare mensagem, número de recebimentos, execução e último estado. Se já houve efeito externo, encaminhe para conciliação antes de considerar redrive.",
 "reconcileExpiringPortabilities.yml:58–64 · serverless.yml:64–80","13–16","Controle interno");
topic("sincronizacao","Consulta de portabilidades","B3i","GET portabilities",
 "A configuração versionada desabilita o agendamento e mantém simulação. O caso de uso compara o estado externo e o interno antes de decidir se deve gravar. Não demonstramos execução ativa desta agenda em produção.",
 "Na consulta de portabilidades, finalStatusName descreve o estado consolidado na B3i. O campo é opcional e sua aplicabilidade depende do início e da autorização. Não é o status numérico do pedido na Toro. O roteiro não exige a nossa rotina de sincronização.",
 "No CloudWatch procure B3_PORTABILITIES_LOOKUP, dryRun e a decisão de sincronização. Confira se houve escrita após a comparação. Não trate um resultado simulado como atualização.",
 "b3i-portability-status-sync.use-case.ts:388–394, 606–619 · b3.proxy.ts:174–183 · prd.stage.yml:47–48","84–85","Controle interno");
// Cada cenário dá ao diagnóstico um sintoma e à comparação uma hipótese verificável.
const scenarios={
 sincronizacao:["A consulta B3i não atualizou o painel","Comparar uma decisão simulada com a mesma decisão sem dryRun e conferir o histórico."],
 origem:["O pedido não aparece no Extranet","Simular conta de destino vazia e comprovar que não há POST externo.","listado"],
 registro:["Recebi um número, mas não encontro o ativo","Comparar criação local, protocolo externo ausente e repetição sem republicação.","listado"],
 destino:["O pedido do destino não aparece para autorizar","Enviar um convite tipo 3 e verificar protocolo e acesso somente pela conta correta.","convite"],
 b3:["A solicitação da Área do Investidor está parada","Distinguir tipos 1 e 2 com a mesma direção; não tratar 2 como destino.","balcao"],
 cliente:["O cliente não consegue confirmar ou recusar","Confrontar aceitação parcial, erro integral, resposta duplicada e expiração.","convite"],
 gim:["A B3 enviou o pedido, mas falta um item","Reentregar o mesmo CommonID e conferir que não se cria outra posição.","balcao"],
 aprovacao:["Está em análise. Quem precisa atuar?","Comparar aprovação unitária, lote e revisão com item pendente.","recusada"],
 rv:["RV aprovou, mas a STVM não terminou","Simular aprovação sem 025 e verificar se a equipe ainda consegue distinguir a liquidação.","listado"],
 liquidacao:["Finalizada, mas sem débito no saldo","Injetar falha entre gravação e débito e verificar a retomada sem lançamento duplo."],
 rf:["A contraparte não recebeu o título","Comparar evento antes e depois de 5 com o mesmo código de operação.","balcao"],
 adquirente:["A requisição está pendente da cessionária","Confrontar conta da mensagem, cadastro divergente e duas notificações ambíguas.","balcao"],
 coe:["Aprovar devolveu ERR029","Comparar COE sem posição com outro lote do mesmo título e validar ERR030."],
 nome:["O NoMe terminou, mas o protocolo continua aberto","Manter um fundo pendente com RF finalizada e conferir que não se encerra a carteira.","balcao"],
 fundos:["O Funds Core não recebeu a posição","Variar posição ausente, duplicada e cessionária ausente; conferir cada CommonID.","fundo"],
 rtm:["A RTM concluiu, mas não houve retorno","Comparar AwaitingPositionClearance com Finished e simular indisponibilidade do callback."],
 mista:["Um produto foi recusado e os demais não avançam","Repetir a mesma carteira total e parcial com recusa de um único ativo."],
 cedoSaida:["Existe 0004 antes da validação do ativo","Simular recusa do fundo após aprovação sem RF e verificar se o sucesso já saiu.","fundo"],
 fim:["O saldo continua bloqueado após a conclusão","Confrontar status 6, entrega da mensagem e consumo do desbloqueio separadamente.","balcao"],
 recusa:["A recusa aguarda confirmação","Simular falha de envio integral e de item; comparar transições em 7 e 11.","recusada"],
 cancelamento:["O cancelamento não liberou o saldo","Comparar Dnd com Canc e conferir se resta algum ativo aberto.","recusada"],
 prazo:["A rotina não encerrou a solicitação","Variar GatewayReceivedAt antes e depois do DueDate com pedido em 1.","vencida"],
 tardio:["Apareceu uma 0004 depois da recusa ou cancelamento","Reentregar a notificação tardia e verificar se a posição e o histórico são preservados.","tardio"],
 fila:["A mensagem foi para a DLQ. Pode ser reprocessada?","Simular erro após envio e antes da confirmação e procurar efeitos duplicados."]
};
for(const [id,[symptom,test,caseId]] of Object.entries(scenarios))Object.assign(cards[id],{symptom,test,caseId});
