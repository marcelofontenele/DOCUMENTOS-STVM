# Projeto: Atlas de Custódia STVM — Jornada de Saída

## 1. Contexto e objetivo

Implementamos a STVM em produção e estamos enfrentando uma quantidade significativa
de bugs, dificuldades na conclusão das portabilidades e regressões a cada tentativa
de correção.

Percebemos que não temos uma visão suficientemente clara e consolidada de tudo
o que está implementado, das dependências entre aplicações, das regras oficiais
da B3, dos caminhos alternativos e dos impactos que uma alteração pode provocar.

Para resolver esse problema, começamos a construir uma ferramenta local chamada
Atlas de Custódia STVM.

Essa ferramenta já possui o mapeamento da STVM de entrada, com diagramas
interativos, comunicações entre aplicações, endpoints, filas SQS, regras de
negócio, documentação oficial da B3, divergências de implementação, investigação
de falhas e evidências reais dos logs de produção.

Agora precisamos implementar a mesma estrutura para a STVM de SAÍDA.

Nosso objetivo não é simplesmente documentar o código.

Queremos construir uma ferramenta de engenharia, aprendizado, investigação e
prevenção de regressões que permita a qualquer integrante do time responder:

1. O que deveria acontecer segundo a B3?
2. O que nós efetivamente implementamos?
3. O que está acontecendo em produção?
4. Onde o fluxo pode falhar?
5. Por que determinadas STVMs são concluídas e outras ficam travadas?
6. Qual aplicação é responsável pela próxima ação?
7. Quais são os impactos de alterar determinada regra?
8. Como identificar uma divergência antes de implantar uma correção?
9. Como comprovar que uma transferência foi efetivamente concluída?
10. Quais situações são esperas legítimas e quais representam bugs?

Quero uma investigação profunda, criteriosa e baseada em evidências.

Não economize esforço computacional em detrimento da qualidade.

A prioridade absoluta é a VERDADE.


# 2. Ambiente e repositórios

O workspace contém os seguintes projetos:

- C:\Repositorio\STVM Fluxo
- C:\Repositorio\ExtranetClient
- C:\Repositorio\Toro.Funds.Core
- C:\Repositorio\Toro.STVM.Orquestrador
- C:\Repositorio\Toro.STVM.RendaVariavel
- C:\Repositorio\Toro.StvmIntegration
- C:\Repositorio\Toro.iMercado.Gateway

O último pode estar disponível localmente mesmo que não esteja incluído
explicitamente no workspace.

Verifique também a existência de outros repositórios locais relevantes para
a investigação, como PosRisk, Virtual Finance, serviços de cadastro, integração
com a B3 e demais dependências identificadas durante o mapeamento.

Não presuma que uma aplicação é responsável por determinada funcionalidade
apenas pelo nome.

Confirme no código.

Leia e respeite os AGENTS.md, as rules e as skills aplicáveis de cada
repositório.

Responda sempre em português brasileiro.

A tarefa consiste em investigar e implementar a documentação visual no
repositório STVM Fluxo.

NÃO altere o código-fonte das aplicações de negócio.

NÃO corrija bugs encontrados no Orquestrador, GiM, Extranet, Funds Core,
Renda Variável ou StvmIntegration.

Os problemas encontrados devem ser documentados no Atlas, com suas evidências,
para que sejam tratados posteriormente em tarefas específicas.

Não execute deploys, alterações em banco, chamadas de negócio, publicação em
filas, reprocessamentos ou modificações nos ambientes.

As consultas de logs devem ser somente leitura.

Autorizo consultas de leitura à AWS CloudWatch e ao Kibana para esta investigação,
utilizando os mecanismos de autenticação já configurados na estação.

Não acesse diretamente APIs transacionais da B3.


# 3. Estrutura existente do Atlas

O Atlas está localizado em:

C:\Repositorio\STVM Fluxo\visual\atlas

Antes de iniciar qualquer implementação:

1. Leia o README.md do Atlas.
2. Analise todos os HTMLs da jornada de entrada.
3. Analise os arquivos CSS.
4. Analise os scripts JavaScript.
5. Analise a estrutura de dados existente.
6. Entenda os relacionamentos entre as comunicações.
7. Entenda o funcionamento do diagrama interativo.
8. Entenda o mecanismo de carregamento sob demanda.
9. Entenda como as evidências de produção são relacionadas aos diagramas.
10. Entenda como funcionam os links entre as páginas.
11. Execute as validações existentes para obter uma referência inicial.
12. Verifique o estado do Git e preserve alterações preexistentes,
    inclusive arquivos não rastreados.

A estrutura atual é aproximadamente:

visual/
├── entrada.html
├── index.html
├── painel.html
└── atlas/
    ├── index.html
    ├── README.md
    ├── validar.cjs
    ├── css/
    │   ├── base.css
    │   ├── atlas.css
    │   └── mapa.css
    ├── js/
    │   ├── navegacao.js
    │   ├── comum.js
    │   ├── cartoes.js
    │   ├── filtros.js
    │   ├── capitulos.js
    │   ├── diagrama.js
    │   ├── fluxo.js
    │   ├── mapa.js
    │   ├── tela.js
    │   ├── lista.js
    │   └── guia.js
    ├── entrada/
    │   ├── index.html
    │   ├── fluxo.html
    │   ├── producao.html
    │   ├── diagnostico.html
    │   ├── b3.html
    │   ├── guia.html
    │   └── dados/
    │       ├── contratos.js
    │       ├── topicos.js
    │       ├── relacoes.js
    │       ├── referencias.js
    │       └── demais capítulos
    └── saida/
        └── index.html

Considere a estrutura efetivamente encontrada no disco como referência.

O Atlas de entrada possui, no último levantamento:

- 172 comunicações individuais.
- 27 fases.
- 170 relações explícitas.
- 24 tópicos de diagnóstico.
- 8 capítulos de comunicação.

Esses números são uma referência de profundidade, não uma meta artificial.

A saída pode possuir mais ou menos comunicações, dependendo do que estiver
efetivamente implementado.

Não invente etapas para atingir uma quantidade específica.


# 4. Regra de preservação — MUITO IMPORTANTE

O conteúdo da STVM de entrada já foi construído, investigado, revisado e
validado em sessões anteriores.

NÃO PERCA informações existentes.

NÃO substitua a jornada de entrada pela saída.

NÃO misture dados das duas jornadas.

NÃO remova páginas, funcionalidades, evidências, filtros ou referências que
já estejam funcionando.

Antes de refatorar qualquer componente compartilhado, registre uma referência
dos dados e funcionalidades atuais.

Compare o resultado antes e depois da implementação.

Reaproveite componentes visuais, scripts genéricos e estilos sempre que possível.

Se os scripts atuais estiverem acoplados à entrada, faça uma refatoração
mínima e segura para suportar múltiplas jornadas.

Não copie toda a implementação JavaScript da entrada para criar uma segunda
aplicação independente.

A arquitetura desejada é:

- Componentes visuais compartilhados.
- Motor de diagrama compartilhado.
- Motor de pesquisa compartilhado.
- Navegação compartilhada.
- Regras e informações específicas por jornada.
- Contratos e evidências específicos por jornada.
- Relacionamentos específicos por jornada.
- Identificadores únicos e estáveis por comunicação.
- Fonte única dos dados de cada comunicação.

A área de saída deve possuir suas próprias páginas:

saida/
├── index.html
├── fluxo.html
├── producao.html
├── diagnostico.html
├── b3.html
├── guia.html
└── dados/
    ├── contratos.js
    ├── topicos.js
    ├── relacoes.js
    ├── referencias.js
    └── capítulos necessários

Pode adaptar a organização conforme a necessidade, desde que preserve a
separação de responsabilidades.

O Atlas precisa continuar funcionando localmente, ao abrir o HTML diretamente
no navegador utilizando file://.

Não exigir servidor, instalação, npm start, banco, acesso à internet ou
dependências externas para a utilização normal da ferramenta.

Não utilizar CDN.

Não expor credenciais da AWS ou do Kibana no navegador.


# 5. Fontes de verdade e hierarquia de evidências

Utilize a seguinte metodologia de investigação.

## 5.1. Documentação oficial da B3

A documentação oficial da B3 é a fonte de verdade para determinar o
comportamento esperado das integrações e obrigações externas.

Ela está disponível principalmente em:

C:\Repositorio\Toro.STVM.Orquestrador\docs\fontes-oficiais-md
C:\Repositorio\Toro.STVM.Orquestrador\docs\fontes-oficiais

