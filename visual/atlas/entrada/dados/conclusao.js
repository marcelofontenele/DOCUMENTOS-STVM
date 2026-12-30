"use strict";
chapters.conclusao=()=>{
phase("open","balcao","open","Relatórios e Virtual Open","Tanto na entrada digital quanto na manual, nós podemos gerar uma planilha para registrar as posições no Virtual Open. Baixar o arquivo e incluir a posição são ações diferentes.","stvm-orchestrator.service.ts:156–162, 223–280 · portability-report-query.ts:34–42");
hop("open-dados","Guardar dados do NoMe",O,"SQL Server","SQL","saveOpenSnapshots · dados do NoMe",{
 note:"Nós guardamos uma cópia dos dados de cada operação do NoMe para montar o relatório mesmo quando a consulta externa deixar de trazer o título.",
 where:"CloudWatch → conciliação de RF · banco → [dbo].[UpdateFixedIncomeAssetNoMeData]",
 question:"O relatório perdeu campos após o aceite?",
 analysis:"Pelo operationCode, nós identificamos os dados de aquisição, preço e taxa. O aviso “Falha ao gravar dados do NoMe para o relatório” explica campos ausentes, mas não comprova erro no aceite."
},"virtual-open-snapshot.ts:7–37");
hop("open-grade","Listar posições",X,O,"GET",api+"custody/operations/reports",{
 note:"Na aba Aguardando efetivação, nós pedimos uma visão dos títulos com os campos necessários ao arquivo de posições.",
 where:"Extranet → Renda Fixa → Aguardando efetivação · resposta de reports",
 question:"A grade mostra quais dados ainda faltam?",
 analysis:"O parâmetro layout=open-grid seleciona essa visão. Em missingDataFields, nós vemos os campos que ainda faltam. A grade geral pode apresentar outras colunas."
});
hop("open-arquivo","Solicitar planilha",X,O,"GET",api+"custody/operations/reports/download",{
 note:"No download do Virtual Open, nós incluímos apenas entradas em 12 com renda fixa aprovada. O arquivo separa o cadastro das posições do cadastro dos títulos.",
 where:"Extranet → Renda Fixa → exportar para Virtual Open · layout=virtual-open",
 question:"Por que uma posição ficou fora do arquivo?",
 analysis:"Se um item está na tela, mas não na planilha, nós comparamos a direção do pedido, o status da STVM e o status do título. A exportação exclui estruturados e não usa apenas os filtros visíveis da lista."
});
hop("open-job","Agendar exportação",X,O,"POST",api+"custody/operations/reports/exports",{
 note:"Para alguns relatórios, nós podemos solicitar a geração em segundo plano. Nesse caso, recebemos um número de tarefa, não o arquivo pronto.",
 where:"Extranet → Relatórios → solicitação de exportação · resposta do POST",
 question:"O pedido criou um job?",
 analysis:"O campo jobId identifica essa tarefa. Nós usamos esse número para acompanhar o andamento. O download direto da planilha não depende desta fila."
});
hop("open-fila","Gerar relatório",O,"portabilityReportExportWorker","SQS",queue("portability-report-export"),{
 note:"Pelo portabilityReportExportWorker, nós processamos os pedidos de relatório que vieram pela fila. Essa tarefa não liquida ativos.",
 where:"CloudWatch → portabilityReportExportWorker · jobId da exportação",
 question:"A tarefa saiu da fila?",
 analysis:"Nós ligamos a publicação ao processamento pelo número da tarefa. Um erro de geração de arquivo não demonstra que o lançamento no NoMe esteja incompleto."
},"serverless.yml:87–89, 352–354");
hop("open-listar","Consultar tarefas",X,O,"GET",api+"custody/operations/reports/exports",{
 note:"Nós exibimos as exportações solicitadas e a situação de cada uma para que a equipe saiba quando o arquivo está disponível.",
 where:"Extranet → Relatórios → lista de exportações",
 question:"Qual tarefa corresponde ao filtro?",
 analysis:"Nós identificamos a tarefa pelo horário e pelo jobId. Um arquivo anterior pode ter sido gerado com outro filtro, mesmo que o nome do relatório seja o mesmo."
});
hop("open-baixar","Baixar resultado",X,O,"GET",api+"custody/operations/reports/exports/{jobId}/download",{
 note:"Nós recuperamos o arquivo que corresponde à tarefa escolhida. Esta chamada não faz nenhuma inclusão no Virtual Open.",
 where:"Extranet → Relatórios → download da tarefa concluída",
 question:"O arquivo é o da tarefa concluída?",
 analysis:"Nós relacionamos o jobId ao nome do arquivo, às abas e às posições obtidas. O download só mostra que tivemos acesso ao arquivo; a inclusão precisa ser confirmada no Virtual Open."
});
hop("open-sql","Ler dados do relatório",O,"SQL Server","SQL","[dbo].[GetPortabilityReports] · @VirtualOpen",{
 note:"No banco do Orquestrador, nós combinamos dados preenchidos pela equipe, informações recebidas do NoMe e características do título.",
 where:"Banco do Orquestrador → [dbo].[GetPortabilityReports] · parâmetro @VirtualOpen",
 question:"De onde veio o valor do relatório?",
 analysis:"Nos campos OpenPrice, OpenQuantity e OpenAcquisition, nós consideramos os valores manuais antes dos dados externos. O filtro por conta também usa InvestorClientCode."
},"dbo.GetPortabilityReports.sql:26, 386 em diante");
hop("open-cliente","Completar contas",O,"ToroUser","SDK","completeClients → resolveOtcInvestorClientCode",{
 note:"Ao montar o arquivo, nós tentamos completar a conta de quem ainda não tem um código de cliente numérico. Agrupamos as consultas por documento.",
 where:"Orquestrador → virtual-open-workbook.ts → completeClients · cadastro ToroUser",
 question:"A conta ficou vazia apenas na planilha?",
 analysis:"Nós usamos até cinco consultas em paralelo e quatro segundos para o conjunto. A grade tem outro limite de tempo, por isso uma conta pode aparecer na tela e continuar ausente na planilha."
},"virtual-open-workbook.ts:154–188");
hop("open-cadastro","Consultar cadastro por código",O,"StvmIntegration","GET","{STVM_INTEGRATION_API}/v1/virtual-rf/assets/{code}",{
 note:"Na versão analisada, nós consultamos o cadastro de cada código pelo StvmIntegration. Uma consulta que não confirma o cadastro mantém o título no arquivo.",
 where:"CloudWatch → exportPortabilityReports · aviso [VirtualOpen] Consulta incompleta",
 question:"Por que o título já cadastrado reapareceu?",
 analysis:"Nós fazemos até oito consultas em paralelo, com 1,5 segundo por chamada e oito segundos no total. Uma resposta 404, um código FC_CODCETSEL diferente ou o fim do prazo não comprovam que o cadastro inexiste."
},"dependency-container.ts:790–795 · virtual-rf.proxy.ts:74–88 · virtual-open-workbook.ts:96–128, 186–205","maybe");
hop("open-titulo","Localizar título","StvmIntegration","Virtual RF","SQL","[dbo].[OPTITULO] · DB_VIRTUAL_RF",{
 note:"No StvmIntegration, nós consultamos a tabela de títulos do Virtual RF. Essa leitura não cria nem altera a posição do investidor.",
 where:"StvmIntegration → virtual-rf.repository.ts → getTitulo · base DB_VIRTUAL_RF",
 question:"A aplicação consultou a base certa?",
 analysis:"Nós distinguimos três situações: a entidade OpTitulo não foi carregada, a conexão aponta para outra base ou não existe uma linha com aquele FC_CODCETSEL em [dbo].[OPTITULO]."
},"virtual-rf.controller.ts:85 · virtual-rf.mssql.entity.ts · mssql.client.factory.ts");
hop("open-posicao","Registrar posição","Backoffice","Virtual Open","Arquivo","Planilha → registro de posição",{
 note:"A equipe usa a planilha para registrar a posição. Não encontramos uma chamada automática que envie o arquivo ao Virtual Open.",
 where:"Virtual Open → posição da conta e planilha → aba Cadastro Posição",
 question:"Há prova da inclusão de posição?",
 analysis:"Nós conferimos a conta, o título e a quantidade efetivamente registrados. A aba Cadastro Título contém apenas uma linha por código e não serve para contar as posições."
},"virtual-open-workbook.ts","maybe");

phase("concluir","all","fim","Conclusão e comunicação","Nós concluímos o pedido quando as condições do caminho usado forem atendidas. A conclusão pode vir da tela, do resultado de renda fixa ou da liquidação. As três alternativas não precisam ocorrer juntas.","update-portability-status.use-case.ts:257–300, 621–674, 936–1024");
hop("concluir-painel","Solicitar conclusão",X,O,"POST",api+"custody/operations/status",{
 note:"Ao selecionar Concluir STVM, nós pedimos ao Orquestrador a mudança para 6, Finalizada. Ele avalia os ativos em aberto e as condições do canal.",
 where:"Extranet → Renda Fixa → Concluir STVM e Painel Geral → histórico",
 question:"O protocolo foi finalizado ou apenas aprovado?",
 analysis:"Nós esperamos ver idStatus 6 no histórico, não apenas a mensagem do botão. Na entrada manual, a passagem de 12 para 6 não usa o GiM. No fluxo digital, também acompanhamos mensagens e itens que chegaram atrasados."
},"stvm-fixed-income-operations.component.ts:1312–1333");

phase("fechar","digital","painel","Fechamento digital","No fechamento digital pela tela, nós podemos enviar as mensagens antes de gravar o novo estado. Quando o resultado vem da renda fixa após o Virtual Open, a ordem pode ser inversa.","update-portability-status.use-case.ts:669–674, 778–811, 936–1024");
hop("fechar-verificar","Já existe 0004?",O,"SQL Server","SQL","[dbo].[GetIMercadoDeliveryMessagesByProtocolNumber]",{
 note:"Para evitar repetir a 0004, nós consultamos as mensagens anteriores. Hoje o código procura os dígitos no texto inteiro, o que pode confundir um número de outro campo com o status.",
 where:"Banco do Orquestrador → [dbo].[GetIMercadoDeliveryMessagesByProtocolNumber]",
 question:"A 0004 encontrada está no campo correto?",
 analysis:"Em uma consulta autorizada, nós comparamos MessageType, direção e o campo de status 4.6.1.1.1. A presença de 0004 em outro campo não prova envio. O tipo completo da mensagem pode não coincidir com o nome curto usado no teste."
},"","maybe","16–17");
hop("fechar-fila","Comunicar 0001 e 0004",O,W,"SQS",outbound,{
 note:"Na conclusão pelo painel, nós colocamos 0001 e 0004 na fila antes da gravação. No retorno de renda fixa ainda em 5, podemos gravar 6 antes dos envios.",
 where:"CloudWatch → updatePortabilityStatus ou fixedIncomeModuleResultWorker",
 question:"A gravação ocorreu antes ou depois da fila?",
 analysis:"A função que iniciou a ação explica a sequência. Se já houver status 6, nós acompanhamos INCOMING_FIXED_INCOME_VIRTUAL_OPEN_SESE037_FAILED para saber se a comunicação posterior falhou."
},"set-portability-outgoing-result.use-case.ts:899–1036");
hop("fechar-ack","Tratar ACK se recebido",D,E,"SQS",events,{
 note:"Nós temos um caminho que pode concluir o pedido após uma confirmação técnica, chamada ACK, quando não restam itens aguardando retorno. Não identificamos quem emite esse ACK.",
 where:"CloudWatch → imercado-delivery-worker · imercado.gateway.ack",
 question:"O ACK realmente existiu?",
 analysis:"A evidência é a própria mensagem de confirmação. GATEWAY_ACK_WAITING_FINAL_INTEGRATION_RETURN indica que ainda havia itens em aberto. Sem a mensagem original, não sabemos se este caminho se aplicava."
},"process-imercado-gateway-ack.use-case.ts:201–241","maybe");
hop("fechar-avisar","Comunicar conclusão",O,"Communication","POST","{COMMUNICATION_DOMAIN}/api/send",{
 note:"Quando o cenário prevê um aviso ao cliente, nós usamos o serviço de Comunicação. Esse aviso não substitui o retorno da B3 nem a confirmação do crédito.",
 where:"CloudWatch → applicationEventsWorker ou imercado-delivery-worker · /api/send",
 question:"Faltou a mensagem de conclusão?",
 analysis:"Nós comparamos o horário da conclusão local com a resposta do serviço de avisos. Se só o aviso falhou, isso não é motivo para refazer a transferência."
},"process-sese-025.use-case.ts:204, 748 · complete-portability-outgoing.use-case.ts:87, 213");
};
