"use strict";
const journeyTargets={origem:"pedido-api",registro:"registro-gravar"};
Object.assign(journeyTargets,{tardio:"recusa-tardio",fila:"apoioSaida-dlq"});
const onlyTotal=new Set(),onlyPartial=new Set(),auxiliary=new Set(["pedido-local"]),exceptions=new Set(),retryKeys=new Set();
function allowsModality(key,value){
 return !(value==="total"&&onlyPartial.has(key)||value==="parcial"&&onlyTotal.has(key));
}
const stops={
 "pedido-usuario":["Conta vazia","A origem ou o destino não foi identificado."],
 "pedido-sobreposicao":["Pedido em aberto","A criação para antes do envio."],
 "pedido-retorno":["Sem protocolo ou ativo","Não avançar para a persistência normal."]
};
const official=[
 ["desistir","Cancelamento no canal original",[
  ["desistirSaida-pedido","all","B3 → Custodiantes","Solicitar cancelamento em análise","16–17"],
  ["desistirSaida-resposta","all","Custodiantes → B3","Responder com sese.027","16–17"]
 ],[["desistirSaida-pedido","desistirSaida-resposta","Decisão"]]],
 ["fundos","Fundos não registrados elegíveis",[["rtm-upload","fundos","Origem → Hub Fundos","Inserir solicitação na RTM","15–16"]],[]],
 ["balcao","Balcão · NoMe",[["balcao-post","rf","Participantes → NoMe","Operação 53 com CommonID, PU e aquisição","14–15"]],[]],
 ["listados","Listados · Depositária",[
  ["deposito-ordem","rv","Origem → Depositária","Comandar sese.023 com CommonID","14"],
  ["deposito-aviso","rv","Depositária → Origem","RF listada · aguardar aprovação do destino","14"],
  ["deposito-confirmar","rv","Depositária → Instituições","Confirmar por sese.025","14"]
 ],[["deposito-ordem","deposito-aviso","RF listada"],["deposito-ordem","deposito-confirmar","Sucesso"]]],
 ["externo","Duplo comando",[
  ["convite-web","externo","B3 → Origem","Solicitar autorização","10, 12"],
  ["cliente-aceitar","externo","Investidor → Origem","Confirmar","10, 12"],
  ["cliente-negar","externo","Investidor → Origem","Rejeitar","10, 12"],
  ["cliente-enviar","externo","Origem → B3","Comunicar decisão","10, 12"]
 ],[["convite-web","cliente-aceitar","Autoriza"],["convite-web","cliente-negar","Rejeita"],["cliente-aceitar","cliente-enviar","Sim"],["cliente-negar","cliente-enviar","Não"]]],
 ["oficial","Solicitação oficial",[
  ["mensagem-fix","all","B3 → Custodiantes","Entregar por ativo","11–13"],
  ["responder-fila","all","Custodiantes → B3","Informar recebimento","13"]
 ],[["mensagem-fix","responder-fila","Recebimento"]]],
 ["origem","Início na origem",[
  ["pedido-b3","origem","Origem → B3","Informar portabilidade","11"],
  ["pedido-retorno","origem","B3 → Origem","Devolver protocolo","11"]
 ],[["pedido-b3","pedido-retorno","Resposta"]]]
];
const b3ByKey=new Map(official.flatMap(([, ,rows])=>rows.map(r=>[r[0],r])));
official.reverse();
const normTopic={"pedido-retorno":"registro"},obligations={},statusHints={},productionCases={};
Object.assign(obligations,{
 "convite-web":"Para pedidos iniciados no destino ou na Área do Investidor, a B3 solicita confirmação à instituição de origem.",
 "cliente-aceitar":"O investidor confirma o pedido por meio digital seguro na origem.",
 "cliente-negar":"O investidor pode rejeitar o pedido na origem.",
 "cliente-enviar":"A origem responde à B3 com a decisão e o token da transação.",
 "mensagem-fix":"A B3 encaminha a solicitação oficial por ativo aos dois custodiantes.",
 "responder-fila":"O recebimento da solicitação deve ser informado antes da análise.",
 "deposito-aviso":"Para RF listada, a 024 comunica pendência e o destino aprova por BVMF.800.",
 "deposito-confirmar":"Após sucesso, a Depositária envia a confirmação aos dois participantes.",
 "rtm-upload":"Para fundos não registrados no fluxo RTM aplicável, cabe à origem inserir a solicitação.",
 "desistirSaida-pedido":"Na Área do Investidor, o cancelamento em análise segue pela sese.020.",
 "desistirSaida-resposta":"Os participantes envolvidos respondem à solicitação com sese.027."
});
Object.assign(normTopic,{"recusa-tardio":"tardio","mensagem-ausente":"coe","balcao-conta":"adquirente","prazo-consultar":"sincronizacao"});
journeyTargets.sincronizacao="prazo-consultar";
obligations["responder-processo"]="A lista externa RCVM 210, aba 65 A5:B5, identifica 0001 como transferência em processamento.";
obligations["responder-sucesso"]="A lista externa RCVM 210, aba 65 A8:B8, identifica 0004 como transferência finalizada com sucesso.";
function sample(key,name,start,summary,proof,points){
 productionCases[key]={name,start,summary,proof,points,direction:"saida"};
}
sample("tardio","0004 em pedido recusado","recusa-tardio",
 "F · Alerta financeiro · 28/12",
 "O estado lido já era 7. Os registros não provam a data da movimentação nem que ela foi posterior à decisão: pode haver mensagem tardia ou repetida. Solicite o histórico externo e o extrato por item.",{
 "mensagem-status":["28/12 17:10:13","Delivery recebe indicação de liquidação 0004 em saída.","alerta"],
 "recusa-tardio":["28/12 17:10:13","ASSET_TRANSFERRED_AFTER_PORTABILITY_CLOSED · estado 7. Oito alertas até 17:10:17.","alerta"]
});
sample("vencida","Cancelamento por vencimento","prazo-cancelar",
 "G · Sem autorização · 29/12",
 "O job registrou a mudança de estado por vencimento. Este caso não demonstra rejeição explícita nem confirma a liberação do saldo.",{
 "prazo-agenda":["29/12 07:00:29","A rotina selecionou a saída sem autorização.","registro"],
 "prazo-cancelar":["29/12 07:00:29","Status atualizado: 1 → 8 · OUTGOING_CLIENT_NOT_AUTHORIZED_DUE_DATE_CANCELLATION.","registro"]
});
sample("fundo","Fundo recusado após 0004","fecho-cedo",
 "A · Fundos · 28/12 · parcial",
 "Mesmo CommonID na 0004 de saída e no REJECTED. O HTTP 207 contabilizou um registro criado e zero falhas de criação, não uma transferência. O Funds Core permite criar já rejeitado quando não encontra a cessionária (create-group.orchestrator.useCase.ts:85–86, 158–168).",{
 "decisao-importar":["28/12 09:43:49","importOperations inicia a aprovação.","registro"],
 "fecho-processo":["28/12 09:43:50","importOperations · publicação SQS da 0001.","registro"],
 "fecho-cedo":["28/12 09:43:50","importOperations · publicação SQS da 0004 antes do envio ao módulo.","alerta"],
 "responder-processo":["28/12 09:43:51","GiM · FIX de saída DELI, 0001 em processamento.","registro"],
 "responder-sucesso":["28/12 09:43:52","GiM · envio FIX de 0004 para OUTROS.","alerta"],
 "cotas-post":["28/12 09:43:53","applicationEventsWorker inicia SEND_OUTGOING_PORTABILITY.","registro"],
 "cotas-validar":["28/12 09:43:55","Funds Core · CNPJ do cessionário não encontrado.","falha"],
 "cotas-resposta":["28/12 09:43:57","HTTP 207 · uma criação, zero falhas de criação.","registro"],
 "notificar-post":["28/12 09:43:57","O Orquestrador recebe REJECTED para o mesmo item.","falha"],
 "notificar-fila":["28/12 09:43:59","fundsModuleResultWorker processa o resultado sem transferido.","registro"]
});
sample("listado","Listados antes da revisão","fecho-cedo",
 "B · RV · 28 a 30/12 · parcial",
 "Mesmo CommonID no envio de 0004, no recebimento posterior e no callback da revisão. O resultado do módulo foi positivo, mas chegou depois. Não comprovamos a hora da movimentação financeira nem recebimento de 025. A presença do worker de conciliação não basta para classificar o pedido como misto.",{
 "pedido-retorno":["28/12 11:33:28","startPortabilityOutgoing · POST_START_TRANSACTION, HTTP 200.","registro"],
 "mensagem-fix":["28/12 11:33:28","GiM recebe a mensagem oficial de listados, DELI.","registro"],
 "decisao-importar":["29/12 09:08:16","Aprovação por planilha com estado anterior 4.","registro"],
 "fecho-processo":["29/12 09:08:16","importOperations · publicação SQS da 0001.","registro"],
 "fecho-cedo":["29/12 09:08:16","importOperations · publicação SQS da 0004.","alerta"],
 "responder-processo":["29/12 09:08:16","GiM · envio FIX de 0001.","registro"],
 "responder-sucesso":["29/12 09:08:17","GiM · envio FIX de 0004, antes da revisão da RV.","alerta"],
 "bolsa-receber":["29/12 09:10:37","stvmReceiverWorker registra o mesmo item.","registro"],
 "nome-consultar":["29/12 09:28:48","Consulta adiada: B3_TRANSFER_STATUS_RECONCILIATION_DEFERRED. Não prova falha da RV.","alerta"],
 "mensagem-status":["30/12 14:25:21","GiM · recebimento de 0004, distinto do envio anterior.","registro"],
 "bolsa-callback":["30/12 14:56:02","reviewOperation e callback com TRANSFERRED.","registro"],
 "bolsa-atualizar":["30/12 14:56:02","variableIncomeModuleResultWorker processa o resultado.","registro"]
});
sample("balcao","RF · da espera à conclusão","nome-consultar",
 "C · Balcão · 28 e 29/12 · parcial",
 "Contraprova: com RF, a aprovação não emitiu a 0004 antecipada vista nos casos A e B. Após sete registros de pendência, a conciliação encontrou FINALIZADA. O estado 6 e a publicação de desbloqueio não comprovam saldo disponível.",{
 "convite-web":["28/12 11:12:58","webhookConfirmation · tipo 2, balcão na Área do Investidor.","registro"],
 "cliente-enviar":["28/12 11:35:42","APPROVE · HTTP 200 e alvo 4.","registro"],
 "mensagem-fix":["28/12 11:35:42","GiM · recebimento DELI por ativo.","registro"],
 "decisao-importar":["29/12 09:08:16","Aprovação operacional · 4 → 5, envio de 0001.","registro"],
 "balcao-post":["29/12 09:10:40","applicationEventsWorker · resposta HTTP 201 vinculada ao item.","registro"],
 "nome-consultar":["29/12 09:28:18","PEND. APR. CESSIONARIO. Última pendência às 15:16:54.","alerta"],
 "nome-finalizar":["29/12 16:16:47","FINALIZADA · B3_TRANSFER_OUTGOING_FINALIZED, alvo 6.","registro"],
 "nome-soltar":["29/12 16:16:47","Publicação de desbloqueio na fila.","registro"],
 "responder-processo":["29/12 16:16:48","GiM · envio FIX de 0001 para o título.","registro"],
 "responder-sucesso":["29/12 16:16:48","GiM · envio FIX de 0004 para o título.","registro"]
});
sample("recusada","Recusa e desistência posterior","recusa-operador",
 "D · Listados · 28 a 30/12 · parcial",
 "A autorização do cliente não garantiu aprovação operacional. O pedido posterior de cancelamento teve resposta negativa. Não contamos dois encerramentos.",{
 "convite-web":["28/12 21:05:24","Webhook de listados · tipo 1, STVM_ORIGEM.","registro"],
 "cliente-enviar":["28/12 21:08:26","Aprovação do cliente · HTTP 200.","registro"],
 "recusa-operador":["29/12 09:47:08","rejectOperation registra o novo estado 7.","registro"],
 "recusa-liberar":["29/12 09:47:09","O gateway enfileira a verificação de liberação. No segundo seguinte o worker identifica ausência de RF.","registro"],
 "desistirSaida-resposta":["30/12 15:08:55","O delivery registra Dnd para a desistência.","alerta"],
 "desistirSaida-post":["30/12 15:08:57","gatewayIMercadoWorker registra envio de sese.027.","registro"]
});
sample("convite","Decisão externa sem confirmação","cliente-negar",
 "E · Início no destino · 28/12 · parcial",
 "Entre o convite e a tentativa passaram mais de quatro horas. O horário é compatível com expiração, mas não prova a causa. Não classificamos o pedido como cancelado. Confira o estado externo e o histórico posterior.",{
 "convite-web":["28/12 10:17:20","webhookConfirmation · tipo 3, STVM_ORIGEM.","registro"],
 "cliente-negar":["28/12 15:54:14","Tentativa de rejeição pelo investidor.","registro"],
 "cliente-enviar":["28/12 15:54:14","RESPONSE_AUTHORIZATION_REJECT com erro na resposta.","falha"]
});
Object.assign(journeyTargets,{destino:"convite-web",b3:"convite-web",cliente:"cliente-aceitar",gim:"mensagem-fix",aprovacao:"decisao-painel"});
Object.assign(stops,{"cliente-aceitar":["Já autorizada","Não repetir a resposta registrada."],"decisao-validar":["ERR029","A revisão precisa resolver o item pendente."]});
Object.assign(statusHints,{"convite-salvar":"1 · Aguardando aprovação","cliente-persistir":"4 ou 8 · conforme decisão","decisao-eventos":"Alvo 5 · Em processamento"});
Object.assign(statusHints,{"registro-gravar":"4 · Em análise","fecho-estado":"12 · Aguardando efetivação","nome-finalizar":"6 · Finalizada","prazo-cancelar":"1 → 8 · Cancelada","recusa-confirmar":"7 ↔ 11 · Recusa integral","prazo-sync":"Desabilitada na configuração PRD","apoioSaida-resultado":"Legado · uso atual não comprovado"});
exceptions.add("cliente-negar");
Object.assign(journeyTargets,{rv:"bolsa-fila",liquidacao:"deposito-confirmar"});
obligations["deposito-ordem"]="A origem envia sese.023 à Depositária com o CommonID do ativo após análise favorável.";
stops["bolsa-sql"]=["Nenhum item aberto","A revisão não envia resultado sem itens a informar."];
auxiliary.add("deposito-ordem");
Object.assign(journeyTargets,{cedoSaida:"fecho-cedo",fim:"fecho-painel",recusa:"recusa-inteira",cancelamento:"desistirSaida-pedido",prazo:"prazo-agenda"});
Object.assign(normTopic,{"fecho-cedo":"cedoSaida","fecho-total":"cedoSaida","desistirSaida-pedido":"cancelamento","desistirSaida-resposta":"cancelamento"});
onlyTotal.add("fecho-total");onlyTotal.add("recusa-modulo");onlyPartial.add("recusa-item");
for(const id of ["recusa-tardio","apoioSaida-erro","prazo-cancelar","prazo-recusar"])exceptions.add(id);
for(const id of ["prazo-sync","prazo-consultar","prazo-sla","apoioSaida-dlq"])auxiliary.add(id);
Object.assign(stops,{"fecho-painel":["0004 já emitida","A guarda pode impedir nova conclusão."],"recusa-confirmar":["Falha na entrega","Confira se voltou a 11 antes do reenvio."]});
Object.assign(journeyTargets,{rf:"balcao-post",adquirente:"balcao-conta",coe:"mensagem-ausente",nome:"nome-consultar"});
retryKeys.add("balcao-retry");
exceptions.add("liberar-cancelar");
Object.assign(journeyTargets,{fundos:"cotas-post",rtm:"rtm-upload",mista:"decisao-eventos"});
retryKeys.add("notificar-retry");
stops["rtm-canal"]=["Sem contrato RTM","Aguardar envio à cessionária por outro canal."];
Object.assign(stops,{"balcao-evento":["Aguardar aprovação","Pedido fora de 5 não dispara novo lançamento."],"nome-finalizar":["Produto ainda aberto","Investigue o item pendente antes de concluir."]});