Comece pelo README.md do catálogo de fontes oficiais.

Utilize as rules e skills relacionadas à documentação B3.

Investigue, conforme aplicável:

- Resolução CVM 210 e materiais oficiais disponíveis.
- Roteiro de certificação.
- Catálogo iMercado STVM e OTA.
- Variante RCVM 210.
- Variante STVM Balcão.
- ExternalCodeLists.
- Manuais de mensageria.
- Documentos da B3i.
- Solicitação de portabilidade.
- Autorização e rejeição.
- Cancelamento.
- Consulta de status.
- Mensagens ISO 20022.
- Mensagens suplementares SUPL.
- XSDs.
- Swagger e contratos REST.
- Depositária.
- FIX.
- NoMe.
- B3 Transfer.
- IMBW.
- Documentação de ativos listados.
- Documentação de ativos de balcão.
- Fundos registrados e não registrados.
- Comunicados oficiais.
- Regras de prazo e dias úteis.
- Demais documentos relacionados à jornada de saída.

Não presuma que a versão com maior número é necessariamente a aplicável.

Confirme o produto, canal, versão, papel da instituição e contexto da regra.

Leia as páginas completas, notas, exceções e condições.

Quando a conclusão depender de uma tabela, célula, imagem ou diagrama,
confira o PDF ou Excel original, não somente sua transcrição Markdown.

Não misture regras exclusivas de OTA com STVM.

Não transforme exemplos de payload em obrigações normativas.

Não trate um campo permitido pelo XSD como autorização automática para uma
operação de negócio.

Para cada regra oficial registrada no Atlas, informe:

- Nome do documento.
- Versão.
- Página física do PDF, aba e célula do Excel ou caminho do campo no contrato.
- Aplicabilidade da regra.
- Link para a fonte, quando disponível.

Se duas fontes oficiais apresentarem interpretações conflitantes, registre
a divergência documental e mantenha a situação como A CONFIRMAR.

Não escolha arbitrariamente uma versão apenas para validar o comportamento
do código.


## 5.2. Código-fonte

O código-fonte é a fonte de verdade sobre o que nós implementamos.

Utilize prioritariamente as referências locais atualizadas de origin/master
de cada repositório, identificando os commits analisados.

Confira:

- Branch atual.
- HEAD.
- origin/master.
- Diferenças entre a branch atual e a master.
- Alterações ainda não incorporadas.
- Versões efetivamente implantadas, quando houver evidência disponível.

Não considere o checkout da máquina como automaticamente equivalente à
produção.

Não considere o merge na master como comprovação de deploy.

Não altere branches ou arquivos das aplicações para realizar a investigação.
Utilize git show, git diff, git grep e leituras locais.

Se for necessária atualização remota dos repositórios, solicite autorização
antes do acesso à rede destinado ao Git.

Utilize a skill stvm-delta antes de revisar os fluxos entre aplicações.

Consulte o repositório STVM Fluxo:

