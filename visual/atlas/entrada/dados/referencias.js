"use strict";
const journeyTargets={
 origem:"cedente-canal",destino:"abrir-pedido",gim:"gateway-post",registro:"receber-ativo",
 aprovacao:"risco-auto",rf:"trava-buscar",rv:"rv-revisao",fundos:"fundos-validar",fim:"concluir-painel",
 manual:"importar-buscar",decidir:"manual-lote",open:"open-posicao",total:"total-comunicar",
 bvmf:"depositaria-rota800",cedo:"aprovar-sucesso",http200:"abrir-invalido",motivo:"recusar-modulo",
 falha:"receber-gravar",atraso:"receber-ativo",liquidacao:"conciliar-liquidacao",
 painel:"fechar-verificar",recusa:"recusar-integral",conta:"desistir-app",cancelar:"cancelar-pedido"
};
const onlyTotal=new Set(["total-comunicar"]);
const onlyPartial=new Set(["recusar-item","recusar-modulo"]);
const auxiliary=new Set([
 "abrir-oauth","autorizar-token","risco-conta","risco-progresso","rv-motivos","rv-executar",
 "fundos-filtro","fundos-retry","conciliar-sync","conciliar-delegar","conciliar-privada",
 "corrigir-retry","corrigir-direto","importar-lookup","importar-api","open-job","open-fila",
 "open-listar","open-baixar","fechar-ack","recusar-agenda","cancelar-painel","suporte-webhook"
]);
const exceptions=new Set(["abrir-invalido","receber-recusa","gateway-erro","fundos-falha","recusar-modulo"]);
const retryKeys=new Set(["fundos-retry","corrigir-retry","recusar-agenda"]);
// São efeitos das guardas do código, não novos endpoints do inventário.
const stops={
 "abrir-sobreposicao":["Pedido sobreposto","Se a validação bloquear, nós não iniciamos outra solicitação na B3."],
 "autorizar-retorno":["Sem protocolo local","O webhook pode retornar 422. O 200 técnico não indica decisão positiva."],
 "receber-copia":["Entrega já tratada","Identificadores repetidos podem encerrar o tratamento sem criar outro ativo."],
 "receber-gravar":["FAILED terminal","Uma falha de negócio terminal não entra em nova tentativa na SQS."],
 "risco-auto":["Aguardar itens ou equipe","Página incompleta adia a tentativa. RV ou estruturados exigem análise."],
 "trava-estado":["Não liberar aprovação","ERR021, ERR022 e ERR023 distinguem lançamento não localizado, consulta indisponível e ID provisório."],
 "acatar-confirmar":["Dados insuficientes","Sem taxa exigida, o serviço pode interromper antes do POST. COE é exceção nessa validação."],
 "fundos-validar":["Nenhum fundo válido","Sem itens elegíveis, não há POST ao Funds Core. Uma parte válida ainda pode seguir."],
 "conciliar-estado":["Permanece em 5","Um título de RF ou outro produto em aberto impede esta passagem para 12."],
 "fechar-verificar":["Conclusão bloqueada","Uma 0004 considerada emitida pode bloquear a ação do painel."],
 "desistir-app":["Contas diferentes","A comparação com a conta de origem pode bloquear a chamada B3i."]
};

