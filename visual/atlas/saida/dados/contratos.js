"use strict";
const api="/stvm/orquestrador/api/v1/",O="Orquestrador",B="B3i",G="GiM",X="Extranet",T="B3 Transfer",F="Funds Core",R="Renda Variável";
const start="start-portability-outgoing.use-case.ts:",proxy="b3.proxy.ts:";
const phases=[],dlqs=new Map();
const catalog=[
 ["inicio","Pedido na Toro",["origem"]],
 ["externo","Autorização",["externo"]],
 ["analise","Mensagens e Risco",["all"]],
 ["listados","RV e Depositária",["rv"]],
 ["conciliacao","RF e NoMe",["rf"]],
 ["cotas","Fundos e RTM",["fundos"]],
 ["desfecho","Conclusão e recusas",["all"]],
 ["rotinas","Prazos e recuperação",["all"]],
];
const scopeByPhase={pedido:"origem",registro:"origem",consulta:"origem",convite:"externo",cliente:"externo",mensagem:"all",decisao:"all",responder:"all"};
const sese="process-sese-037.use-case.ts:",approval="approve-backoffice.use-case.ts:",ops=api+"custody/operations";
const fifo=name=>"toro-stvm-orquestrador-"+name+"-prd.fifo";
const delivery="toro-imercado-delivery-prd.fifo",gateway=fifo("gateway-imercado"),block=fifo("stvm-user-block");
const events="toro-stvm-orquestrador-application-events-prd";
function withDlq(...queues){
 for(const q of queues)dlqs.set(q,q.replace(/-prd(\.fifo)?$/,"-dlq-prd$1"));
}
withDlq(delivery,gateway,block,events);
const dispatch="process-portability-approved-event.use-case.ts:",result="set-portability-outgoing-result.use-case.ts:";
const receiver="toro-stvm-rendavariavel-stvmReceiver-prd",rvResult=fifo("variable-income-module-result");
withDlq(receiver,rvResult);
Object.assign(scopeByPhase,{bolsa:"rv",deposito:"rv"});
const solicit="process-b3-transfer-solicitation-requested.use-case.ts:",sync="process-b3-transfer-status-reconciliation.use-case.ts:";
const recon="toro-stvm-orquestrador-b3-transfer-status-reconciliation-prd";
withDlq(recon,"toro-stvm-orquestrador-b3-ewatcher-operation-events-prd");
Object.assign(scopeByPhase,{balcao:"rf",nome:"rf",liberar:"rf"});
const fundResult=fifo("funds-module-result");
withDlq(fundResult);
Object.assign(scopeByPhase,{cotas:"fundos",rtm:"fundos",notificar:"fundos"});
Object.assign(scopeByPhase,{fecho:"all",recusa:"all",desistirSaida:"all",prazo:"all",apoioSaida:"all"});
function stageOf(key,id,name,context,where){
 phases.push({key,id,name,context,where,scope:scopeByPhase[key],rows:[]});
}
function step(code,title,from,to,verb,path,source,note,question,analysis,tone="local",pages="",where=""){
 const phase=phases.at(-1);
 const medium=["GET","POST","PATCH","PUT","DELETE"].includes(verb)?"HTTP":
  ["SQS","FIX","SQL","Rotina"].includes(verb)?verb:"Interno";
 const key=phase.key+"-"+code;
 phase.rows.push({key,topic:normTopic[key]||phase.id,title,from,to,verb,path,source,note,question,analysis,
  tone,pages,where:where||phase.where,medium});
}
