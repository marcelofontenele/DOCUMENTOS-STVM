"use strict";
const orientacoes=outgoing?{
 origem:"O cliente quer levar os ativos da Toro para outra instituição. Antes de procurar uma resposta da B3, confira se a Toro recebeu o pedido com as duas contas corretas.",
 registro:"O número do pedido permite acompanhar a solicitação. Verifique quem gerou esse número e se o pedido foi salvo na Toro. Nenhum desses passos movimenta o saldo.",
 destino:"O cliente começou na instituição que vai receber os ativos. A Toro precisa receber o pedido de confirmação e ouvir a decisão do cliente. Não é necessário abrir outro pedido na Toro.",
 b3:"Quando o cliente começa no site da B3, precisa confirmar a solicitação na Toro. Confira se ele tentou dentro das quatro horas. O prazo para concluir a transferência é outro.",
 cliente:"A decisão do cliente autoriza ou impede a continuidade do pedido. Confira se a B3 recebeu a resposta e se a conta de destino é mesmo a da outra instituição.",
 gim:"A B3 envia uma mensagem para cada ativo. Se faltar um, compare o que a B3 enviou com o que a Toro conseguiu associar ao pedido.",
 aprovacao:"A autorização do investidor não encerra a análise da Toro. A equipe operacional ainda precisa conferir se há restrições e decidir o que fazer com cada ativo.",
 rv:"A equipe de renda variável pode concluir a análise antes da confirmação da transferência. Peça o comprovante da movimentação e confira o débito no extrato.",
 liquidacao:"A Toro pode registrar a confirmação da B3 antes de pedir a atualização do saldo. Se o ativo ainda aparecer na conta, confira o lançamento antes de repetir o débito.",
 rf:"Nos títulos de balcão, a Toro registra a transferência no NoMe, sistema da B3. A outra instituição pode ainda precisar aceitar. Verifique se o lançamento chegou à conta correta.",
 adquirente:"A instituição que recebe o título é chamada de cessionária. Se ela não encontrar a transferência, compare a conta do lançamento com a conta indicada pela B3.",
 coe:"Se a B3 avisar sobre um certificado de operações estruturadas que não aparece no pedido, a equipe pode precisar decidir sobre esse item antes de aprovar os demais.",
 nome:"O título pode ter saído no sistema da B3, mas o pedido ainda depender de outros ativos. A equipe deve conferir cada lote e o que falta nos demais produtos.",
 fundos:"Enviar uma lista de fundos não significa que todos foram aceitos. Verifique quais saíram da Toro, quais registros o sistema de fundos criou e qual foi a decisão para cada um.",
 rtm:"Mesmo depois que o Hub Fundos da RTM informa conclusão, a Toro pode precisar retirar as cotas da posição do cliente. Confira a baixa e o aviso ao sistema central.",
 mista:"Ações, fundos e títulos de renda fixa podem avançar ao mesmo tempo. Se um item for recusado, confira se o cliente pediu transferir tudo ou apenas parte da carteira.",
 cedoSaida:"A Toro pode informar sucesso à B3 antes de receber o resultado da análise dos produtos. Compare os horários para o mesmo ativo. Um aviso enviado não prova transferência.",
 fim:"Antes de fechar o pedido, confira se cada ativo teve um desfecho e se o saldo foi atualizado. Uma confirmação anterior pode impedir a equipe de concluir novamente pelo painel.",
 recusa:"A equipe pode ter decidido recusar o pedido sem conseguir comunicar a decisão. Confira se faltou entregar a resposta e se a recusa vale para um item ou para todos.",
 cancelamento:"O cliente pode pedir para desistir pelo canal original. Confira se a Toro aceitou o cancelamento e se ainda há ativos em transferência antes de esperar a liberação do saldo.",
 prazo:"Compare a data limite do pedido com o horário da última verificação automática. A falta de confirmação do cliente e uma transferência atrasada exigem ações diferentes.",
 tardio:"O aviso de transferência chegou depois do encerramento. Para saber se o ativo realmente saiu depois da recusa, compare o horário do extrato com o da decisão.",
 fila:"Uma mensagem enviada pode ficar aguardando processamento. Confira se o próximo sistema a recebeu e se já houve efeito no saldo antes de solicitar nova tentativa.",
 sincronizacao:"A rotina que compara o painel com a B3 estava desligada na configuração analisada. Confira se a versão em uso apenas simulou uma correção ou realmente alterou o pedido."
}:{
 origem:"Se o cliente iniciou a transferência na outra corretora, a Toro conhece o pedido pela comunicação da B3. Não é preciso haver uma solicitação no aplicativo da Toro.",
 destino:"Quando o cliente pede pelo aplicativo da Toro, a instituição que guarda os ativos ainda precisa receber a confirmação dele. Confira se essa decisão ocorreu dentro do prazo.",
 gim:"A B3 envia os dados de cada ativo separadamente. O GiM recebe essas mensagens e as encaminha à Toro. É possível que uma parte do pedido chegue antes das demais.",
 registro:"O número do pedido identifica a transferência inteira. O código de cada item, chamado CommonID, indica a qual ativo pertence o aviso. Confira os dois quando faltar um item.",
 aprovacao:"A Toro confere se pode receber os ativos. Alguns pedidos avançam automaticamente; outros precisam de análise humana. Veja se falta um item ou uma decisão no painel.",
 rf:"A outra instituição registra o título no NoMe, sistema da B3. A Toro só pode confirmar o recebimento depois de localizar a operação correta. Uma consulta vazia não prova que a origem não fez o lançamento.",
 rv:"O sistema de renda variável recebe os ativos para análise. Confira se a equipe conseguiu revisá-los e se a decisão voltou ao sistema central. Isso é diferente de confirmar o saldo recebido.",
 fundos:"A Toro verifica os dados de cada fundo antes de enviá-lo ao sistema responsável. Se nenhum passar, não há envio. Se o registro for criado, ainda falta conhecer o resultado.",
 fim:"Uma transferência com vários produtos pode aguardar o último ativo. Para renda fixa, ainda pode faltar registrar a posição do cliente na Toro depois da confirmação da B3.",
 total:"Quando o cliente pede a transferência de toda a carteira, a origem precisa saber se o destino aceita o conjunto. Verifique se houve a resposta específica para o pedido total.",
 cedo:"Em dois pedidos, a Toro informou sucesso antes de verificar os dados dos fundos. Compare o horário do aviso com o da validação. Não há prova de que as cotas chegaram.",
 bvmf:"Alguns títulos de renda fixa negociados em bolsa exigem uma aprovação da Toro. Encontramos a tentativa de envio no código, mas não o endereço que a receberia no sistema de comunicação.",
 liquidacao:"O aviso de sucesso pode tratar de apenas um ativo. Confira a quantidade e a posição correspondente antes de considerar todo o pedido concluído.",
 falha:"Nem toda mensagem inválida volta para nova tentativa. Confira se o sistema identificou o ativo ou registrou uma falha que exige correção na origem dos dados.",
 atraso:"Um ativo novo pode chegar quando o pedido já aguardava o registro final. A Toro volta a processá-lo para que a equipe decida sobre esse item. Uma cópia do mesmo aviso é outro caso.",
 recusa:"Quando a Toro recusa o pedido inteiro, ainda precisa entregar a resposta. Verifique se a recusa foi confirmada ou se aguarda nova tentativa de comunicação.",
 motivo:"A outra instituição precisa entender a razão da recusa. Confira se a mensagem levou a justificativa e não apenas a opção genérica “Outros”.",
 cancelar:"O cliente solicitou a desistência. Verifique se ela foi aceita e se afeta o pedido inteiro ou apenas o ativo indicado.",
 painel:"O painel pode impedir a conclusão se houver pendências ou se identificar um aviso anterior de sucesso. Confira se o número encontrado no texto é realmente o código de conclusão.",
 manual:"Algumas transferências chegam pelo NoMe sem o identificador digital por ativo. A Toro aplica critérios próprios para importar esses pedidos. Confira a requisição inteira antes de procurar uma importação.",
 decidir:"Na entrada manual, a equipe de renda fixa decide sobre os títulos. Em um lote, o resultado de um pedido não demonstra que todos os demais foram processados.",
 open:"Mesmo que o NoMe informe que a transferência terminou, ainda precisamos conferir se o título foi registrado na posição do cliente na Toro, no sistema Virtual Open.",
 http200:"A B3 pede uma resposta específica para confirmar a criação ou o cancelamento. O sistema pode aceitar outras respostas técnicas. A diferença existe no código, mas não comprovamos uma falha real por esse motivo.",
 conta:"Ao pedir cancelamento pelo aplicativo, o sistema pode comparar contas de instituições diferentes. Confirme quais contas foram usadas antes de concluir que o cliente não pode cancelar."
};
function toneOf(v){
 return v.startsWith("Lacuna")||v.startsWith("Sequência observada")?"no":v==="Controle interno"?"local":v.startsWith("Compatível")?"yes":"maybe";
}
function badge(v){
 const tone=toneOf(v);
 return `<span class="tag verdict ${tone}">${meaning[tone][0]} ${v}</span>`;
}
function body(c){
 const actual=`<div><h3>Como nós tratamos essa etapa</h3><p>${c.actual}</p></div>`;
 const expected=`<div><h3>O que a B3 estabelece</h3><p>${c.expected}</p></div>`;
 const check=`<div><h3>Onde e como acompanhar</h3><p>${c.check}</p></div>`;
 const contents=page==="b3"?expected+actual+check:page==="diagnostico"?actual+check+expected:actual+expected+check;
 const sample=c.caseId?productionCases[c.caseId]:null;
 const related=page==="b3"
  ? `<a href="diagnostico.html#${c.id}">Onde investigar este caso →</a>`
  : `<a href="b3.html#${c.id}">Comparar este caso com a B3 →</a>`;
 return `<p class="plain-lead">${orientacoes[c.id]}</p>
 <details class="technical"><summary>Ver ${page==="b3"?"regra da B3, implementação e fontes":"orientação técnica e fontes"}</summary><div class="inside">
 ${page==="diagnostico"?`<p>${c.title} · ${c.verdict}</p>`:page==="b3"&&c.symptom?`<p>${c.symptom}</p>`:""}
 <div class="cols ${toneOf(c.verdict)}">${contents}</div>
 <div class="sources">${link(roteiro+"#p-"+parseInt(c.page),"Roteiro 1.6 · p. "+c.page)} · ${c.source}</div>
 ${c.evidence?`<p>${c.evidence} <a href="producao.html">Ver linhas do tempo ↗</a></p>`:""}
 ${c.test&&page!=="index"?`<p><b>Teste sugerido · </b>${c.test}</p>`:""}
 ${sample?`<p><b>Produção · </b>${sample.proof} <a href="index.html?caso=${c.caseId}">Abrir recorte: ${sample.name} ↗</a></p>`:outgoing&&page==="b3"?"<p>Sem recorte específico validado para esta condição.</p>":""}
 </div></details><div class="related">${related}${page==="index"?"":` · <a href="index.html?topico=${c.id}">Ver no diagrama ↗</a>`}</div>`;
}
