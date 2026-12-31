"use strict";
const scopeName={entrada:"Entrada",saida:"Saída"};
const situations=["Em investigação","Divergência comprovada","Aguardando validação operacional",
 "Correção implementada","Em monitoramento","Resolvido","Comportamento legítimo confirmado"];
function buildProblems(base,updates){
 const index=new Map();
 for(const item of base){
  if(index.has(item.id))throw Error("ID repetido: "+item.id);
  index.set(item.id,{...item,history:[{...item,date:item.date||"2026-12-30"}]});
 }
 for(const update of updates){
  const p=index.get(update.id);
  if(!p||!update.date||!update.source||!update.evidence||update.date<p.history.at(-1).date)
   throw Error("Histórico inválido: "+update.id);
  p.history.push({...update,status:update.status||p.status});
  if(update.status)p.status=update.status;
 }
 return [...index.values()];
}
const problemas=buildProblems(levantamentoInicial,revisoes);
const explicacoes={
 C2:["Não sabemos se os ativos ficaram bloqueados",
  "Ao iniciar ou aprovar uma saída, a Toro pede que os ativos sejam reservados. No período analisado, houve 366 envios à fila que transporta essas ordens, mas não vimos o sistema responsável retirar mensagens de lá.",
  "Havia 232 mensagens visíveis na última medição. Isso não significa 232 clientes nem prova que alguém conseguiu usar um ativo que deveria estar reservado.",
  "Infraestrutura e PosRisk precisam confirmar quem lê a fila e conferir a posição do cliente antes de repetir uma ordem."],
 C1:["Mensagens ficaram nas filas de falha",
  "Quando uma etapa falha repetidamente, a mensagem pode ir para uma fila separada. Encontramos 146 mensagens nessas filas, 93 delas na conferência de renda fixa com a B3.",
  "Uma instrução pode ter parado antes de chegar ao próximo sistema. Também é possível que a operação tenha ocorrido e só a confirmação tenha falhado. A queda na quantidade de mensagens não prova recuperação.",
  "Infraestrutura e a equipe de cada sistema devem conferir a última ação concluída e o saldo antes de reenviar qualquer mensagem."],
 M19:["A B3 recusou mensagens sem pedido identificado",
  "A B3 apontou um problema no identificador usado para relacionar a resposta à mensagem enviada. Encontramos 39 registros desse erro em 30/12.",
  "Ainda não sabemos quem enviou as mensagens nem a quais pedidos elas pertencem. Não é possível concluir que 39 transferências falharam.",
  "A equipe do GiM, que faz a comunicação com a B3, deve localizar a mensagem original antes de indicar o fluxo afetado."],
 A21:["Não vimos o retorno da análise de renda variável na entrada",
  "Entre 21 e 30/12, a equipe de renda variável recebeu 161 entradas e 247 saídas. Vimos a decisão voltar ao sistema central nas 247 saídas, mas em nenhuma das entradas.",
  "Não sabemos se faltou revisar os pedidos, se a tela não os ofereceu para análise ou se houve outro caminho. Os números não comprovam que 161 pedidos estejam parados.",
  "Renda Variável e Backoffice devem conferir primeiro as 31 entradas do dia 21 em que houve aviso de liquidação de pelo menos um item, mas ainda faltava esclarecer a revisão."],
 A13:["Chegou um aviso de transferência após o encerramento",
  "Quando a Toro recebeu a informação de que um ativo havia sido transferido, o pedido já constava como recusado ou cancelado. O relatório identificou 11 entradas e 3 saídas.",
  "O aviso pode ter chegado atrasado. Só pelo horário da mensagem não sabemos se o ativo se moveu antes ou depois do encerramento.",
  "Custódia e Backoffice devem comparar o horário da movimentação no extrato com a decisão e o histórico de cada ativo."],
 A10:["Faltou o identificador oficial para responder à B3",
  "Antes de enviar a resposta, o sistema procura o código que a B3 atribuiu a cada ativo. Em 14 pedidos de saída, ele não conseguiu identificar esse código na hora da conferência.",
  "A mensagem pode ter parado antes do envio. Isso não é uma recusa da B3. Os 69 registros podem incluir novas tentativas do mesmo pedido.",
  "A equipe de mensageria deve conferir se o código oficial, chamado CommonID, chegou depois e se a resposta já foi enviada."],
 A15:["Dados incompletos impediram o envio de fundos",
  "Em 14 pedidos de entrada, a Toro encontrou fundos com dados inválidos antes de enviá-los ao sistema de fundos. Em dois exemplos, nenhum dos oito itens tinha um CNPJ de fundo válido.",
  "Um pedido pode seguir só com os itens válidos ou não ser enviado. Não sabemos se o mesmo dado faltou nos 14 pedidos.",
  "Cadastro e Fundos devem verificar quais itens ficaram de fora e quais já chegaram ao sistema de fundos. Só os que faltaram precisam de análise."],
 A5:["Faltou uma conta válida para comunicar a recusa",
  "Quando o prazo de análise venceu, a Toro tentou avisar a B3 da recusa. Em cinco pedidos de saída, o sistema não encontrou uma conta válida na instituição que receberia os ativos. Sem essa informação, não conseguiu preparar a mensagem.",
  "Até 30/12 às 16h, as tentativas geraram 570 registros, não 570 pedidos. A recusa pode ter ficado pendente. Ainda não sabemos se a conta já veio incorreta ou se faltou atualizá-la depois.",
  "Cadastro e Backoffice devem comparar a conta informada no pedido com a da mensagem da B3 antes de tentar novamente."],
 M10:["A lista de ativos da B3 não bateu com a da Toro",
  "Ao comparar os ativos recebidos com os que estavam no pedido, o sistema encontrou diferenças em 123 entradas e 156 saídas.",
  "Uma parte da lista pode ter chegado depois ou um ativo pode ter ficado de fora por alguma restrição. Os 5.538 avisos não significam 5.538 pedidos nem demonstram pendência definitiva.",
  "A equipe do Orquestrador deve conferir a lista completa e comparar cada ativo e lote antes de incluir algo manualmente."],
 M26:["A B3 informou a transferência, mas o ativo não foi localizado",
  "Em 33 pedidos de saída, o sistema recebeu um aviso de conclusão e não encontrou no pedido um ativo com o mesmo identificador. Nessa situação, ele não atualiza a transferência.",
  "Não sabemos se o vínculo foi corrigido depois. A movimentação de outro ativo do mesmo pedido não resolve essa dúvida.",
  "Custódia deve comparar o código do item na B3 com a posição e verificar se houve atualização posterior antes de repetir a operação."],
 M15:["A consulta não encontrou a transferência manual de renda fixa",
  "Ao conferir pedidos manuais de entrada, a Toro não encontrou a operação esperada no NoMe, sistema da B3 usado para esses títulos. Foram 2.954 consultas em 42 pedidos.",
  "A consulta pode ter usado outra data ou conta. Não encontrar a operação não significa que ela foi apagada.",
  "Renda Fixa deve conferir a conta, a data e o número da operação no NoMe. Não criar outra transferência enquanto a anterior não for esclarecida."],
 FIX04:["A Toro informou sucesso antes de receber o resultado",
  "Na aprovação de pedidos sem renda fixa a encaminhar, o sistema pode avisar à B3 que a transferência terminou antes de receber a decisão de fundos ou renda variável.",
  "Em uma saída, o fundo foi recusado cinco segundos depois do aviso. Em outra, a revisão de renda variável voltou no dia seguinte. Nas entradas observadas, a divergência envolveu fundos. O envio não prova que a B3 aceitou a conclusão.",
  "STVM e Custódia devem comparar a mensagem enviada, a decisão do produto e a movimentação efetiva do mesmo ativo."],
 RV01:["A revisão pode dar a operação por concluída antes da conferência do saldo",
  "Na renda variável, uma regra de contingência registra a operação como concluída assim que a equipe termina a análise. O módulo informa os ativos aprovados como transferidos.",
  "A decisão da equipe não prova que a B3 movimentou o ativo. Também não temos prova de que a movimentação deixou de ocorrer.",
  "Renda Variável e Custódia devem confrontar a decisão com a confirmação da instituição que registra os ativos e com o extrato."],
 RV02:["Como identificar o ativo quando falta o código internacional?",
  "O resultado da análise pode falhar se uma ação chegar sem o código internacional do papel, o ISIN. Um provento, como um dividendo, não precisa ter um ISIN próprio.",
  "O relatório cita 23 pedidos com erro em 18/12. Desde o corte anterior, não vimos outra falha desse processamento, mas ainda não confirmamos a correção para proventos de entrada.",
  "Renda Variável e Cadastro devem comparar o tipo do item com o erro registrado e testar o retorno de uma ação e de um provento separadamente."],
 FUN01:["O fundo foi registrado, mas a transferência foi recusada",
  "O sistema de fundos criou o registro do pedido de saída, mas não encontrou a instituição que receberia as cotas. Por isso, registrou a recusa.",
  "A resposta de criação indicou um registro criado e nenhuma falha de criação. Isso não significa que as cotas foram transferidas. Este é o mesmo caso de fundo de saída do aviso FIX04.",
  "Fundos e Cadastro devem verificar a instituição de destino e a recusa devolvida antes de solicitar outra criação."],
 SAL01:["O registro de conclusão pode anteceder a atualização do saldo",
  "Ao receber a confirmação da B3, o sistema grava a liquidação antes de pedir o crédito na entrada ou o débito na saída.",
  "Se a segunda etapa falhar, o pedido pode aparecer concluído sem que a posição tenha sido atualizada. É um risco identificado no código, não uma perda financeira comprovada.",
  "Custódia e a equipe do Virtual Finance devem conferir o lançamento no extrato antes de repetir o crédito ou o débito."],
 API01:["A abertura do pedido chegou ao limite de tempo",
  "Ao iniciar uma saída, o cliente pode ficar sem o número do pedido se a resposta demorar demais. Em 16 execuções, o processamento levou quase 30 segundos ou mais.",
  "O relatório também registrou 16 erros, mas não confirmou se foram as mesmas tentativas. Um pedido pode ter sido criado mesmo que a resposta não tenha chegado ao cliente.",
  "A equipe do Orquestrador deve verificar se a B3 gerou um número e se a Toro gravou o pedido antes de orientar outra tentativa."],
 API02:["A resposta da B3 demorou após a decisão do cliente",
  "Ao comunicar a escolha do cliente, a Toro esperou 20 segundos sem receber a resposta no prazo. Houve 24 registros na autorização e um na rejeição.",
  "Isso não prova que a B3 recusou a escolha nem que o prazo do cliente venceu. A decisão pode ter sido aceita sem que a confirmação voltasse a tempo.",
  "A equipe da integração com a B3 deve comparar a decisão registrada nos dois sistemas antes de solicitar nova confirmação."],
 RF01:["Falhas de acesso à B3 afetaram a comunicação de renda fixa",
  "Para consultar ou lançar uma transferência de renda fixa, a Toro precisa obter acesso ao serviço da B3. Houve falhas nessa autorização e tentativas que passaram por redirecionamentos demais.",
  "A fila de falhas cresceu no mesmo período, mas não sabemos quais mensagens foram afetadas. Uma falha de acesso não equivale à recusa da outra instituição.",
  "A equipe de integração deve verificar se o acesso voltou e se a operação já existe no NoMe antes de reenviá-la."],
 BD01:["O sistema não conseguiu interromper consultas ao banco",
  "Em 29/12, duas funções registraram sete falhas ao tentar interromper uma solicitação ao banco de dados. Isso não é um cancelamento de portabilidade.",
  "Ainda não sabemos quais pedidos foram afetados ou se alguma gravação terminou. Esses erros não provam uma indisponibilidade geral.",
  "Infraestrutura e a equipe de banco de dados devem verificar cada execução e confirmar o que foi gravado antes de repeti-la."]
};
function leituraProblema(p){
 const text=explicacoes[p.id];
 if(!text)return "";
 return `<div class="plain-issue"><p>${text[1]}</p><p>${text[2]}</p><p><b>Próximo passo:</b> ${text[3]}</p>
  <p><b>Recuperação:</b> ${p.recovery==="A confirmar"?"Ainda não sabemos se o sistema resolve sozinho.":p.recovery==="Intervenção humana"?"A equipe precisa conferir o caso.":p.recovery}</p></div>`;
}
function alertas(list){
 const latest=new Map(list.map(p=>[p.id,p]));
 return [...latest.values()].filter(p=>!isClosed(p))
  .sort((a,b)=>severityOrder.indexOf(a.severity)-severityOrder.indexOf(b.severity));
}
function destinos(p){
 return p.links.filter(l=>["evidência","infraestrutura comum"].includes(linkType(p,l)));
}
function gruposDeAvisos(items){
 return severityOrder.map(severity=>({severity,items:items.filter(p=>p.severity===severity)}))
  .filter(group=>group.items.length);
}
function linksDoAviso(p,base){
 const targets=destinos(p);
 if(!targets.length)return [{href:`${base}problemas/index.html#${p.id}`,label:"Ver ficha"}];
 return targets.map(l=>{
  const scope=scopeName[l[0]];
  const products=p.contexts?.filter(c=>c.scope===scope).map(c=>c.product);
  return {href:problemUrl(p,l,base),label:`${scope}${products?" · "+products.join(" e "):""} · ${l[2]}`};
 });
}
const problemScope=p=>p.scope||scopeName[p.links[0][0]];
const linkType=(p,l)=>l[3]||(problemScope(p)==="Compartilhado"?"infraestrutura comum":"evidência");
const isClosed=p=>["Resolvido","Comportamento legítimo confirmado"].includes(p.status);
const porElo=(area,id,list=problemas,product="")=>list.filter(p=>!isClosed(p)&&matchesProduct(p,area,product)&&p.links.some(l=>
 l[0]===area&&l[1]===id&&["evidência","infraestrutura comum"].includes(linkType(p,l))));