// A jornada normativa não reutiliza setas internas nem prescreve arquitetura da Toro.
// Cada linha tem identificador, papel e a referência física do roteiro 1.6.
const official=[
 ["pedido","Solicitação e confirmação",[
  ["cedente-transacao","origem","Origem → B3","Pedido já autorizado","11, 47"],
  ["abrir-transacao","destino","Destino → B3","Solicitar pela API","12, 47"],
  ["autorizar-convite","destino","B3 → Origem","Pedir confirmação","12, 27"],
  ["autorizar-decisao","destino","Origem → B3","Informar decisão","12, 37, 47"],
  ["autorizar-retorno","destino","B3 → Destino","Devolver decisão","59–60"],
  ["receber-fix","digital","B3 → Ambas","sese.037 por ativo","11–13"],
  ["receber-entrada","digital","Custodiantes → B3","Acusar recebimento","13, 16"],
  ["total-comunicar","digital","Destino → Origem","0016 ou 0017 na total","17"]
 ],[
  ["cedente-transacao","receber-fix","Início na origem"],
  ["abrir-transacao","autorizar-convite","Início no destino"],
  ["autorizar-convite","autorizar-decisao","Até 4 h"],
  ["autorizar-decisao","autorizar-retorno","Resposta"],
  ["autorizar-retorno","receber-fix","Se autorizada"],
  ["receber-fix","receber-entrada","Recebimento"],
  ["receber-entrada","total-comunicar","Se total · após análise"]
 ]],
 ["efetivar","Efetivação · alternativas por produto",[
  ["trava-lancar","rf","Participantes → NoMe","Operação 53 · balcão","14–15"],
  ["fundos-origem","fundos","Origem → RTM","Fundos elegíveis","15–16"],
  ["depositaria-ordem","rv","Origem → Depositária","sese.023 · listados","14"],
  ["depositaria-pendente","rv","Depositária → Origem","sese.024 · pendência","14"],
  ["depositaria-dados","rv","Depositária → Destino","sese.037 · dados","14"],
  ["depositaria-rota800","rv","Destino → Depositária","Aprovar por BVMF.800","14"],
  ["depositaria-confirmacao","rv","Depositária → Ambas","sese.025 · sucesso","14"]
 ],[
  ["depositaria-ordem","depositaria-pendente","RF listada"],
  ["depositaria-ordem","depositaria-dados","RF listada"],
  ["depositaria-dados","depositaria-rota800","Aprovação"],
  ["depositaria-rota800","depositaria-confirmacao","Sucesso"],
  ["depositaria-ordem","depositaria-confirmacao","Demais listados"]
 ]],
 ["cancelamento","Cancelamento e recusa · cenários distintos",[
  ["desistir-b3","destino","Participante → B3i","Cancelar pela API","62–63"],
  ["cancelar-pedido","digital","Investidor → Custodiantes","sese.020 em análise","16–17"],
  ["cancelar-resposta","digital","Custodiantes → Investidor","Responder sese.027","16–17"],
  ["recusar-integral","digital","Custodiante → B3","0006 com motivo","17"]
 ],[["cancelar-pedido","cancelar-resposta","Resposta"]]]
];
const normTopic={
 "abrir-transacao":"destino","abrir-invalido":"http200","desistir-b3":"http200",
 "receber-entrada":"gim","depositaria-ordem":"rv","depositaria-confirmacao":"rv",
 "aprovar-sucesso":"cedo","recusar-modulo":"motivo","recusar-integral":"recusa",
 "fundos-upload":"fundos","fundos-origem":"fundos","gateway-erro":"gim"
};
const b3ByKey=new Map(official.flatMap(([, ,rows])=>rows.map(r=>[r[0],r])));
const obligations={
 "cedente-transacao":"A origem já recebe a autorização do investidor e informa os ativos à B3. Não há novo pedido de confirmação na origem.",
 "abrir-transacao":"O destino envia a solicitação à B3i. O sucesso desta chamada exige HTTP 200, mas não equivale ao consentimento na origem.",
 "autorizar-convite":"A B3 solicita à instituição de origem que obtenha a decisão do investidor.",
 "autorizar-decisao":"A origem deve devolver a resposta do investidor à B3. A confirmação pelo investidor tem janela de quatro horas.",
 "autorizar-retorno":"O destino deve disponibilizar a rota de status para receber da B3 a decisão tomada na origem.",
 "receber-fix":"A B3 encaminha a solicitação oficial por ativo às duas instituições. Cada item tem seu CommonID.",
 "receber-entrada":"Após receber a solicitação inicial, a instituição deve informar o recebimento automaticamente, antes da análise.",
 "trava-lancar":"No balcão, a operação 53 pode ser registrada por API, arquivo ou tela. O lançamento inclui CommonID, PU e data de aquisição.",
 "fundos-origem":"Para fundos não registrados no cenário de uso da RTM, o distribuidor cedente insere a solicitação, e não a B3.",
 "depositaria-ordem":"A instituição de origem comanda a transferência com o CommonID do ativo.",
 "depositaria-pendente":"Na RF listada, a Depositária informa à origem que a transferência aguarda a aprovação do destino.",
 "depositaria-dados":"A instituição de destino recebe os dados da transferência de RF listada para análise.",
 "depositaria-rota800":"A instituição de destino aprova a RF listada pela BVMF.800. A B3 não prescreve uma rota HTTP interna da Toro.",
 "depositaria-confirmacao":"No sucesso da transferência de listados, as duas instituições recebem a confirmação da Depositária.",
 "desistir-b3":"O cancelamento deve ser solicitado durante a análise. Na total, só por protocolo. Para o envio à B3i, somente HTTP 200 indica sucesso.",
 "cancelar-pedido":"Em análise, o investidor solicita o cancelamento no canal em que iniciou a portabilidade.",
 "cancelar-resposta":"Os custodiantes respondem à solicitação de cancelamento por meio da sese.027.",
 "recusar-integral":"A 0006 deve conter motivo (Catálogo 1.7, R8). Para 0005, Outros, a R9 exige informação adicional."
};
const statusHints={
 "abrir-inserir":"Novo pedido → 4 · Em análise",
 "autorizar-salvar":"Autorização: sim → 4 / não → 9",
 "receber-ativo":"Item tardio: 12 → 5, se aplicável",
 "aprovar-estado":"Aprovação → 5 · Em processamento",
 "conciliar-estado":"5 → 12 · Aguardando efetivação",
 "concluir-painel":"Se permitido → 6 · Finalizada",
 "recusar-integral":"7 ↔ 11 · Conforme entrega",
 "cancelar-entrada":"Cancelamento aceito → 8"
};
const productionCases={
 plano:{name:"Fundos · planilha · 30/12",start:"risco-importar",points:{
  "risco-importar":["09:24:32","Início da aprovação"],"aprovar-processo":["09:24:32","0001 enviada"],
  "aprovar-sucesso":["09:24:33","0004 antes da validação","alerta"],"gateway-post":["09:24:33","HTTP 204 da 0004"],
  "gateway-fix":["09:24:33","Sessão local aceitou o envio"],"eventos-fila":["09:24:33","Publicado · 5 itens"],
  "fundos-validar":["09:24:35","5 de 5 sem CNPJ válido","falha"]
 }},
 entrega:{name:"Fundos · iMercado · 30/12",start:"risco-auto",points:{
  "risco-auto":["09:59:12","Aprovação no delivery"],"aprovar-processo":["09:59:12","0001 enviada"],
  "aprovar-sucesso":["09:59:12","0004 antes da validação","alerta"],"gateway-post":["09:59:12","HTTP 204 da 0004"],
  "gateway-fix":["09:59:12","Sessão local aceitou o envio"],"eventos-fila":["09:59:12","Publicado · 3 itens"],
  "fundos-validar":["09:59:13","3 de 3 sem CNPJ válido","falha"]
 }},
 rfA:{name:"RF · primeiro aceite · 30/12",start:"acatar-resultado",points:{
  "acatar-resultado":["08:06:57","ACCEPTED"],"conciliar-estado":["08:17:32","Status 12"]
 }},
 rfB:{name:"RF · segundo aceite · 30/12",start:"acatar-resultado",points:{
  "acatar-resultado":["08:07:18","ACCEPTED"],"conciliar-estado":["08:17:20","Status 12"]
 }}
};
