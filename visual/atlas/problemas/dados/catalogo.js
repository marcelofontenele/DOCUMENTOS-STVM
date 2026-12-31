"use strict";
const levantamentoInicial=[
 {
  id:"C2",title:"Fila de bloqueio sem consumo observado",severity:"Crítica",product:"Multicategoria",
  apps:["Orquestrador","PosRisk","SQS"],recovery:"Intervenção humana",status:"Em investigação",owner:"Infraestrutura e PosRisk",
  impact:"Sem confirmação do consumidor, não sabemos se a reserva foi aplicada ou liberada.",
  evidence:"Na user-block foram 366 envios, nenhum recebimento ou exclusão observado desde o corte anterior. A amostra por minuto mostrou 232 mensagens visíveis e idade máxima próxima de 167 horas.",
  limit:"Envios e estoque são medidas distintas. Não há prova de saldo bloqueado indevidamente nem de 232 pedidos. O consumidor final ainda precisa ser confirmado.",
  next:"Conferir retenção, consumidores, posição e efeito de cada ordem de bloqueio ou liberação. Cruzar MessageGroupId e indicador de bloqueio com o histórico.",
  retry:"Repetir um bloqueio antigo após o desbloqueio pode inverter a decisão. Verificar o último efeito antes de agir.",
  test:"Simular indisponibilidade do consumidor e retomada com bloqueio e liberação do mesmo pedido.",
  source:"§§1 e 4 · C2, linhas 16 e 67",
  links:[["saida","decisao-block","Fila de reserva na aprovação"],["saida","registro-bloqueio","Reserva na criação","investigação"],["saida","nome-soltar","Liberação após RF","investigação"],["saida","deposito-liberar","Liberação após liquidação","investigação"]]
 },
 {
  id:"C1",title:"Mensagens retidas nas filas de falha",severity:"Crítica",product:"Multicategoria",
  apps:["SQS","Orquestrador","GiM"],recovery:"Intervenção humana",status:"Em investigação",owner:"Infraestrutura e responsáveis pelos consumidores",
  impact:"Uma mensagem de resultado, comando ou conciliação pode ter esgotado tentativas sem concluir o processamento.",
  evidence:"146 mensagens no recorte por minuto: 93 na conciliação B3 Transfer, 27 no gateway, 23 no resultado de RV, 2 no delivery e 1 em application-events. Gateway e application-events passaram de 318 horas de idade máxima.",
  detail:"A fila normal da conciliação apresentou 100 envios, recebimentos e exclusões entre 16:10 e 16:19 de 30/12. Isso não resolve o resíduo na DLQ. A redução de 300 para 23 na DLQ de RV não teve recebimentos ou exclusões observados.",
  limit:"As filas são compartilhadas. As métricas não identificam o sentido dos pedidos, não explicam A21 e não ligam as 23 mensagens aos 23 protocolos com falha de ISIN.",
  next:"Preservar as evidências e identificar por fila a etapa, o último consumo, a retenção, a direção e o efeito por item.",
  retry:"Não fazer redrive em massa. Conferir duplicidade e estado financeiro antes de retomar.",
  test:"Interromper o consumidor depois do efeito externo e verificar o tratamento da reentrega.",
  source:"§4 · C1, linha 65",scope:"Compartilhado",
  links:[["entrada","conciliar-fila","Conciliação de RF"],["saida","nome-fila","Conciliação de RF"],
   ["entrada","gateway-validar","Gateway iMercado"],["saida","responder-fila","Gateway iMercado"],
   ["entrada","rv-fila","Resultado de RV"],["saida","bolsa-resultado","Resultado de RV"],
   ["entrada","receber-fila","Delivery"],["saida","mensagem-fila","Delivery"],
   ["entrada","eventos-fila","Eventos"],["saida","decisao-eventos","Eventos"]]
 },
 {
  id:"M19",title:"Rejeição técnica sem vínculo local",severity:"Média",product:"Não identificado",
  apps:["GiM","B3"],recovery:"A confirmar",status:"Em investigação",owner:"Equipe do GiM",
  impact:"Não foi possível relacionar a rejeição técnica ao pedido que a originou.",
  evidence:"Em 30/12 das 16:13 às 16:14 BRT foram 39 mensagens EBVMF0307. IMERCADO_TECHNICAL_REJECTION_RECEIVED registrou ClOrdID inválido nas primeiras oito posições e hasPortability=false.",
  detail:"Kibana · Toro.iMercado.Gateway, 16:13:00–16:14:59: 39 registros INFO mencionam tsmt.016, sese.037 e ClOrdID. Não encontramos protocolo-base de 20 dígitos no texto. A correlação não está demonstrada.",
  limit:"Não são 39 STVMs comprovadas. O emissor, o sentido e a comunicação original não foram identificados.",
  next:"No Kibana, serviço Toro.iMercado.Gateway, cruzar sessão, ClOrdID, MessageId e horário com o XML original antes de indicar o elo.",
  retry:"Não repetir a instrução sem saber qual operação foi recusada.",
  test:"Validar uma rejeição sem protocolo e outra correlacionada; só a segunda pode afetar uma STVM.",
  source:"§§3 e 4 · M19, linhas 38 e 71",scope:"Não identificado",links:[]
 },
 {
  id:"A21",title:"RV de entrada sem revisão comunicada",severity:"Alta",product:"RV",
  apps:["Renda Variável","Orquestrador","Extranet"],recovery:"Intervenção humana",
  status:"Aguardando validação operacional",owner:"RV e Backoffice",
  impact:"A operação existe no módulo, mas não há confirmação de que a decisão voltou ao Orquestrador.",
  evidence:"De 21/12 às 00:00 a 30/12 às 16:19 BRT, as 161 entradas e 247 saídas chegaram à RV e nasceram no estado 1. Nenhuma entrada apresentou revisão comunicada e resultado recebido; as 247 saídas apresentaram ambos.",
  detail:"Em 29 entradas houve atualização de itens fechados. Doze tiveram recusa, nove pela RV. Das 149 restantes, 101 tiveram ao menos um item com SESE_037_SETTLEMENT_ASSET_MARKED em 5. A 0004 nesse caminho marca a descrição, não comprova saldo. De 16 a 18/12, 32 de 46 entradas tiveram revisão comunicada até o corte. Os grupos têm idades diferentes.",
  limit:"Não são 161 travamentos comprovados. A diferença precede o deploy de 30/12 e não valida o cenário de provento da TOW-3773.",
  next:"Priorizar as 31 do dia 21 entre as 101. Conferir tela, itens disponíveis, rotina alternativa e procedimento do Backoffice. Cruzar StvmRecebida (I/O), reviewOperation e MODULE_RESULT_CURRENT_STATE_LOADED por protocolo.",
  retry:"Não repetir a entrega: a operação já foi criada.",
  test:"Comparar uma entrada com itens abertos e outra só com fechados, desde a tela até o callback.",
  source:"§4 · A21, linhas 44–61",
  links:[
   ["entrada","rv-receber","Criação confirmada"],
   ["entrada","rv-revisao","Revisão sem comunicação observada"],
   ["entrada","rv-retorno","Retorno não observado"],
   ["saida","bolsa-callback","Comparar com as 247 saídas","comparação"]
  ]
 },
 {
  id:"A13",title:"Liquidação informada em pedido encerrado",severity:"Alta",scope:"Ambas",product:"Multicategoria",
  apps:["Orquestrador","GiM"],recovery:"Intervenção humana",status:"Em investigação",owner:"Custódia e Backoffice",
  impact:"Uma 0004 recebida pode contradizer a recusa ou o cancelamento local.",
  evidence:"ASSET_TRANSFERRED_AFTER_PORTABILITY_CLOSED em 14 bases: 11 entradas e 3 saídas. No recorte de saída de 28 a 30/12, os 3 pedidos somam 18 CommonIDs distintos: 8 em estado 7 e 10 em estado 8.",
  limit:"Não somar os períodos. O instante da mensagem não prova o instante do movimento. Este alerta não é a 0004 enviada antecipadamente pela Toro.",
  next:"Comparar por item o histórico de 7/8, a origem do alerta, o XML recebido e o extrato. Descartar reentrega ou comunicação tardia.",
  retry:"Interromper nova instrução até confirmar a posição nos dois lados.",
  test:"Receber uma 0004 antes e depois do encerramento e verificar se há baixa duplicada.",
  source:"§3 · A13, linha 34; Produção de saída, caso F",
  links:[["entrada","receber-fila","Rastrear o delivery","investigação"],["entrada","conciliar-liquidacao","Se o item for RF","investigação"],["saida","recusa-tardio","Alerta em 7 ou 8"],["saida","mensagem-status","Recepção da 0004"]]
 },
 {
  id:"A10",title:"CommonID oficial indisponível no gateway",severity:"Alta",product:"Multicategoria",
  apps:["Orquestrador","GiM"],recovery:"A confirmar",status:"Em investigação",owner:"Mensageria",
  impact:"A revalidação pode impedir a emissão de status mesmo quando a mensagem já entrou na fila.",
  evidence:"69 registros SESE_037_OFFICIAL_COMMON_ID_UNAVAILABLE em 14 bases de saída, de 27/12 22:30 a 30/12 02:36 BRT.",
  limit:"A falha ocorre antes do POST ao GiM. Não é recusa externa nem prova de que as 14 bases estejam na DLQ.",
  next:"Cruzar messageId, identificação provisória, título e CommonID do delivery. Verificar se houve envio posterior com a chave oficial.",
  retry:"Não substituir por um ID de outro lote. Confirmar estado e possíveis envios anteriores.",
  test:"Revalidar a mesma mensagem antes e depois da associação da chave oficial.",
  source:"§3 · A10, linha 35; CloudWatch · gatewayIMercadoWorker; process-gateway-imercado.handler.ts:401–418",
  links:[["saida","responder-post","Antes do POST · revalidação"],["saida","mensagem-chave","Persistência do CommonID","investigação"],["entrada","gateway-validar","Mesmo mecanismo, sem ocorrência atribuída à entrada","comparação"]]
 },
 {
  id:"A15",title:"Ativos de fundos inválidos antes do despacho",severity:"Alta",product:"Fundos",
  apps:["Orquestrador","Funds Core"],recovery:"Intervenção humana",status:"Em investigação",owner:"Cadastro e Fundos",
  impact:"Um fundo pode ser excluído do lote ou impedir todo o envio.",
  evidence:"FUNDS_DISPATCH_INVALID_ASSETS no applicationEventsWorker: 14 bases, todas identificadas como entrada. Em dois exemplos de 30/12, cinco e três itens ficaram sem CNPJ de fundo válido.",
  limit:"Não extrapolar o motivo dos oito itens às 14 bases. Não é a rejeição de cessionária devolvida pelo Funds Core na saída.",
  next:"Comparar failedAssets, CommonID e referência do fundo com as falhas gravadas. Confirmar se restaram itens enviados.",
  retry:"Conferir se o lote válido já foi entregue antes de retomar os itens corrigidos.",
  test:"Separar lote misto de lote integralmente inválido e verificar os status individuais.",
  source:"§3 · A15, linha 36; CloudWatch · applicationEventsWorker; Produção de entrada, casos A e B",
  links:[["entrada","fundos-validar","Validação antes do POST"],["entrada","fundos-falha","Conferir o estado de cada item","investigação"]]
 },
 {
  id:"A5",title:"Conta de destino impede resposta por prazo",severity:"Alta",product:"Multicategoria",
  apps:["Orquestrador","Extranet"],recovery:"Intervenção humana",status:"Em investigação",owner:"Cadastro e Backoffice",
  impact:"A rotina pode selecionar o pedido vencido repetidamente sem conseguir montar a sese.037.",
  evidence:"570 registros de PortabilityAccountResolver em cinco bases de saída na rotina de prazo até 30/12 às 16:00. Há sinais também em aprovação, importação e atualização.",
  limit:"Não somar registros de exceção e de tratamento. O conjunto da rotina não comprova o sentido de cada falha nas outras operações.",
  next:"Confrontar destinationInvestorCode, conta gravada e mensagem de listados. Não confundir CBLC de origem, conta da cessionária e código institucional.",
  retry:"Reenviar sem validar o destino pode repetir a falha ou direcionar a conta incorreta.",
  test:"Verificar recusa por prazo com destino vazio, igual à origem e corrigido pela mensagem.",
  source:"§3 · A5, linha 37; CloudWatch · reconcileExpiringPortabilities; portability-account-resolver.ts:39",
  links:[["saida","prazo-recusar","Falha antes da publicação por prazo"],["saida","convite-salvar","Conta recebida","investigação"],["saida","mensagem-vinculo","Correção em listados","investigação"],["saida","decisao-importar","Importação","investigação"]]
 },
 {
  id:"M10",title:"Lista da B3 diverge dos ativos internos",severity:"Média",scope:"Ambas",product:"Multicategoria",
  apps:["Orquestrador"],recovery:"A confirmar",status:"Em investigação",owner:"Orquestrador",
  impact:"O pedido recebido e o que aparece no painel podem ter composições diferentes.",
  evidence:"5.538 alertas de divergência em 279 bases no delivery. O cruzamento por protocolo-base e transactionLocationTypeCode encontrou 123 entradas e 156 saídas.",
  limit:"Não são 279 pendências finais. Os 1.502 avisos de falta de ativo interno correspondente localizados pela busca ampliada não foram somados.",
  next:"Comparar missingInInternal e extraInInternal com a última página, ativos fechados, itens bloqueados e mensagens posteriores.",
  retry:"Não recriar o ativo só pela divergência. Verificar item, lote e elegibilidade na origem.",
  test:"Comparar entrega paginada incompleta com item realmente ausente depois da última página.",
  source:"§3 · M10, linha 39; CloudWatch · imercado-delivery-worker; process-sese-037.use-case.ts:622–648",
  links:[["entrada","receber-ativo","Comparação após o vínculo"],["saida","mensagem-vinculo","Comparação após o vínculo"]]
 },
 {
  id:"M26",title:"Liquidação sem ativo correspondente",severity:"Média",product:"Multicategoria",
  apps:["Orquestrador"],recovery:"A confirmar",status:"Em investigação",owner:"Custódia",
  impact:"Sem correspondência do CommonID, esse ramo não altera a STVM.",
  evidence:"205 registros SESE_037_SETTLEMENT_ASSET_NOT_FOUND em 33 bases de saída no delivery.",
  limit:"É diferente de M10, que compara listas. O alerta não prova perda de saldo nem que a pendência continuou aberta.",
  next:"Conferir itemCommonId, vínculo anterior e eventual processamento posterior do mesmo item. A baixa de outro ativo não comprova recuperação.",
  retry:"Conferir se a posição já foi movimentada e se o item pertence ao pedido antes de reprocessar.",
  test:"Receber uma 0004 com chave ausente e garantir que outro título não seja liquidado.",
  source:"§3 · M26, linha 39; CloudWatch · imercado-delivery-worker; process-sese-037.use-case.ts:2397",
  links:[["saida","mensagem-status","Tratamento da 0004 recebida"],["saida","mensagem-chave","Conferir identificação","investigação"]]
 },
 {
  id:"M15",title:"Requisição manual não localizada no NoMe",severity:"Média",product:"RF",
  apps:["Orquestrador","B3 Transfer"],recovery:"A confirmar",status:"Em investigação",owner:"Renda Fixa",
  impact:"A consulta não confirma a situação da requisição manual necessária para a decisão.",
  evidence:"2.954 consultas sem requisição em 42 bases até 30/12 às 16:16. A página de entrada já tinha 42 protocolos em uma janela menor.",
  limit:"Consultas repetidas não indicam perda das requisições. Não confundir canal NOME com saída digital pendente da cessionária.",
  next:"Conferir canal, data, conta e operationRequestCode no NoMe. Separar resposta vazia de indisponibilidade.",
  retry:"Verificar a requisição existente antes de lançar ou confirmar uma nova operação.",
  test:"Comparar requisição inexistente, já finalizada e invisível pelos filtros de consulta.",
  source:"§3 · M15, linha 40; Produção de entrada · NoMe manual",
  links:[["entrada","manual-consulta","Conferir requisição manual"],["entrada","importar-gravar","Identificar canal NOME","investigação"]]
 },
 {
  id:"FIX04",title:"Sucesso enviado antes do resultado dos módulos",severity:"Alta",scope:"Ambas",product:"RV e Fundos",
  contexts:[
   {scope:"Entrada",product:"Fundos",apps:["Orquestrador","GiM"]},
   {scope:"Saída",product:"Fundos",apps:["Orquestrador","GiM","Funds Core"]},
   {scope:"Saída",product:"RV",apps:["Orquestrador","GiM","Renda Variável"]}
  ],
  apps:["Orquestrador","GiM","Renda Variável","Funds Core"],status:"Divergência comprovada",recovery:"Intervenção humana",owner:"STVM e Custódia",
  impact:"Uma 0004 enviada à B3 informa sucesso antes de nós sabermos o desfecho do ativo.",
  evidence:"Entrada em 30/12: dois envios antes da validação de oito itens de fundos. Saída em 28/12: FIX às 09:43:52, REJECTED às 09:43:57. Em listados, envio em 29/12 às 09:08:17 e revisão em 30/12 às 14:56:02.",
  detail:"Sem RF a despachar, a aprovação operacional iMercado pode publicar sucesso antes dos eventos de RV e fundos. Na saída de RF do caso C, o envio de sucesso veio após FINALIZADA. Lista externa RCVM 210, aba 65 A8:B8: 0004 indica transferência concluída com sucesso.",
  limit:"Há prova da ordem dos envios, não de aceitação definitiva ou prejuízo. A13 é o sentido inverso da mensagem.",
  next:"Confrontar FIFO, FIX e resultado por CommonID. Verificar extrato e status externo antes de concluir.",
  retry:"Uma segunda 0004 pode duplicar a comunicação ou encontrar uma guarda de emissão anterior.",
  test:"Recusar o fundo após aprovação e verificar se o sucesso foi informado antes do resultado.",
  source:"Atlas · Produção de entrada e saída, casos A e B; approve-backoffice.use-case.ts:298–329",
  links:[["entrada","aprovar-sucesso","Publicação da 0004"],["entrada","gateway-fix","Envio FIX"],["saida","fecho-cedo","Publicação da 0004"],["saida","responder-sucesso","Envio FIX"]]
 },
 {
  id:"RV01",title:"Revisão de RV informa transferência por contingência",severity:"Alta",product:"RV",
  apps:["Renda Variável","Orquestrador"],status:"Aguardando validação operacional",recovery:"Intervenção humana",owner:"RV e Custódia",
  impact:"Completed e TRANSFERRED no módulo não demonstram por si a liquidação externa.",
  evidence:"A revisão força Completed e mapeia aprovação para TRANSFERRED. No caso B da saída, revisão e retorno ocorreram em 30/12 às 14:56:02.",
  limit:"A ausência de sese.025 no recorte não prova ausência de transferência. Não atribuir este resultado às 161 entradas de A21.",
  next:"Solicitar a instrução externa e conciliar com a confirmação da Depositária e o lançamento financeiro.",
  retry:"Não comandar nova transferência apenas pela falta de retorno técnico.",
  test:"Confrontar aprovação sem confirmação externa e confirmação de liquidação do mesmo item.",
  source:"Atlas · Saída B; review-operation.use-case.ts:70–101, 133–136",
  links:[["saida","bolsa-revisar","Conclusão na revisão"],["saida","bolsa-callback","Resultado informado"],["saida","deposito-confirmar","Confirmação independente","investigação"]]
 },
 {
  id:"RV02",title:"ISIN e diagnóstico do resultado de RV",severity:"Alta",product:"RV",
  apps:["Orquestrador","Renda Variável"],status:"Em monitoramento",recovery:"A confirmar",owner:"RV e Cadastro",
  impact:"Um item sem identificação adequada pode impedir a consolidação do resultado.",
  evidence:"O relatório cita 23 protocolos com erro de ISIN em 18/12. Após o corte anterior não observou falha no processamento do retorno de RV. O último retorno de entrada observado foi em 18/12 às 19:40.",
  limit:"Sem prova de execução do cenário de provento de entrada da TOW-3773. Não inferir recuperação pela queda da DLQ nem atribuir os 23 protocolos a uma direção.",
  next:"Conferir diagnosticEventId, CommonIDs e estado do lote. Provento não exige ISIN próprio; não aplicar essa exceção a ações.",
  retry:"Resolver só o diagnóstico do mesmo conjunto de itens, sem apagar erro posterior.",
  test:"Comparar provento sem ISIN, ação sem ISIN e reentrega após correção.",
  source:"Relatório §§4 e 6 · TOW-3773; versão 2.38.0, tag em 30/12 às 09:27",scope:"Não identificado",
  links:[["entrada","rv-diagnostico","Diagnóstico de entrada","investigação"],["saida","bolsa-diag","Diagnóstico de saída","investigação"]]
 },
 {
  id:"FUN01",title:"Fundo criado com rejeição da cessionária",severity:"Alta",product:"Fundos",
  apps:["Funds Core","Orquestrador"],status:"Aguardando validação operacional",recovery:"Intervenção humana",owner:"Fundos e Cadastro",
  impact:"Contar o registro criado como transferência concluída oculta a recusa.",
  evidence:"Em 28/12 às 09:43:55 o Funds Core não encontrou a cessionária. Às 09:43:57, HTTP 207 com uma criação e zero falhas de criação, mas callback REJECTED para o item da 0004.",
  limit:"Caso A da saída, também descrito em FIX04. Não somar como outra STVM nem confundir com a falha pré-envio de A15.",
  next:"Conferir cadastro da cessionária e cruzar orqId e CommonID com a rejeição recebida.",
  retry:"Verificar reserva da notificação e o item existente antes de repetir a criação.",
  test:"Criar com cessionária ausente e conferir a distinção entre criação e resultado.",
  source:"Atlas · Saída A; create-group.orchestrator.useCase.ts:158–168",
  links:[["saida","cotas-criar","Registro recusado"],["saida","cotas-resposta","HTTP 207"],["saida","notificar-post","Callback REJECTED"]]
 },
 {
  id:"SAL01",title:"Risco entre a gravação e o efeito financeiro",severity:"Alta",scope:"Ambas",product:"RV",
  apps:["Orquestrador","Virtual Finance"],status:"Em investigação",recovery:"A confirmar",owner:"Custódia e Virtual Finance",
  impact:"Uma falha intermediária pode deixar o estado gravado sem crédito ou débito confirmado.",
  evidence:"Risco de código, sem incidente financeiro comprovado. Na sese.025 o registro de liquidação antecede a tentativa de aplicar o efeito no saldo.",
  limit:"O estado 6 não é extrato. Não há prova de saldo incorreto nesses casos.",
  next:"Comparar o resultado da procedure, direção RECE ou DELI, retorno de createEntry e posição.",
  retry:"Uma repetição sem verificar o efeito financeiro pode duplicar o lançamento.",
  test:"Simular falha entre a procedure e o Virtual Finance e reentregar a mesma confirmação.",
  source:"Atlas · process-sese-025.use-case.ts:158–204, 617–638",
  links:[["entrada","depositaria-credito","Crédito","investigação"],["saida","deposito-sql","Gravação anterior ao débito","investigação"],["saida","deposito-debito","Débito definitivo","investigação"]]
 },
 {
  id:"API01",title:"Abertura de saída no limite da Lambda",severity:"A confirmar",product:"Multicategoria",
  apps:["Orquestrador","Lambda"],status:"Em investigação",recovery:"A confirmar",owner:"Orquestrador",
  impact:"A criação pode não devolver o protocolo ao canal dentro da janela.",
  evidence:"16 Errors em startPortabilityOutgoing. Entre 23/12 15:47 e 29/12 09:17, 16 REPORT com duração de pelo menos 29,99 segundos.",
  limit:"Contagens iguais não demonstram as mesmas execuções. Não há 16 perdas de pedido comprovadas.",
  next:"Cruzar requestId com POST_START_TRANSACTION, persistência e resposta. Identificar a etapa que consumiu o orçamento.",
  retry:"Procurar protocolo externo e gravação local antes de tentar criar novamente.",
  test:"Atrasar a resposta após a criação externa e conferir se a repetição duplica o pedido.",
  source:"Relatório §1 · Lambdas, linha 17",
  links:[["saida","pedido-api","startPortabilityOutgoing"],["saida","pedido-retorno","Retorno externo","investigação"],["saida","registro-gravar","Persistência","investigação"]]
 },
 {
  id:"API02",title:"Tempo esgotado na decisão do investidor",severity:"A confirmar",product:"Multicategoria",
  apps:["Orquestrador","B3i"],status:"Em investigação",recovery:"A confirmar",owner:"Integração B3i",
  impact:"A resposta da B3i pode não estar disponível quando o cliente tenta decidir.",
  evidence:"O relatório registra 24 timeouts de 20 segundos na autorização e um na rejeição.",
  limit:"Timeout não significa rejeição pela B3 nem expiração das quatro horas. São registros, não clientes distintos.",
  next:"Comparar APPROVE e REJECT, estado externo e persistência local. Conferir mensagem oficial posterior.",
  retry:"Evitar nova decisão antes de conferir se a anterior já foi aceita.",
  test:"Simular resposta perdida após autorização aceita e tratar nova tentativa.",
  source:"Relatório §1 · B3i, linha 14",links:[["saida","cliente-enviar","Resposta de autorização"],["saida","cliente-persistir","Estado local","investigação"]]
 },
 {
  id:"RF01",title:"Redirecionamentos e falhas de OAuth na B3 Transfer",severity:"A confirmar",scope:"Compartilhado",product:"RF",
  apps:["B3 Transfer","Orquestrador"],status:"Em investigação",recovery:"A confirmar",owner:"Integração B3 Transfer",
  impact:"Falha de acesso pode interromper consultas e lançamentos antes de qualquer decisão da contraparte.",
  evidence:"Em 24/12 das 13:15 às 13:42, 534 registros de excesso de redirecionamentos. Foram 7.252 linhas de erro de OAuth até 29/12 às 08:16.",
  limit:"O crescimento da DLQ no mesmo intervalo não vincula cada mensagem ao erro nem identifica o sentido.",
  next:"Separar obtenção de token, consulta de operações e chamada transacional. Procurar reconciliação adiada e próxima execução.",
  retry:"Antes de repetir uma solicitação, confirmar se ela já existe no NoMe.",
  test:"Simular falha de OAuth e verificar que a indisponibilidade não vira recusa.",
  source:"Relatório §4 · B3 Transfer, linha 71",links:[["entrada","trava-oauth","Autenticação na consulta"],["saida","balcao-oauth","Autenticação na integração"]]
 },
 {
  id:"BD01",title:"Falha ao cancelar requisição de banco",severity:"A confirmar",scope:"Não identificado",product:"Não identificado",
  apps:["SQL Server"],status:"Em investigação",recovery:"A confirmar",owner:"Infraestrutura e DBA",
  impact:"O cancelamento técnico da consulta pode falhar; isso não é um cancelamento de STVM.",
  evidence:"Sete falhas em duas funções entre 19:22 e 19:25 de 29/12.",
  limit:"Sem evidência de indisponibilidade geral, operação financeira perdida ou elo específico.",
  next:"Isolar as funções, execuções, tempo de conexão e retorno SQL antes de associar um pedido.",
  retry:"Confirmar se houve escrita antes de repetir a ação.",
  test:"Simular timeout e distinguir a falha original do erro ao cancelar a requisição.",
  source:"Relatório §1 · Banco, linha 15",links:[]
 }
];