function matchesProduct(p,area,product){
 if(!product||p.product==="Multicategoria"||p.product==="Não identificado")return true;
 const selected={rv:"RV",rf:"RF",fundos:"Fundos"}[product];
 return p.contexts?p.contexts.some(c=>c.scope===scopeName[area]&&c.product===selected):fieldValues(p,"product").includes(selected);
}
const severityOrder=["Crítica","Alta","Média","Baixa","A confirmar"];
const fields={severity:"Criticidade",scope:"Jornada",product:"Produto",apps:"Aplicação",status:"Situação",recovery:"Recuperação"};
function fieldValues(p,key){
 if(key==="scope")return problemScope(p)==="Ambas"?["Ambas","Entrada","Saída"]:[problemScope(p)];
 if(key==="product")return p.product.split(" e ");
 return [p[key]].flat();
}
function filterProblems(list,query,filters){
 const words=fold(query.trim()).split(/\s+/);
 return list.filter(p=>{
  if(!Object.entries(filters).every(([key,value])=>!value||fieldValues(p,key).includes(value)))return false;
  // Jornada, produto e aplicação precisam coexistir no mesmo recorte.
  if(p.contexts){
   const matching=p.contexts.filter(c=>(!filters.product||c.product===filters.product)&&(!filters.apps||c.apps.includes(filters.apps)));
   const scopes=filters.scope==="Ambas"?["Entrada","Saída"]:[filters.scope];
   if(!scopes.every(scope=>matching.some(c=>!scope||c.scope===scope)))return false;
  }
  const text=fold([problemScope(p),...(explicacoes[p.id]||[]),...Object.values(p).flat(2),...p.history.flatMap(h=>Object.values(h))].join(" "));
  return words.every(word=>text.includes(word));
 }).sort((a,b)=>severityOrder.indexOf(a.severity)-severityOrder.indexOf(b.severity));
}
function problemUrl(problem,[journey,id],base="../"){
 return `${base}${journey}/index.html?elo=${id}&problema=${problem.id}`;
}
function problemPanel(id){
 return problemas.filter(p=>matchesProduct(p,area,$("product").value)&&p.links.some(([a,k])=>a===area&&k===id))
 .sort((a,b)=>Number(b.id===params.get("problema"))-Number(a.id===params.get("problema")))
 .map(p=>`<section class="issue-note">
  <small>${p.id} · ${linkType(p,p.links.find(([a,k])=>a===area&&k===id))} · ${p.severity}</small><h3>${explicacoes[p.id]?.[0]||p.title}</h3>
  <p><b>${p.status}</b> · ${p.history.at(-1).date.split("-").reverse().join("/")}</p>
  ${leituraProblema(p)}
  <details><summary>Evidências técnicas</summary><div class="inside"><p>${p.history.at(-1).evidence}</p><p>${p.limit}</p></div></details>
  <a href="../problemas/index.html#${p.id}">Ver ficha ${p.id} ↗</a>
 </section>`).join("");
}
