"use strict";
chapters.cotas=()=>{
 const core="Funds Core · ",create=core+"create-group.orchestrator.useCase.ts:",rtm=core+"stvm-out-integration-rtm.service.ts:";
 const ui="Extranet · stvm-outgoing-funds.service.ts:",retry=core+"stvm-out-orchestrator-notification-retry.service.ts:";
 stageOf("cotas","fundos","Criação por posição","Não use o CNPJ do administrador como identificador da posição. Nós precisamos relacionar pedido, fundo, cessionária e item.","CloudWatch · applicationEventsWorker e criação no Funds Core · protocolo/orqId e CommonID");
 step("selecionar","Selecionar fundos",O,"applicationEventsWorker","Evento","PortabilityApprovedEvent · Funds",dispatch+"181–233 · portability.type.ts:26–39",
 "Nós selecionamos ativos pendentes, em processamento ou com falha. Sem CNPJ da cessionária, mesmo após o cadastro, os itens afetados ficam com falha.",
 "A chamada foi impedida antes do HTTP?","Procure FUNDS_DISPATCH_CUSTODIAN_CNPJ_NOT_FOUND. Não confunda a instituição de destino com a administradora.");
 step("posicao","Completar referência",O,"PosRisk","GET","{CONSOLIDATE_POSITION_API}/{cblc}",dispatch+"488–585",
 "Se UUID e CNPJ válidos já existem, não precisamos desta consulta. Com só uma referência, exigimos correspondência única. Sem CommonID o item falha.",
 "A posição era ambígua?","Confronte FUNDS_ASSET_ENRICHED_FROM_POSRISK e matchedBy com as falhas de posição ausente ou múltipla.");
 step("post","Criar o grupo",O,F,"POST","{FUND_API}/stvm-out/orchestrator",dispatch+"416–434 · fund.proxy.ts:94–112, 332–350",
 "Nós enviamos orqId, correlação, conta, cessionária e fundos com X-Api-Key e origem Orquestrador. Um HTTP bem-sucedido não garante criação de todos os itens.",
 "Qual fundo chegou ao módulo?","Compare os CommonIDs da montagem com o lote recebido. Os itens inválidos podem ter sido separados antes da requisição.");
 step("validar","Confirmar titularidade",F,"Repositórios","Serviço","readPosition · verifyOwnership",create+"49–68, 108–141",
 "Nós localizamos a posição pelo ID, verificamos titularidade conforme o modo do lote e carregamos fundo, administrador, gestor e subclasse. quoteAmount identifica a quantidade solicitada.",
 "O ID era de posição ou do fundo?","Confira positionId contra a custódia do cliente. Um CNPJ válido não resolve sozinho uma posição inexistente.");
 step("criar","Persistir ou reutilizar",F,"Repositório","Serviço","createOrReuse · orqId + commonId",create+"158–183, 243–249",
 "Cessionária não encontrada pode gerar rejeição e notificação. Cadastro pendente do cliente e Pending são distintos. Em conflito a busca usa pedido e item.",
 "Repetir o grupo criou outra STVM?","Confira o ID interno recuperado para o mesmo par. Uma linha criada como rejeitada não significa que a RTM recebeu o pedido.");
 step("resposta","Separar criação e falha",F,O,"Resposta","created[] · failed[]","fund.proxy.ts:332–350 · "+dispatch+"246–284",
 "Nós marcamos falhas por item. O resultado imediato do lote não substitui a notificação de encerramento.",
 "O sucesso foi parcial?","Compare responseItemsCount com failedItemsCount. Investigue cada falha pela posição, não apenas pelo código HTTP.");
 stageOf("rtm","rtm","Decisão e Hub Fundos","A RTM não é um passo automático de toda criação. A elegibilidade é verificada na autorização operacional.","Extranet · Fundos de saída e CloudWatch do Funds Core · ID interno e protocolo RTM");
 step("lista","Consultar saídas",X,F,"GET","/funds-core/stvm",ui+"18–37",
 "A tela consulta a lista e pode abrir /stvm/{id}. O ID do módulo não é o protocolo B3.",
 "A solicitação veio do Orquestrador?","Confira a origem do registro e o vínculo orqId. Uma criação manual não prova participação no fluxo digital.");
 step("arquivos","Atualizar arquivos",X,F,"PATCH","/funds-core/stvm/position-movement-files",ui+"100",
 "Posição e movimentação são documentos separados. Ajustar arquivo não autoriza nem conclui a transferência.",
 "Qual arquivo precisa de correção?","Compare tipo, layout e subclasse entre os arquivos. Não use uma carta como prova desses dois conteúdos.");
 step("autorizar","Alterar estado",X,F,"PATCH","/funds-core/stvm/status",ui+"107 · Funds Core · update-status-extranet.useCase.ts:16–27",
 "O caminho de atualização aplica estado, motivos e persistência. A transição Authorized aciona a seleção do canal.",
 "A mudança chegou a Authorized?","Compare a situação salva com a validação de elegibilidade. Não confunda a aprovação de Risco com a autorização do módulo.");
 step("canal","Decidir o canal",F,"Cadastro","Serviço","checkRtmEligibility",rtm+"28–55 · stvm-out-status.service.ts:80–100",
 "Cessionária e administradora com contrato permitem RTM. Cessionária não localizada leva à rejeição. Sem elegibilidade, o fluxo segue para AwaitingSendToCessionary.",
 "Por que o fundo não foi para a RTM?","Confira os dois contratos e a existência do administrador. Se a via for externa, peça o comprovante à equipe de fundos.","yes","15");
 step("anexos","Validar os arquivos",F,"Armazenamento","Serviço","getFilesByStvm · Position + Movement",rtm+"60–100, 194–211",
 "Antes de registrar, nós conferimos arquivos, layout e subclasse. Falha de integração pode devolver o pedido para Pending com motivo.",
 "A interrupção antecede o upload?","Localize a validação dos dois arquivos e o motivo gravado. Ausência de protocolo RTM sozinha não identifica a causa.");
 step("upload","Registrar como cedente",F,"RTM","POST","{RTM_URL}/portability/v2/origin/upload/json",rtm+"144–160 · rtm-portability-out.api.ts:23–37",
 "O registro pela origem devolve referência para consultar os detalhes. A criação não é a conclusão da transferência.",
 "O Hub devolveu um protocolo?","Cruze a resposta do upload com a consulta de detalhe e a persistência da referência RTM. Separe registro de efetivação.","yes","15–16");
 step("job","Atualizar pedidos ativos","Agenda",F,"Rotina","UpdateStatusRtmStvmOutJob",core+"jobs.yml:30–39 · update-status-rtm.useCase.ts:11–19",
 "Pela expressão cron, de segunda a sexta das 07:00 às 19:30 BRT, a cada 30 minutos, o job consulta portabilidades ativas.",
 "A sincronização deveria ter ocorrido?","Confira a última janela e se a operação ainda está ativa. O agendamento não prova que aquele item foi selecionado.");
 step("detalhe","Ler etapa externa",F,"RTM","GET","{RTM_URL}/portability/v2/find/{id}",core+"rtm-portability.api.ts:23, 115–120 · stvm-out-portability.service.ts:28–66, 264–275",
 "TRANSFERENCIA_CONCLUIDA vira AwaitingPositionClearance. Aguardando correção de conta e aguardando posição têm caminhos diferentes. Rejeição externa pode resultar em Rejected.",
 "A baixa interna ainda está pendente?","Compare o estágio da RTM com o estado local. Aguarde prova de Finished antes de procurar TRANSFERRED no callback.");
 stageOf("notificar","rtm","Retorno ao Orquestrador","O callback é independente da resposta de criação. Uma notificação salva pode continuar pendente.","CloudWatch · Funds Core e fundsModuleResultWorker · orqId, CommonId, estado e sentido out");
 step("reserva","Reservar o aviso",F,"Repositório","Serviço","reserveAsync",core+"stvm-out.service.ts:27–63 · stvm-status.enum.ts:51–54",
 "Só origem Orchestrator com estado mapeado notifica. Reserved permite o envio; em erro de reserva, existe envio sem reserva. Não há garantia absoluta de deduplicação.",
 "Outro emissor já reservou o aviso?","Confira Outcome e o registro de envio sem reserva. Se não houve ID de reserva, não presuma que o job recuperará a falha.","maybe");
 step("post","Devolver resultado",F,O,"POST",api+"portability/result/funds/{protocolNumber}",core+"stvm-out-integration-orchestrator.service.ts:11–55 · stvm-status.enum.ts:51–54",
 "Com OrqId e CommonId, Finished envia TRANSFERRED e Rejected envia REJECTED. O nome da ação ORQUESTRATOR_EFFECTIVATED não substitui o estado do item.",
 "A notificação foi positiva?","Leia payload.assets.status. A mesma ação técnica também transporta rejeição. Compare evento e item no consumidor.");
 step("fila","Consolidar o fundo",O,"Worker de fundos","SQS",fundResult,"serverless.yml:67–68 · "+result+"1480–1493",
 "O resultado entra na FIFO e atualiza as cotas correspondentes. Outros produtos podem continuar abertos.",
 "O callback foi consumido?","Compare a aceitação HTTP com fundsModuleResultWorker e o status do CommonID. Confira a DLQ se não houver processamento.");
 step("retry","Retentar avisos","Agenda",F,"Rotina","RetryStvmOutOrchestratorNotificationJob",core+"jobs.yml:115–123 · "+retry+"13–23, 65–120",
 "A agenda roda a cada 10 minutos, com RETRY_ORCHESTRATOR_NOTIFICATION_ENABLED=true em infra/aws/stages/prd.stage.yml:47 do Funds Core. Lote de 10, limite normal de 8 tentativas. Já entregue ou estado alterado não repete; credencial tem tratamento próprio.",
 "A pendência é recuperável?","Veja tentativas, próxima janela e estado atual. Diferencie skipped, retryScheduled e abandoned. Habilitação efetiva em PRD a confirmar.");
 step("cancelar","Propagar cancelamento",O,F,"POST","{FUND_API}/stvm-orchestrator/cancellation","process-portability-cancelled-by-module.use-case.ts:174 · fund.proxy.ts:150–262 · Funds Core · cancel-group.orchestrator.useCase.ts:92–153",
 "O módulo busca por protocolo e CommonID, distingue rejeição anterior e aplica a decisão elegível. Erro por item não equivale a reversão de todo o grupo.",
 "O fundo continuou ativo após recusa global?","Confronte o retorno de cada posição com a relevância da recusa integral. Não presuma que o cancelamento local desfez a etapa externa.");
};