// Acrescente revisões por ID ao fim da lista. Nunca sobrescreva a evidência do corte anterior.
const revisoes=[
 {id:"M19",date:"2026-12-31",source:"Kibana · Toro.iMercado.Gateway · 30/12 16:13:00–16:14:59 BRT",
  evidence:"A conferência encontrou 39 registros INFO com EBVMF0307, tsmt.016, sese.037 e ClOrdID, sem protocolo-base no texto. Mantido sem vínculo."},
 {id:"A5",date:"2026-12-31",source:"CloudWatch PRD · rotina de prazo",evidence:"Nas cinco bases de PortabilityAccountResolver, a direção identificada foi STVM_ORIGEM."},
 {id:"A10",date:"2026-12-31",source:"CloudWatch PRD · gatewayIMercadoWorker",evidence:"As 14 bases sem identificador oficial foram identificadas como saída."},
 {id:"A15",date:"2026-12-31",source:"CloudWatch PRD · applicationEventsWorker",evidence:"As 14 bases com despacho inválido foram identificadas como entrada."},
 {id:"M10",date:"2026-12-31",source:"CloudWatch PRD · delivery",evidence:"A direção foi identificada nas 279 bases de divergência: 123 entradas e 156 saídas."},
 {id:"M26",date:"2026-12-31",source:"CloudWatch PRD · delivery",evidence:"As 33 bases sem correspondência do item foram identificadas como saída."}
];
