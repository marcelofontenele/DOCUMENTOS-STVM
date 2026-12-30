"use strict";
chapters.analise=()=>{
phase("risco","digital","aprovacao","Análise e decisão","Nós podemos aprovar automaticamente ou pelo Extranet. No Painel Geral, a equipe de Risco pode aprovar o conjunto, revisar os itens ou recusar o pedido. Essas opções são alternativas.","stvm-orchestrator.service.ts:92, 295–340, 535–557 · serverless/functions/");
hop("risco-auto","Última página completa?",D,O,"Direto","autoApproveIncomingPortabilityWithoutVariableIncome",{
 note:"Ao receber a última página, nós tentamos aprovar automaticamente se os itens já estiverem registrados, a automação estiver ativa e não houver renda variável nem estruturados.",
 where:"CloudWatch → imercado-delivery-worker · INCOMING_AUTO_APPROVAL_WAITING_ITEMS",
 question:"A última página encontrou todos os itens?",
 analysis:"Nós comparamos page.last e page.number com a quantidade de CommonIDs distintos de renda fixa e fundos que já existiam naquele momento. Um item que chegou depois pode exigir nova avaliação."
},"process-sese-037.use-case.ts:2132–2225");
hop("risco-painel","Listar pedidos",X,O,"GET",api+"custody/operations",{
 note:"No Painel Geral, nós mostramos os pedidos por situação. A indicação “Aguardando contraparte” pode mudar a aba sem alterar o status do pedido.",
 where:"Extranet → STVM → Painel Geral → Todas",
 question:"O protocolo só mudou de aba?",
 analysis:"Com o protocolo, nós consultamos o pedido sem o filtro de Risco. A indicação awaitingCounterparty pode aparecer sobre os status 2, 3 ou 4. Ela não equivale automaticamente ao status 10."
});
hop("risco-conta","Resolver CBLC",O,"ToroUser","SDK","resolvePanelInvestors → getUserByCpfCnpj",{
 note:"Para entradas de balcão, nós tentamos identificar a conta do investidor quando a conta de destino é institucional e não temos uma CBLC gravada.",
 where:"Extranet → Painel Geral → detalhes da conta · resposta da consulta de operações",
 question:"De onde veio a conta exibida?",
 analysis:"O campo investorClientCode representa a conta identificada. Se estiver ausente, nós podemos mostrar brokerAccountFallback, que vem da origem. Esse número não confirma uma conta do cliente na Toro."
},"panel-investor.service.ts:8–57 · stvm-general-panel-details.component.ts:348–360");
hop("risco-detalhe","Abrir protocolo",X,O,"GET",api+"custody/operations/{p}",{
 note:"Ao abrir uma operação, nós carregamos os dados específicos do protocolo e dos produtos para a equipe decidir.",
 where:"Extranet → Painel Geral → detalhes da STVM",
 question:"Por que a lista e o detalhe mostram informações diferentes?",
 analysis:"Nós comparamos as instituições de origem e destino e a conta do investidor na lista e no detalhe. Se houver diferença, a categoria de cada ativo ajuda a explicar qual conta foi usada."
});
hop("risco-progresso","Consultar andamento",X,O,"GET",api+"custody/operations/internal/progress/{p}",{
 note:"Nós reunimos histórico, ativos e mensagens para mostrar o andamento do pedido. Não há uma consulta de saldo na B3 nesta tela.",
 where:"Extranet → detalhes do protocolo → progresso da operação",
 question:"Qual fonte sustenta o progresso?",
 analysis:"Nós relacionamos a etapa pendente ao CommonID do ativo que continua aberto. Se o status geral não mudou, um item ainda pode ter avançado."
},"get-portability-operational-progress.use-case.ts:69–103");
hop("risco-aprovar","Aprovar individualmente",X,O,"POST",api+"custody/operations/{p}",{
 note:"Na aprovação pelo Painel Geral, nós avaliamos se o pedido pode seguir. Em renda fixa, isso inclui localizar o lançamento da outra corretora.",
 where:"CloudWatch → approveOperation · eventos APPROVE_BACKOFFICE_STVM",
 question:"O protocolo passou pela trava?",
 analysis:"Entre START e PREPARED, nós validamos conta e contraparte. Se PREPARED apareceu sem SUCCESS, o ponto seguinte é identificar quais mensagens já saíram para não repetir um envio."
},"approve-backoffice.use-case.ts:133–297");
hop("risco-importar","Aprovar por planilha",X,O,"POST",api+"custody/operations/import",{
 note:"Na aprovação por planilha, nós tratamos cada protocolo separadamente. Podemos gravar o novo status só depois de encaminhar os eventos.",
 where:"CloudWatch → importOperations · IMPORT_APPROVALS_SUMMARY",
 question:"O lote inteiro foi aprovado?",
 analysis:"Nós lemos o resultado de cada protocolo no resumo. O sucesso da importação significa que a etapa de aprovação terminou, não que os módulos já validaram os ativos."
},"import-portability-approvals.use-case.ts:185 · approve-backoffice.use-case.ts:537–546");
hop("risco-revisar","Revisar por ativo",X,O,"POST",api+"custody/review/{p}",{
 note:"Na revisão pelo Extranet, nós decidimos por ativo. Depois de gravar a revisão, nós avisamos os módulos e tratamos as recusas individuais aplicáveis.",
 where:"Extranet → Painel Geral → aprovação parcial · CloudWatch → reviewOperation",
 question:"Quais itens foram efetivamente revisados?",
 analysis:"Pelo CommonID, nós distinguimos os itens já encerrados dos decididos nesta revisão. Só depois comparamos os eventos de cada módulo com as mensagens de recusa 0006."
},"review-portability.use-case.ts:109–231, 288–316");

phase("trava","rf","rf","Trava da contraparte · antes de aprovar","Na renda fixa de balcão, a corretora de origem lança a transferência. Nós recebemos os ativos e precisamos localizar esse lançamento antes de aprovar. Não cabe à Toro iniciar outra solicitação no NoMe.","incoming-fixed-income-transfer-acceptance.service.ts:214–297, 825–904, 1714–1748");
hop("trava-lancar","Lançar na origem","Custodiante origem","NoMe","Operação","Transferência sem financeiro · 53",{
 note:"A origem registra a transferência sem financeiro, chamada operação 53, pela API, por arquivo ou pela própria tela do NoMe.",
 where:"NoMe → dados da operação 53 ou comprovante da corretora de origem",
 question:"O lançamento da origem corresponde a este lote?",
 analysis:"Nós identificamos o lote pela conta que vai receber os ativos, pelo preço unitário (PU), pela data de aquisição e pelo CommonID. Uma solicitação visível no IMBW, a tela de acompanhamento da B3, não comprova o lançamento no NoMe."
},"","maybe","14–15");
hop("trava-oauth","Autenticar na B3 Transfer",O,"OAuth B3 Transfer","POST","{integrationOauthUrl} · alternativa /api/oauth/token",{
 note:"Para consultar a B3 Transfer, nós usamos um certificado e uma credencial de acesso que pode ser reutilizada até vencer.",
 where:"CloudWatch → função que tentou o acatar · b3.proxy.ts → getIntegrationAxiosConfiguration",
 question:"A consulta chegou ao serviço de operações?",
 analysis:"Se a autenticação falhou antes da consulta, ainda não sabemos se a origem lançou o título. Nós distinguimos uma falha de acesso de uma consulta bem-sucedida que trouxe uma lista vazia."
},"b3.proxy.ts:1338–1352, 1732–1781");
hop("trava-buscar","Localizar por CommonID",O,T,"GET","{B3_TRANSFER_API_URL}/operations?commonId={commonId}",{
 note:"Nós consultamos a B3 Transfer diretamente, pelo CommonID de cada título. Não passamos pelo GiM. O roteiro não documenta todos os campos da API.",
 where:"Extranet → Renda Fixa → motivo no título · CloudWatch → B3_TRANSFER_INCOMING_LOOKUP_BY_COMMON_ID",
 question:"Qual trava impediu a aprovação?",
 analysis:"ERR023 significa que ainda falta o identificador oficial. ERR022 indica que a consulta não foi possível. Com ERR021, ao menos um lançamento elegível não foi localizado. Nós analisamos os títulos separadamente porque um só pode impedir a aprovação."
},"b3.proxy.ts:476–486, 1793–1796","maybe","14–15");
hop("trava-estado","Há pendência para a Toro?",T,O,"HTTP","requestStatusCode · operations[].operationStatusCode",{
 note:"Nós distinguimos a situação da requisição inteira da situação de cada operação que ela contém.",
 where:"B3 Transfer → resposta de /operations · detalhe de cada CommonID",
 question:"O título ainda precisa de confirmação?",
 analysis:"requestStatusCode descreve a requisição e operationStatusCode descreve o item. Se a operação já está FINALIZADA, nós podemos reconhecê-la para liberar a análise sem confirmar a mesma transferência outra vez."
});
hop("trava-codigo","Vincular requisição",O,"SQL Server","SQL","b3TransferOperationRequestCode / requestedTransactionId",{
 note:"Quando encontramos uma requisição pendente que corresponde à conta Toro e ao ativo, nós guardamos o código que liga o pedido local ao NoMe.",
 where:"CloudWatch → B3_TRANSFER_INCOMING_LOOKUP_BY_COMMON_ID · banco → [dbo].[PortabilityRequests]",
 question:"O vínculo foi salvo?",
 analysis:"Nós comparamos selectedOperationRequestCode com B3TransferOperationRequestCode e RequestedTransactionId. Se houver mais de uma opção, o código já gravado tem preferência quando ainda é elegível."
});

phase("aprovar","digital","aprovacao","Aprovação integral · efeitos","Na aprovação integral pelo iMercado, primeiro nós informamos o andamento. Na aprovação individual, gravamos o novo estado antes de acatar a renda fixa. A aprovação por planilha pode adiar essa gravação.","approve-backoffice.use-case.ts:290–390, 537–546");
hop("aprovar-processo","0001 · Em processamento",O,W,"SQS",outbound,{
 note:"Nós colocamos a 0001 na fila para avisar que o pedido está em processamento. O status interno ainda pode não ter mudado.",
 where:"CloudWatch → approveOperation ou importOperations · SEND_SESE_037_APPROVAL_STATUS_SUCCESS",
 question:"O processamento foi só anunciado?",
 analysis:"No evento de status 0001, nós anotamos a hora e a comparamos com a entrada em 5 no histórico do Painel Geral. Se a atualização local falhou depois da publicação, os dois lados podem mostrar situações diferentes."
},"approve-backoffice.use-case.ts:314–323");
hop("aprovar-sucesso","0004 · Conclusão antecipada",O,W,"SQS",outbound,{
 note:"Sem renda fixa para encaminhar, nós podemos comunicar 0004, que indica transferência concluída, antes da resposta de Fundos ou de Renda Variável.",
 where:"CloudWatch → gatewayIMercadoWorker e applicationEventsWorker · mesmo protocolo",
 question:"Houve sucesso anunciado antes da validação?",
 analysis:"Em duas entradas de Fundos, a sessão FIX local aceitou a 0004 antes de nós identificarmos os itens inválidos. Às 09:24:33, a mensagem precedeu a falha de cinco itens; às 09:59:12, a de três. A aba Produção mostra a sequência. Isso não comprova aceite da B3."
},"approve-backoffice.use-case.ts:324–333 · Lista externa RCVM 210, aba 65 A8:B8 · Produção, 30/12","no","15–16","cedo");
hop("aprovar-bloqueio","Sem publicação na entrada",O,"PosRisk","Não envia",queue("stvm-user-block",true),{
 note:"Nós não enviamos o bloqueio ao PosRisk na entrada. A rotina de bloqueio é compartilhada com a saída, mas termina antes de publicar quando a Toro é o destino.",
 where:"Orquestrador → asset-release.proxy.ts → sendAssetsStatusAtQueue",
 question:"Por que a fila de bloqueio está vazia?",
 analysis:"Quando transactionLocationTypeCode é STVM_DESTINO, a ausência de mensagem nesta fila é esperada. Um registro de sucesso em STVM_BLOCK não quer dizer que o PosRisk recebeu um bloqueio."
},"asset-release.proxy.ts:94–124, 239–312");
hop("aprovar-estado","Gravar status 5",O,"SQL Server","SQL","[dbo].[UpdatePortabilityRequestAndSelectedAssetsStatus]",{
 note:"Nós passamos o pedido para 5, Em processamento. A ordem desta gravação depende de como a aprovação foi feita.",
 where:"Extranet → histórico do protocolo · CloudWatch → approveOperation ou importOperations",
 question:"Quando o pedido passa para Em processamento?",
 analysis:"Na aprovação individual, nós esperamos a gravação antes do acatar. Em lote, a opção deferStatusUpdateUntilAfterDispatch adia a mudança. Se a planilha falhou, o último evento enviado ajuda a localizar a interrupção."
},"approve-backoffice.use-case.ts:376–390, 1014");

phase("total","digital","total","Decisão da portabilidade total","Se o investidor pediu transferência total, a B3 prevê uma resposta específica do destino para a origem. Aqui mostramos a comunicação esperada, não um envio comprovado.","queue-xml-input.type.ts:32 · approve-backoffice.use-case.ts:314–333 · reject-backoffice.use-case.ts:294–314");
hop("total-comunicar","Decisão de portabilidade total","Toro · destino","Custodiante origem","FIX","sese.037 · 0016 aceita / 0017 rejeita",{
 note:"Nós não encontramos o envio de 0016 ou 0017 nos caminhos examinados. Receber 0017 ou enviar 0006 não equivale a comunicar a decisão da Toro sobre uma transferência total.",
 where:"GiM → XML de envio FIX · suplemento da sese.037",
 question:"Onde está a decisão do destino?",
 analysis:"Quando TotalPortabilityIndicator indica uma transferência total, a origem deve receber 0016 se nós aceitarmos ou 0017 se recusarmos. A lista de envio analisada só inclui 0001, 0004, 0006 e 0008. Não sabemos se existe outro emissor."
},"","no","17");

phase("acatar","rf","rf","Acatar e acompanhar o NoMe","Acatar significa confirmar, como instituição de destino, uma transferência que a origem já lançou. Nós só fazemos isso quando o pedido e os títulos atendem às condições da entrada.","incoming-fixed-income-transfer-acceptance.service.ts:214–370 · b3.proxy.ts:402–449");
hop("acatar-aviso","0001 · Aviso da contraparte","B3 / contraparte",G,"FIX","sese.037 · 0001",{
 note:"Ao receber a 0001 da contraparte pelo GiM, nós podemos consultar novamente o NoMe. Essa mensagem não significa que nós já aceitamos a transferência.",
 where:"CloudWatch → imercado-delivery-worker · SESE_037_0001_COUNTERPARTY_TRANSFER_PROCESSED",
 question:"A 0001 acionou busca?",
 analysis:"Esse evento mostra que nós tratamos o aviso. Se aparecer SESE_037_0001_IGNORED, o campo de localização ajuda a explicar o motivo. Os 27 avisos ignorados no recorte novo eram de saída."
},"process-sese-037.use-case.ts:387–439");
hop("acatar-confirmar","Acatar no NoMe",O,T,"POST","{B3_TRANSFER_API_URL}/confirmations",{
 note:"Nós confirmamos a transferência diretamente na B3 Transfer. Antes do envio, a falta de taxa pode interromper o processo, exceto para COE nessa validação.",
 where:"Extranet → STVM → Renda Fixa → título · CloudWatch → B3_TRANSFER_INCOMING",
 question:"O acatar passou pela validação de taxa?",
 analysis:"Para um título que não seja COE, nós precisamos de taxa flutuante ou juros/spread diferente de zero. MISSING_REQUIRED_DATA ou ERR026 indica que a confirmação pode ter parado antes da chamada à B3."
},"","maybe","14–15");
hop("acatar-resultado","Interpretar o retorno",T,O,"HTTP","ACCEPTED / FAILED / UNAVAILABLE",{
 note:"No Orquestrador, nós damos um nome a cada resultado da tentativa de acatar. ACCEPTED, FAILED e UNAVAILABLE são classificações da Toro, não códigos HTTP da B3.",
 where:"Extranet → STVM → Renda Fixa e CloudWatch → b3TransferStatusReconciliationWorker",
 question:"O que acontece depois que tentamos acatar?",
 analysis:"ACCEPTED: Nós confirmamos a requisição no NoMe. No Extranet, a entrada pode continuar em 5 (Em processamento) até que todos os itens estejam prontos. Quando passa para 12 (Aguardando efetivação), ainda falta registrar a posição no Virtual Open.\nUNAVAILABLE: Nós não conseguimos consultar ou confirmar a operação naquele momento. No CloudWatch, usamos o protocolo para localizar B3_TRANSFER_INCOMING_UNAVAILABLE e acompanhar a próxima tentativa. Isso não significa que a B3 recusou o pedido.\nFAILED: A tentativa de acatar falhou. No Extranet, nós abrimos o título em Renda Fixa e lemos o motivo. Se a STVM já foi encerrada, o erro pode aparecer apenas no CloudWatch, em B3_TRANSFER_INCOMING_ACCEPTANCE_FAILED_AFTER_STATUS_CHANGE."
});

phase("eventos","digital","aprovacao","Eventos para os módulos","Cada produto tem seu próprio caminho. Nós enviamos apenas os eventos necessários. Fundos, renda variável e comunicação com o cliente não precisam terminar ao mesmo tempo.","approve-backoffice.use-case.ts:438–538, 851–873 · process-application-events.handler.ts:177–236");
hop("eventos-fila","Distribuir eventos",O,E,"SQS",events,{
 note:"Pelo applicationEventsWorker, nós lemos os eventos de aprovação e encaminhamos cada um ao responsável: Fundos, Renda Variável ou Comunicação. A publicação é direta na fila SQS, sem passar pelo SNS.",
 where:"CloudWatch → approveOperation ou importOperations → applicationEventsWorker",
 question:"O que aconteceu com cada evento que saiu da aprovação?",
 analysis:"FUNDS_EVENT_DISPATCH_SUCCESS significa que nós colocamos o evento de Fundos na fila. Na execução seguinte, o applicationEventsWorker prepara os ativos. Só chamamos o Funds Core se pelo menos um item passar na validação."
},"aws-sqs-client.ts:53 · config.ts:48 · serverless.yml:129–136");
hop("eventos-avisar","Notificar investidor",E,"Communication","POST","{COMMUNICATION_DOMAIN}/api/send",{
 note:"Quando o envio de avisos está habilitado, nós pedimos ao serviço de Comunicação que informe o cliente. Usamos esse serviço também em algumas recusas e conclusões.",
 where:"CloudWatch → applicationEventsWorker · chamada /api/send",
 question:"A notificação foi solicitada?",
 analysis:"Pelo protocolo, nós identificamos o modelo de aviso e a resposta HTTP. Uma falha de comunicação com o cliente não significa que os ativos deixaram de ser transferidos."
},"communication.proxy.ts:50–92 · process-portability-approved-event.use-case.ts:793");
};
