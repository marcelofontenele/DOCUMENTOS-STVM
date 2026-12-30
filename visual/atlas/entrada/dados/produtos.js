"use strict";
chapters.produtos=()=>{
phase("rv","rv","rv","Renda variável e estruturados","Aprovar o pedido no Painel Geral e revisar os ativos na tela de Renda Variável são decisões diferentes. Não presumimos que duas pessoas tenham participado sem registro dessas ações.","RV · serverless.yml:37–49, 126–197 · review-operation.use-case.ts:76–135");
hop("rv-receber","Criar operação de RV",E,"stvmReceiverWorker","SQS",stockQueue,{
 note:"Pela fila de Renda Variável, nós enviamos os ativos que podem seguir. No stvmReceiverWorker, nós tratamos o evento de criação e registramos a operação do módulo.",
 where:"CloudWatch → Renda Variável → stvmReceiverWorker · evento StvmRecebida",
 question:"A operação foi criada em RV?",
 analysis:"Nós relacionamos eventSource = orquestrador e o grupo de renda variável ao protocolo. A mesma mensagem pode chegar outra vez sem que exista um novo pedido."
},"process-portability-approved-event.use-case.ts:684–697 · orchestrator-handler.use-case.ts:29–45");
hop("rv-listar","Listar operações",X,R,"GET",rvApi+"operations/",{
 note:"Na tela de Renda Variável, nós listamos as operações que estão na base do próprio módulo.",
 where:"Extranet → STVM → Renda Variável → filtro de datas",
 question:"A operação ficou fora do período selecionado?",
 analysis:"A tela considera dias em Brasília, enquanto RequestDate é gravado em UTC. Uma operação perto da meia-noite pode parecer ausente se usarmos o dia errado."
});
hop("rv-detalhe","Abrir operação",X,R,"GET",rvApi+"operations/{id}",{
 note:"Ao abrir uma linha, nós consultamos a operação pelo número interno da Renda Variável, que não é o protocolo da B3.",
 where:"Extranet → Renda Variável → detalhes da operação",
 question:"O ID pertence ao protocolo?",
 analysis:"Nós relacionamos o id da linha ao protocolNumber exibido. Os ativos já encerrados pelo Orquestrador ajudam a explicar por que nem todos aparecem para revisão."
});
hop("rv-motivos","Consultar motivos",X,R,"GET",rvApi+"decline-reasons/",{
 note:"Nós carregamos os motivos disponíveis para recusar um ativo na análise de renda variável.",
 where:"Extranet → Renda Variável → revisão → motivos de recusa",
 question:"O motivo selecionado é de RV?",
 analysis:"A lista do módulo identifica o motivo escolhido pela equipe. Para saber o que foi comunicado à B3, nós lemos o código externo no XML da sese.037 enviado pelo GiM."
});
hop("rv-revisao","Revisar ativos",X,R,"PUT",rvApi+"operations/{id}/review",{
 note:"Depois da revisão, nós retiramos do retorno os itens que já foram encerrados. Se não restar nenhum, não chamamos o Orquestrador.",
 where:"CloudWatch → Renda Variável → reviewOperation",
 question:"Por que uma revisão pode terminar sem enviar resultado?",
 analysis:"Na execução da revisão, nós comparamos os itens avaliados com closedAssetIds. O aviso “Análise sem ativo para informar ao orquestrador” explica por que não houve chamada de resultado."
});
hop("rv-executar","Executar operação",X,R,"PUT",rvApi+"operations/{id}/execute",{
 note:"Nós temos uma rota para executar a operação, mas ela não é uma segunda aprovação obrigatória em todas as entradas.",
 where:"Extranet → Renda Variável → situação da operação e ação Executar",
 question:"A ação era permitida nesta situação?",
 analysis:"O estado da operação dentro do módulo determina se a ação Execute está disponível. A ausência de um PUT de execução, sozinha, não indica que a revisão travou."
});
hop("rv-retorno","Devolver decisão de RV",R,O,"POST",api+"portability/result/variable-income/{p}",{
 note:"Na resposta da revisão, nós usamos TRANSFERRED para aprovado e REJECTED para recusado. HTTP 202 significa que o Orquestrador aceitou o resultado para processamento.",
 where:"CloudWatch → reviewOperation e setPortabilityOutgoingResult",
 question:"Quais resultados saíram do módulo?",
 analysis:"Nós comparamos os CommonIDs enviados pela RV com payload.assets na chegada. TRANSFERRED aqui é o resultado da análise do módulo, não a confirmação de liquidação da Depositária."
},"RV · orquestrador.proxy.ts:19–54 · review-operation.use-case.ts:76–135");
hop("rv-fila","Processar lote de RV",O,"variableIncomeModuleResultWorker","SQS",queue("variable-income-module-result",true),{
 note:"Pela fila de resultado da RV, nós entregamos cada lote ao variableIncomeModuleResultWorker. Ele aplica o resultado aos ativos do protocolo.",
 where:"CloudWatch → variableIncomeModuleResultWorker · diagnosticEventId e messageId",
 question:"A falha pertence à mesma entrega?",
 analysis:"Nós usamos diagnosticEventId para identificar a ocorrência e messageId para acompanhar a entrega. Se um status for inválido, o erro pode surgir aqui, mesmo depois de um HTTP 202 no envio."
},"enqueue-portability-module-result.use-case.ts:24–43 · process-application-events.handler.ts:217–254");
hop("rv-diagnostico","Registrar diagnóstico","variableIncomeModuleResultWorker","SQL Server","SQL","[dbo].[VariableIncomeDiagnostic]",{
 note:"Na versão 2.38.0, nós guardamos o diagnóstico por conjunto de ativos. O Orquestrador acrescenta diagnosticEventId ao evento interno, sem exigir esse campo do módulo.",
 where:"Banco do Orquestrador → [dbo].[VariableIncomeDiagnostic] · CloudWatch → RV_DIAGNOSTIC_FAILED",
 question:"O diagnóstico é anterior à recuperação?",
 analysis:"Nós comparamos os CommonIDs e a versão da mudança de estado. Uma recuperação não deve apagar um erro mais recente. RV_DIAGNOSTIC_FAILED significa que houve problema ao manter o diagnóstico, não necessariamente outra falha na transferência."
},"enqueue-portability-module-result.use-case.ts:35–43 · process-application-events.handler.ts:104–156 · set-portability-outgoing-result.use-case.ts:201–279, 642–675");

phase("depositaria","rv","bvmf","Depositária e RF listada","A Depositária da B3 registra a movimentação dos ativos listados. O caminho de renda fixa listada é diferente do balcão. Nesta etapa, a origem envia a instrução e a Toro recebe os ativos.","process-sese-024.use-case.ts:57–81 · set-portability-outgoing-result.use-case.ts:1889–1961, 2167");
hop("depositaria-ordem","023 · Comando da origem","Custodiante origem","Depositária","FIX","sese.023 · CommonID",{
 note:"Pelo roteiro, a corretora de origem deve comandar a transferência dos listados e informar o CommonID do ativo na sese.023.",
 where:"Corretora de origem → registro da instrução na Depositária da B3",
 question:"Qual participante comandou a transferência?",
 analysis:"A evidência é a instrução enviada pela cedente, com o CommonID que recebemos na solicitação. Nós não temos acesso ao sistema dela. A existência de uma rota no GiM não prova que a outra instituição enviou o comando."
},"","maybe","14");
hop("depositaria-pendente","024 · Aprovação pendente","Depositária","Custodiante origem","FIX","sese.024 · pendente de aprovação",{
 note:"Para um ativo listado com características de renda fixa, a Depositária avisa à origem que falta a aprovação do destino.",
 where:"Corretora de origem → mensagem sese.024 da Depositária",
 question:"Quem aguarda a aprovação?",
 analysis:"Nós esperamos receber os dados da transferência pela sese.037. A ausência de uma cópia da 024 na Toro, neste cenário, não é prova de erro."
},"","maybe","14");
hop("depositaria-dados","037 · Dados para aprovar","Depositária","Toro · destino","FIX","sese.037 · dados da transferência",{
 note:"A Depositária envia ao destino os dados necessários para aprovar a transferência de renda fixa listada.",
 where:"Registro de mensagens da Depositária → sese.037 e CommonID do ativo",
 question:"É instrução da Depositária ou pedido inicial?",
 analysis:"Nós distinguimos essa mensagem da solicitação inicial pelo canal, pelo momento e pela categoria LISTADOS. A primeira 037 do iMercado não substitui a aprovação da Depositária."
},"","maybe","14");
hop("depositaria-fila800","Preparar BVMF.800",O,W,"SQS",outbound,{
 note:"No Orquestrador, nós encaminhamos a aprovação para BVMF.800 quando o ativo aprovado é de renda fixa e a conta é de listados.",
 where:"CloudWatch → processamento do resultado → BVMF800",
 question:"Por que usamos BVMF.800 para este ativo?",
 analysis:"A combinação RENDA_FIXA com conta LISTADO ou LISTADOS explica a escolha dessa mensagem. Para balcão, nós acompanhamos a rota /confirmations em vez da fila de aprovação da Depositária."
},"set-portability-outgoing-result.use-case.ts:1921–1939","maybe");
hop("depositaria-rota800","Rota ausente no GiM",W,G,"POST","{IMERCADO_URL}/api/bvmf800",{
 note:"Nós temos código para chamar /api/bvmf800, mas a versão do GiM que analisamos não expõe essa rota. Há uma lacuna nesse caminho de aprovação.",
 where:"Orquestrador → imercado.proxy.ts · GiM → MessageController.cs",
 question:"Qual serviço deveria aceitar o POST?",
 analysis:"O registro HTTP do gatewayIMercadoWorker mostraria se a chamada chegou ao endereço configurado. Sem esse retorno, nós não afirmamos que houve erro 404 em produção nem descartamos outro intermediário."
},"imercado.proxy.ts:393–421 · MessageController.cs","no","14");
hop("depositaria-reserva","Reservar instrução de RV",O,"SQL Server","SQL","[dbo].[TrackVariableIncomeInstruction]",{
 note:"Antes de colocar uma instrução de RV na fila, nós reservamos um identificador para evitar o envio em duplicidade. O provento de entrada não passa por esta etapa.",
 where:"Banco do Orquestrador → [dbo].[VariableIncomeInstructions]",
 question:"Uma reserva impediu a duplicação?",
 analysis:"Nós relacionamos protocolo e CommonID à reserva e à data de envio à fila. Sem um novo messageId liberado, a instrução não é repetida. A reserva sozinha não confirma o envio."
},"set-portability-outgoing-result.use-case.ts:1898–1919, 2155–2178 · portability-request.repository.ts:1088–1111");
hop("depositaria-fila023","Enfileirar instrução",O,W,"SQS",outbound,{
 note:"Após a reserva, nós colocamos a instrução sese.023 na fila. Só depois registramos que a instrução foi enfileirada.",
 where:"CloudWatch → variableIncomeModuleResultWorker e gatewayIMercadoWorker",
 question:"A publicação ocorreu entre as duas gravações?",
 analysis:"Nós acompanhamos o messageId reservado nas duas funções. Se falhar apenas a gravação posterior, a mensagem pode já estar no gateway. Por isso uma marca ausente no banco não basta para justificar reenvio."
},"set-portability-outgoing-result.use-case.ts:2155–2178");
hop("depositaria-rota023","Enviar 023 ao GiM",W,G,"POST","{IMERCADO_URL}/api/sese023",{
 note:"O código permite que nós enviemos uma 023 para certos ativos aprovados. O roteiro atribui o comando de listados à origem, então esse caminho exige análise do papel da Toro.",
 where:"CloudWatch → gatewayIMercadoWorker · rota /api/sese023",
 question:"Por que houve uma 023 da Toro?",
 analysis:"Nós identificamos o sentido da movimentação e o grupo do ativo. Para proventos de entrada, INCOMING_PROCEED_SESE023_SKIPPED indica que não enviamos a 023. Para renda fixa listada, a aprovação prevista é a 800."
},"set-portability-outgoing-result.use-case.ts:1889–1961 · imercado.proxy.ts:128–145","maybe","14");
hop("depositaria-confirmacao","025 · Confirmação","Depositária","Ambas as custodiantes","FIX","sese.025 · confirmação de transferência",{
 note:"Quando a transferência de listados dá certo, a Depositária envia a confirmação sese.025 às duas instituições.",
 where:"Registro da Depositária e CloudWatch → imercado-delivery-worker · sese.025",
 question:"Há confirmação para cada transferência?",
 analysis:"Nós ligamos o identificador da confirmação ao ativo e ao sentido RECE, que indica recebimento. TRANSFERRED na análise da RV não substitui essa mensagem."
},"process-sese-025.use-case.ts:97–181","yes","14");
hop("depositaria-liquidar","Liquidar e conferir conclusão",D,"SQL Server","SQL","updateItemSettlementAndCheckCompletion",{
 note:"Nós atualizamos a liquidação do item e avaliamos se o pedido pode terminar. O crédito no saldo acontece em outra etapa.",
 where:"Orquestrador → process-sese-025.use-case.ts · Virtual Finance → lançamentos",
 question:"A atualização financeira ficou para trás?",
 analysis:"Se o item já aparece liquidado, nós comparamos a atualização local com o lançamento no Virtual Finance. Um problema no crédito não significa que devemos aplicar a mesma movimentação outra vez."
},"process-sese-025.use-case.ts:97–204");
hop("depositaria-credito","Creditar posição",O,"Virtual Finance","POST","{VIRTUAL_FINANCE_API}",{
 note:"Quando há crédito a fazer, nós enviamos o lançamento ao Virtual Finance com uma chave para evitar duplicidade.",
 where:"CloudWatch → imercado-delivery-worker · asset-settlement-credit e virtual-finance-entry",
 question:"O crédito foi único?",
 analysis:"Nós relacionamos a chave de RECE ao ativo e à 025. O aviso de duplicata ignorada não significa que o saldo foi creditado duas vezes."
},"process-sese-025.use-case.ts:638 · asset-release.proxy.ts:178–207 · virtualfinance.proxy.ts:48");

phase("fundos","fundos","fundos","Fundos e RTM","Em Fundos, nós primeiro preparamos os ativos e solicitamos a criação. O resultado definitivo chega em outra comunicação. O código abaixo é da master; não confirmamos a versão implantada do Funds Core.","fund.proxy.ts:123–151 · stvm-ingoing-funds.service.ts:33–89");
hop("fundos-validar","Há fundos válidos?",E,O,"Direto","buildIncomingFundDispatch",{
 note:"Antes de chamar o Funds Core, nós validamos a instituição de origem e, em cada ativo, o CommonID e o CNPJ do fundo. Se nenhum fundo for válido, paramos aqui.",
 where:"CloudWatch → applicationEventsWorker · FUNDS_DISPATCH_INVALID_ASSETS",
 question:"O lote chegou a sair?",
 analysis:"Em 30/12 às 09:24:35, nós identificamos cinco falhas de CNPJ em cinco itens. Às 09:59:13, outro pedido teve três falhas em três itens. Nenhum item passou na validação. Isso é diferente de FUNDS_DISPATCH_CUSTODIAN_CNPJ_NOT_FOUND, que indica falta do CNPJ da instituição de origem."
},"process-portability-approved-event.use-case.ts:181–260, 447–466","maybe");
hop("fundos-falha","Registrar falhas por item",E,"SQL Server","SQL","updateFundAssetsStatus · Failed",{
 note:"Nós marcamos como Falha os itens inválidos que conseguimos identificar pelo CommonID. O aviso pode incluir também itens sem esse identificador.",
 where:"CloudWatch → applicationEventsWorker · failedAssets e Extranet → detalhes dos fundos",
 question:"O aviso se converteu em status Falha?",
 analysis:"Para cada item da lista, nós conferimos se o CommonID corresponde a um ativo gravado. Um fundo que continua em aberto pode impedir a conclusão de um pedido que também tem renda fixa."
},"process-portability-approved-event.use-case.ts:605–642");
hop("fundos-criar","Criar no Funds Core",E,F,"POST","{FUND_API}/stvm-in/orchestrator",{
 note:"Se ao menos um fundo passar na validação, nós enviamos os itens válidos ao Funds Core. O campo orqId leva o protocolo do pedido.",
 where:"CloudWatch → applicationEventsWorker · resposta de /stvm-in/orchestrator",
 question:"O Funds recebeu todos os itens válidos?",
 analysis:"Nós relacionamos os CommonIDs enviados com created, que lista as criações, e failed, que lista as falhas. FUNDS_DISPATCH_RESPONSE_MISMATCH indica diferença entre as listas. Sem chamada HTTP, o primeiro ponto é a preparação dos itens."
});
hop("fundos-origem","Inserção pela origem","Distribuidor cedente","Hub Fundos / RTM","Operação","Inserção pela origem, não pela B3",{
 note:"No cenário de fundos não registrados em que as instituições usam o Hub da RTM, o roteiro atribui à corretora de origem a inclusão do pedido, não à B3.",
 where:"Hub Fundos da RTM → solicitação original da instituição cedente",
 question:"A origem inseriu o pedido na RTM?",
 analysis:"Nós precisamos da referência da origem para identificar o primeiro registro. A chamada que fazemos como destino não demonstra, por si só, quem abriu a solicitação."
},"","maybe","15–16");
hop("fundos-filtro","Filtrar pelo protocolo",X,F,"GET","/stvm-all-data?protocol={protocol}",{
 note:"Na consulta consolidada de Fundos, nós podemos filtrar a lista pelo protocolo. A tela também apresenta os erros devolvidos pela API.",
 where:"Extranet → STVM → Fundos → lista consolidada · filtro Protocolo",
 question:"Um filtro escondeu a entrada?",
 analysis:"Nós comparamos o valor de protocol com os outros filtros ativos. Limpar os filtros apenas muda a consulta; não cria nem reenvia uma transferência."
},"list-stvm-funds.component.ts:126–156 · stvm-all-funds.service.ts:16–30");
hop("fundos-detalhe","Abrir fundo",X,F,"GET","/stvm-in · /stvm-in/{stvmId}",{
 note:"Nós usamos o identificador interno do Funds para abrir o detalhe de uma entrada. Ele não é o mesmo número do pedido no Orquestrador.",
 where:"Extranet → Fundos → entradas → detalhes do fundo",
 question:"Qual é a chave de busca?",
 analysis:"O stvmId identifica o registro no Funds, OrqId identifica o pedido na Toro e CommonId identifica o item. O protocolo da RTM pode ser diferente dos três."
});
hop("fundos-estado","Alterar situação",X,F,"PATCH","/stvm-in/status",{
 note:"Ao mudar a situação de um fundo, nós gravamos a decisão no módulo. Uma autorização ainda não significa que a transferência terminou.",
 where:"Extranet → Fundos → situação da entrada · Funds Core → StvmInStatusService",
 question:"O status foi persistido?",
 analysis:"Com Authorized, nós avaliamos se os participantes usam a RTM. Finished e Rejected representam desfechos que podem gerar uma notificação ao Orquestrador. A alteração precisa ser salva primeiro."
});
hop("fundos-upload","Enviar pela RTM",F,"Hub Fundos / RTM","POST","{RTM_URL}/portability/v2/destination/upload/json",{
 note:"Quando o fundo é elegível, nós enviamos dados à RTM pelo serviço de destino. Precisamos distinguir esse envio da inclusão inicial que cabe à origem.",
 where:"Funds Core → StvmInIntegrationRTMService.registerPortability · Hub Fundos",
 question:"Esse envio complementa o pedido da origem?",
 analysis:"Nós relacionamos o protocolo devolvido pelo envio de destino à solicitação da origem. Só o nome da rota não esclarece se complementamos o pedido existente ou abrimos outro."
},"stvm-in-status.service.ts:30–44 · stvm-in-integration-rtm.service.ts:56–64, 120–140 · rtm-portability-in.api.ts:15–31","maybe","15–16");
hop("fundos-consulta","Consultar protocolo RTM",F,"Hub Fundos / RTM","GET","{RTM_URL}/portability/v2/find/{protocol}",{
 note:"Nós usamos o protocolo devolvido pela RTM para consultar os detalhes e guardar o vínculo no Funds Core.",
 where:"Funds Core → StvmInIntegrationRTMService.getPortability · resposta de /find",
 question:"Houve upload sem retorno de detalhe?",
 analysis:"Se a inclusão devolveu um protocolo, mas a consulta falhou, nós já temos uma referência externa. A falta do detalhe local não justifica enviar o pedido outra vez."
},"stvm-in-integration-rtm.service.ts:111–156 · rtm-portability.api.ts:115–126");
hop("fundos-rotina","Atualizar estado na RTM","EventBridge",F,"Rotina","UpdateStatusRtmStvmInJob · seg–sex, 07:00–19:30 BRT",{
 note:"No Funds Core, nós atualizamos os estados da RTM a cada meia hora, de segunda a sexta, das 07:00 às 19:30 em Brasília.",
 where:"Funds Core → rotina UpdateStatusRtmStvmInJob · registros de UpdateStatusRtmUseCaseStmvIn",
 question:"A rotina incluiu este fundo na consulta?",
 analysis:"Nós identificamos se o fundo estava na lista de pedidos ativos daquela rodada. Essa rotina acompanha a RTM; outra rotina cuida das notificações pendentes para o Orquestrador."
},"Funds · infra/aws/functions/jobs.yml:47–56 · job-sync-portability-status-rtm-stvm-in.ts:19");
hop("fundos-retorno","Devolver resultado de Fundos",F,O,"POST",api+"portability/result/funds/{p}",{
 note:"Depois de salvar Finished ou Rejected, nós podemos avisar o Orquestrador. HTTP 202 indica que o resultado foi para a fila, não que o ativo já foi atualizado.",
 where:"Funds Core → StvmInService.notifyOrchestratorAsync · registros do serviço",
 question:"Por que o resultado não voltou?",
 analysis:"Nós precisamos de origem Orchestrator, OrqId e CommonId válidos e da reserva da notificação. Uma falha nessa etapa pode deixar o resultado salvo no Funds sem que o Orquestrador tenha recebido o aviso."
},"stvm-in.service.ts:18–57 · orchestrator-funds-portability-in.api.ts:14–19");
hop("fundos-fila","Aplicar resultado",O,"fundsModuleResultWorker","SQS",queue("funds-module-result",true),{
 note:"No fundsModuleResultWorker, nós aplicamos o resultado do fundo ao ativo correspondente no Orquestrador.",
 where:"CloudWatch → fundsModuleResultWorker e b3TransferStatusReconciliationWorker",
 question:"O resultado de fundo foi aplicado ao ativo certo?",
 analysis:"Nós relacionamos o CommonID da mensagem com o do ativo. Se o pedido também tiver RF, WAITING_OTHER_ASSETS indica que ainda há algum produto em aberto, mesmo com os títulos prontos."
},"enqueue-portability-module-result.use-case.ts:24–43 · process-application-events.handler.ts:217–254");
hop("fundos-retry","Reenviar avisos pendentes","EventBridge",F,"Rotina","RetryStvmOutOrchestratorNotificationJob · 10 min",{
 note:"Nós temos uma rotina de dez em dez minutos para tentar entregar avisos pendentes. Apesar de “Out” no nome, ela também trata entradas.",
 where:"Funds Core → RetryStvmOutOrchestratorNotificationJob · configuração da rotina",
 question:"O reenvio está habilitado?",
 analysis:"O reenvio depende de RETRY_ORCHESTRATOR_NOTIFICATION_ENABLED, da direção in e da reserva pendente. A ausência de nova tentativa não comprova que a primeira chegou."
},"Funds · jobs.yml:115–124 · stvm-out-orchestrator-notification-retry.service.ts:81","maybe");
};
