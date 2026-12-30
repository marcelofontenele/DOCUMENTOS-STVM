"use strict";
chapters.manual=()=>{
phase("importar","manual","manual","Importar sem CommonID","Há uma entrada de renda fixa que não começa pela mensagem digital da B3. Nesse caminho, nós importamos requisições do NoMe sem CommonID e usamos o código da requisição como protocolo.","manual-incoming-nome-criteria.service.ts:19–28 · import-manual-incoming-nome-transfers.use-case.ts:77–204");
hop("importar-agenda","Iniciar importação","EventBridge",O,"Rotina","manualIncomingNoMeImport · 07:05–19:50 BRT a cada 15 min",{
 note:"Em dias úteis, nós tentamos importar as entradas manuais do NoMe entre 07:05 e 19:50, a cada 15 minutos. Essa rotina é separada da consulta dos pedidos digitais.",
 where:"CloudWatch → manualIncomingNoMeImport",
 question:"Por que a importação não rodou?",
 analysis:"JOB_DISABLED_BY_ENVIRONMENT indica que a rotina está desligada. NON_BUSINESS_DAY indica dia não útil. Quando informamos uma data específica de reprocessamento, o tratamento do calendário é diferente."
},"manualIncomingNoMeImport.yml:15–16");
hop("importar-lookup","Consultar por data","API de suporte",O,"POST",api+"b3/transfer/manual-incoming/lookup",{
 note:"Por esta rota, nós consultamos as requisições do NoMe para uma data, sem necessariamente criar pedidos.",
 where:"CloudWatch → manualIncomingNoMeLookup · data de referência",
 question:"O lançamento aparece na data de referência?",
 analysis:"Nós conferimos quais dias e páginas entraram na leitura e qual conta recebeu os ativos. Encontrar o lançamento nessa consulta não significa que já existe um protocolo no Orquestrador."
},"manualIncomingNoMeLookup.yml");
hop("importar-api","Importar por data","API de suporte",O,"POST",api+"b3/transfer/manual-incoming/import",{
 note:"Nós também podemos iniciar a importação informando uma data de referência, sem esperar pelo próximo horário agendado.",
 where:"CloudWatch → manualIncomingNoMeImportApi · banco do Orquestrador → pedidos existentes",
 question:"Havia código já importado?",
 analysis:"Nós usamos operationRequestCode para reconhecer importações anteriores. Se a requisição já existir, não criar outra linha é o resultado esperado."
},"manualIncomingNoMeImportApi.yml");
hop("importar-buscar","Ler operações elegíveis",O,T,"GET","{B3_TRANSFER_API_URL}/operations",{
 note:"Nós lemos as operações da conta que vai receber os títulos. A entrada manual exige mesmo titular, tipo IF, motivo 4 e nenhum CommonID informado.",
 where:"B3 Transfer → resposta da consulta /operations · lista de operações",
 question:"Todos os itens pertencem ao fluxo manual?",
 analysis:"Nós analisamos todas as operações da requisição. Se uma delas tiver CommonID, a requisição não pertence à importação manual, mesmo que o primeiro item esteja sem esse campo."
});
hop("importar-gravar","Gravar canal NOME",O,"SQL Server","SQL","operationRequestCode → protocolNumber",{
 note:"Nós identificamos a instituição de origem e o investidor, completamos os dados do título e registramos a situação que veio do NoMe.",
 where:"Extranet → Renda Fixa → origem NoMe · Orquestrador → manual-incoming-nome-mapper.service.ts",
 question:"O código virou protocolo local?",
 analysis:"Aqui o protocolo corresponde a operationRequestCode. Se a requisição já estava FINALIZADA no NoMe, nós podemos criar o pedido diretamente em 12, sem passar pelo status 5."
});

phase("manual","manual","decidir","Decisão manual no NoMe","Na entrada manual, nós tomamos a decisão pela tela de Renda Fixa. Não esperamos a sequência digital de 0008 e 0001. Mesmo quando vários pedidos são selecionados juntos, cada um tem seu próprio resultado.","manual-incoming-nome-decision.service.ts:83–208, 448–490, 803 em diante");
hop("manual-lote","Decidir em lote",X,O,"POST",api+"custody/fixed-income/manual-incoming/decisions",{
 note:"Nós enviamos ao Orquestrador uma lista dos pedidos que a equipe decidiu acatar, recusar ou finalizar.",
 where:"Extranet → Renda Fixa → entradas manuais → resultado da ação em lote",
 question:"Todos os protocolos do lote foram processados?",
 analysis:"Nós lemos a resposta de cada protocolo. NOT_PROCESSED significa que o pedido não foi processado, não que foi recusado. Antes de tentar de novo, precisamos saber se o NoMe já registrou a decisão."
});
hop("manual-consulta","Conferir requisição",O,T,"GET","{B3_TRANSFER_API_URL}/operations",{
 note:"Antes da decisão, nós consultamos a requisição no NoMe para descobrir se os títulos ainda estão pendentes.",
 where:"NoMe → detalhe da requisição · campo operationCode",
 question:"O título selecionado ainda pertence à requisição?",
 analysis:"Nós relacionamos o código do título selecionado às operações retornadas. Um item ausente e um item já finalizado exigem explicações diferentes; nenhum dos dois deve ser tratado como pendência nova."
});
hop("manual-aceite","Confirmar no NoMe",O,T,"POST","{B3_TRANSFER_API_URL}/confirmations",{
 note:"Se o título ainda precisar de confirmação, nós primeiro acatamos no NoMe e só então gravamos a decisão no Orquestrador.",
 where:"NoMe → situação da operação e Extranet → Renda Fixa → detalhe da STVM",
 question:"A confirmação externa precedeu a gravação?",
 analysis:"Quando o NoMe mostra aceite, mas a tela local ainda não, nós acompanhamos a sincronização. A resposta externa pode ter chegado antes de uma falha ao gravar o estado local."
});
hop("manual-estado","Persistir decisão local",O,"SQL Server","SQL","ManualIncomingNoMeDecisionService",{
 note:"Ao recusar itens selecionados por esse caminho, nós registramos a decisão no Orquestrador sem enviar uma recusa ao NoMe.",
 where:"CloudWatch → decideManualIncomingNoMeBatch · MANUAL_INCOMING_NOME_DECISION_REJECTED_WITHOUT_NOME",
 question:"A recusa foi apenas local?",
 analysis:"O registro NOT_SENT_TO_NOME confirma que não houve POST de recusa. No Extranet, a situação dos demais títulos explica se o protocolo ainda precisa continuar aberto."
},"manual-incoming-nome-decision.service.ts:519–577");
};