- FLUXO.md
- fluxo/*.md
- fluxo/estado-mapeamento.json

Respeite o índice e as regras de manutenção existentes.

O mapa é um ponto de partida, não uma prova de comportamento.

Se o código desmentir uma integração documentada, corrija o mapa conforme
as instruções de manutenção do workspace.

Analise o código desde o ponto de entrada até seus efeitos finais:

- Controllers.
- Handlers.
- Lambdas.
- Middlewares.
- Autorizadores.
- Use cases.
- Services.
- Builders.
- Mappers.
- Repositories.
- Proxies.
- DTOs.
- Enums.
- Workers.
- Filas e tópicos.
- Infraestrutura Serverless.
- Configurações de produção.
- Feature flags.
- Procedures.
- Tabelas.
- Migrations.
- Eventos.
- Tratamentos de exceção.
- Retornos antecipados.
- Retentativas.
- Idempotência.
- Testes existentes.

Não se limite a identificar que um método existe.

Confirme quem o chama, em quais condições, com quais parâmetros, o que
realmente executa e quais efeitos podem ocorrer.

Uma função existente pode estar desativada, inacessível ou nunca ser chamada
na jornada analisada.


## 5.3. Logs de produção

Os logs são a fonte de verdade sobre o que efetivamente observamos acontecer
em produção, dentro das limitações de cobertura de cada sistema.

Utilize as skills:

- aws-sso-login
- aws-log
- kibana-logs
- stvm-seguir, ao investigar protocolos específicos

Utilize relatorio-producao se o procedimento for aplicável ao levantamento,
sem transformar esta tarefa exclusivamente em um relatório de saúde.

Consulte os ambientes de produção em modo somente leitura.

Fontes relevantes:

- CloudWatch do Orquestrador.
- CloudWatch dos webhooks B3i.
- CloudWatch de Renda Variável.
- CloudWatch do StvmIntegration, quando aplicável.
- Logs disponíveis do Funds Core.
- Kibana do Toro.iMercado.Gateway.
- Logs de integração e comunicação com a B3.
- Logs de Virtual Finance e PosRisk, quando necessários e disponíveis.
- Métricas SQS e Lambda, quando ajudarem na investigação.

Comece por um período recente e representativo, considerando a data atual,
a implantação da versão analisada e os dias úteis.

Amplie o período quando necessário para acompanhar a evolução dos mesmos
protocolos, distinguindo versões diferentes da aplicação.

Não misture ocorrências anteriores ao deploy com comportamento da nova versão
sem identificar essa diferença.

Utilize protocolos reais para reconstruir jornadas, mas não exponha dados
pessoais ou identificadores de clientes no HTML.

Procure situações de:

- Sucesso.
- Aprovação.
- Recusa.
- Cancelamento.
- Processamento parcial.
- Processamento total.
- Atraso.
- Retentativa.
- Indisponibilidade.
- Erro terminal.
- Mensagem sem ativo correspondente.
- Mensagem sem protocolo correspondente.
- Divergência de status.
- Falha de integração.
- Transferência posterior ao encerramento.
- Duplicidade.
- Inversão da ordem de eventos.
- Ausência de retorno esperado.
- Prazo vencido.
- STVM sem avanço.
- STVM que recuperou o processamento posteriormente.

Não registre um protocolo como travado apenas porque houve um WARN, ERROR
ou determinado período sem retorno.

Confirme:

- Último evento observado.
- Próxima etapa esperada.
- Prazo aplicável.
- Tentativas posteriores.
- Possibilidade de recuperação automática.
- Condições impeditivas.
- Evidência de erro definitivo.
- Possibilidade de atraso legítimo.

Não confunda quantidade de eventos com quantidade de STVMs.

Cruze os registros por:

- protocolNumber.
- CommonID.
- correlationId.
- messageId.
- HeaderId.
- ClOrdID.
- requestedTransactionId.
- operationRequestCode.
- Identificadores dos módulos.
- Identificadores de operações e ativos.

Confirme o significado e o escopo de cada identificador antes de utilizá-lo
para correlação.

Diferencie:

1. Tentativa de envio.
2. Publicação em fila.
3. Consumo da mensagem.
4. Retorno HTTP.
5. Aceitação pela sessão FIX local.
6. Recebimento pela B3.
7. Aceite de negócio pela B3.
8. Efetivação da transferência.
9. Movimentação efetiva do saldo.
10. Conclusão interna da STVM.

Esses eventos são diferentes e não devem ser tratados como equivalentes.

Se uma fonte não estiver acessível, informe a limitação e prossiga com as
demais evidências independentes.

Falha de consulta não significa ausência de registros.

Não solicite que credenciais ou cookies sejam colados no chat. Se uma sessão
estiver expirada, informe a necessidade de renovação pelo mecanismo seguro
disponível na estação.


## 5.4. Documentação de domínio

Existe documentação interna em docs/ai/dominio e em outras pastas dos projetos.

Consulte-a SOMENTE quando realmente necessário.

Não aceite uma regra como verdadeira apenas porque está registrada em domínio,
em um comentário de código, em um teste ou em uma análise anterior.

Toda regra externa deve ser confrontada com a documentação oficial da B3.

Diferencie:

- Exigência oficial da B3.
- Exigência regulatória comprovada.
- Decisão interna da Toro.
- Comportamento observado no código.
- Comportamento observado em produção.
- Hipótese.
- Lacuna de evidência.

Uma decisão interna pode complementar a documentação da B3 desde que não
contrarie uma obrigação aplicável.

Se uma decisão interna contrariar uma exigência oficial, registre a divergência.
Não a trate como exceção válida sem evidência oficial.

A ausência de uma regra interna na documentação da B3 também não significa
automaticamente que essa regra esteja errada.

Não realize curadoria ou alteração dos documentos de domínio nesta tarefa.
O objetivo é construir o Atlas.


# 6. Escopo funcional — STVM de saída

O escopo desta implementação é exclusivamente a STVM de SAÍDA.

Na saída, a Toro é a instituição de origem, isto é, a instituição que possui
os ativos que serão transferidos para outra corretora.

Não confunda:

- O sentido da transferência.
- A instituição em que a solicitação foi iniciada.
- O canal de solicitação.
- O produto.
- O status da portabilidade.
- O status de um ativo.
- O status da comunicação.
- O status da operação na B3.

Investigue separadamente os seguintes caminhos, confirmando quais realmente
existem e estão implementados.

## Jornada A — Saída iniciada na Toro

O investidor possui ativos na Toro e solicita a transferência pelo aplicativo
ou canal digital da própria Toro para outra instituição.

Investigue:

- Como o investidor inicia o pedido.
- Quais serviços são chamados para consultar a custódia.
- Como consultamos a posição disponível.
- Como consultamos restrições.
- Como consultamos corretoras.
- Como consultamos proventos.
- Como identificamos produtos elegíveis.
- Como validamos quantidades e saldos.
- Como tratamos ativos bloqueados.
- Como tratamos ativos sujeitos a restrições específicas.
- Como obtemos os dados da instituição de destino.
- Como validamos conta, documento, CBLC, Sincad e contas CETIP.
- Como geramos a autorização.
- Como enviamos a solicitação à B3.
- Como recebemos o protocolo.
- Como persistimos o pedido.
- Como recebemos as mensagens posteriores do iMercado.
- Como vinculamos o CommonID oficial.
- Como ocorre a análise operacional.
- Como os produtos são transferidos.
- Como comunicamos o resultado à B3.
- Como encerramos a solicitação.
- Como liberamos ou efetivamos a custódia.

Rota inicial candidata:

POST /stvm/orquestrador/api/v1/custody/portability/outgoing

Confirme a rota, o autorizador, os parâmetros, os consumidores e a sequência
real no código.

Não considere o aplicativo ou Hub como comprovado se seu código não estiver
disponível. Nesse caso, informe o limite do conhecimento e apresente o contrato
que o backend disponibiliza.


## Jornada B — Saída iniciada na instituição de destino

O investidor possui ativos na Toro, mas inicia o pedido na corretora que
receberá os ativos.

Investigue:

- Comunicação da outra instituição com a B3.
- Solicitação de autorização ao investidor na Toro.
- Webhooks recebidos.
- Autenticação da B3.
- Criação da STVM no Orquestrador.
- Identificação do investidor.
- Comunicação com o aplicativo.
- Aprovação ou rejeição pelo investidor.
- Prazo da autorização.
- Resposta da Toro à B3i.
- Retorno parcial ou total de erros.
- Solicitação expirada.
- Solicitação não autorizada.
- Reentrega do webhook.
- Autorização duplicada.
- Ativos solicitados pela B3 sem correspondência na posição da Toro.
- Conta de destino ausente ou divergente.
- Continuidade após a autorização.
- Recebimento da mensageria oficial.

Rotas candidatas a conferir:

POST /webhook/api/v1/token
POST /webhook/api/request-authorizations/v2/investors
PATCH /api/v1/request/{protocolNumber}/approve-portability-authorization
PATCH /api/v1/request/{protocolNumber}/reject-portability-authorization
POST /response-authorizations/v2/tokens

Essas rotas são pontos iniciais de investigação, não uma sequência assumida
como correta.


## Jornada C — Saída iniciada pela Área do Investidor da B3

Investigue os cenários correspondentes à solicitação iniciada diretamente
pela B3.

Separe os tipos de transação de listados e balcão, conforme a documentação
oficial aplicável.

Confirme no código os significados e os usos de:

- transactionTypeCode 1.
- transactionTypeCode 2.
- transactionTypeCode 3.
- transactionTypeCode 4.
- transactionLocationTypeCode.
- STVM_ORIGEM.
- STVM_DESTINO.
- TransferType.
- IntegrationChannel.

Não presuma que o mesmo código numérico tenha o mesmo significado em APIs,
mensageria e banco de dados.

Não confunda uma solicitação de balcão iniciada pela Área do Investidor
com uma solicitação iniciada pela instituição de destino.


## Jornada D — Outros canais e caminhos alternativos

Investigue se existem:

- Saídas manuais.
- Processamentos legados.
- Saídas criadas diretamente pela mensageria.
- Solicitações recebidas fora de ordem.
- Fluxos iniciados pelo backoffice.
- Importações.
- Regularizações.
- Integrações com NoMe fora do processo digital.
- Fluxos habilitados somente por feature flags.

Não invente uma jornada por simetria com a entrada.

Se o caminho não existir, estiver desabilitado ou for exclusivo da entrada,
registre isso explicitamente quando for relevante.


# 7. Investigações obrigatórias por produto

## 7.1. Renda variável e ativos listados

Mapeie, conforme implementação:

- Ações.
- ETFs.
- BDRs.
- Fundos imobiliários.
- Opções.
- Proventos.
- Ativos estruturados.
- Demais categorias identificadas.

Investigue:

- Consulta ao PosRisk.
- Consulta ao Virtual Finance.
- Saldo disponível.
- Quantidade disponível.
- Bloqueio de custódia.
- Ativos sem ISIN.
- Proventos não provisionados.
- Proventos sem ativo principal.
- Ativos não encontrados na posição.
- Ativos recusados por um módulo.
- Aprovação ou recusa parcial.
- Análise de Risco.
- Análise da Custódia.
- Criação da operação no módulo de RV.
- Comunicação via SQS.
- Revisão pelo Extranet.
- Retorno de resultado ao Orquestrador.
- Eventos de aprovação.
- Resultado TRANSFERRED, REJECTED, FAILED e APPROVED.
- Diagnóstico de erros de resultado de RV.
- diagnosticEventId.
- Controle de duplicidade de instrução.
- Procedures de diagnóstico e recuperação.
- Mensagens sese.023, sese.024 e sese.025.
- Papel da Depositária.
- Liquidação.
- Débito definitivo.
- Desbloqueio de ativos.
- Encerramento do protocolo.

Investigue especificamente a diferença entre:

- Aprovado pelo módulo.
- TRANSFERRED pelo módulo.
- Instrução enviada à B3.
- Instrução aceita.
- Liquidação confirmada pela B3.
- Saldo debitado no Virtual Finance.
- Ativo transferido no banco.
- STVM finalizada.

Não considere esses eventos equivalentes.


## 7.2. Renda fixa

Mapeie toda a jornada da renda fixa de saída.

Investigue:

- Renda fixa listada.
- Renda fixa de balcão.
- CDB.
- Debêntures.
- LCI/LCA.
- COE.
- Outros títulos identificados no código.
- Ativos bloqueados.
- Restrições relacionadas ao FGC, quando aplicável.
- Lotes.
- Quantidade.
- Valor financeiro.
- PU da aquisição.
- PU da posição.
- PU atual.
- Taxas.
- Indexadores.
- Data de aquisição.
- Data da operação.
- Data de vencimento.
- Titularidade.
- Conta da instituição de origem.
- Conta da instituição adquirente.
- Conta CETIP.
- Sincad.
- Dados recebidos na sese.037.
- Dados obtidos no cadastro de corretoras.
- Dados obtidos no catálogo de renda fixa.
- Dados obtidos no e-Watcher.
- Fonte prioritária de cada informação.

Investigue particularmente:

- Como nós montamos a solicitação de transferência no NoMe.
- Quando ocorre o POST /solicitations.
- Quem deve lançar a transferência.
- Quem deve acatar.
- Quando a contraparte recebe a operação.
- Como vinculamos o CommonID.
- Como identificamos a requisição da B3 Transfer.
- Como tratamos operationRequestCode.
- Como interpretamos requestStatusCode.
- Como interpretamos operationStatusCode.
- Como tratamos múltiplas requisições e múltiplos lotes.
- Como tratamos pedidos parcialmente aceitos.
- Como ocorre a conciliação.
- O que ocorre quando a contraparte não aceita.
- O que ocorre quando a contraparte recusa.
- O que ocorre quando a consulta à B3 fica indisponível.
- O que ocorre quando a conta de destino está incorreta.
- Como funciona o reenvio manual.
- Como ocorre a liberação após recusa.
- Como ocorre o cancelamento de uma operação lançada.
- Como tratamos uma operação efetivada após a recusa da STVM.
- Como ocorre a regularização de divergências com o NoMe.
- Quando a STVM é finalizada.
- Quando emitimos a 0004.
- Quando emitimos a 0006 por título.
- Quem realiza a baixa definitiva da posição.
- Quando o saldo pode permanecer indevidamente bloqueado.

Analise o COE separadamente.

Confirme o tratamento de:

- Ticker COE+.
- Categoria OUTROS.
- Classificação interna como RF.
- Ativo ausente na STVM.
- Ciência ou decisão do backoffice.
- ERR029 e ERR030.
- Aprovação bloqueada.
- Revisão permitida.
- Envio à B3 Transfer.
- Mensagem de recusa ou conclusão.

Não aplique automaticamente regras de RF de entrada à saída.


## 7.3. Fundos de investimento

Analise profundamente a integração com Toro.Funds.Core.

Investigue:

- Fundos registrados e não registrados.
- Classificação de fundos na mensageria.
- Categoria OUTROS.
- Categoria FUNDOS_NAO_REGISTRADOS.
- Diferença entre fundo e COE.
- Consulta de posição.
- Identificação do fundo.
- CNPJ do fundo.
- Identificador interno.
- Quantidade de cotas.
- Código da instituição cessionária.
- CNPJ da custodiante.
- Dados da administradora.
- Validação anterior ao envio.
- Envio ao Funds Core.
- Resposta síncrona de criação.
- Retorno assíncrono.
- Falhas parciais.
- Atualização de ativos.
- Integração com a RTM / Hub Fundos.
- Arquivos.
- Carta de transferência.
- Aprovação operacional.
- Atualização de status.
- Jobs de sincronização.
- Reserva de notificação.
- Retentativa de callback.
- Idempotência.
- Cancelamento por recusa de outro módulo.
- Retorno ao Orquestrador.
- Conclusão.

Verifique especialmente os contratos:

POST /stvm-out/orchestrator
POST /stvm-orchestrator/cancellation
POST /api/v1/portability/result/funds/{protocolNumber}

Investigue se existem cenários em que nós comunicamos sucesso à B3 antes
de validar ou efetivar os fundos.

Na jornada de entrada identificamos esse comportamento em produção.

Isso é uma hipótese para investigação da saída, não uma conclusão que deve
ser copiada da entrada.


## 7.4. STVM com múltiplos produtos

Trate uma STVM mista como cenário próprio.

Exemplos:

- RF + RV.
- RF + Fundos.
- RV + Fundos.
- RF + RV + Fundos.
- Ativos principais + proventos.
- Múltiplos lotes do mesmo título.

Investigue:

- Despacho em paralelo ou sequencial.
- Ordem real das publicações.
- Ordem possível dos retornos.
- Independência entre os módulos.
- Consolidação dos resultados.
- Ativo transferido enquanto outro está pendente.
- Ativo recusado enquanto outro foi transferido.
- Ativo com falha impedindo a conclusão.
- Resultado de módulo atrasado.
- Resultado duplicado.
- Resultado recebido após encerramento.
- Liquidação anterior ao retorno do módulo.
- Módulo sem retorno.
- Cancelamento dos demais ativos.
- Compensação de operações já iniciadas.

Diferencie o que pode ocorrer na portabilidade total e na parcial.

Verifique se algum caminho permite efetivação parcial indevida de uma
portabilidade total.


# 8. Aprovações e atores envolvidos

Mapeie todos os atores humanos e sistêmicos envolvidos:

- Investidor.
- Aplicativo da Toro.
- Hub.
- Backoffice.
- Risco.
- Custódia.
- Equipe de renda fixa.
- Equipe de renda variável.
- Equipe de fundos.
- Instituição cessionária.
- Administradora.
- B3.
- B3i.
- Depositária.
- NoMe.
- GiM.
- Orquestrador.
- Funds Core.
- Renda Variável.
- StvmIntegration.
- PosRisk.
- Virtual Finance.
- Communication.
- ToroUser.
- Outros participantes comprovados.

Para cada etapa, informe:

- Quem inicia.
- Quem executa.
- Quem aprova.
- Quem pode recusar.
- Quem aguarda.
- Quem recebe.
- Quem persiste o resultado.
- Quem deve realizar a próxima ação.
- Se a ação é automática ou humana.
- Se existe prazo para atuação.
- O que ocorre se ninguém atuar.

Não atribua uma decisão humana a uma equipe específica apenas pelo nome
de uma classe ou tela.

Por exemplo, uma etapa chamada RiskApproval não comprova, isoladamente,
que uma pessoa do time de Risco realizou uma aprovação.

Diferencie uma responsabilidade operacional confirmada de uma inferência
sobre o código.


# 9. Comunicações entre aplicações

Este é um dos requisitos mais importantes do projeto.

Não quero somente um diagrama com caixas genéricas como:

Investidor → Orquestrador → B3 → Finalização.

Quero enxergar as comunicações REAIS.

Exemplo de nível de detalhamento esperado:

Investidor
→ App da Toro
→ API Gateway
→ Autorizador
→ POST /api/v1/custody/portability/outgoing
→ Lambda responsável
→ Consulta ao cadastro
→ Consulta de posição
→ Validações
→ Persistência
→ Comunicação com a B3
→ Retorno
→ Eventos
→ Filas
→ Workers
→ Processamento dos módulos
→ Liquidação
→ Conclusão.

A sequência acima é ilustrativa. A sequência definitiva deve ser determinada
pelo código.

Mapeie tudo o que estiver relacionado à jornada de saída:

- HTTP GET, POST, PATCH, PUT e DELETE.
- Endpoints completos.
- Domínio e base path quando conhecidos.
- Autorizadores.
- Headers relevantes sem apresentar segredos.
- Autenticação OAuth.
- Certificados, apenas como mecanismo.
- Webhooks.
- Lambdas.
- Invocações entre Lambdas.
- Filas SQS.
- Filas FIFO.
- DLQs.
- Tópicos SNS.
- EventBridge.
- Jobs e schedules.
- Eventos internos.
- Redis, cache ou outros mecanismos quando comprovados.
- SQL Server.
- Procedures.
- Integrações com sistemas externos.
- Mensageria FIX.
- XML.
- APIs da B3.
- Comunicação com o cliente.
- Consultas auxiliares.
- Processamentos manuais.
- Rotinas de recuperação.

Para cada comunicação, registrar:

1. Identificador único e estável.
2. Nome amigável.
3. Sistema de origem.
4. Sistema de destino.
5. Tipo de comunicação.
6. Método HTTP, quando aplicável.
7. Endpoint, fila, evento ou procedure.
8. Quem produz.
9. Quem consome.
10. Objetivo da comunicação.
11. Condição que dispara a ação.
12. Dados importantes enviados.
13. Dados importantes recebidos.
14. Resposta esperada.
15. Resposta efetivamente tratada.
16. Status anterior.
17. Status posterior.
18. Efeito no protocolo.
19. Efeito no ativo.
20. Identificadores de correlação.
21. Próxima etapa.
22. Caminhos alternativos.
23. Condições de falha.
24. Comportamento em erro.
25. Retentativas.
26. Possibilidade de DLQ.
27. Possibilidade de reprocessamento.
28. Fonte do código com arquivo e linhas.
29. Regra oficial da B3, quando aplicável.
30. Evidências de produção, quando disponíveis.
31. Onde e como investigar.
32. Grau de confiança da informação.

Não preencher artificialmente campos sem aplicabilidade.

Quando a informação não estiver comprovada, utilizar:

- A CONFIRMAR.
- NÃO IDENTIFICADO.
- NÃO SE APLICA.
- NÃO OBSERVADO NO PERÍODO.
- DEPENDÊNCIA EXTERNA.
- IMPLEMENTADO, PORÉM DESABILITADO.

Não apresentar uma integração desabilitada como uma etapa normal de produção.


# 10. Mensageria B3 e GiM

Faça um levantamento completo da mensageria aplicável à saída.

Investigue, sem presumir aplicabilidade:

- sese.017.
- sese.020.
- sese.023.
- sese.024.
- sese.025.
- sese.027.
- sese.037.
- SUPL.sese.037.
- tsmt.016.
- BVMF.800.
- ACKs.
- Demais mensagens presentes na implementação.

Mapeie os códigos de status conforme as listas oficiais:

- 0001.
- 0002.
- 0003.
- 0004.
- 0005.
- 0006.
- 0008.
- 0009.
- 0010.
- 0011.
- 0015.
- 0016.
- 0017.
- Demais códigos aplicáveis.

Não atribua significado sem consultar a lista oficial.

Diferencie claramente:

- Status de transferência.
- Código do motivo de recusa.
- Status da solicitação B3i.
- Status de uma operação de balcão.
- Status interno da STVM.
- Status interno de um ativo.

Para cada mensagem:

- Quem envia.
- Quem recebe.
- Qual o papel da Toro.
- Quando deve ocorrer.
- Qual evento dispara.
- Qual retorno é esperado.
- Se o envio é por ativo ou protocolo.
- Se a resposta é obrigatória.
- Qual campo contém o CommonID.
- Como os identificadores são preenchidos.
- Como o Orquestrador monta o JSON.
- Como o GiM converte para XML.
- Como o XML é validado.
- Como ocorre o envio FIX.
- Como a B3 responde.
- Como nós interpretamos o retorno.
- Como é feita a persistência.
- O que acontece em caso de duplicidade.
- O que acontece em caso de mensagem atrasada.
- O que acontece em caso de ausência de campo obrigatório.
- Como ocorre a recuperação após uma falha.

Investigue especificamente:

- R8 e R9 dos motivos de rejeição.
- R11 e geração/vínculo do CommonID.
- R15 e liquidação de balcão.
- R16, quando aplicável à versão e ao produto.
- Campos obrigatórios condicionais.
- Organização de origem e destino.
- Sincad.
- Conta e documento.
- Categoria do participante.
- Categoria do ativo.
- TransactionType.
- TradeDate.
- UnitPrice.
- Identificação da contraparte.
- Quantidade.
- Motivo de rejeição.
- Informação adicional do motivo.
- TotalPortabilityIndicator.
- SecuritiesMovementType.
- DELI e RECE.
- Direcionamento da mensagem à B3 ou à contraparte.

Confirme se o GiM suporta todos os endpoints e tipos que o Orquestrador
tenta enviar.

Não confunda HTTP 204 do GiM com aceite pela B3.

Não confunda "Accepted by session" com confirmação da transferência.


# 11. Máquina de estados

Mapeie a máquina de estados da STVM de saída.

Confirme no código a existência, significado e participação dos seguintes
status internos:

1. Aguardando aprovação.
2. Solicitação aprovada.
3. Solicitação recebida.
4. Em análise.
5. Em processamento.
6. Finalizada.
7. Recusada.
8. Cancelada.
9. Autorização rejeitada.
10. Aguardando aprovação da contraparte.
11. Aguardando confirmação de recusa.
12. Aguardando efetivação.

Não presuma que todos esses estados são utilizados na saída.

Mapeie separadamente os estados dos ativos.

Para cada transição, informe:

- Estado de origem.
- Estado de destino.
- Quem realiza a mudança.
- Qual condição permite a mudança.
- Qual método ou procedure grava.
- Qual comunicação antecede.
- Qual comunicação é disparada depois.
- Se os ativos também mudam.
- Quais estados de ativos são preservados.
- O que impede a transição.
- Se a transição pode ser repetida.
- Se existe reversão.
- Se existe condição de corrida.
- Se uma mensagem atrasada pode desfazer um estado anterior.
- Qual evidência comprova a alteração.

Analise os caminhos alternativos de mudança de status, incluindo:

- Aprovação pelo painel.
- Aprovação em massa.
- Importação de planilha.
- Revisão parcial.
- Resultado dos módulos.
- Liquidação.
- Cancelamento.
- Recusa.
- Confirmação do gateway.
- Rotina de prazo.
- Conciliação.
- Sincronização.
- Alteração manual.
- Regularização.

Não apresente somente a máquina de estados ideal.

Apresente a máquina de estados que o código realmente permite.


# 12. Rotinas agendadas, prazos e recuperação

Mapeie todas as rotinas que podem afetar a saída.

Investigue:

- Expiração de pedidos.
- Prazo de autorização do cliente.
- Prazo operacional.
- Prazo de resposta à B3.
- SLA de transferência.
- Cancelamento de pedidos não autorizados.
- Conciliação B3 Transfer.
- Liberação de RF após recusa.
- Regularização de divergências.
- Sincronização B3i.
- Monitoramento de DLQ.
- Jobs dos módulos.
- Retentativas de notificações.
- Rotinas do GiM.
- Rotinas legadas.
- Eventos do e-Watcher.

Para cada rotina:

- Nome técnico.
- Aplicação.
- Arquivo.
- Cron.
- Horário UTC.
- Horário de Brasília.
- Frequência.
- Dias úteis.
- Feriados.
- Feature flags.
- Configuração de produção.
- Estados selecionados.
- Tabelas consultadas.
- Filas utilizadas.
- Efeitos.
- Tratamento de falhas.
- Próxima oportunidade de processamento.

Confirme a diferença entre um agendamento declarado na infraestrutura e uma
execução efetivamente observada em produção.

Não classifique como bug uma espera que ainda esteja dentro da próxima
oportunidade legítima de processamento.


# 13. Investigações de inconsistências e regressões

Durante o mapeamento, adote uma postura de auditoria técnica e funcional.

Não se limite ao caminho de sucesso.

Investigue situações em que:

- A STVM é criada na B3, mas não no Orquestrador.
- A STVM é criada no Orquestrador, mas não na B3.
- O cliente autoriza, mas a autorização não é enviada.
- A autorização é aceita parcialmente.
- A Toro registra sucesso antes da confirmação externa.
- A comunicação é enfileirada, mas não consumida.
- A mensagem vai para DLQ.
- Uma falha terminal não vai para DLQ.
- A STVM perde um ativo durante a criação.
- A B3 informa um ativo que a Toro não possui.
- O ativo é vinculado ao lote errado.
- Um CommonID provisório é utilizado indevidamente.
- Uma mensagem é enviada com campo obrigatório ausente.
- Uma transferência é solicitada em duplicidade.
- Um ativo é recusado, mas permanece disponível para transferência.
- Uma transferência já realizada é posteriormente recusada.
- Uma portabilidade total é parcialmente efetivada.
- O cliente permanece bloqueado após encerramento.
- O cliente é desbloqueado antes do momento adequado.
- Uma atualização do painel ignora regras operacionais.
- Uma operação financeira ocorre sem atualização do protocolo.
- O protocolo é finalizado sem movimentação comprovada.
- Uma transição incorreta impede a recuperação.
- Um ativo atrasado é ignorado.
- Um retorno de módulo tardio sobrescreve uma decisão.
- Uma validação utiliza busca textual em vez do campo correto.
- Uma alteração de SQL não está refletida no ambiente.
- Uma configuração de produção impede determinado fluxo.
- Um retorno HTTP é considerado sucesso indevidamente.
- Uma falha de comunicação provoca repetição de efeitos financeiros.
- Uma mesma mensagem é tratada de maneira diferente entre aplicações.

Considere essas situações hipóteses de investigação.

Só registre como erro comprovado mediante evidência suficiente.

Para cada problema encontrado, informe:

- Cenário.
- Produto.
- Iniciador.
- Modalidade.
- Condição necessária para ocorrer.
- Comportamento esperado.
- Comportamento implementado.
- Evidência do código.
- Evidência da B3.
- Evidência dos logs, se encontrada.
- Impacto potencial.
- Impacto efetivamente observado.
- Onde interrompe o fluxo.
- Se existe recuperação automática.
- Se exige atuação manual.
- Outros caminhos potencialmente afetados.
- Sugestão de teste de regressão.
- Grau de confiança.

Não corrija a implementação nesta tarefa.

Não execute operações reais para tentar reproduzir bugs.


# 14. Padrão de classificação visual

Preserve o padrão semântico definido no Atlas de entrada.

🟢 VERDE — Conforme no trecho

Existe evidência suficiente de que a implementação atende à regra oficial
aplicável naquele trecho.

🟠 LARANJA — A confirmar / risco

Existe uma dúvida, dependência externa, risco, informação incompleta,
interpretação pendente ou ausência de evidência.

🔴 VERMELHO — Divergência na implementação

Existe comportamento demonstrado que contradiz uma obrigação aplicável,
um contrato ou a sequência necessária para o resultado esperado.

⚪ NEUTRO — Etapa interna da Toro

Não existe uma obrigação específica da B3 diretamente aplicável ao mecanismo
interno.

Diferencie obrigatoriamente:

- Divergência identificada somente no código.
- Divergência observada em produção.
- Falha operacional legítima.
- Recusa legítima de negócio.
- Espera legítima pela contraparte.
- Falha de infraestrutura.
- Ausência de evidência.
- Funcionalidade não implementada.
- Funcionalidade implementada e desabilitada.

Não utilize somente a cor para transmitir informação.

Utilize também texto, símbolo e explicação.

Não apresente uma caixa como errada simplesmente porque ocorreu uma exceção.

Uma aplicação pode tratar corretamente uma resposta de erro da B3.

Da mesma forma, um HTTP bem-sucedido pode representar uma operação de
negócio incorreta.

Sempre que possível, mantenha separados os indicadores:

1. Conformidade da implementação.
2. Resultado operacional observado.


# 15. Requisitos das telas

## 15.1. Página inicial do Atlas

Atualize a página inicial existente para disponibilizar:

- Jornada de entrada.
- Jornada de saída.

Remova o aviso de área em preparação somente depois de a jornada de saída
estar implementada e validada.

Mantenha a identidade visual atual.


## 15.2. Diagrama interativo de saída

O diagrama é uma das funcionalidades mais importantes.

Não quero somente uma lista textual de etapas.

Quero uma visualização de caixas conectadas que permita compreender a
arquitetura, as decisões, os retornos e os pontos de falha.

Preserve os três níveis existentes:

### Nível 1 — Jornada

Visão macro da STVM de saída.

Permitir identificar rapidamente:

- Investidor.
- Origem da solicitação.
- Aplicações envolvidas.
- Aprovação.
- Ramificações por produto.
- Execução.
- Liquidação.
- Conclusão.
- Recusa e cancelamento.

Cada caixa deve permitir expandir suas comunicações reais.

### Nível 2 — Arquitetura

Representação visual detalhada das comunicações.

Inclua:

- Endpoints.
- Filas.
- Lambdas.
- Workers.
- Sistemas.
- Procedures.
- Mensagens B3.
- Integrações financeiras.
- Retornos.
- Rotinas.

### Nível 3 — Processamento

Representação das condições internas:

- Validações.
- Decisões.
- Condições impeditivas.
- Ramificações.
- Estados anteriores e posteriores.
- Retornos antecipados.
- Retentativas.
- Interrupções.
- Dependências.
- Recuperação.
- Falhas definitivas.

Utilize relações explícitas entre as caixas.

NÃO conecte automaticamente uma comunicação à seguinte somente porque
elas aparecem próximas na página textual.

A posição visual não comprova ordem de execução.

Para cada seta, confirme qual comportamento do código ou regra oficial
justifica a relação.

Diferencie:

- Sequência direta.
- Chamada síncrona.
- Comunicação assíncrona.
- Condição.
- Alternativa.
- Paralelismo.
- Retentativa.
- Recuperação.
- Participação externa.
- Etapa opcional.
- Ação humana.

Represente os caminhos de sucesso e os caminhos de interrupção.

Não desenhe uma sequência linear entre produtos que podem evoluir
independentemente.

Preserve e aperfeiçoe:

- Zoom.
- Arrastar o diagrama.
- Centralização.
- Ajustar à tela.
- Minimapa.
- Tela cheia.
- Saída de tela cheia com ESC.
- Alternativa de maximização se o navegador bloquear fullscreen.
- Navegação por teclado.
- Expansão e recolhimento de fases.
- Rolagem suave ao navegar entre caixas.
- Destaque temporário da caixa de destino.
- Destaque do caminho anterior e posterior.
- Destaque das setas ao passar o mouse.
- Redução de opacidade das demais setas.
- Identificação visual da caixa de origem e destino.
- Distribuição de setas para reduzir sobreposição.
- Navegação por atalhos entre capítulos.
- Pesquisa global.
- Painel lateral.
- Fechamento do painel lateral ao clicar fora.
- Troca de caixa sem fechar indevidamente o novo painel.
- Layout responsivo.
- Funcionamento em desktop e celular.
- Respeito à preferência de redução de movimento.

Dentro do diagrama, preserve os modos:

- Implementado.
- Esperado pela B3.
- Comparar com a B3.

O modo esperado pela B3 não deve inventar arquitetura interna.

Somente represente obrigações, resultados e comunicações comprovadas
pela documentação aplicável.

O modo comparativo deve evidenciar o ponto em que a implementação diverge
do comportamento esperado.


## 15.3. Painel lateral do diagrama

Cada comunicação deve abrir um painel com:

- Fluxo.
- Regra B3.
- Código.
- Produção.
- Diagnóstico.

As informações devem ser específicas da comunicação selecionada.

Não repita o mesmo conteúdo genérico da fase para todas as caixas.

O painel deve informar:

- O que acontece.
- Por que acontece.
- Quem atua.
- Qual é o próximo passo.
- O que impede o avanço.
- Como identificar a falha.
- Onde encontrar as evidências.
- Qual é a regra aplicável.
- Quais são os caminhos anteriores e posteriores.


## 15.4. Página de Comunicações

Implemente a versão textual detalhada das comunicações, seguindo o padrão
da entrada.

Organize em capítulos próprios da saída.

Sugestões iniciais, adaptáveis ao levantamento real:

1. Solicitação pelo aplicativo.
2. Solicitação externa e autorização.
3. Consulta de custódia e elegibilidade.
4. Recebimento da mensageria.
5. Análise de Risco e aprovação.
6. Bloqueio de custódia.
7. Renda variável e Depositária.
8. Renda fixa e B3 Transfer.
9. Fundos e RTM.
10. Consolidação e liquidação.
11. Recusas e cancelamentos.
12. Prazos e rotinas.
13. Recuperação e regularização.
14. Consultas auxiliares.
15. Integrações legadas.

Não utilize essa lista como uma sequência obrigatória de processamento.

Os capítulos devem refletir o código.

Preserve:

- Carregamento sob demanda.
- Pesquisa global.
- Filtro por produto.
- Filtro por iniciador.
- Filtro por modalidade.
- Filtro por tecnologia.
- Filtro por conformidade.
- Expansão e recolhimento.
- Navegação entre capítulos.
- Botão Analisar etapa.
- Botão Ver no diagrama.
- Referências técnicas.
- DLQ correspondente, quando existir.

Cada botão "Analisar etapa" deve possuir uma análise própria, com:

- Pergunta de investigação.
- Onde acompanhar.
- O que analisar.
- Como interpretar o resultado.
- Como diferenciar situações semelhantes.

Não repetir o mesmo diagnóstico para comunicações diferentes.


## 15.5. Página de Produção

Crie uma página exclusiva para evidências de STVM de saída.

Não reutilize indicadores de entrada.

Apresente:

- Data e hora do levantamento.
- Período analisado.
- Sistemas consultados.
- Versões identificadas.
- Limitações da consulta.
- Quantidade de registros e protocolos, quando disponível.
- Quantidade de protocolos distintos.
- Sucessos.
- Recusas.
- Cancelamentos.
- Pendências.
- Indisponibilidades.
- Gargalos.
- Recuperações automáticas.
- Falhas de integração.
- Casos relevantes comprovados.

Crie linhas do tempo de casos reais anonimizados, quando houver evidência.

Priorize exemplos de:

- Saída concluída com sucesso.
- Saída com RF aguardando contraparte.
- Saída com RV.
- Saída com fundos.
- Saída com múltiplos produtos.
- Saída recusada.
- Saída cancelada.
- Saída com falha de mensageria.
- Saída que recuperou o processamento.
- Saída que não apresenta avanço.

Não invente casos quando não encontrar evidência.

Permita selecionar um caso e abrir sua representação no diagrama.

Preserve a sobreposição de evidências:

- Horário.
- Evento.
- Estado.
- Falha.
- Alerta.
- Ausência de evidência.

Permita comparar dois casos.

A primeira diferença de cobertura ou estado não deve ser apresentada
automaticamente como causa raiz.

Preserve a funcionalidade de importação de arquivos JSON locais anonimizados.

Não conectar o navegador diretamente à AWS.

Não armazenar credenciais.

Não gravar protocolos ou dados pessoais reais nos arquivos do Atlas.


## 15.6. Página Onde travou?

Crie um catálogo de diagnóstico operacional e técnico.

Organize por sintoma, não apenas por nome de classe.

Exemplos de perguntas a serem investigadas:

- O cliente iniciou a portabilidade, mas ela não aparece no Extranet. Por quê?
- O cliente recebeu o pedido de autorização, mas não consegue aprovar.
- A B3 retornou erro na autorização. O que acontece com os ativos?
- O pedido está em análise. Quem precisa atuar?
- O pedido está aprovado, mas ainda não foi enviado à B3.
- A STVM está em processamento, mas o saldo continua bloqueado.
- A B3 recebeu a mensagem, mas não houve avanço.
- O módulo de RV aprovou, mas a STVM não foi finalizada.
- O Funds Core não recebeu a solicitação.
- A contraparte não recebeu a transferência de RF.
- A requisição está pendente de aprovação da cessionária.
- A B3 Transfer está finalizada, mas o protocolo continua em processamento.
- Existe uma 0004, mas a transferência não foi concluída.
- A STVM consta como recusada, mas um ativo foi transferido.
- A STVM consta como finalizada, mas o saldo não foi debitado.
- Um ativo foi recusado, mas os demais não avançaram.
- A operação foi cancelada, mas o desbloqueio não aconteceu.
- A STVM está aguardando confirmação de recusa.
- Existe uma mensagem em DLQ. Ela pode ser reprocessada?
- A rotina de prazo não encerrou a solicitação.
- Uma falha de comunicação pode ter causado lançamento duplicado?

Inclua somente sintomas relevantes à implementação identificada.

Para cada diagnóstico:

- Explicação em linguagem acessível.
- Estado esperado.
- Possíveis causas.
- Causas confirmadas, se houver.
- Onde investigar.
- Qual aplicação consultar.
- Qual tela acessar.
- Qual função localizar no CloudWatch.
- Qual evento procurar.
- Qual identificador utilizar.
- O que comparar.
- Qual resultado esperar.
- Próxima evidência necessária.
- Referência para a comunicação e o diagrama.

Preserve links diretos para os pontos correspondentes.


## 15.7. Página B3 × Código

Crie uma matriz de conformidade da jornada de saída.

Para cada cenário:

- Requisito da B3.
- Documento oficial.
- Versão e localizador.
- Aplicabilidade.
- O que implementamos.
- O que observamos em produção.
- Evidência de código.
- Evidência de logs.
- Resultado da comparação.
- Divergência.
- Impacto.
- Condição em que o problema ocorre.
- Lacuna ainda não esclarecida.
- Sugestão de validação ou teste de regressão.

Não misture recomendação com obrigação.

Não classifique como não conforme algo que a documentação não exige.

Não classifique como conforme algo apenas porque o código existe.

Não considere ausência de erro em log como prova de conformidade.

Quando uma regra for atendida em alguns caminhos e descumprida em outros,
discrimine cada cenário.

A conformidade deve ser avaliada por trecho e contexto, não genericamente
pela aplicação inteira.


## 15.8. Guia e fontes

Crie um guia específico de saída para pessoas que estão começando a trabalhar
com STVM.

Explique:

- O que é STVM.
- O que é uma saída.
- O que significa instituição de origem.
- O que significa instituição de destino.
- Diferença entre quem inicia e quem entrega os ativos.
- O que é cedente.
- O que é cessionária.
- O que é custodiante.
- O que é escriturador, sem misturar OTA.
- O papel de cada aplicação.
- O papel de cada equipe.
- O significado das siglas.
- O significado dos protocolos e identificadores.
- O significado dos status.
- O significado das mensagens B3.
- O que é uma fila.
- O que é um worker.
- O que é um webhook.
- O que é FIX.
- O que é liquidação.
- O que é efetivação.
- O que é conciliação.
- O que é uma DLQ.
- Onde acompanhar uma solicitação.
- Quais documentos oficiais foram utilizados.
- Quais versões dos repositórios foram analisadas.
- Limites e pendências do levantamento.

Inclua links para os materiais relevantes.


# 16. Linguagem e padrão de comunicação

Este Atlas será utilizado por desenvolvedores experientes, pessoas novas
no projeto, analistas, QA, produto, backoffice e outros participantes.

Não escreva uma documentação que só faça sentido para quem já conhece
a arquitetura.

Utilize linguagem didática, fluída, profissional e objetiva.

Utilize o pronome "nós" quando estiver descrevendo uma ação humana ou
sistêmica da Toro.

Diferencie nossas ações das ações da B3, do investidor e da outra instituição.

Evite termos genéricos sem orientação.

Exemplo inadequado:

"O worker resolve o destino de cada evento."

Exemplo adequado:

"Por meio do applicationEventsWorker, nós lemos os eventos publicados pelo
Orquestrador e identificamos qual aplicação precisa receber cada informação.
Quando o pedido possui fundos, por exemplo, nós preparamos os ativos para
enviá-los ao Funds Core."

Exemplo inadequado:

"Verifique a fila e procure o erro."

Exemplo adequado:

"No CloudWatch, nós acessamos o grupo de logs da função applicationEventsWorker
e utilizamos o protocolo da STVM para acompanhar o processamento do evento.
Se encontramos o registro de publicação, mas não encontramos a execução do
consumidor, o próximo ponto de investigação é a fila SQS correspondente."

Exemplo inadequado:

"Compare o CommonID e a operação."

Exemplo adequado:

"Na tela de Renda Fixa do Extranet, nós identificamos o CommonID do título.
Com esse identificador, acompanhamos no CloudWatch a consulta realizada pelo
Orquestrador à B3 Transfer. Assim conseguimos entender se a operação retornada
pertence ao mesmo título e lote da solicitação."

Sempre explique:

- Onde.
- Como.
- Por quê.
- Quem.
- O que significa.
- Qual o próximo passo.

Evite excesso de jargões.

Não simplifique a ponto de perder informações importantes.

Utilize os nomes técnicos reais acompanhados de explicações acessíveis.

Todos os textos da interface devem estar em português brasileiro.


# 17. Design e experiência visual

Preserve a identidade visual moderna do Atlas existente.

Quero uma experiência profissional, agradável e adequada a uma ferramenta
interna de engenharia de software.

Não transformar o Atlas em uma página básica de documentação HTML.

Utilize:

- Boa hierarquia visual.
- Espaçamento consistente.
- Tipografia legível.
- Diagramas claros.
- Conectores identificáveis.
- Contraste adequado.
- Elementos visuais consistentes.
- Navegação intuitiva.
- Layout responsivo.
- Aproveitamento da largura disponível.
- Expansão progressiva.
- Animações discretas e funcionais.

Evite:

- Uma quantidade excessiva de informações abertas simultaneamente.
- Sobreposição de setas.
- Caixas sem identificação.
- Textos repetidos.
- Cores sem significado.
- Setas que atravessem caixas.
- Fluxos lineares falsos.
- Conteúdo cortado.
- Barras de rolagem desnecessárias.
- Repetição da mesma informação em todas as páginas.

Sempre que possível, reutilize o CSS e os componentes existentes.

Se identificar oportunidades de melhorar a experiência compartilhada,
pode implementá-las desde que não cause regressão na entrada.


# 18. Dupla verificação obrigatória

Antes de considerar o trabalho concluído, realize duas verificações
independentes quanto ao sentido da investigação.

## Primeira verificação — B3 → Código → Produção

Para cada regra relevante:

1. Identifique o comportamento esperado na fonte oficial.
2. Confirme se a regra se aplica à saída.
3. Localize o caminho no código.
4. Verifique todas as condições e exceções.
5. Confira os caminhos alternativos.
6. Procure evidências de execução nos logs.
7. Classifique a conformidade.
8. Compare com o que foi registrado no HTML.

## Segunda verificação — Produção → Código → B3

Partindo das ocorrências reais:

1. Reconstrua a linha do tempo.
2. Identifique a direção da STVM.
3. Confirme o produto e a modalidade, quando possível.
4. Localize o produtor e o consumidor.
5. Identifique qual trecho do código explica o comportamento.
6. Confirme o efeito efetivamente observado.
7. Confronte com a documentação oficial.
8. Avalie se há divergência.
9. Confira se o HTML representa corretamente o cenário.

Faça também uma revisão inversa dos diagramas:

- Para cada caixa, qual é a evidência?
- Para cada seta, qual dependência foi comprovada?
- Para cada condição, onde ela está implementada?
- Para cada status, quem realiza a mudança?
- Para cada alerta vermelho, qual obrigação ou contrato foi contradito?
- Para cada situação verde, qual evidência sustenta a conformidade?
- Para cada informação de produção, qual registro comprova o fato?

Não aceite as próprias conclusões iniciais sem tentar refutá-las.

Procure ativamente contraexemplos.

Se uma conclusão estiver incorreta, ajuste o Atlas.


# 19. Estratégia de execução e controle de contexto

Esta é uma tarefa grande.

Não tente resolver tudo superficialmente em uma única leitura.

Organize a execução por etapas, mantendo a profundidade da análise:

Etapa 1 — Inventário do Atlas e preservação da entrada.
Etapa 2 — Inventário das fontes oficiais aplicáveis à saída.
Etapa 3 — Inventário das aplicações e contratos.
Etapa 4 — Solicitações e autorização.
Etapa 5 — Aprovação, Risco e bloqueio de custódia.
Etapa 6 — Renda variável, listados e Depositária.
Etapa 7 — Renda fixa, NoMe e B3 Transfer.
Etapa 8 — Fundos e RTM.
Etapa 9 — Consolidação, conclusão, recusas e cancelamentos.
Etapa 10 — Prazos, recuperação e exceções.
Etapa 11 — Investigação de produção.
Etapa 12 — Implementação das páginas e dos diagramas.
Etapa 13 — Dupla verificação.
Etapa 14 — Testes funcionais e regressão da entrada.
Etapa 15 — Revisão final e entrega.

Crie um arquivo de acompanhamento do trabalho, se necessário, para evitar
perda de contexto e permitir retomada em outra sessão.

Sugestão:

visual/atlas/saida/PROGRESSO.md

Registre nesse arquivo somente:

- Escopo.
- Etapas concluídas.
- Etapas pendentes.
- Repositórios e versões analisados.
- Fontes consultadas.
- Evidências pendentes.
- Decisões de implementação da interface.
- Pendências para retomada.

Não registre raciocínio privado, credenciais, dados pessoais ou payloads reais.

Atualize esse controle periodicamente.

Se o contexto começar a ficar muito grande, consolide o progresso em arquivos
antes de continuar.

Não reduza a qualidade da análise para conseguir finalizar rapidamente.

Não encerre a tarefa após apresentar apenas um planejamento.

A implementação está autorizada.

Prossiga autonomamente com as etapas possíveis, sem necessidade de aprovação
entre cada uma, exceto quando houver uma regra obrigatória do ambiente,
uma ação irreversível, necessidade de acesso não autorizado ou dúvida de
negócio que não possa ser resolvida pelas fontes disponíveis.


# 20. Testes e critérios de aceite

Execute a skill bug-analyser antes de concluir.

Crie ou amplie as validações existentes no Atlas.

Valide, no mínimo:

## Integridade documental

- Todas as comunicações possuem identificador único.
- Todos os identificadores referenciados existem.
- Não existem caixas órfãs sem justificativa.
- Não existem relacionamentos quebrados.
- As condições das setas correspondem aos caminhos reais.
- Todas as comunicações possuem orientação de investigação.
- As análises individuais são específicas e não duplicadas.
- As referências oficiais existem.
- Os caminhos dos arquivos existem.
- Os localizadores de código são válidos na versão analisada.
- Não há evidência de entrada atribuída à saída.
- Não há divergências apresentadas como conformidades.
- Não há suposições registradas como fatos.

## Integridade funcional

- Página inicial.
- Navegação entre entrada e saída.
- Navegação entre todas as páginas.
- Diagrama de jornada.
- Diagrama de arquitetura.
- Diagrama de processamento.
- Modo implementado.
- Modo esperado pela B3.
- Modo comparativo.
- Filtros.
- Pesquisa.
- Zoom.
- Arrastar.
- Centralização.
- Minimapa.
- Tela cheia.
- Fechamento do painel lateral.
- Rolagem suave.
- Destaque das setas.
- Links entre comunicações e diagrama.
- Links entre diagnóstico e diagrama.
- Links entre produção e diagrama.
- Links de fontes oficiais.
- Comparação de evidências.
- Importação de JSON.
- Tratamento de arquivo inválido.
- Ausência de erros no console.

## Responsividade

Teste em navegador real, preferencialmente Chrome ou Edge local, nas larguras:

- 1440 px.
- 1024 px.
- 390 px.

Valide também o funcionamento em tela cheia e o retorno à visualização normal.

## Regressão da entrada

Confirme que os dados originais da entrada continuam disponíveis.

Compare a referência anterior com o resultado atual.

Valide novamente as comunicações da entrada, os tópicos de diagnóstico,
as relações e os identificadores.

Caso seja necessário alterar a estrutura dos dados compartilhados, garanta
que nenhuma informação seja perdida.

Não declare um teste como aprovado se ele não foi realmente executado.

Não remova ou enfraqueça validações para fazer os testes passarem.


# 21. Segurança e Git

- Não alterar regras das aplicações de negócio.
- Não executar operações financeiras.
- Não modificar produção.
- Não publicar mensagens em filas.
- Não reprocessar DLQs.
- Não realizar deploy.
- Não chamar APIs transacionais da B3.
- Não expor CPF, CNPJ, contas, protocolos reais ou informações pessoais.
- Não versionar credenciais, tokens, cookies ou certificados.
- Não inserir números fictícios que violem as regras de DLP.
- Não alterar arquivos preexistentes de outros trabalhos sem necessidade.
- Não reverter alterações que não tenham sido realizadas nesta tarefa.
- Não realizar push.
- Não incluir arquivos não rastreados em commits sem autorização.
- Respeitar as regras específicas de manutenção do mapa no STVM Fluxo.
- Seguir Conventional Commits quando houver necessidade de commit.
- Utilizar a skill commit-semantico quando aplicável.

O Atlas deve ser seguro para ser utilizado internamente sem depender
de conexão direta a ambientes produtivos.


# 22. Entrega final esperada

Ao concluir, apresente:

1. Link para a página inicial do Atlas.
2. Link para a nova jornada de saída.
3. Estrutura de arquivos criada ou modificada.
4. Quantidade de comunicações mapeadas.
5. Quantidade de fases.
6. Quantidade de relacionamentos.
7. Quantidade de diagnósticos.
8. Quantidade de regras confrontadas.
9. Quantidade de evidências reais de produção.
10. Versões dos repositórios analisados.
11. Período dos logs consultados.
12. Principais descobertas.
13. Divergências comprovadas no código.
14. Divergências comprovadas em produção.
15. Pontos de risco ainda não confirmados.
16. Principais gargalos identificados.
17. Situações que possuem recuperação automática.
18. Situações que exigem intervenção humana.
19. Limitações da investigação.
20. Resultado da dupla verificação.
21. Resultado dos testes.
22. Confirmação da preservação da jornada de entrada.
23. Alterações realizadas no mapa de integração, se aplicável.

Priorize na resposta final os problemas com maior impacto financeiro,
operacional e regulatório.

Não apresente apenas uma lista de arquivos criados.

Explique o que aprendemos sobre o funcionamento da STVM de saída.


# 23. Regra de ouro

Não invente regras.
Não invente integrações.
Não invente endpoints.
Não invente obrigações da B3.
Não invente atores.
Não invente retornos.
Não invente evidências.
Não invente casos de produção.
Não transforme hipótese em fato.
Não transforme uma decisão interna em regra oficial.
Não considere publicação de evento como conclusão de transferência.
Não considere ausência de logs como prova de que algo não aconteceu.

Em caso de dúvida:

1. Revise a documentação oficial.
2. Revise o código-fonte.
3. Revise os contratos entre as aplicações.
4. Revise os logs de produção.
5. Revise a implementação da contraparte, quando estiver disponível.
6. Consulte documentação interna apenas se realmente necessário.
7. Pergunte ao usuário somente se a dúvida permanecer relevante e impossível
   de resolver com as evidências disponíveis.

Prefiro uma informação explicitamente marcada como A CONFIRMAR a uma
informação bonita, convincente e incorreta.

O resultado precisa ser suficientemente confiável para ajudar o time a
tomar decisões, investigar incidentes, planejar correções e evitar novos bugs.

Não estamos construindo apenas uma documentação.

Estamos construindo uma ferramenta para entender o que realmente acontece
com uma STVM, desde a solicitação do investidor até a movimentação definitiva
dos ativos e a conclusão da portabilidade.

Pode iniciar a investigação e a implementação com base no spec lean