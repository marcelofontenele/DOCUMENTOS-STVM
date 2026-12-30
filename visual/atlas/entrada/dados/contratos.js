"use strict";
const api="/stvm/orquestrador/api/v1/",webhook="/webhook/api/",rvApi="/stvm/rendavariavel/api/v1/";
const O="Orquestrador",X="Extranet",G="GiM",B="B3i",T="B3 Transfer",A="App / Hub Toro",D="Delivery",W="gatewayIMercadoWorker",E="applicationEventsWorker",R="Renda Variável",F="Funds Core",C="Conciliação RF";
const queue=(name,fifo=false)=>`toro-stvm-orquestrador-${name}-prd${fifo?".fifo":""}`;
const delivery="toro-imercado-delivery-prd.fifo",outbound=queue("gateway-imercado",true),events=queue("application-events"),recon=queue("b3-transfer-status-reconciliation");
const phases=[];
function phase(key,scope,id,name,context,source){
 phases.push({key,scope,id,name,context,source,rows:[]});
}
const stockQueue="toro-stvm-rendavariavel-stvmReceiver-prd";
function hop(key,title,from,to,verb,path,guide,source="",tone="local",pages="",topic=""){
 const medium=["GET","POST","PATCH","PUT","HTTP"].includes(verb)?"HTTP":
  ["SQS","FIX","SQL","Rotina"].includes(verb)?verb:"Interno";
 phases.at(-1).rows.push({key,title,from,to,verb,path,...guide,source,tone,pages,medium,topic});
}
const dlqs=new Map([delivery,outbound,events,recon,stockQueue,queue("portability-report-export"),
 queue("b3-ewatcher-characteristics",true),queue("b3-ewatcher-operation-events"),
 ...["fixed-income","funds","variable-income"].map(k=>queue(k+"-module-result",true))]
 .map(name=>[name,name.replace(/-prd(\.fifo)?$/,"-dlq-prd$1")]));

const catalog=[
 ["inicio","Solicitação",["digital"]],
 ["analise","Aprovação",["digital"]],
 ["produtos","RV e Fundos",["rv","fundos"]],
 ["conciliacao","Conciliação RF",["rf"]],
 ["manual","NoMe manual",["manual"]],
 ["conclusao","Conclusão",["all"]],
 ["recusas","Recusa e cancelamento",["digital"]],
 ["apoio","Consultas e rotinas",["all"]]
];
