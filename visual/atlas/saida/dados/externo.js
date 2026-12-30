"use strict";
chapters.externo=()=>{
 const hook="CloudWatch · webhookConfirmation · protocolo, transactionTypeCode e horário de recebimento";
 stageOf("convite","destino","Pedido iniciado fora da Toro","O tipo 3 identifica o destino. Tipos 1 e 2 vêm da Área do Investidor. O duplo comando não se aplica ao início na Toro.",hook);
 step("token","Autenticar a B3",B,"webhookAuthentication","POST","/webhook/api/v1/token","create-token-webhook.use-case.ts:26–51",
 "Nós validamos cliente, segredo, tipo de concessão e escopo. O token de acesso não é o token de decisão do investidor.",
 "O acesso foi concedido?","Compare o horário de autenticação com a tentativa de entrega; falha de credencial não significa rejeição do cliente.","local","","CloudWatch · webhookAuthentication · sem registrar credenciais");
 step("web","Receber pedido de autorização",B,O,"POST","/webhook/api/request-authorizations/v2/investors","webhookConfirmation.yml:8–13 · process-b3-confirmation-webhook-worker.ts:123–226",
 "webhookAuthVerify verifica o Bearer. Nós recebemos investidor, protocolo, tipo de transação e itens para conciliação.",
 "A chamada gerou um pedido?","Separe negativa do autorizador, payload inválido e erro interno. Procure a execução do caso de uso antes de afirmar persistência.","yes","10, 12, 31");
 step("identificar","Localizar o investidor",O,"Cadastro","Serviço","loadValidUserByCpfCnpj","portability-confirmation.use-case.ts:31–82",
 "Nós resolvemos o cliente pelo documento e aplicamos as verificações de restrição antes da montagem.",
 "A identificação impediu o convite?","Se a busca de usuário falha, verifique o vínculo com a conta no cadastro. Não copie documentos para o diagnóstico.");
 step("salvar","Gravar o convite",O,"Repositório","Serviço","buildPortabilityConfirmation → create","portability-confirmation.use-case.ts:82–171 · portability-confirmation.service.ts:179–198",
 "O pedido nasce aguardando aprovação (1). A resposta distingue created de inconsistências em unreconciledAssetCodes.",
 "O webhook repetiu ou faltou posição?","Compare created e unreconciledAssetsFound em STVM Criada. Reentrega e divergência de ativos são condições diferentes.");
 stageOf("cliente","cliente","Duplo comando","Na Toro o cliente decide. A janela de quatro horas não é prazo de liquidação.","CloudWatch · approvePortabilityAuthorization ou rejectPortabilityAuthorization · protocolo");
 step("aceitar","Autorizar a saída","Cliente",O,"PATCH",api+"request/{protocolNumber}/approve-portability-authorization","approve-client.use-case.ts:18–50",
 "Com authVerifyHub, nós resolvemos o contexto. Se a aprovação já estiver registrada, retornamos sem pedir nova autorização.",
 "A aprovação já existia?","Procure CLIENT_APPROVAL_ALREADY_RECORDED e distinga a origem PORTABILITY_STATUS do retorno B3_ALREADY_APPROVED.","yes","10, 12");
 step("custodia","Revalidar posição e proventos",O,"Custódia","Serviço","validateRequestedAssetsAgainstCustody","client-portability-authorization.service.ts:158–237",
 "Nós cruzamos ativos de custódia e proventos provisionados antes de preparar as contas para a B3.",
 "O ativo ainda existe na posição?","Compare o código pedido com a posição e o provisionamento na data da decisão, não apenas na data do convite.");
 step("negar","Rejeitar a autorização","Cliente",O,"PATCH",api+"request/{protocolNumber}/reject-portability-authorization","reject-client.use-case.ts:18–37",
 "Na rejeição nós carregamos os ativos, respondemos à B3 e só depois persistimos e solicitamos desbloqueio.",
 "A decisão negativa chegou à B3?","Procure o retorno do envio negativo antes da mudança de estado. Não confunda cancelamento pelo cliente com recusa do Risco.","yes","10, 12");
 step("enviar","Responder à autorização",O,B,"POST","response-authorizations/v2/tokens",proxy+"1073–1135 · portability-authorization-b3.service.ts:86–147, 352–406",
 "Enviamos o token e a decisão. O serviço diferencia aceitação parcial de falha total por conta ou ativo; 035 pode sinalizar aprovação anterior.",
 "A B3 aceitou só parte da resposta?","Compare RESPONSE_AUTHORIZATION_PARTIAL_ERRORS com RESPONSE_AUTHORIZATION_ASSET_ERRORS. Para 041, 044 ou 045, cruze metaError com os ativos locais. Não dê baixa pelo HTTP.","maybe","10, 12, 42");
 step("persistir","Registrar a decisão",O,"Repositório","Serviço","persistClientApproval / persistClientRejection","client-portability-authorization.service.ts:46–67, 245–295",
 "Aprovação leva a Em análise (4). Rejeição do cliente leva a Cancelada (8), com tentativa de desbloqueio; não deduza status 9 pelo nome da ação.",
 "O estado local acompanhou a decisão?","Compare o indicador de autorização e o histórico. Se houver aceite externo e falha local, procure a correção pela mensagem oficial.");
};
