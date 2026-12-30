"use strict";
// As colunas organizam o desenho. Somente as ligações declaradas representam dependências.
const layouts={
 abrir:["pedido","auth","usuario","sobreposicao","oauth","transacao","protocolo invalido","criacao","inserir","resposta"],
 autorizar:["convite token","decisao","retorno","salvar","http"],
 cedente:["canal","transacao","protocolo"],
 receber:["fix","fila","copia","gravar conta","ativo recusa","entrada"],
 gateway:["validar","post","fix","erro"],
 risco:["painel","conta detalhe progresso","auto aprovar importar","revisar"],
 trava:["lancar oauth","buscar","estado","codigo"],
 aprovar:["processo","sucesso","bloqueio estado"],
 total:["comunicar"],
 acatar:["aviso","confirmar","resultado"],
 eventos:["fila","avisar"],
 rv:["receber","listar","detalhe motivos","revisao executar","retorno","fila","diagnostico"],
 depositaria:["ordem","pendente dados","fila800 reserva","rota800 fila023","rota023","confirmacao","liquidar","credito"],
 fundos:["validar","falha criar","origem filtro detalhe","estado","upload rotina","consulta","retry retorno","fila"],
 conciliar:["lookup agenda privada","fila","consultar sync","auto delegar","liquidacao estado"],
 corrigir:["ler","editar","fila","retomar retry","direto tela","resultado"],
 importar:["agenda api lookup","buscar","gravar"],
 manual:["lote","consulta","aceite","estado"],
 open:["dados grade","arquivo job","sql fila","cliente listar","cadastro baixar","titulo","posicao"],
 concluir:["painel"],
 fechar:["verificar","fila","ack avisar"],
 recusar:["motivos item modulo","painel","integral email","liberar agenda","nome entrada"],
 desistir:["app","b3"],
 cancelar:["pedido","nome painel","fila","resposta","entrada propagar","fundos rv"],
 consultar:["corretoras pedidos pedido","historico csv ativos"],
 apoio:["api stream","operacoes dados","ativo catalogo cetip","fila"],
 suporte:["webhook prazo sla","sync dlq"]
};
const groups={
 inicio:["abrir","autorizar","cedente","receber","gateway"],
 analise:["risco","trava","aprovar","total","acatar","eventos"],
 produtos:["rv","depositaria","fundos"],
 conciliacao:["conciliar","corrigir"],manual:["importar","manual"],
 conclusao:["open","concluir","fechar"],recusas:["recusar","desistir","cancelar"],
 apoio:["consultar","apoio","suporte"]
};
const edges=[];
function connect(from,to,label="",kind="direct"){
 edges.push({from,to,label,kind});
}
function chain(...keys){
 for(let i=1;i<keys.length;i++)connect(keys[i-1],keys[i]);
}
function branch(from,to,label){connect(from,to,label,"conditional")}
function asyncEdge(from,to,label){connect(from,to,label,"async")}
function retry(from,to,label){connect(from,to,label,"retry")}
// Não há seta entre autorização na origem e persistência local: podem ocorrer fora de ordem.
chain("abrir-pedido","abrir-auth","abrir-usuario","abrir-sobreposicao");
branch("abrir-sobreposicao","abrir-oauth","Se precisar de token");
branch("abrir-sobreposicao","abrir-transacao","Acesso em cache");
chain("abrir-oauth","abrir-transacao");
branch("abrir-transacao","abrir-protocolo","HTTP 200");
branch("abrir-transacao","abrir-invalido","Outro 2xx");
branch("abrir-invalido","abrir-criacao","Risco: corpo válido");
chain("abrir-protocolo","abrir-criacao");
branch("abrir-criacao","abrir-inserir","Nova solicitação");
chain("abrir-inserir","abrir-resposta");
branch("abrir-criacao","abrir-resposta","Já registrada");
asyncEdge("abrir-transacao","autorizar-convite","Jornada externa");
chain("autorizar-convite","autorizar-decisao");
branch("autorizar-token","autorizar-retorno","Autenticação");
asyncEdge("autorizar-decisao","autorizar-retorno","Resposta B3i");
branch("autorizar-retorno","autorizar-salvar","Autorização");
branch("autorizar-retorno","autorizar-http","Erro · 422");
connect("autorizar-salvar","autorizar-http","Sucesso · 200");
asyncEdge("autorizar-decisao","receber-fix","Após confirmação");
chain("cedente-canal","cedente-transacao","cedente-protocolo");
asyncEdge("cedente-transacao","receber-fix","Por ativo");
asyncEdge("receber-fix","receber-fila","FIX → JSON");
chain("receber-fila","receber-copia");
branch("receber-copia","receber-gravar","Nova tentativa");
branch("receber-copia","receber-conta","Conta ausente");
branch("receber-conta","receber-ativo","Cadastro válido");
branch("receber-gravar","receber-recusa","Validação impeditiva");
branch("receber-gravar","receber-ativo","Item elegível");
branch("receber-ativo","receber-entrada","Criação elegível");
branch("receber-ativo","risco-auto","Última página");
for(const id of ["receber-entrada","receber-recusa","aprovar-processo","aprovar-sucesso","fechar-fila","recusar-integral","recusar-item","recusar-modulo"]){
 asyncEdge(id,"gateway-validar","FIFO de saída");
}
branch("gateway-validar","gateway-post","037 válida");
connect("gateway-post","gateway-fix","JSON → XML");
asyncEdge("gateway-fix","gateway-erro","Se houver erro");
branch("risco-painel","risco-conta","Balcão sem CBLC");
branch("risco-painel","risco-detalhe","Abrir pedido");
branch("risco-detalhe","risco-progresso","Acompanhamento");
branch("risco-detalhe","risco-aprovar","Integral");
branch("risco-detalhe","risco-revisar","Por ativo");
branch("risco-detalhe","recusar-painel","Recusar");
for(const id of ["risco-auto","risco-aprovar","risco-importar"]){
 branch(id,"trava-buscar","Com RF de balcão");
 branch(id,"aprovar-processo","iMercado · sem RF");
}
branch("risco-revisar","trava-buscar","RF selecionada");
asyncEdge("risco-revisar","eventos-fila","Lote de revisão");
branch("risco-revisar","recusar-item","Após publicar");
branch("trava-lancar","trava-buscar","Condição externa");
branch("trava-oauth","trava-buscar","Se renovar acesso");
chain("trava-buscar","trava-estado");
branch("trava-estado","trava-codigo","Pendente elegível");
branch("trava-estado","aprovar-processo","Integral liberada");
branch("aprovar-processo","aprovar-sucesso","Sem RF a despachar");
branch("aprovar-processo","aprovar-estado","Unitária com RF");
branch("aprovar-sucesso","aprovar-estado","Unitária sem RF");
branch("aprovar-estado","acatar-confirmar","RF apta");
branch("aprovar-estado","eventos-fila","Unitária sem RF");
branch("aprovar-sucesso","eventos-fila","Lote sem RF");
branch("aprovar-processo","acatar-confirmar","RF liberada · lote");
branch("acatar-aviso","trava-buscar","Busca pela 0001");
connect("acatar-confirmar","acatar-resultado","Resultado local");
branch("acatar-resultado","eventos-fila","Se aprovação seguir");
branch("eventos-fila","aprovar-estado","Gravação diferida · lote");
asyncEdge("eventos-fila","eventos-avisar","Communication");
asyncEdge("eventos-fila","fundos-validar","Funds");
asyncEdge("eventos-fila","rv-receber","VariableIncome");
branch("rv-receber","rv-listar","Consulta da equipe");
branch("rv-listar","rv-detalhe","Abrir operação");
branch("rv-detalhe","rv-revisao","Decidir");
branch("rv-motivos","rv-revisao","Se recusar");
branch("rv-revisao","rv-retorno","Há itens a informar");
asyncEdge("rv-retorno","rv-fila","202 · fila RV");
branch("rv-fila","rv-diagnostico","Diagnóstico do lote");
branch("rv-fila","depositaria-reserva","Se exigir instrução");
branch("depositaria-ordem","depositaria-pendente","RF listada");
branch("depositaria-ordem","depositaria-dados","Aviso ao destino");
branch("depositaria-dados","depositaria-fila800","Se aprovada");
asyncEdge("depositaria-fila800","depositaria-rota800","FIFO · sem receptor");
branch("depositaria-reserva","depositaria-fila023","ID liberado");
asyncEdge("depositaria-fila023","depositaria-rota023","FIFO");
asyncEdge("depositaria-ordem","depositaria-confirmacao","Se houver liquidação");
chain("depositaria-confirmacao","depositaria-liquidar");
branch("depositaria-liquidar","depositaria-credito","Crédito aplicável");
branch("fundos-validar","fundos-falha","Itens inválidos");
branch("fundos-validar","fundos-criar","Somente válidos");
branch("fundos-detalhe","fundos-estado","Decisão da equipe");
branch("fundos-estado","fundos-upload","Elegível RTM");
chain("fundos-upload","fundos-consulta");
branch("fundos-estado","fundos-retorno","Finished / Rejected");
retry("fundos-retry","fundos-retorno","Reserva pendente");
asyncEdge("fundos-retorno","fundos-fila","202 · fila Fundos");
for(const id of ["rv-fila","fundos-fila","corrigir-resultado"]){
 branch(id,"recusar-modulo","Rejeição aplicável");
 branch(id,"cancelar-propagar","Compensação aplicável");
}
for(const id of ["conciliar-lookup","conciliar-agenda","conciliar-privada","conciliar-delegar","corrigir-retomar","apoio-fila"]){
 asyncEdge(id,"conciliar-fila","Solicitar conciliação");
}
chain("conciliar-fila","conciliar-consultar");
branch("conciliar-consultar","conciliar-auto","Se elegível");
branch("conciliar-consultar","conciliar-estado","Itens encerrados");
branch("conciliar-sync","conciliar-delegar","Autoaprovação ativa");
branch("conciliar-auto","trava-buscar","Validar contraparte");
branch("conciliar-liquidacao","conciliar-estado","Rodada posterior");
branch("conciliar-estado","open-grade","Status 12");
branch("corrigir-ler","corrigir-editar","Decisão humana");
asyncEdge("corrigir-editar","corrigir-fila","202 · edição");
branch("corrigir-fila","corrigir-retomar","Taxa corrigida");
retry("corrigir-retry","acatar-confirmar","Novo acatar");
asyncEdge("corrigir-tela","corrigir-resultado","202 · fila RF");
for(const id of ["importar-agenda","importar-api","importar-lookup"])connect(id,"importar-buscar");
branch("importar-buscar","importar-gravar","Importação elegível");
branch("importar-gravar","manual-lote","Se pendente");
branch("importar-gravar","open-grade","Se finalizada");
chain("manual-lote","manual-consulta");
branch("manual-consulta","manual-aceite","Acatar");
branch("manual-consulta","manual-estado","Decisão local");
chain("manual-aceite","manual-estado");
branch("manual-estado","open-grade","Quando em 12");
branch("open-grade","open-arquivo","Download direto");
chain("open-arquivo","open-sql");
branch("open-sql","open-cliente","Sem CBLC");
branch("open-sql","open-cadastro","Com CBLC");
chain("open-cliente","open-cadastro","open-titulo");
branch("open-cadastro","open-posicao","Planilha gerada");
asyncEdge("open-job","open-fila","Job de relatório");
branch("open-listar","open-baixar","Arquivo disponível");
branch("open-posicao","concluir-painel","Ação operacional");
branch("concluir-painel","fechar-verificar","Digital");
branch("fechar-verificar","fechar-fila","Se liberado");
branch("corrigir-resultado","fechar-fila","Após Virtual Open");
asyncEdge("fechar-ack","fechar-avisar","Se concluída");
branch("recusar-motivos","recusar-painel","Recusa integral");
branch("recusar-painel","recusar-integral","iMercado");
branch("recusar-painel","recusar-email","Primeira tentativa");
asyncEdge("recusar-integral","recusar-liberar","Após entrega elegível");
branch("recusar-liberar","recusar-nome","Se pendente");
retry("recusar-agenda","recusar-nome","Varredura");
branch("desistir-app","desistir-b3","Se permitido");
branch("cancelar-pedido","cancelar-nome","Quando aplicável");
branch("cancelar-pedido","cancelar-fila","Sem chamada ao NoMe");
chain("cancelar-nome","cancelar-fila");
branch("cancelar-painel","cancelar-fila","Canal iMercado");
asyncEdge("cancelar-fila","cancelar-resposta","FIFO · resposta");
branch("cancelar-fila","cancelar-propagar","Após baixa integral");
asyncEdge("cancelar-propagar","cancelar-fundos","Fundos afetados");
asyncEdge("cancelar-propagar","cancelar-rv","RV afetada");
chain("apoio-api","apoio-operacoes");
asyncEdge("apoio-stream","apoio-dados","Características");
asyncEdge("suporte-webhook","receber-fila","Canal alternativo");

