"use strict";
const chapters={};
const pending=new Map();
const leitura={};
let leituraPronta;
function carregarLeitura(){
 if(!leituraPronta){
  leituraPronta=new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   script.src=outgoing?"../js/leitura-saida.js":"../js/leitura-entrada.js";
   script.onload=resolve;
   script.onerror=reject;
   document.head.append(script);
  }).catch(()=>{leituraPronta=null});
 }
 return leituraPronta;
}
const tituloSimples={
 "abrir-oauth":"Obter acesso à B3","abrir-invalido":"E se a B3 responder com outro código?",
 "autorizar-token":"Confirmar a identidade da B3","risco-conta":"Localizar a conta do cliente",
 "receber-ativo":"Identificar o ativo na B3","trava-buscar":"Procurar o título na B3",
 "aprovar-estado":"Registrar o início do processamento","rv-receber":"Abrir análise de renda variável",
 "depositaria-fila800":"Preparar o aceite do título","depositaria-rota800":"Falta um destino para o aceite",
 "depositaria-rota023":"Encaminhar a ordem à B3","fundos-upload":"Enviar os dados à plataforma de fundos",
 "conciliar-agenda":"Selecionar títulos em processamento","conciliar-estado":"Aguardar o registro final",
 "fechar-ack":"Conferir a confirmação técnica","recusar-modulo":"Verificar o motivo da recusa",
 "cancelar-fila":"Preparar resposta à desistência","suporte-webhook":"Receber por outro canal",
 "suporte-sla":"Verificar e corrigir pedidos por prazo","pedido-jwt":"Confirmar a identidade",
 "cliente-custodia":"Conferir investimentos e valores a receber","mensagem-fix":"Receber os dados da B3",
 "mensagem-txid":"Identificar a operação","mensagem-vinculo":"Associar o código do ativo",
 "decisao-sql":"Salvar a decisão da equipe","decisao-validar":"Verificar se o pedido pode avançar",
 "bolsa-atualizar":"Aplicar o resultado por ativo","balcao-conta":"Escolher a conta de destino",
 "nome-fila":"Distribuir verificações","nome-finalizar":"Conferir se a saída pode terminar",
 "liberar-varrer":"Rever liberações pendentes","cotas-criar":"Criar ou recuperar o pedido",
 "rtm-upload":"Registrar pela instituição de origem","fecho-historico":"Consultar mudanças no pedido",
 "fecho-ack":"Conferir o retorno técnico","prazo-sla":"Revisar pedidos por prazo",
 "apoioSaida-dlq":"Acompanhar mensagens com falha"
};
// Aceitamos só nomes do catálogo local. Scripts clássicos também funcionam por file://.
function loadChapter(id){
 if(!catalog.some(([key])=>key===id))throw Error("Capítulo desconhecido");
 if(!pending.has(id)){
  pending.set(id,new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   script.src=`dados/${id}.js`;
   script.onload=()=>chapters[id]?resolve():reject(new Error(id));
   script.onerror=()=>reject(new Error(id));
   document.head.appendChild(script);
  }).catch(error=>{pending.delete(id);throw error}));
 }
 return Promise.all([pending.get(id),carregarLeitura()]);
}
function matchesRow(p,r,search){
 return fold([p.name,r.key,r.title,tituloSimples[r.key],leitura[r.key],r.source||p.source,r.from,r.to,r.verb,r.path,r.note,r.where,
  r.question,r.analysis,r.medium,r.verb==="SQS"?dlqs.get(r.path):""].join(" ")).includes(search);
}
function diagnosisText(row){
 return row.analysis.split("\n").map(line=>{
  const status=/^(ACCEPTED|UNAVAILABLE|FAILED): (.+)$/.exec(line);
  return status?`<p class="outcome"><code>${status[1]}</code><span>${status[2]}</span></p>`:`<p>${line}</p>`;
 }).join("");
}
