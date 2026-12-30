"use strict";
chapters.listados=()=>{
 const base="/stvm/rendavariavel/api/v1/operations",screen="Extranet · stvm-variable-income.service.ts:",review="RV · review-operation.use-case.ts:";
 const log="CloudWatch · Orquestrador · retorno de RV por protocolo e diagnosticEventId";
 stageOf("bolsa","rv","Instrução ou resultado de análise?","Ações, ETFs, BDRs, FIIs, opções e estruturados exigem conferir a categoria e os dados realmente enviados. Um FII listado não segue automaticamente o fluxo de cotas no Funds Core. Não inferir elegibilidade pelo nome.","Extranet → Renda Variável · CloudWatch do módulo · protocolo e ID da operação");
 step("fila","Enviar a operação",O,R,"SQS",receiver,dispatch+"647–748",
 "O evento VariableIncome gera mensagem de saída (O) com ativos e, quando presentes, closedAssets. Sem nenhum dos dois não há envio.",
 "O módulo recebeu itens para decidir?","Compare assets e closedAssets com o evento de aprovação. Uma carga só de itens fechados não libera nova análise.");
 step("receber","Interpretar evento","stvmReceiver",R,"Worker","StvmRecebida","RV · orchestrator-handler.use-case.ts:29–62",
 "O consumidor valida fonte e grupo. Criação, mudança de estado e fechamento de itens têm tratamentos distintos.",
 "A mensagem foi reconhecida?","Separe eventName não suportado de falha no cadastro da operação. Confira a DLQ do receiver pelo identificador da entrega.");
 step("criar","Criar operação",R,"SQL Server","SQL","[dbo].[SP_CREATE_OPERATION]","RV · operation.repository.ts:106–144",
 "Nós enviamos os ativos e os encerrados ao repositório do módulo. O identificador local não substitui o protocolo.",
 "O registro foi criado?","Compare o resultado da criação com a busca por protocolo. Antes de atribuir ausência à fila, retire os filtros de tela.");
 step("listar","Listar operações",X,R,"GET",base,screen+"49 · RV · operation.repository.ts:92",
 "O módulo usa [dbo].[SP_LIST_OPERATIONS]. O período da tela é uma restrição da consulta.",
 "A operação ficou fora do intervalo?","Confira o dia da solicitação no horário de Brasília e remova a restrição de período para localizar o pedido.");
 step("item","Conferir itens",X,R,"GET",base+"/{operationId}",screen+"55",
 "Na análise, os itens já fechados não integram a decisão nova. O identificador da operação é local.",
 "Por que não consigo aprovar um item?","Confira o fechamento anterior no Orquestrador e a sincronização do módulo antes de classificar o bloqueio como erro visual.");
 step("revisar","Enviar parecer",X,R,"PUT",base+"/{operationId}/review",screen+"66–72 · "+review+"26–74",
 "A revisão exige transição permitida e motivo para recusas. A contingência sobrescreve os estados calculados de aprovação total, parcial ou recusa com Completed.",
 "Concluída no módulo significa liquidada?","Não. Leia os itens e a confirmação da Depositária. O estado do módulo é atribuído antes da prova financeira neste caminho.","maybe","14");
 step("sql","Gravar parecer",R,"SQL Server","SQL","[dbo].[SP_REVIEW_OPERATION]","RV · operation.repository.ts:243 · "+review+"76–106",
 "A revisão filtra os IDs fechados no retorno. Sem ativos restantes, o callback não envia resultado.",
 "Por que não houve callback?","Procure Análise sem ativo para informar ao orquestrador. Diferencie lista vazia de falha HTTP.");
 step("acao","Executar ação da operação",X,R,"PUT",base+"/{operationId}/execute",screen+"80 · RV · action-operation.use-case.ts:29–63",
 "O módulo verifica a ação e a transição antes de atualizar o estado. A existência desta rota não comprova uma instrução à Depositária.",
 "A transição era permitida?","Compare ação, estado atual e próximo estado. Uma alteração em SP_UPDATE_OPERATION não substitui o registro da bolsa.");
 step("callback","Comunicar o resultado",R,O,"POST",api+"portability/result/variable-income/{protocolNumber}",review+"81–101, 125–136 · RV · orquestrador.proxy.ts:15–19, 53–54",
 "Com x-api-key, o módulo envia CommonID, status e descrição. Na revisão, aprovado vira TRANSFERRED e o restante REJECTED. Não há confirmação da Depositária como pré-condição desse mapeamento.",
 "O que originou TRANSFERRED?","Vincule o callback à revisão. Verifique a instrução externa e a sese.025 antes de interpretar o resultado como liquidação.","maybe","14");
 step("resultado","Enfileirar retorno",O,"Worker de RV","SQS",rvResult,"enqueue-portability-module-result.use-case.ts:27–44 · serverless.yml:70–71",
 "Com categoria e itens válidos, nós geramos diagnosticEventId para RV. Um segundo POST pode gerar outro ID para o mesmo protocolo.",
 "É reentrega ou novo resultado?","Compare diagnosticEventId, CommonIDs e estados. A aceitação do POST comprova no máximo o envio à fila.","local","",log);
 step("atualizar","Consolidar por CommonID","Worker de RV",O,"Serviço","SetPortabilityOutgoingResultUseCase",result+"90–94, 785–829, 1640–1663, 2274–2291",
 "APPROVED → aprovado; TRANSFERRED → transferido; FAILED → falha; REJECTED → recusado. Mesmo CommonID com estados conflitantes é inválido. Provento não exige ISIN próprio; os demais itens de RV exigem ISIN no mapeamento.",
 "O erro é de cadastro ou vínculo?","Confira Ativo sem ISIN cadastrado e Ativo não pertence a esta STVM. Para provento isolado confira provisionamento e vínculo, não invente ISIN.","local","",log);
 step("diag","Manter diagnóstico",O,"SQL Server","SQL","[dbo].[VariableIncomeDiagnostic]","05-VariableIncomeDiagnostic.sql:3 · "+result+"212–278, 631–675",
 "O diagnóstico registra a falha de validação sem convertê-la em liquidação. ReasonForRejection pode mostrar uma pendência por vez.",
 "A nova tentativa resolveu o mesmo erro?","Compare conjunto de CommonIDs e status com o evento original. Uma execução ignorada em protocolo encerrado não é recuperação.","local","",log);
 step("match","Comunicar aprovação na origem",O,"GiM via FIFO","SQS",gateway,result+"1807–1864",
 "Para ativos aprovados no caminho de origem, o ramo envia sese.037 MATCH. A reserva da sese.023 do despachante de destino não prova comando de saída.",
 "Existe instrução além do MATCH?","Procure SESE037_MATCH e, separadamente, a ordem na Depositária. Não use o aceite do GiM para declarar que a ordem foi executada.","maybe","14",log);
 stageOf("deposito","liquidacao","Depositária e saldo","A instrução abaixo tem implementação isolada; o disparo automático pela revisão de saída não foi demonstrado. As mensagens recebidas são caminhos independentes.","Kibana · GiM e CloudWatch · delivery por TxId B3, CommonID e direção");
 step("ordem","Comando previsto da origem",O,"Gateway","SQS",gateway,"process-sese-023.use-case.ts:56–96, 161–166",
 "O caso de uso de sese.023 valida estado e ativos e pode enfileirar o comando. Não identificamos seu chamador de saída. Não presumir execução automática.",
 "Existe uma ordem de saída?","Exija o identificador de instrução, o CommonID e a evidência de envio. A existência da classe não é evidência de chamada.","maybe","14");
 step("post","Enviar instrução","Gateway",G,"POST","{IMERCADO_URL}/api/sese023","imercado.proxy.ts:128–145 · GiM · MessageController.cs:254–259",
 "Se receber a instrução, o GiM delega o envio. A reserva [dbo].[TrackVariableIncomeInstruction] por protocolo e CommonID ocorre no despachante isolado, não em todo envio.",
 "O comando foi duplicado?","No ramo rastreado confira ReservedAt e EnqueuedAt. A reserva sem envio bloqueia nova tentativa por 180 s e permite reutilizar o ID depois. Não extrapole para a revisão.","maybe","14");
 step("aviso","Receber andamento","Depositária",O,"FIX","sese.024 via GiM","process-sese-024.use-case.ts:57–81, 228–246",
 "Nós distinguimos batimento, rejeição, pendência e cancelamento. Na RF listada o destino pode ter de aprovar com BVMF.800.",
 "A contraparte ainda precisa agir?","Confira o status da 024 e o motivo. Pendência não é liquidação nem recusa. Na rejeição verifique o histórico e a liberação.","yes","14");
 step("confirmar","Confirmar a transferência","Depositária",O,"FIX","sese.025 · DELI via GiM","process-sese-025.use-case.ts:67–173, 242–251",
 "Nós localizamos o item por identificadores e verificamos se já foi liquidado. A atualização de liquidação e conclusão antecede o efeito no saldo.",
 "A confirmação é deste item?","Cruze TxId B3, CommonID, código e direção. Se o item já constava como transferido, confira se houve aplicação do efeito financeiro.","yes","14");
 step("sql","Verificar conclusão por item",O,"SQL Server","SQL","[dbo].[UpdateItemSettlementAndCheckCompletion]","portability-request.repository.ts:1550–1583 · process-sese-025.use-case.ts:158–181",
 "A operação registra a liquidação do item e informa se a STVM terminou. O resultado é consultado antes da tentativa de lançamento financeiro.",
 "A gravação final ocorreu antes do débito?","Confronte o resultado da procedure com o retorno de createEntry. Se a gravação ocorreu e o débito falhou, encaminhe para conciliação.");
 step("debito","Solicitar débito definitivo",O,"Virtual Finance","POST","{VIRTUAL_FINANCE_API} · PORTABILITY_SETTLEMENT_DEBIT","process-sese-025.use-case.ts:617–632 · asset-release.proxy.ts:132–157 · virtualfinance.proxy.ts:48–51",
 "No sentido DELI, quando disponível, executeDefinitiveDebit chama createEntry. O registro anterior no banco não prova que o saldo foi debitado.",
 "O saldo foi baixado?","Localize virtual-finance-entry e confronte o retorno com o lançamento no Virtual Finance. Em inconsistência escale a conciliação antes de repetir.");
 step("liberar","Liberar após conclusão",O,"Fila de custódia","SQS",block,"process-sese-025.use-case.ts:181–204",
 "Quando portabilityFinalized é verdadeiro, nós registramos o histórico, solicitamos desbloqueio e notificamos o cliente.",
 "Por que ainda há bloqueio?","Confira o indicador de conclusão e o consumo do desbloqueio. Não confunda a liberação de reserva com o débito definitivo.");
};