// Recorte entre capítulos: cada seta continua sujeita ao catálogo de relações.
const journeys={
 digital:[
  "abrir-pedido cedente-canal","abrir-auth cedente-transacao","abrir-usuario cedente-protocolo",
  "abrir-sobreposicao","abrir-transacao","abrir-protocolo autorizar-convite",
  "abrir-criacao autorizar-decisao","abrir-inserir autorizar-retorno",
  "abrir-resposta autorizar-salvar receber-fix","receber-fila","receber-copia","receber-gravar",
  "receber-ativo","receber-entrada risco-auto risco-painel","risco-detalhe risco-importar",
  "risco-aprovar risco-revisar","trava-buscar","trava-estado","aprovar-processo",
  "aprovar-sucesso aprovar-estado","gateway-validar acatar-confirmar",
  "gateway-post acatar-resultado","gateway-fix eventos-fila",
  "rv-receber fundos-validar eventos-avisar","fundos-falha fundos-criar",
  "rv-listar fundos-detalhe","rv-detalhe fundos-estado","rv-revisao fundos-retorno",
  "rv-retorno fundos-fila","rv-fila",
  "conciliar-agenda conciliar-lookup","conciliar-fila","conciliar-consultar",
  "conciliar-estado","open-grade","open-arquivo","open-sql","open-cadastro","open-posicao",
  "concluir-painel","fechar-verificar","fechar-fila"
 ],
 manual:[
  "importar-agenda importar-api","importar-buscar","importar-gravar",
  "manual-lote","manual-consulta","manual-aceite","manual-estado",
  "open-grade","open-arquivo","open-sql","open-cadastro","open-posicao","concluir-painel"
 ]
};
