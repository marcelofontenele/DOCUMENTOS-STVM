# Portabilidade digital

> Fonte: [Roteiro de certificação v.1.6.pdf](<../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf>)  
> Histórico de Revisão: 1.6 — 31/08/2026

> Navegação editorial: a coluna PDF indica a página física de cada registro. A página impressa, a partir da segunda página física, é a física menos um.

## Índice de navegação

- [Histórico de Revisão](#sec-1)
- [Sumário](#sec-2)
- [INTRODUÇÃO](#sec-3)
  - [Contexto](#sec-4)
  - [Área do investidor](#sec-5)
  - [Portabilidade digital](#sec-6)
- [VISÃO GERAL](#sec-7)
- [1. Solicitação de portabilidade](#sec-8)
  - [1.1. Portabilidade digital solicitada na área do investidor da B3](#sec-9)
  - [1.2. Portabilidade solicitada no custodiante de origem](#sec-12)
  - [1.3. Portabilidade solicitada no custodiante de destino](#sec-13)
- [2. Efetivação da portabilidade](#sec-14)
  - [2.1. Listados](#sec-15)
  - [2.2. Balcão](#sec-16)
  - [2.3. Fundos não registrados na B3](#sec-17)
  - [2.4. Outros ativos não custodiados na B3](#sec-18)
- [3. Tratamento de fluxos alternativos](#sec-19)
- [INSTRUÇÕES PARA HABILITAÇÃO](#sec-20)
- [Seção 1) Configurações prévias](#sec-21)
  - [Liberação de IPs para Conectividade com o Ambiente de Certificação](#sec-22)
  - [Passo 1.1) Obter o pacote de acesso no ambiente de CERT](#sec-23)
  - [Passo 1.2) Obter token de autorização](#sec-24)
  - [Passo 1.3) Health check – Chamar API para validar a autenticação e autorização](#sec-25)
- [Seção 2) Configuração dos serviços e credenciais do participante](#sec-26)
  - [Passo 2.1) Configurar serviço e credenciais para a B3 obter token](#sec-27)
  - [Passo 2.2) Implementação do serviço de confirmação](#sec-28)
    - [Passo 2.2.1) Implementar serviço de confirmação (Versão Atual)](#sec-29)
    - [Passo 2.2.2) Implementar serviço de confirmação (RCVM 210)](#sec-30)
- [Seção 3) Confirmação do investidor e retorno para a B3](#sec-31)
  - [Passo 3.1) Implementar o front da confirmação nas aplicações ao investidor](#sec-32)
  - [Passo 3.2) Retornar à B3 informando confirmação ou rejeição](#sec-33)
    - [Passo 3.2.1) Retornar à B3 informando confirmação ou rejeição (Versão Atual)](#sec-34)
    - [Passo 3.2.2) Retornar à B3 informando confirmação ou rejeição (Versão RCVM 210)](#sec-35)
- [Seção 4) Envio de portabilidades iniciadas nas Instituições de Origem ou Destino (RCVM 210)](#sec-37)
  - [Passo 4.1) Implementar o front para envio dos dados](#sec-38)
  - [Passo 4.2) Envio da solicitação de Portabilidade à B3](#sec-39)
- [Seção 5) Serviço de recebimento de status das portabilidades iniciadas na Instituição de Destino (RCVM 210)](#sec-41)
  - [Passo 5.1) Retorno do status de Confirmação ou Rejeição](#sec-42)
- [Seção 6) Serviço de cancelamento das portabilidades iniciadas na Instituição de Origem e Destino (RCVM 210)](#sec-43)
  - [Passo 6.1) Implementar o front para envio dos dados](#sec-44)
  - [Passo 6.2) Envio da solicitação de Cancelamento à B3](#sec-45)
- [Seção 7) Serviço de consulta das portabilidades (RCVM 210)](#sec-47)
  - [Passo 7.1) Implementar a integração para consulta de portabilidades](#sec-48)
  - [Passo 7.2) Parâmetros de Consulta](#sec-49)
  - [Passo 7.3) Controle de Acesso e Escopo das Informações](#sec-50)
  - [Passo 7.4) Estrutura das Informações Retornadas](#sec-51)
  - [Passo 7.5) Fluxo de Consulta](#sec-52)
  - [Passo 7.6) Envio da solicitação de Consulta à B3](#sec-53)
- [Seção 8) Envio de URLs e credenciais para a B3](#sec-55)
  - [Passo 8.1) Envio das URLs e credenciais via Portal de serviços – CERT/HML](#sec-56)
  - [Passo 8.2) Testes de portabilidade no ambiente de CERT/HML](#sec-57)
  - [Passo 8.3) Envio das URLs e credenciais via Portal de serviços – PROD](#sec-58)
  - [Liberação de IPs para Conectividade com o Ambiente de Produção](#sec-59)
- [Seção 9) Principais Contatos e Links Importantes](#sec-60)
- [Links Importantes](#sec-61)

<a id="p-1"></a>

> PDF: [1][pdf-1]

[B]³

Manual para desenvolvimento da API e habilitação nos ambientes

<a id="p-2"></a>

> PDF: [2][pdf-2] · página impressa 1

<a id="sec-1"></a>

## Histórico de Revisão

| PDF | Data | Versão | Descrição |
| --- | --- | --- | --- |
| [2][pdf-2] | 02/02/2024 | 1.0 | Versão Inicial |
| [2][pdf-2] | 14/02/2025 | 1.1 | Alterações nas seções para contemplar regras da RCVM 210 |
| [2][pdf-2] | 15/04/2025 | 1.2 | Atualizações dos payloads |
| [2][pdf-2] | 09/10/2025 | 1.3 | Atualizações dos payloads e inclusão do endpoint de Cancelamento: A - response-authorizations/v2/tokens (Atualizações de exemplos do Response - páginas 33 até 43) B - assets-transactions/v1/transactions (Atualizações de exemplos do Response B3> Custodiante - páginas 51 até 55) C - assets-transactions/v1/cancel (Atualização da seção 6 - páginas 59 até 65) |
| [2][pdf-2] | 11/12/2025 | 1.4 | Alterações em: Visão Geral - Efetivação de Portabilidade (páginas 11 até 14) Instruções para Habilitação - Seção 1 - Liberação de IPs para Conectividade com o Ambiente de Certificação (página 15) Atualização do payload: assets-transactions/v1/cancel (páginas 59 até 60) |
| [2][pdf-2] | 22/06/2026 | 1.5 | Alterações em: Inclusão do endpoint Consulta de Portabilidades: assets-transactions/v1/portabilities (seção 7 - páginas 66 até 85) Inclusão de novo IP de Certificação |
| [2][pdf-2] | 31/08/2026 | 1.6 | Alterações em: Inclusão do endpoint Consulta de Portabilidades: assets-transactions/v1/portabilities (seção 7 - páginas 66 até 85) Modificação no nome do Campo StatusDateTime Inclusão de novo IP de Certificação |

<a id="p-3"></a>

> PDF: [3][pdf-3] · página impressa 2

<a id="sec-2"></a>

## Sumário

- [INTRODUÇÃO](#p-5) · 4

- [Contexto](#p-5) · 4

- [Área do investidor](#p-5) · 4

- [Portabilidade digital](#p-5) · 4

- [VISÃO GERAL](#p-6) · 5

- [1. Solicitação de portabilidade](#p-7) · 6

- [1.1. Portabilidade digital solicitada na área do investidor da B3](#p-7) · 6

- [1.1.1 Etapas da solicitação pelo investidor](#p-7) · 6

- [1.1.2. Etapas de confirmação do custodiante origem](#p-9) · 8

- [1.2. Portabilidade solicitada no custodiante de origem](#p-11) · 10

- [1.3. Portabilidade solicitada no custodiante de destino](#p-11) · 10

- [2. Efetivação da portabilidade](#p-13) · 12

- [2.1. Listados](#p-13) · 12

- [2.2. Balcão](#p-14) · 13

- [2.3. Fundos não registrados na B3](#p-15) · 14

- [2.4. Outros ativos não custodiados na B3](#p-16) · 15

- [3. Tratamento de fluxos alternativos](#p-16) · 15

- [INSTRUÇÕES PARA HABILITAÇÃO](#p-18) · 17

- [Seção 1) Configurações prévias](#p-18) · 17

- [Passo 1.1) Obter o pacote de acesso no ambiente de CERT](#p-18) · 17

- [Passo 1.2) Obter token de autorização](#p-20) · 19

- [Passo 1.3) Health check – Chamar API para validar a autenticação e autorização](#p-21) · 20

- [Seção 2) Configuração dos serviços e credenciais do participante](#p-23) · 22

- [Passo 2.1) Configurar serviço e credenciais para a B3 obter token](#p-23) · 22

- [Passo 2.2) Implementação do serviço de confirmação](#p-25) · 24

- [Passo 2.2.1) Implementar serviço de confirmação (Versão Atual)](#p-25) · 24

- [Passo 2.2.2) Implementar serviço de confirmação (RCVM 210)](#p-27) · 26

- [Seção 3) Confirmação do investidor e retorno para a B3](#p-34) · 33

- [Passo 3.1) Implementar o front da confirmação nas aplicações ao investidor](#p-34) · 33

- [Passo 3.2) Retornar à B3 informando confirmação ou rejeição](#p-35) · 34

- [Passo 3.2.1) Retornar à B3 informando confirmação ou rejeição (Versão Atual)](#p-35) · 34

<a id="p-4"></a>

> PDF: [4][pdf-4] · página impressa 3

- [Passo 3.2.2) Retornar à B3 informando confirmação ou rejeição (Versão RCVM 210)](#p-37) · 36

Seção 4) Envio de portabilidades iniciadas nas Instituições de Origem ou Destino (RCVM 210) 45

- [Passo 4.1) Implementar o front para envio dos dados](#p-46) · 45

- [Passo 4.2) Envio da solicitação de Portabilidade à B3](#p-47) · 46

Seção 5) Serviço de recebimento de status das portabilidades iniciadas na Instituição de

- [Destino (RCVM 210)](#p-58) · 57

- [Passo 5.1) Retorno do status de Confirmação ou Rejeição](#p-59) · 58

Seção 6) Serviço de cancelamento das portabilidades iniciadas na Instituição de Origem e

- [Destino (RCVM 210)](#p-61) · 60

- [Passo 6.1) Implementar o front para envio dos dados](#p-62) · 61

- [Passo 6.2) Envio da solicitação de Cancelamento à B3](#p-62) · 61

- [Seção 7) Serviço de consulta das portabilidades (RCVM 210)](#p-68) · 67

- [Passo 7.1) Implementar a integração para consulta de portabilidades](#p-68) · 67

- [Passo 7.2) Parâmetros de Consulta](#p-68) · 67

- [Passo 7.3) Controle de Acesso e Escopo das Informações](#p-69) · 68

- [Passo 7.4) Estrutura das Informações Retornadas](#p-69) · 68

- [Passo 7.5) Fluxo de Consulta](#p-70) · 69

- [Passo 7.6) Envio da solicitação de Consulta à B3](#p-70) · 69

- [Seção 8) Envio de URLs e credenciais para a B3](#p-88) · 87

- [Passo 8.1) Envio das URLs e credenciais via Portal de serviços – CERT/HML](#p-88) · 87

- [Passo 8.2) Testes de portabilidade no ambiente de CERT/HML](#p-88) · 87

- [Passo 8.3) Envio das URLs e credenciais via Portal de serviços – PROD](#p-89) · 88

- [Seção 9) Principais Contatos e Links Importantes](#p-90) · 89

<a id="p-5"></a>

> PDF: [5][pdf-5] · página impressa 4

<a id="sec-3"></a>

## INTRODUÇÃO

<a id="sec-4"></a>

### Contexto

As Resoluções CVM nº 209 e 210 de 2024 introduziram novos requisitos para o processo de portabilidade de valores mobiliários e estabelece que o mercado deve se adequar a partir de 1º de julho de 2025.

A portabilidade digital visa substituir as operações manuais e em papel nas solicitações dos investidores durante as transferências de seus ativos, facilitando o processo de mudança de custodiantes, com mais rapidez e facilidade.

Uma das principais alterações da resolução é que os custodiantes, intermediários e central depositária devem disponibilizar interface digital aos investidores para solicitação de portabilidade.

Dessa forma, é necessário que os custodiantes estejam aptos a receber e tratar as solicitações de portabilidade recebidas pela central depositária da B3 via área do investidor.

Ainda, visando estabelecer uma comunicação eficiente e padronizada entre os custodiantes, ampliamos a solução para contemplar as solicitações de portabilidade recebidas diretamente pelos participantes, incluindo outros ativos que não estejam depositados na B3.

<a id="sec-5"></a>

### Área do investidor

A Área do investidor da B3 é uma plataforma web na qual o investidor se autentica e acessa seus dados de investimento: posição consolidada, extrato de movimentações, negociações realizadas, eventos provisionados, gráficos, relatórios, entre outros. Trata-se de um dos principais canais de comunicação entre a B3 e os investidores, contando com diversas funcionalidades que ajudam seus usuários a se informar e realizar tarefas. A autenticação dos usuários é feita pelo CPF e o cadastro vem dos diferentes sistemas de cadastro da B3, possibilitando relacionar os investidores às suas contas, dados cadastrais, posições e movimentações. Os dados exibidos na Área do investidor são diariamente carregados e referem-se ao fechamento do dia anterior (posição D-1).

<a id="sec-6"></a>

### Portabilidade digital

A B3 desenvolveu uma solução de Portabilidade digital na Área do investidor, permitindo que o investidor solicite, via tela, de forma digital, a transferência de seus investimentos de uma instituição financeira para a outra.

Além disso, ampliamos a solução para também contemplar a comunicação entre os participantes para tratar as solicitações de portabilidade recebidas diretamente das interfaces digitais dos custodiantes e incluir outros tipos de ativos que não estão depositados na B3.

<a id="p-6"></a>

> PDF: [6][pdf-6] · página impressa 5

<a id="sec-7"></a>

## VISÃO GERAL

Os investidores podem solicitar a portabilidade de investimentos por meio de interface digital disponibilizada pelos custodiantes, intermediários e central depositária.

Para auxiliar no entendimento do processo e padronizar a comunicação entre os participantes, organizamos o fluxo de portabilidade em duas etapas principais:

1. Solicitação da portabilidade; e

2. Efetivação da portabilidade.

O fluxo de Solicitação está disponível 24 horas, 7 dias por semana, para solicitação de portabilidade de valores mobiliários pelos investidores e pode ser realizado diretamente para o custodiante origem, custodiante destino ou para a central depositária via Área do investidor.

Esse procedimento viabiliza que o custodiante origem, onde os ativos a serem transferidos estão custodiados, confirme que o investidor solicitou a portabilidade a fim de mitigar riscos de portabilidade decorrente de fraude no cadastro ou acesso à conta do investidor na instituição destino.

O fluxo de Efetivação está disponível em dias úteis, durante o funcionamento dos sistemas dos participantes, e contempla a análise dos custodiantes, identificando eventuais impedimentos para a realização da portabilidade, troca de informações e a efetivação da movimentação do ativo para o custodiante de destino.

Esse procedimento considera as características de cada tipo de ativo, podendo ser: Listados; Balcão; Fundos não registrados na B3; e outros ativos que não estão na B3.

<a id="p-7"></a>

> PDF: [7][pdf-7] · página impressa 6

<a id="sec-8"></a>

## 1. Solicitação de portabilidade

Como mencionado anteriormente, os investidores podem solicitar a portabilidade, por meio de interface digital, para o custodiante de origem, custodiante de destino ou para a central depositária através da área do investidor.

Descreveremos cada um dos processos de solicitação a seguir:

<a id="sec-9"></a>

### 1.1. Portabilidade digital solicitada na área do investidor da B3

A Portabilidade de investimentos é uma funcionalidade da Área do investidor que permite aos investidores solicitarem a transferência de seus investimentos de uma instituição financeira para a outra. O investidor deverá iniciar o fluxo de solicitação na tela inicial do menu “Portabilidade” da Área do investidor, selecionando a instituição de onde deseja retirar seus investimentos. Ao selecionar a instituição o usuário será encaminhado para a página de solicitação, que conta com as seguintes etapas:

<a id="sec-10"></a>

#### 1.1.1 Etapas da solicitação pelo investidor

- Seleção da instituição de origem Investidor confirma a instituição de origem selecionada na tela inicial de portabilidade e seleciona a conta para portabilidade de listados, se houver mais de uma conta, para a portabilidade de balcão não é necessário a seleção de contas pelo investidor.

- Seleção dos produtos Investidor seleciona quais ativos e proventos (eventos em dinheiro provisionados) que deseja transferir, tal como suas quantidades. Para ativos, será possível solicitar a transferência parcial, isto é, se o investidor possui 100 quantidades, poderá transferir apenas 10, por exemplo. Já para proventos, não será possível solicitar a transferência parcial, e sim apenas do valor total.

- Seleção da instituição de destino Investidor seleciona a instituição e a conta de destino (quando for uma portabilidade de listados), isto é, a instituição e a conta para onde deseja transferir seus investimentos. Já para a portabilidade de balcão não é necessário a seleção de contas pelo investidor.

- Aceite dos termos e comando de transferir Investidor deverá ler e aceitar o termo antes de concluir a solicitação clicando no botão “Transferir”. Haverá a opção de ativar ou desativar o recebimento de notificações via e-mail sobre as atualizações da solicitação, e haverá também uma descrição dos próximos passos (sobre a etapa de confirmação).

Além disso, deverá consentir expressamente que aceita que a sua solicitação de portabilidade seja realizada para parte dos ativos solicitados, caso seja identificado algum impedimento que impeça a transferência de um ou mais ativos, ou somente se todos os ativos foram transferidos para o custodiante de destino.

- Confirmação Nesta etapa o investidor será orientado a acessar o site ou app da instituição de origem para confirmar que foi ele mesmo que realizou a solicitação de transferência. Trata-se de uma etapa para reforçar a segurança do processo e evitar fraudes, obrigando o usuário a passar também pela verificação de segurança da instituição financeira cedente para conseguir fechar o <a id="p-8"></a>processo de solicitação. Esta etapa é viabilizada por uma API que permite a comunicação entre Área do investidor e instituição de origem – este é o objeto principal desta documentação e será descrito de forma detalhada nas próximas seções. O investidor terá 4 horas para realizar a confirmação.

> PDF: [7][pdf-7]–[8][pdf-8]

- Acompanhamento O investidor poderá acompanhar o andamento de sua solicitação e solicitar o cancelamento por meio da funcionalidade de acompanhamento. Os dados da solicitação serão salvos no sistema da B3 durante o comando de “Transferir” e os principais cenários possíveis serão os seguintes:

Cenário de sucesso Principais status exibidos no acompanhamento:

  - Pendente – Aguardando confirmação na instituição de origem.

  - Confirmação realizada – Solicitação enviada. Aguardando o recebimento por parte das instituições de origem e destino.

  - Solicitação recebida pela instituição de origem – Em análise.

  - Portabilidade iniciada pela instituição de origem.

  - Portabilidade concluída com sucesso.

Cenário de falha na comunicação via API para possibilitar a confirmação No cenário em que há falha de comunicação entre Área do investidor e instituição de origem (falha na API), o investidor verá uma tela informando sobre o erro e possibilitando o reenvio da solicitação. Principais status exibidos no acompanhamento:

  - Pendente – Falha na comunicação com a instituição de origem. Aguardando o reenvio.

Cenário de rejeição do investidor no momento da confirmação Principais status exibidos no acompanhamento:

  - Pendente – Aguardando confirmação na instituição de origem.

  - Cancelada – Portabilidade não autorizada pelo investidor na instituição origem.

Cenário de não autorização do investidor dentro de 4h O investidor deverá confirmar ou rejeitar a solicitação no site ou app da instituição de origem dentro do período de 4 horas, contando a partir do momento em que a solicitação foi salva no sistema da Área do investidor (a solicitação é salva após o clique no botão “Transferir” da etapa de aceite de termo). Principais status exibidos no acompanhamento:

  - Pendente – Aguardando confirmação na instituição de origem.

  - Cancelada – Portabilidade não confirmada pelo investidor na instituição origem. Não houve confirmação dentro do prazo máximo de 4 horas.

Cenário de não autorização da solicitação por parte da instituição de origem Principais status exibidos no acompanhamento:

  - Pendente – Aguardando confirmação na instituição de origem.

  - Confirmação realizada – Solicitação enviada. Aguardando o recebimento por parte das instituições de origem e destino.

  - Solicitação recebida pela instituição de origem – Em análise.

<a id="p-9"></a>

> PDF: [9][pdf-9] · página impressa 8

  - Portabilidade não autorizada pela instituição de origem. (inclui motivo)

Cenário de erro ou falha na transferência Este cenário poderá ser originado por um erro sistêmico da própria instituição de origem ou por uma inconsistência na validação da depositária (B3). Principais status exibidos no acompanhamento:

  - Pendente – Aguardando confirmação na instituição de origem.

  - Confirmação realizada – Solicitação enviada. Aguardando o recebimento por parte das instituições de origem e destino.

  - Solicitação recebida pela instituição de origem – Em análise.

  - Portabilidade iniciada pela instituição de origem.

  - Portabilidade não realizada. Falha reportada pela instituição de origem.

Cenário de cancelamento a pedido do investidor O investidor poderá solicitar o cancelamento da solicitação (total ou item a item) enquanto estiver no status “Em análise”. Antes da confirmação e após o início do processamento da portabilidade o botão “Cancelar” estará desabilitado nas páginas de acompanhamento. Principais status exibidos no acompanhamento:

  - Pendente – Aguardando confirmação na instituição de origem.

  - Confirmação realizada – Solicitação enviada. Aguardando o recebimento por parte das instituições de origem e destino.

  - Solicitação recebida pela instituição de origem – Em análise.

  - Em cancelamento. Cancelamento solicitado pelo investidor.

  - Cancelada – Esta portabilidade foi cancelada a pedido do investidor. ou

  - Cancelamento não realizado. Portabilidade em processamento.

<a id="sec-11"></a>

#### 1.1.2. Etapas de confirmação do custodiante origem

A solicitação de portabilidade realizada via área do investidor da B3 deve ser confirmada pelo custodiante origem a fim de mitigar riscos de segurança no processo.

Para isso, é necessário que o custodiante disponibilize mecanismos para que o investidor valide sua solicitação por meio digital e que disponibilize API para que a B3 solicite autorização sempre que receber uma solicitação do investidor.

Fluxo simplificado entre B3 e custodiantes para confirmação da solicitação de portabilidade:

<a id="p-10"></a>

> PDF: [10][pdf-10] · página impressa 9

> Transcrição editorial da figura · [PDF, página 10][pdf-10]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Fluxo de Solicitação: Disponível 24x7 · Comunicação online via APIs.  
Fluxo de efetivação: Dias úteis e horário de funcionamento das instituições.  
Cadeado na figura: Custodiante origem.

| Fluxo | Nível na figura | Participante | Sentido | Participante | Ação | Interface / mensagem |
| --- | --- | --- | --- | --- | --- | --- |
| Solicitação | 1 | Investidor | → | B3 · Área do investidor | Solicita portabilidade | Interface Digital |
| Solicitação | 2 | B3 · Área do investidor | → | Custodiante origem | Solicita Autorização | API_request authorization |
| Solicitação | 3 | Investidor | → | Custodiante origem | Valida solicitação | Interface Digital |
| Solicitação | 4 | Custodiante origem | → | B3 · Área do investidor | Autorização OK | API_response_authorization |
| Efetivação | 5 | B3 · Área do investidor | → | Custodiante origem | Solicita portabilidade | Sese.037 – msg por ativo |
| Efetivação | 6 | B3 · Área do investidor | → | Custodiante destino | Solicita portabilidade | Sese.037 – msg por ativo |

![Figura do PDF, página 10](<Roteiro de certificação v.1.6 - figura 10.png>)

Conforme citado anteriormente, a confirmação do investidor no site/app da instituição de origem se dará por meio de uma comunicação via API. A Área do investidor acionará a API chamando o serviço de confirmação desenvolvido pela instituição de origem e informando no payload os dados do investidor e da solicitação.

A instituição de origem deverá disponibilizar ao investidor uma forma digital e segura de realizar essa confirmação ou rejeição, preferencialmente alertando-o por meio de uma notificação e exigindo uma autenticação para garantir a segurança do processo.

Após a confirmação do investidor, a instituição de origem responderá à Área do investidor acionando a API que chama o serviço de confirmação desenvolvido pela B3 e informando no payload os dados do investidor, da solicitação e o token da transação para fins de controle do custodiante origem ao longo do processo.

Este mecanismo é o objeto principal desta documentação e será mais detalhado no passo a passo da próxima seção.

É importante lembrar que o usuário deverá realizar a confirmação ou rejeição dentro do prazo de 4 horas informado na Área do Investidor e após esse período a solicitação será cancelada automaticamente. Recomenda-se a utilização de um agendamento para “expiração” da confirmação também na jornada desenvolvida pela instituição de origem. No caso de a instituição de origem responder a API com confirmação/rejeição após o prazo máximo ou responder novamente uma solicitação que já tenha sido respondida anteriormente será retornado um erro 400 (BadRequest) informando:

"Não foi possível confirmar a autenticação. O status da transferência é diferente de pendente."

Ao receber a confirmação por parte da instituição de origem, a Área do investidor gerará automaticamente uma mensagem que representa “oficialmente” a solicitação de portabilidade criada pelo investidor, e esta mensagem será enviada para as instituições de origem e de destino. Esta mensagem será trafegada pelo iMercado e representará um equivalente digital ao formulário STVM, contendo todas as informações necessárias para a realização da transferência.

Esse processo está sendo tratado como fluxo de efetivação e será detalhado em uma seção específica.

<a id="p-11"></a>

> PDF: [11][pdf-11] · página impressa 10

<a id="sec-12"></a>

### 1.2. Portabilidade solicitada no custodiante de origem

Caso o investidor tenha solicitado a portabilidade diretamente na interface digital do custodiante de origem, o custodiante poderá utilizar a solução de portabilidade disponível pela B3 para auxiliar na comunicação entre participantes e padronização do processo.

Fluxo simplificado entre B3 e custodiantes para iniciar o processo de portabilidade:

> Transcrição editorial da figura · [PDF, página 11][pdf-11]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Fluxo de Solicitação: Disponível 24x7 · Comunicação online via APIs.  
Fluxo de Efetivação: Dias úteis e horário de funcionamento das instituições.  
Cadeado na figura: Custodiante origem.

| Fluxo | Nível na figura | Participante | Sentido | Participante | Ação | Interface / mensagem |
| --- | --- | --- | --- | --- | --- | --- |
| Solicitação | 1 | Investidor | → | Custodiante origem | Solicita portabilidade | Interface Digital |
| Solicitação | 2 | Custodiante origem | → | B3 (Módulo STVM) | Informa portabilidade | API_transaction |
| Efetivação | 3 | B3 (Módulo STVM) | → | Custodiante origem | Solicita portabilidade | Sese.037 – msg por ativo |
| Efetivação | 3 | B3 (Módulo STVM) | → | Custodiante destino | Solicita portabilidade | Sese.037 – msg por ativo |

![Figura do PDF, página 11](<Roteiro de certificação v.1.6 - figura 11.png>)

Para isso é necessário que o custodiante informe para a B3, via API, a portabilidade recebida de seu investidor e quais foram os ativos solicitados, incluindo a categoria de cada ativo (Listados, Balcão, Fundos não registrados na B3 e Outros) que será utilizado para tratamento de fluxos distintos.

A B3 irá retornar o número de portabilidade para controle do custodiante e, até o próximo dia útil, irá direcionar as mensagens relativas ao fluxo de efetivação, conforme cada tipo de ativo, para os custodiantes origem e destino realizarem a análise e movimentação dos ativos.

Cada mensagem conterá um identificar único (CommonID) que será gerado pela B3 e deverá ser incluído pelos custodiantes nas operações de transferências nos sistemas das Centrais Depositárias da B3 ao final do processo. O fluxo de efetivação será detalhado em uma seção específica.

<a id="sec-13"></a>

### 1.3. Portabilidade solicitada no custodiante de destino

Caso o investidor tenha solicitado a portabilidade diretamente na interface digital do custodiante de destino, o custodiante poderá utilizar a solução de portabilidade disponível pela B3 para auxiliar na comunicação entre participantes e padronização do processo.

Fluxo simplificado entre B3 e custodiantes para confirmação da solicitação do investidor e início do processo de portabilidade:

<a id="p-12"></a>

> PDF: [12][pdf-12] · página impressa 11

> Transcrição editorial da figura · [PDF, página 12][pdf-12]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Fluxo de Solicitação: Disponível 24x7 · Comunicação online via APIs.  
Fluxo de Efetivação: Dias úteis e horário de funcionamento das instituições.  
Cadeado na figura: Custodiante origem.

| Fluxo | Nível na figura | Participante | Sentido | Participante | Ação | Interface / mensagem |
| --- | --- | --- | --- | --- | --- | --- |
| Solicitação | 1 | Investidor | → | Custodiante destino | Solicita portabilidade | Interface Digital |
| Solicitação | 2 | Custodiante destino | → | B3 (Módulo STVM) | Solicita Autorização | API_transaction |
| Solicitação | 3 | B3 (Módulo STVM) | → | Custodiante origem | Solicita Autorização | API_request authorization |
| Solicitação | 4 | Investidor | → | Custodiante origem | Valida solicitação | Interface Digital |
| Solicitação | 5 | Custodiante origem | → | B3 (Módulo STVM) | Autorização OK | API_response_authorization |
| Solicitação | 6 | B3 (Módulo STVM) | → | Custodiante destino | Autorização OK | API_status |
| Efetivação | 7 | B3 (Módulo STVM) | → | Custodiante destino | Solicita portabilidade | Sese.037 – msg por ativo |
| Efetivação | 7 | B3 (Módulo STVM) | → | Custodiante origem | Solicita portabilidade | Sese.037 – msg por ativo |

![Figura do PDF, página 12](<Roteiro de certificação v.1.6 - figura 12.png>)

O custodiante deve requisitar a autorização da portabilidade recebida pelo seu investidor para a B3, informando a relação de ativos solicitados, ou alternativamente, se foi solicitado a portabilidade de todos os ativos.

A B3 irá retornar o número de portabilidade para controle do custodiante (destino) e solicitar a confirmação do investidor no custodiante origem (processo similar ao realizado na portabilidade recebida pela central depositária via Área do investidor).

A instituição de origem deverá disponibilizar ao investidor uma forma digital e segura de realizar essa confirmação ou rejeição, preferencialmente alertando-o por meio de uma notificação e exigindo uma autenticação para garantir a segurança do processo.

Após a confirmação do investidor, a instituição de origem utilizará a API de confirmação desenvolvido pela B3, informando no payload os dados do investidor, da solicitação e o token obtido na comunicação. Caso tenha sido solicitado a portabilidade de todos os ativos, também informar a relação de ativos a serem transferidos, incluindo a categoria de cada ativo (Listados, Balcão, Fundos não registrados na B3 e Outros) que será utilizado para tratamento de fluxos distintos.

É importante lembrar que o usuário deverá realizar a confirmação ou rejeição dentro do prazo informado pelo custodiante (obs. considerar inicialmente 4 horas como padrão) e após esse período a solicitação será cancelada na B3. Recomenda-se a utilização de um agendamento para “expiração” da confirmação também na jornada desenvolvida pela instituição de origem e destino. No caso de a instituição de origem responder a API com confirmação/rejeição após o prazo máximo ou responder novamente uma solicitação que já tenha sido respondida anteriormente será retornado um erro 400 (BadRequest) informando:

"Não foi possível confirmar a autenticação. O status da transferência é diferente de pendente."

Ao receber a confirmação por parte da instituição de origem, a B3 informará o custodiante destino via API a resposta do investidor. Em seguida será gerado automaticamente uma mensagem que representa “oficialmente” a solicitação de portabilidade criada pelo investidor, e esta mensagem será enviada para as instituições de origem e de destino. Esta mensagem será trafegada pelo iMercado e representará um equivalente digital ao formulário STVM, contendo todas as informações necessárias para a realização da transferência. A B3, até o próximo dia útil, irá direcionar as mensagens relativas ao fluxo de efetivação, conforme cada <a id="p-13"></a>tipo de ativo, para os custodiantes origem e destino realizarem a análise e movimentação dos ativos.

> PDF: [12][pdf-12]–[13][pdf-13]

Cada mensagem conterá um identificar único (CommonID) que será gerado pela B3 e deverá ser incluído pelos custodiantes nas operações de transferências nos sistemas das Centrais Depositárias da B3 ao final do processo.

O fluxo de efetivação será detalhado em seção específica abaixo.

<a id="sec-14"></a>

## 2. Efetivação da portabilidade

Ao ser concluído a etapa de solicitação, com a confirmação do investidor pelo custodiante origem, inicia-se a etapa de efetivação da portabilidade.

Nesse processo, a B3 gerará automaticamente uma mensagem que representa “oficialmente” a solicitação de portabilidade criada pelo investidor, e que será enviada para as instituições de origem e de destino.

Esta mensagem será trafegada pelo iMercado e representará o equivalente digital ao formulário STVM, contendo todas as informações necessárias para a realização da transferência, respeitando as características de cada ativo.

Para receber e enviar mensagens do iMercado as instituições deverão ter contratada sessão do iMercado e deverá adquirir ou desenvolver um sistema de leitura e envio desse tipo de mensageria.

Após receber a mensagem inicial de solicitação de portabilidade gerada pela B3 (sese.037), as instituições deverão reportar o recebimento, enviando automaticamente uma resposta com status de “solicitação recebida” e em seguida seguir com as análises da portabilidade em questão. Todas as mensagens enviadas pelos sistemas das instituições envolvidas serão salvas no banco de dados da B3 e algumas atualizarão o status da solicitação na área de acompanhamento de status da portabilidade.

As mensagens serão tratadas em fluxos distintos, a depender do tipo de ativo, para facilitar o tratamento dos custodiantes, sendo separado por:

  - Listados;

  - Balcão;

  - Fundos não registrados na B3; e

  - Outros ativos.

Descreveremos cada um dos processos a seguir:

<a id="sec-15"></a>

### 2.1. Listados

Para receber e enviar mensagens do iMercado para ativos Listados, ou respectivos proventos, os participantes deverão ter contratado a sessão 30 do iMercado (por CNPJ) e adquirir ou desenvolver um sistema de leitura e envio desse tipo de mensageria.

<a id="p-14"></a>

> PDF: [14][pdf-14] · página impressa 13

A B3 disponibiliza a tela IMBW, que permite aos custodiante envolvidos consultar as solicitações recebidas, seja como custodiante de origem ou de destino. Essa tela não possui integração com os sistemas transacionais (CAC, NoMe, Hub Fundos RTM e outros).

Após analisar a solicitação e constatar que a portabilidade pode ser efetuada, a instituição de origem deverá enviar uma mensagem de comando de transferência (SESE.023) para a Depositária da B3. No caso de sucesso ambos os participantes receberão uma SESE.025.

O comando de transferência para a Depositária da B3 deve conter o CommonID, identificador único por ativo informado na mensagem de solicitação da portabilidade para o custodiante.

Caso seja uma solicitação de transferência de ativos com características de Renda Fixa a instituição de origem envia uma SESE.023 e recebe uma SESE.024 informando o status de “pendente de aprovação por parte da instituição de destino”. Neste caso a instituição de destino recebe uma SESE.037 com os dados da transferência e aprova com uma BVMF.800. Após aprovação da instituição de destino, os custodiantes envolvidos no fluxo recebem a mensagem SESE.025 confirmando a transferência.

Para enviar e receber mensagens da depositária a instituição de origem deverá ter contratada a sessão 70 e deverá adquirir ou desenvolver um sistema de leitura e envio desse tipo de mensageria.

O sistema da depositária fará as validações automáticas necessárias e responderá para a instituição de origem informando sucesso ou falha na transferência do saldo entre as contas solicitadas. A instituição de origem deverá reportar automaticamente esta atualização de status via iMercado para a Área do investidor, concluindo o processo de transferência e atualização de status da portabilidade.

<a id="sec-16"></a>

### 2.2. Balcão

Para receber e enviar mensagens do iMercado para ativos do Balcão B3, os participantes deverão ter contratado a sessão 30 do iMercado (por CNPJ) e adquirir ou desenvolver um sistema de leitura e envio desse tipo de mensageria.

A B3 disponibiliza a tela IMBW, que permite aos custodiante envolvidos consultar as solicitações recebidas, seja como custodiante de origem ou de destino. Essa tela não possui integração com os sistemas transacionais (CAC, NoMe, Hub Fundos RTM e outros).

Os participantes também deverão realizar a vinculação entre contas SINCAD e NoMe para a utilização do iMercado mencionado. Para a realização do procedimento é necessário acessar o sistema NoMe nas funções: Controle de Acesso > Família > Manutenção > Inclusão de Participante SINCAD Integra ou Controle de Acesso > Família > Manutenção > Manutenção de Participante SINCAD Integra, os perfis de acesso no NoMe para realizar a vinculação são de Administrador e Supervisor e as categorias no cadastro SINCAD aceitas são ACST (Agente de Custódia) e CUSB (Custodiante de Balcão).

Após analisar a solicitação e constatar que a portabilidade pode ser efetuada, os participantes deverão realizar a operação de Transferência Sem Financeiro (53) via API (Transfer), Arquivo (LCOP) ou Tela no sistema NoMe.

<a id="p-15"></a>

> PDF: [15][pdf-15] · página impressa 14

O lançamento da operação no NoMe deve conter o CommonID, identificador único por ativo informado na mensagem de solicitação da portabilidade, além de outras informações do ativo como Preço Unitário (PU) e Data de Aquisição.

Os participantes poderão consultar os dados de PU e Data de Aquisição através da função Operações>>Controle de Saldo Analítico>>PU e Data de Aquisição – Saldo Analítico no sistema NoMe. Até o momento, os dados estão disponíveis para as Debentures (DEB) a partir de setembro de 2023 e os Certificado de Depósito Bancário (CDB) em regime depositados a partir de outubro de 2024, considerando todas as operações que movimentam saldo.

Caso os participantes queiram utilizar a automatização para obter os dados de Características de ativos e Agenda de eventos deverão desenvolver a solução através da solução e-Watcher.

<a id="sec-17"></a>

### 2.3. Fundos não registrados na B3

Para receber e enviar mensagens do iMercado para fundos não registrados na B3, os participantes deverão ter contratado a sessão 30 do iMercado (por CNPJ) e adquirir ou desenvolver um sistema de leitura e envio desse tipo de mensageria.

A B3 disponibiliza a tela IMBW, que permite aos custodiante envolvidos consultar as solicitações recebidas, seja como custodiante de origem ou de destino. Essa tela não possui integração com os sistemas transacionais (CAC, NoMe, Hub Fundos RTM e outros).

Este fluxo se aplica apenas para fundos não registrados na B3 em que os participantes envolvidos (custodiantes de origem, custodiante de destino e administrador do fundo) utilizem a solução da RTM (Hub Fundos).

Neste caso, a B3 disponibilizará a comunicação para os custodiantes via iMercado (SESE.037) e conforme combinado em GT’s (Grupos de Trabalho) e a pedido dos participantes a responsabilidade de inserir a solicitação para a RTM será do custodiante origem (distribuidor cedente) no processo de portabilidade do fundo, portanto, a B3 não irá inserir a solicitação no Hub Fundos.

A operacionalização deste processo poderá ser realizada via plataforma Hub Fundos da RTM para apoiar nas informações e comunicação entre os participantes envolvidos.

Fluxo simplificado entre B3, Custodiantes e RTM para solicitação e início da efetivação de portabilidade:

<a id="p-16"></a>

> PDF: [16][pdf-16] · página impressa 15

> Transcrição editorial da figura · [PDF, página 16][pdf-16]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Fluxo de Solicitação: Disponível 24x7 · Comunicação online via APIs.  
Fluxo de Efetivação: Dias úteis e horário de funcionamento das instituições.  
Cadeado na figura: Custodiante origem.

| Fluxo | Nível na figura | Participante | Sentido | Participante | Ação | Interface / mensagem |
| --- | --- | --- | --- | --- | --- | --- |
| Solicitação | 1 | Investidor | → | Custodiante destino | Solicita portabilidade | Interface Digital |
| Solicitação | 2 | Custodiante destino | → | B3 (Módulo STVM) | Solicita Autorização | API_transaction |
| Solicitação | 3 | B3 (Módulo STVM) | → | Custodiante origem | Solicita Autorização | API_request authorization |
| Solicitação | 4 | Investidor | → | Custodiante origem | Valida solicitação | Interface Digital |
| Solicitação | 5 | Custodiante origem | → | B3 (Módulo STVM) | Autorização OK/NOK | API_response_authorization |
| Solicitação | 6 | B3 (Módulo STVM) | → | Custodiante destino | Autorização OK/NOK | API_status |
| Solicitação | 7 | B3 (Módulo STVM) | ↔ | RTM |  | API_consulta |
| Efetivação | 8 | B3 (Módulo STVM) | → | Custodiante destino | Solicita portabilidade | Sese.037 – msg por ativo |
| Efetivação | 8 | B3 (Módulo STVM) | → | Custodiante origem | Solicita portabilidade | Sese.037 – msg por ativo |
| Fluxo via RTM | 9 | Custodiante origem | ↔ | RTM |  |  |
| Fluxo via RTM | 10 | Custodiante destino | ↔ | RTM |  |  |
| Fluxo via RTM | 10 | RTM | ↔ | Administrador Fundo |  |  |

![Figura do PDF, página 16](<Roteiro de certificação v.1.6 - figura 16.png>)

<a id="sec-18"></a>

### 2.4. Outros ativos não custodiados na B3

Para receber e enviar mensagens do iMercado dos demais ativos não tratados nos fluxos anteriores, os participantes deverão ter contratado a sessão 30 do iMercado e adquirir ou desenvolver um sistema de leitura e envio desse tipo de mensageria.

A B3 disponibiliza a tela IMBW, que permite aos custodiante envolvidos consultar as solicitações recebidas, seja como custodiante de origem ou de destino. Essa tela não possui integração com os sistemas transacionais (CAC, NoMe, Hub Fundos RTM e outros).

Após analisar a solicitação e constatar que a portabilidade pode ser efetuada, os participantes deverão realizar as portabilidades nos respectivos sistemas envolvidos.

<a id="sec-19"></a>

## 3. Tratamento de fluxos alternativos

Ao analisar a solicitação de portabilidade os participantes podem se deparar com situações que demandam um tratamento diferenciado ou até mesmo o cancelamento da solicitação.

Abaixo segue a relação de possibilidade e respectivos tratamentos para essas situações:

- Informar a extensão do prazo previsto Caso o custodiante origem não consiga cumprir a efetivação da portabilidade dentro do prazo previsto na regulação vigente, deve informar o investidor sobre a extensão do prazo estimado.

Nesse caso, o custodiante envia a mensagem sese.037 via iMercado para a B3, informando a atualização do prazo previsto.

- Cancelamento solicitado pelo investidor O investidor pode solicitar o cancelamento da portabilidade através da mensagem sese.020 quando o status, do campo 4.6.1.1.1 - Identification (Status da Transferência) da mensagem sese.037 estiver Em Análise (0008 – Entry), para esse cenário os custodiantes envolvidos responderão com a mensagem sese.027. Caso o status seja diferente de Em Análise o investidor não conseguirá solicitar o cancelamento pela Área do Investidor.

<a id="p-17"></a>

> PDF: [17][pdf-17] · página impressa 16

**Considerações:**

O investidor somente poderá solicitar o cancelamento da portabilidade na interface digital que recebeu a sua solicitação original, enquanto o status estiver Em Análise.

A opção de cancelamento deve estar disponível ao investidor pelo menos até um dia após a solicitação da portabilidade, desde que não tenha sido efetivada pelo custodiante origem.

- Cancelamento informado pelo custodiante, impedimento insuperável Caso o custodiante origem identifique algum impedimento insuperável para a portabilidade, deve informar o investidor o motivo para o cancelamento da solicitação.

Nesse caso, o custodiante envia a mensagem sese.037 via iMercado para a B3, informando o status de Rejeição (0006 – Rejected) através do campo 4.6.1.1.1 – Identification e utilizará os motivos já padronizados pelo campo (4.6.1.2. 1.1 – Identification) na lista de domínios do ExternalReasonRejectionCode.

- Portabilidade integral, sem a possibilidade de transferências de parte dos ativos Caso os custodiantes identifiquem uma solicitação de Portabilidade Total, essa análise é possível através da mensagem Supl. sese.037 no campo (2.9 – TotalPortabilityIndicator) e posterior a análise, o custodiante destino envia uma mensagem sese.037 para o custodiante origem através do campo 4.6.1.1.1 - Identification (Status da Transferência) com os status (0016 - Aceita Portabilidade Total ou 0017- Rejeita Portabilidade Total).

<a id="p-18"></a>

> PDF: [18][pdf-18] · página impressa 17

<a id="sec-20"></a>

## INSTRUÇÕES PARA HABILITAÇÃO

O objetivo é orientar os participantes quanto ao processo de habilitação para portabilidade digital junto à Área do investidor da B3.

Nas próximas seções o leitor encontrará as instruções detalhadas para realizar todas as etapas do processo, passando pelas configurações prévias, implementação de serviços, envio dos dados para a B3, testes no ambiente de Homologação (CERT) e habilitação em produção (PROD).

<a id="sec-21"></a>

## Seção 1) Configurações prévias

Nesta seção será descrito como o participante deverá obter o pacote de acesso, obter o token de autorização e fazer uma primeira validação “healthcheck”, garantindo previamente que os sistemas do participante e da B3 conseguirão se integrar de forma segura no sentido Participante > B3.

<a id="sec-22"></a>

### Liberação de IPs para Conectividade com o Ambiente de Certificação

Para garantir a conectividade entre a infraestrutura da B3 e o ambiente de certificação do Hub de Portabilidade que atende à RCVM 210, é necessário que os participantes liberem os seguintes endereços IP na configuração de sua rede, quando estes possuírem alguma regra de firewall mais restrita:

- 20.201.18.50

- 20.201.17.157

- 20.226.199.65

- 191.235.52.14

- 191.235.203.126

- 20.201.83.68

Certifique-se de que sua equipe de rede ou responsável técnico realize a liberação desses IPs nas regras de segurança de firewall ou proxy. Caso tenha dúvidas ou encontre dificuldades, entre em contato com o suporte técnico da B3 para mais informações.

<a id="sec-23"></a>

### Passo 1.1) Obter o pacote de acesso no ambiente de CERT

O endpoint da API de negócio de confirmação implementa Mutual TLS 1.2 Authentication (também conhecido como Two-Way TLS 1.2 Authentication) para autenticar e OAuth 2.0 para autorizar sua aplicação.

Seguindo os passos a seguir será possível validar a comunicação entre a ponta do participante e a B3.

<a id="p-19"></a>

> PDF: [19][pdf-19] · página impressa 18

Para implementar o padrão de segurança você irá precisar dos certificados digitais e senha, necessários na implementação do Mutual TLS 1.2 Authentication e do client_id e client_secret (duas strings que funcionam como usuário e senha) para obtenção do token de autorização.

Esse conjunto de arquivos será chamado de "pacote de acesso" neste manual. O pacote de acesso te identifica unicamente na B3, ele é seu passaporte e deve ser armazenado com segurança. Alguém com acesso a esses arquivos poderá se passar por você.

No ambiente de CERT você poderá obter o pacote de acessos através da API abaixo:

```http
POST /api/acesso/autosservico/stvm
Host: apib3i-cert.b3.com.br
Content-Type: application/json
{
"nome": "Nome do participante",
"documento": "12345678000190",
"email": "email@email.com.br"
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Pode ser vazio/nulo? | Descrição |
| --- | --- | --- | --- | --- | --- |
| [19][pdf-19] | `“nome”` | String | Sim | Não | Máximo 120 caracteres |
| [19][pdf-19] | `“documento”` | String | Sim | Não | CNPJ do participante, apenas números |
| [19][pdf-19] | `“email”` | String | Sim | Não | Email válido, será o destinatário do email contendo o pacote de acessos |

Ao consumir essa API com sucesso, você receberá o retorno:

**HTTP Status**: `200 OK`

**Corpo**

```json
{
"status": "Sucesso",
"mensagem": "O pacote de acesso foi enviado para o email informado."
}
```

O pacote de acessos será enviado como um arquivo .zip anexo ao e-mail indicado no comando executado. O conteúdo do arquivo será o seguinte:

- XXX.cer, XXX.key, XXX.p12 e XXX_senha_p12.txt (certificados digitais e senha)

- XXX_client_id_secret.txt (client_id e client_secret)

Onde:

XXX = CNPJ do participante.

Atenção: Caso o pacote de acesso seja gerado mais de uma vez, os pacotes anteriores se tonarão inválidos e suas credenciais deverão ser desconsideradas.

<a id="p-20"></a>

> PDF: [20][pdf-20] · página impressa 19

<a id="sec-24"></a>

### Passo 1.2) Obter token de autorização

Para obter o token de autorização à API, precisamos do client_id e client_secret que foram obtidos no passo anterior e consumir a seguinte API:

- Caso o “Content-Type” seja “application/x-www-form-urlencoded”

```http
POST /4bee639f-5388-44c7-bbac-cb92a93911e6/oauth2/v2.0/token
Host: login.microsoftonline.com
Content-Type: application/x-www-form-urlencoded
grant_type=client_credentials&client_id=0c991613-4d90-454d-8685-
d466a47669cb&client_secret=3OPOIdg6KDMeWUE-hLf0_b5T6__VFe82-
u&scope=98ddf4b0-f66d-4c96-97ea-9e30306599e7%2F.default
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Pode ser vazio/nulo? | Descrição |
| --- | --- | --- | --- | --- | --- |
| [20][pdf-20] | `“grant_type”` | String | Sim | Não | Valor fixo "client_credentials" |
| [20][pdf-20] | `“client_id”` | String | Sim | Não | String "Client_ID" recebida no arquivo XXX_client_id_secret.txt |
| [20][pdf-20] | `“client_secret”` | String | Sim | Não | String "Secret" recebida no arquivo XXX_client_id_secret.txt |
| [20][pdf-20] | `“scope”` | String | Sim | Não | Valor fixo "98ddf4b0-f66d-4c96-97ea- 9e30306599e7%2F.default" |

- Caso o “Content-Type” seja “multipart/form-data”

```http
POST /4bee639f-5388-44c7-bbac-cb92a93911e6/oauth2/v2.0/token
Host: login.microsoftonline.com
Content-Type: multipart/form-data
grant_type=client_credentials&client_id=0c991613-4d90-454d-8685-
d466a47669cb&client_secret=3OPOIdg6KDMeWUE-hLf0_b5T6__VFe82-
u&scope=98ddf4b0-f66d-4c96-97ea-9e30306599e7/.default
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Pode ser vazio/nulo? | Descrição |
| --- | --- | --- | --- | --- | --- |
| [20][pdf-20] | `“grant_type”` | String | Sim | Não | Valor fixo "client_credentials" |
| [20][pdf-20] | `“client_id”` | String | Sim | Não | String "Client_ID" recebida no arquivo XXX_client_id_secret.txt |
| [20][pdf-20] | `“client_secret”` | String | Sim | Não | String "Secret" recebida no arquivo XXX_client_id_secret.txt |
| [20][pdf-20] | `“scope”` | String | Sim | Não | Valor fixo "98ddf4b0-f66d-4c96-97ea- 9e30306599e7/.default" |

<a id="p-21"></a>

> PDF: [21][pdf-21] · página impressa 20

Ao consumir essa API com sucesso, o participante receberá o retorno:

**HTTP Status**: `200 OK`

**Corpo**

```json
{
"token_type": "Bearer",
"expires_in": 3599,
"ext_expires_in": 3599,
"access_token":
"eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1hFZyJ9.eyJhdWQiOiI5OGRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTciLCJpc3MiOiJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vNGJlZTYzOWYtNTM4OC00NGM3LWJiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4MTcsIm5iZiI6MTYyNzY1NzgxNywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4TmwxWFIrQVFBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEiLCJvaWQiOiI0NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJVQW4yUHVTNGhUeDBTN3JNdVNxVGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiIsInN1YiI6IjQ1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ0ODJjMzg5NzFjOSIsInRpZCI6IjRiZWU2MzlmLTUzODgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbEZtc2tlTEF5a1pjcXcwQUEiLCJ2ZXIiOiIyLjAifQ.B-5n4jm3WaEdxoPt-iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5FMxjHj035N4SjgjBVQTkiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjSRhy0ZCBTh-Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4-twQQi2KcWJNkpdRsXkUnkC-M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g"
}
```

Onde:

| PDF | Atributo | Descrição |
| --- | --- | --- |
| [21][pdf-21] | `"token_type"` | Exibe o tipo de token de segurança que foi emitido. Sempre será "Bearer" |
| [21][pdf-21] | `"expires_in"` | "ext_expires_in": Tempo de validade do token em segundos. Depois desse tempo o token NÃO será mais válido, sendo necessária a geração de um novo token. Sempre será "3599" segundos (1 hora) |
| [21][pdf-21] | `"accesss_token"` | Token de autorização. Será necessário informá-lo no cabeçalho da requisição da API que deseja consumir |

<a id="sec-25"></a>

### Passo 1.3) Health check – Chamar API para validar a autenticação e autorização

Para consumir a API de validação será necessário apresentar o conjunto de certificados e senha obtidos no passo 1.1 e o token de acesso, obtido no passo 1.2 (atributo "access_token")

O token deverá ser apresentado num cabeçalho "Authorization", com conteúdo "Bearer + espaço + access_token".

```http
GET /api/acesso/healthcheck
Host: apib3i-cert.b3.com.br:2443
Authorization: Bearer
```

<a id="p-22"></a>

> PDF: [22][pdf-22] · página impressa 21

```text
eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1h
FZyJ9.eyJhdWQiOiI5OGRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTciLCJpc3MiOi
JodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vNGJlZTYzOWYtNTM4OC00NGM3LW
JiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4MTcsIm5iZiI6MTYyNzY1Nzgx
NywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4TmwxWFIrQV
FBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEi
LCJvaWQiOiI0NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJ
VQW4yUHVTNGhUeDBTN3JNdVNxVGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiI
sInN1YiI6IjQ1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ0ODJjMzg5NzFjOSIsInRpZCI6IjRiZ
WU2MzlmLTUzODgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbEZtc2tlTEF5a
1pjcXcwQUEiLCJ2ZXIiOiIyLjAifQ.B-5n4jm3WaEdxoPt-
iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5F
MxjHj035N4SjgjBVQTkiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjS
Rhy0ZCBTh-
Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4-
twQQi2KcWJNkpdRsXkUnkC-
M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g
```

A apresentação de certificado de cliente (Mutual TLS 1.2 Authentication) pode ser implementada de várias formas, de acordo com a linguagem de sua aplicação (JAVA, C#, Python etc.) ou software de requisição HTTP (Postman, JMETER, cURL etc.) que esteja usando. Para fins didáticos, mostraremos como executar essa requisição apresentando certificado de cliente utilizando cURL de uma máquina Linux:

```bash
curl \
--cert XXX.cer:SENHA \
--key XXX.key \
--k --request GET 'https://apib3i-cert.b3.com.br:2443/api/acesso/healthcheck' \
--header 'Authorization: Bearer
eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1h
FZyJ9.eyJhdWQiOiI5OGRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTciLCJpc3MiOi
JodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vNGJlZTYzOWYtNTM4OC00NGM3LW
JiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4MTcsIm5iZiI6MTYyNzY1Nzgx
NywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4TmwxWFIrQV
FBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEi
LCJvaWQiOiI0NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJ
VQW4yUHVTNGhUeDBTN3JNdVNxVGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiI
sInN1YiI6IjQ1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ0ODJjMzg5NzFjOSIsInRpZCI6IjRiZ
WU2MzlmLTUzODgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbEZtc2tlTEF5a
1pjcXcwQUEiLCJ2ZXIiOiIyLjAifQ.B-5n4jm3WaEdxoPt-
iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5F
MxjHj035N4SjgjBVQTkiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjS
Rhy0ZCBTh-
Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4-
twQQi2KcWJNkpdRsXkUnkC-
M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g'
```

<a id="p-23"></a>

> PDF: [23][pdf-23] · página impressa 22

Onde:

| PDF | Atributo | Descrição |
| --- | --- | --- |
| [23][pdf-23] | `XXX.cer` | Arquivo obtido no passo 1 |
| [23][pdf-23] | `XXX.key` | Arquivo obtido no passo 1 |
| [23][pdf-23] | `SENHA` | String obtida no passo 1, dentro do arquivo XXX_senha_p12.txt |

O retorno será:

**HTTP Status**: `200 OK`

**Corpo**

```json
{
"status": "Sucesso",
"mensagem": "Autenticação e autorização do usuário XXX validado com sucesso"
}
```

<a id="sec-26"></a>

## Seção 2) Configuração dos serviços e credenciais do participante

Nesta seção serão descritos os serviços que deverão ser implementados pelo participante e quais credenciais deverão ser geradas para possibilitar a comunicação entre os sistemas no sentido B3 > Participante.

<a id="sec-27"></a>

### Passo 2.1) Configurar serviço e credenciais para a B3 obter token

O participante deverá desenvolver um serviço que retorne um token JWT válido quando a B3 acionar a comunicação via API com o participante. Este acionamento ocorrerá a partir da solicitação de portabilidade de um investidor na Área do investidor e será o primeiro contato entre os sistemas quando uma solicitação for iniciada. Nas próximas seções explicaremos como a URL deste serviço deverá ser informada à B3, mas neste passo é importante salientar que esta URL não precisa ter nenhum formato específico e fica à critério do participante.

O participante deverá gerar as credenciais nos mesmos moldes do que foi descrito na seção anterior: um certificado mTLS (Mutual TLS 1.2), sua senha e as credenciais client_id e client_secret para serem usados pela B3 na obtenção do token. Poderá ser gerado também um scope, mas o scope é opcional e seu uso fica a critério do participante. Nas próximas seções explicaremos como essas credenciais deverão ser informadas à B3, mas neste passo é importante salientar algumas características de formato de cada uma delas:

- O certificado deverá estar no padrão .pfx e a senha no formato PKCS #12. A B3 não aceitará certificado nem senha em outros formatos.

- O client_id e client_secret serão incluídos no corpo (body) da mensagem do tipo POST com os nomes “client_id” e “client_secret”. Não deverá ser usado nenhum tipo de encoding para mascaramento dessas informações na obtenção do token.

- O Scope também será incluído no corpo (body) da mensagem do tipo POST com o nome “scope”. Necessário ser URL encoded, então “/” deverá ser substituído por "%2F".

Exemplo de chamada da B3 para obtenção de token:

<a id="p-24"></a>

> PDF: [24][pdf-24] · página impressa 23

```bash
curl POST 'https://{URL_Token}\
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'grant_type=client_credentials' \
--data-urlencode 'client_id=0c991613-4d90-454d-8685-d466a47669cb' \
--data-urlencode 'client_secret=3OPOIdg6KDMeWUE-hLf0_b5T6__VFe82-u' \
--data-urlencode 'scope=98ddf4b0-f66d-4c96-97ea-9e30306599e7%2Fdefault'
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Pode ser vazio/nulo? | Descrição |
| --- | --- | --- | --- | --- | --- |
| [24][pdf-24] | `“Content-Type”` | String | Sim | Não | Valor fixo "application/x-www-form-urlencoded" |
| [24][pdf-24] | `“grant_type”` | String | Sim | Não | Valor fixo "client_credentials" |
| [24][pdf-24] | `“client_id”` | String | Sim | Não | String "client_id" enviada à B3 pelo participante |
| [24][pdf-24] | `“client_secret”` | String | Sim | Não | String "cliente_secret" enviada à B3 pelo participante |
| [24][pdf-24] | `“scope”` | String | Sim | Não | String “scope” enviada à B3 pelo participante |

Ao consumir essa API com sucesso, o retorno para a B3 deverá ser:

**HTTP Status**: `200 OK`

**Corpo**

```json
{
"token_type": "Bearer",
"expires_in": 3599,
"access_token":
"eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1hFZyJ9.eyJhdWQiOiI5OGRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTciLCJpc3MiOiJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vNGJlZTYzOWYtNTM4OC00NGM3LWJiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4MTcsIm5iZiI6MTYyNzY1NzgxNywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4TmwxWFIrQVFBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEiLCJvaWQiOiI0NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJVQW4yUHVTNGhUeDBTN3JNdVNxVGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiIsInN1YiI6IjQ1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ0ODJjMzg5NzFjOSIsInRpZCI6IjRiZWU2MzlmLTUzODgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbEZtc2tlTEF5a1pjcXcwQUEiLCJ2ZXIiOiIyLjAifQ.B-5n4jm3WaEdxoPt-iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5FMxjHj035N4SjgjBVQTkiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjSRhy0ZCBTh-Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4-twQQi2KcWJNkpdRsXkUnkC-M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g"
}
```

<a id="p-25"></a>

> PDF: [25][pdf-25] · página impressa 24

Onde:

| PDF | Atributo | Descrição |
| --- | --- | --- |
| [25][pdf-25] | `"token_type"` | Exibe o tipo de token de segurança que foi emitido. Sempre será "Bearer" |
| [25][pdf-25] | `"expires_in"` | Tempo de validade do token em segundos. Depois desse tempo o token NÃO será mais válido, sendo necessária a geração de um novo token. Sempre será "3599" segundos (1 hora) |
| [25][pdf-25] | `"accesss_token"` | Token de autorização. Será utilizado pela B3 no cabeçalho da requisição da API descrita no próximo passo. |

<a id="sec-28"></a>

### Passo 2.2) Implementação do serviço de confirmação

O participante deverá implementar um serviço que, após obtido o token citado no passo anterior, permita que o participante receba os dados do investidor e da solicitação e disponibilize ao investidor uma forma de confirmar ou rejeitar a solicitação em sua interface digital (site ou app, de preferência ambas).

Nos passos seguintes 2.2.1 e 2.2.2 explicaremos como a URL deste serviço deverá ser informada à B3, o modelo de payload e a descrição dos campos a serem informados, sendo que, o passo 2.2.1 descreve a versão vigente deste fluxo, já o passo 2.2.2 descreve a versão para atender a RCVM 210.

Caso a Instituição esteja se certificando para a portabilidade digital (STVM) através do Portal Área do Investidor (B3i) antes da implantação da RCVM 210, deve implementar o passo 2.2.1 e posteriormente o 2.2.2, porém se a Instituição só irá se integrar ao Portal Área do Investidor (B3i) após a disponibilidade do novo fluxo referente a RCVM 210, deverá implementar somente o passo 2.2.2.

<a id="sec-29"></a>

#### Passo 2.2.1) Implementar serviço de confirmação (Versão Atual)

Na próxima seção explicaremos como a URL deste serviço deverá ser informada à B3, mas neste passo é importante salientar algumas características de formato desta URL:

“{host_custodiante}/api/request-authorizations/v1/investors”

Sendo:

{host_custodiante} = Host do serviço do custodiante

Exemplo:

Para {host_custodiante} = “https://exemplo.com.br”

A URL seria: “https://exemplo.com.br/api/request-authorizations/v1/investors”

Para {host_custodiante} = “https://exemplo.com.br/stvm”

A URL seria: “https://exemplo.com.br/stvm/api/request-authorizations/v1/investors”

Para {host_custodiante} = “https://exemplo.com/stvm-b3”

A URL seria: “https://exemplo.com/stvm-b3/api/request-authorizations/v1/investors”

<a id="p-26"></a>

> PDF: [26][pdf-26] · página impressa 25

**Exemplo de payload**

O quadro abaixo mostra um exemplo de payload que será enviado pela B3 no momento da chamada da API de confirmação. O exemplo mostra um ativo que teve solicitação de transferência tanto do ativo quanto de um provento, outro que é só do ativo e outro que é só do provento. Em caso de sucesso no recebimento da chamada, o participante deverá retornar o objeto recebido (mesmo payload).

> Nota editorial: o trecho abaixo não é JSON válido isoladamente. Conferir grafia e quebras no PDF.

```json
{
"data":
  {
  "requestTransactionId": "B3i-20211021140000322572",
  "transactionTypeCode": 1,
  "investorName": "André",
  "accountNumber": “12345”,
  "document":
    {
    "documentNumber": "99999999999",
    "documentTypeName": "CPF"
    },
  "transactionDateTime": "2021-10-21T14:00:00.001Z",
  "transactionExpirationDateTime": "2021-10-23T14:00:00.001Z",
  "custodianCode": "9999",
  "custodianCodeDestination": "0000",
  "assets":
    [
      {
      "assetCode": "PETR4",
      "assetQuantity": 5000,
      "eventValue": 150.5
      },
      {
      "assetCode": "B3SA3",
      "assetQuantity": 1000
      },
      {
      "assetCode": "ABEV3",
      "eventValue": 150.5
      }
    ]
  }
}
```

Onde:

<a id="p-27"></a>

> PDF: [27][pdf-27] · página impressa 26

| PDF | Atributo | Tipo | Descrição |
| --- | --- | --- | --- |
| [27][pdf-27] | `“requestTransactionId”` | String | Protocolo da solicitação gerado pela B3. Máximo 30 caracteres. |
| [27][pdf-27] | `“transactionTypeCode”` | Integer | Código do tipo de transação. Para portabilidade de ativos listados e proventos será sempre 1 e para Balcão 2. No futuro poderá haver outros códigos para portabilidade de TD. |
| [27][pdf-27] | `“investorName”` | String | Nome do investidor. Máximo 120 caracteres. |
| [27][pdf-27] | `“accountNumber”` | String | Código de conta investidor no modelo Sincad. Selecionada pelo investidor no processo de solicitação. Máximo 50 caracteres. |
| [27][pdf-27] | `“documentNumber”` | String | Número do documento do investidor. Máximo 30 caracteres. |
| [27][pdf-27] | `“documentTypeName”` | String | Tipo de documento do investidor. Poderá ser CPF ou CNPJ. Máximo 4 caracteres. |
| [27][pdf-27] | `“transactionDateTime”` | String | String com data e hora da solicitação de acordo com a especificação RFC-3339, sempre utilizando o fuso horário UTC (formato de hora UTC). |
| [27][pdf-27] | `“transactionExpirationDateTime”` | String | Data e hora de expiração da solicitação. Após esta data e horário a solicitação será cancelada e não poderá mais ser confirmada. O tempo máximo para confirmação deverá ser de 48 horas. |
| [27][pdf-27] | `“custodianCode”` | String | Código operacional do participante de origem no modelo Sincad. Máximo 50 caracteres. |
| [27][pdf-27] | `“custodianCodeDestination”` | String | Código operacional do participante de destino no modelo Sincad. Máximo 50 caracteres. |
| [27][pdf-27] | `“assetCode”` | String | Código do ativo envolvido na solicitação. Máximo 20 caracteres. |
| [27][pdf-27] | `“assetQuantity”` | Decimal | Quantidade a ser transferida do ativo em questão, quando houver. Poderá ser zero caso o investidor esteja solicitando a portabilidade apenas dos proventos deste ativo. Decimal (19,8). |
| [27][pdf-27] | `“eventValue”` | Decimal | Valor do provento a ser transferido e que é relacionado ao ativo em questão, quando houver. Poderá ser zero caso o investidor esteja solicitando a portabilidade apenas do ativo. Decimal (13,2). |

<a id="sec-30"></a>

#### Passo 2.2.2) Implementar serviço de confirmação (RCVM 210)

Na próxima seção explicaremos como a URL deste serviço deverá ser informada à B3, mas neste passo é importante salientar algumas características de formato desta URL:

“{host_custodiante}/api/request-authorizations/v2/investors”

<a id="p-28"></a>

> PDF: [28][pdf-28] · página impressa 27

Sendo:

{host_custodiante} = Host do serviço do custodiante

Exemplo:

Para {host_custodiante} = “https://exemplo.com.br”

A URL seria: “https://exemplo.com.br/api/request-authorizations/v2/investors”

Para {host_custodiante} = “https://exemplo.com.br/stvm”

A URL seria: “https://exemplo.com.br/stvm/api/request-authorizations/v2/investors”

Para {host_custodiante} = “https://exemplo.com/stvm-b3”

A URL seria: “https://exemplo.com/stvm-b3/api/request-authorizations/v2/investors”

**Exemplo de payload**

O quadro abaixo mostra um exemplo de payload que será enviado pela B3 no momento da chamada da API de confirmação. O exemplo mostra um ativo que teve solicitação de transferência tanto do ativo quanto de um provento, outro que é só do ativo e outro que é só do provento. Em caso de sucesso no recebimento da chamada, o participante deverá retornar o objeto recebido (mesmo payload).

**Exemplo de portabilidade de Listados iniciada no B3 Investidor**

<a id="p-29"></a>

> PDF: [28][pdf-28], [29][pdf-29]

```json
{
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "protocolNumber": "20241214005224751927",
"transactionTypeCode": 1,
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionExpirationDateTime": "2024-01-01T08:00:00.0Z",
        "destinationDocumentNumber": "40374465000127",
        "originCustodianCode": "9999",
        "destinationCustodianCode": "0000",
        "totalPortabilityIndicator": true,
        "assetsAccount": [
            {
                "originAccountNumber": "1111",
                "accountTypeCode": "LISTADOS",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "PETR4",
                        "assetQuantity": 5000,
                        "eventValue": 150.5
                    },
                    {
                        "assetCode": "MGLU3",
                        "assetQuantity": 100
                    },
                    {
                        "assetCode": "B3SA3",
                        "eventValue": 150.5
                    }
                ]
            }
        ]
    }
}
```

**Exemplo de portabilidade de Balcão iniciada no B3 Investidor**

```json
{
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "protocolNumber": "20241214005224751927",
        "transactionTypeCode": 2,
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionExpirationDateTime": "2024-01-01T08:00:00.0Z",
        "destinationDocumentNumber": "40374465000127",
        "originCustodianCode": "9999",
        "destinationCustodianCode": "0000",
        "totalPortabilityIndicator": true,
        "assetsAccount": [
            {
                "originAccountNumber": null,
                "accountTypeCode": "BALCAO",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "DEB12345",
                        "assetQuantity": 133
                    },
                    {
                        "assetCode": "DEB78910",
                        "assetQuantity": 234
                    }
                ]
            }
        ]
    }
}
```

<a id="p-30"></a>

> PDF: [30][pdf-30] · página impressa 29

**Exemplo de portabilidade iniciada na Instituição de Destino**

<a id="p-31"></a>

> PDF: [30][pdf-30], [31][pdf-31]

```json
 {
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "protocolNumber": "20241214005224751927",
        "transactionTypeCode": 3,
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionExpirationDateTime": "2024-01-01T08:00:00.0Z",
        "destinationDocumentNumber": "40374465000127",
        "originCustodianCode": "9999",
        "destinationCustodianCode": "0000",
        "originInvestorCode": "1111",
        "destinationInvestorCode": "2222",
        "totalPortabilityIndicator": true,
        "assetsAccount": [
            {
                "originAccountNumber": "1111",
                "accountTypeCode": "LISTADOS",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "PETR4",
                        "assetQuantity": 5000
                    },
                    {
                        "assetCode": "MGLU3",
                        "assetQuantity": 100,
                        "eventIndicator": true
                    },
                    {
                        "assetCode": "B3SA3",
                        "eventIndicator": true
                    }
                ]
            },
            {
                "originAccountNumber": null,
                "accountTypeCode": "BALCAO",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "DEB12345",
                        "assetQuantity": 133
                    },
                    {
                        "assetCode": "DEB78910",
                        "assetQuantity": 234
                    }
                ]
            }
        ]
    }
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [31][pdf-31] | `data <início>` | - | - | - |
| [31][pdf-31] | `investor <início>` | - | - | - |
| [31][pdf-31] | `investorName` | String | Sim | Nome do investidor. Máximo 120 caracteres. |
| [31][pdf-31] | `documentNumber` | String | Sim | Número do documento do investidor, com zero à esquerda. Máximo 30 caracteres. |
| [31][pdf-31] | `documentTypeName` | String | Sim | Tipo de documento do investidor. Poderá ser CPF ou CNPJ. Máximo 4 caracteres.<br>• CPF<br>• CNPJ |
| [31][pdf-31] | `investor <fim>` | - | - | - |
| [31][pdf-31] | `protocolNumber` | String | Sim | Protocolo da solicitação gerado pela B3. Máximo 30 caracteres. |
| [31][pdf-31] | `transactionTypeCode` | Number | Sim | Indica por onde o fluxo dessa requisição foi iniciada, e estamos incluindo o novo código 3:<br>1 - Solicitação de listados iniciada pela Área do Investidor;<br>2 - Solicitação de balcão iniciada pela Área do Investidor;<br>3 - Solicitação iniciada pelo Custodiante Destino; (quando uma solicitação é iniciada pela origem não há necessidade de utilizar essa API para o duplo comando do investidor) |
| [31][pdf-31]<a id="p-32"></a>–[32][pdf-32] | `transactionDateTime` | String | Sim | String com data e hora da solicitação de acordo com a especificação RFC-3339, sempre utilizando o fuso horário UTC (formato de hora UTC). |
| [32][pdf-32] | `transactionExpirationDateTime` | String | Sim | Data e hora de expiração da solicitação. Após esta data e horário a solicitação será cancelada e não poderá mais ser confirmada. O tempo máximo para confirmação deverá ser de 4 horas. |
| [32][pdf-32] | `destinationDocumentNumber` | String | Sim | Documento do Custodiante Destino. “CNPJ” |
| [32][pdf-32] | `originCustodianCode` | String | Não | Código operacional do participante de origem no modelo Sincad. Máximo 50 caracteres. |
| [32][pdf-32] | `destinationCustodianCode` | String | Não | Código operacional do participante de destino no modelo Sincad. Máximo 50 caracteres. |
| [32][pdf-32] | `originInvestorCode` | String | Não | Código do Investidor (CCI) no Custodiante Origem |
| [32][pdf-32] | `destinationInvestorCode` | String | Não | Código do Investidor (CCI) no Custodiante Destino |
| [32][pdf-32] | `totalPortabilityIndicator` | Boolean | Sim | Se o investir quer, ou não, aceitar somente uma portabilidade completa de os todos ativos. (ex: caso um ativo não seja possível a transferência, a portabilidade inteira deve falhar) |
| [32][pdf-32] | `assetsAccount <início> <lista>` | - | - |  |
| [32][pdf-32] | `originAccountNumber` | String | Sim | Número da conta do investidor na origem, de onde sairão os ativos listados abaixo. Máximo 50 caracteres. |
| [32][pdf-32]<a id="p-33"></a>–[33][pdf-33] | `accountTypeCode` | Enum | Sim | Informa o tipo da conta<br>• LISTADOS<br>• BALCAO<br>• OUTROS OUTROS compete a qualquer conta referente a produtos que não estão na B3, ou seja, não seja LISTADO ou BALCAO |
| [33][pdf-33] | `totalTransferAssetIndicator` | Boolean | Sim | Se o investidor deseja, ou não, transferir todos os ativos dessa conta. |
| [33][pdf-33] | `assets <início> <lista>` | - | Não | Se totalTransferAssetIndicator for false, esse campo se torna obrigatório. |
| [33][pdf-33] | `assetCode` | String | Não | Esse campo poderá ser retornado com códigos diferentes, como:<br>• Código negociação (ticker);<br>• Código IF (balcão / outros);<br>• CNPJ fundo (fundos não registrados); |
| [33][pdf-33] | `assetQuantity` | Decimal | Não | Quantidade a ser transferida do ativo em questão, quando houver. Decimal (19,8). Quantidade só é obrigatória se eventIndicator for false. |
| [33][pdf-33] | `eventIndicator` | Boolean | Não | Se o ativo é ou não um evento. |
| [33][pdf-33] | `eventValue` | Decimal | Não | Valor do provento a ser transferido e que é relacionado ao ativo em questão, quando houver. Poderá ser zero caso o investidor esteja solicitando a portabilidade apenas do ativo. Decimal (13,2). Só é obrigatório se transactionTypeCode for diferente de 3 (iniciado pelo custodiante destino). |
| [33][pdf-33] | `assets <fim> <lista>` | - | - | - |
| [33][pdf-33] | `assetsAccount <fim> <lista>` | - | - | - |
| [33][pdf-33] | `data <fim>` | - | - | - |

**Response (Custodiante > B3)**

Sucesso: Retornar o mesmo objeto recepcionado na API;

<a id="p-34"></a>

> PDF: [34][pdf-34] · página impressa 33

Erro:

```json
{
    "errors": [
        {
            "code": "<CODIGO>",
            "title": "<TITULO>",
            "detail": "<DETALHE>"
        }
    ]
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [34][pdf-34] | `errors <início> <lista>` | - | SIM | Obrigatório pelo menos um objeto na lista de errors |
| [34][pdf-34] | `code` | String | SIM | Código de erro específico do endpoint. |
| [34][pdf-34] | `title` | String | SIM | Título |
| [34][pdf-34] | `detail` | String | SIM | Descrição detalhada do erro |
| [34][pdf-34] | `errors <fim> <lista>` |  |  |  |

<a id="sec-31"></a>

## Seção 3) Confirmação do investidor e retorno para a B3

Nesta seção serão descritas as orientações para a implementação do front do serviço de confirmação nas aplicações do participante e o retorno informando essa confirmação ou recusa do investidor no sentido Participante > B3.

<a id="sec-32"></a>

### Passo 3.1) Implementar o front da confirmação nas aplicações ao investidor

O participante deverá disponibilizar uma forma digital do investidor conceder aprovação ou rejeitar uma portabilidade solicitada em seu nome. Esta aprovação/rejeição deverá ser dada em ambiente autenticado e seguro em uma plataforma digital do participante de origem, com a finalidade de garantir que foi o próprio investidor que fez a solicitação na Área do investidor da B3 ou na Instituição de Destino. Não há restrições de formato nem meios que o participante deve usar para coletar esta confirmação, no entanto há algumas sugestões de boas práticas:

- A funcionalidade de confirmação deve ser fácil de encontrar, preferencialmente em seções identificadas como “portabilidade” ou “transferência” dentro da área de investimentos.

- É recomendável a possibilidade de confirmação tanto via site web quanto via aplicativo. Notificações push e e-mails ajudam o investidor a saber quando e como <a id="p-35"></a>fazer a aprovação, lembrando que ele terá 48 horas para realizar a confirmação antes da solicitação expirar no fluxo atual e 4 horas no fluxo RCVM 210.

> PDF: [34][pdf-34]–[35][pdf-35]

- É recomendável ter um manual ou FAQ explicando como fazer a confirmação, tal como preparar as equipes de atendimento para tirar dúvidas dos investidores.

<a id="sec-33"></a>

### Passo 3.2) Retornar à B3 informando confirmação ou rejeição

Quando o investidor realizar a confirmação ou rejeição da solicitação de portabilidade, o participante deverá retornar à comunicação via API acionando o serviço fornecido pela B3 para receber a confirmação. Este acionamento só poderá ser feito mediante à obtenção e envio do token descrito na seção 1 deste documento.

Nos passos seguintes 3.2.1 e 3.2.2 explicaremos como deve ser construído o retorno realizado pela instituição de origem, sendo que, o passo 3.2.1 descreve a versão vigente deste fluxo, já o passo 3.2.2 descreve a versão para atender a RCVM 210.

Caso a Instituição esteja se certificando para a portabilidade digital (STVM) através do Portal Área do Investidor(B3i) antes da implantação da RCVM 210, deve implementar o passo 3.2.1 e posteriormente o 3.2.2, porém se a Instituição só irá se integrar ao Portal Área do Investidor após a disponibilidade do novo fluxo referente a RCVM 210, deve implementar somente o passo 3.2.2.

<a id="sec-34"></a>

#### Passo 3.2.1) Retornar à B3 informando confirmação ou rejeição (Versão Atual)

Considerar que a confirmação/rejeição foi concluída com sucesso apenas se a B3 retornar status 200 na requisição, caso contrário apresentar mensagem de erro para o investidor e permitir a retentiva da confirmação.

A URL do serviço é https://apib3i-cert.b3.com.br:2443/api/response-authorizations/v1/tokens

**Exemplo de payload**

O quadro abaixo mostra um exemplo de payload como deverá ser enviado para a B3 no momento do retorno com a confirmação/rejeição do investidor.

**Caso de confirmação**

> Nota editorial: o trecho abaixo não é JSON válido isoladamente. Conferir grafia e quebras no PDF.

```json
{
"data":
  {
  "requesterTransactionId": "B3i-20211021140000322572",
  "requestedTransactionId": "PARTICIPANTE-909103090009",
  "documentNumber": "99999999999",
  "authorizationToken": "155082098e134fa14279e7baa4cf8270",
  "transactionDateTime": "2021-03-30T14:00:00.001Z",
  “transactionTypeCode”: 1
  },
"errors":
  [
  ]
}
```

<a id="p-36"></a>

> PDF: [36][pdf-36] · página impressa 35

**Caso de rejeição**

> Nota editorial: o trecho abaixo não é JSON válido isoladamente. Conferir grafia e quebras no PDF.

```json
{
"data":
  {
  "requesterTransactionId": "B3i-20211021140000322572",
  "requestedTransactionId": "PARTICIPANTE-909103090009",
  "documentNumber": "99999999999",
  "authorizationToken": "155082098e134fa14279e7baa4cf8270",
  "transactionDateTime": "2021-03-30T14:00:00.001Z" ,
  “transactionTypeCode”: 1
  },
"errors":
  [
    {
    "code": "0001",
    "title":"Não autorizado",
    "detail": "Investidor não autorizou a portabilidade."
    }
  ]
}
```

Onde:

| PDF | Atributo | Tipo | Descrição |
| --- | --- | --- | --- |
| [36][pdf-36] | `"requesterTransactionId"` | String | Protocolo da solicitação gerado pela B3. Máximo 30 caracteres. |
| [36][pdf-36] | `"requestedTransactionId"` | String | Protocolo da solicitação gerado pelo participante. Máximo 30 caracteres. |
| [36][pdf-36] | `"documentNumber"` | String | Número do documento do investidor. Máximo 30 caracteres. |
| [36][pdf-36] | `“authorizationToken”` | String | GUID que serve como token de autorização da portabilidade. deve ter um valor único por solicitação. Este valor será trafegado posteriormente na mensageria do iMercado na tag StmtId. Máximo 35 caracteres. Em .Net pode ser gerado da seguinte forma para os testes: Guid.NewGuid().ToString("N"). |
| [36][pdf-36] | `“transactionDateTime”` | String | Data e hora da resposta. |
| [36][pdf-36] | `“transactionTypeCode”` | Integer | Código do tipo de transação. Para portabilidade de ativos listados e proventos será sempre 1 e para Balcão 2. No futuro poderá haver outros códigos para portabilidade de TD. |
| [36][pdf-36] | `“code”` | String | Código do erro. |
| [36][pdf-36] | `“title”` | String | Título do erro. |
| [36][pdf-36] | `“detail”` | String | Informações que descrevam o erro de forma detalhada. |

<a id="p-37"></a>

> PDF: [37][pdf-37] · página impressa 36

<a id="sec-35"></a>

#### Passo 3.2.2) Retornar à B3 informando confirmação ou rejeição (Versão RCVM 210)

Considerar que a confirmação/rejeição foi concluída com sucesso apenas se a B3 retornar status 200 na requisição, caso contrário apresentar mensagem de erro para o investidor e permitir a retentativa da confirmação.

A URL do serviço é https://apib3i-cert.b3.com.br:2443/api/response-authorizations/v2/tokens

**Exemplo de payload**

O quadro abaixo mostra um exemplo de payload como deverá ser enviado para a B3 no momento do retorno com a confirmação/rejeição do investidor.

**Caso de confirmação de portabilidade iniciada na B3 - LISTADOS**

```json
{
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "authorization": {
            "authorizationToken": "155082098e134fa14279e7baa4cf8270",
            "authorizedIndicator": true,
            "authorizedDescription": "Sucesso"
        },
        "protocolNumber": "20241214005224751927",
        "requestedTransactionId": "BTG-909103090009",
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionTypeCode": 1,
        "assetsAccount": []
    }
}
```

**Caso de confirmação de portabilidade iniciada na B3 – BALCÃO**

<a id="p-38"></a>

> PDF: [37][pdf-37], [38][pdf-38]

```json
{
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "authorization": {
            "authorizationToken": "155082098e134fa14279e7baa4cf8270",
            "authorizedIndicator": true,
            "authorizedDescription": "Sucesso"
        },
        "protocolNumber": "20241214005224751927",
        "requestedTransactionId": "BTG-909103090009",
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionTypeCode": 2,
        "assetsAccount": null
    }
}
```

**Caso de confirmação de Portabilidade iniciada na Instituição de Destino**

<a id="p-39"></a>

> PDF: [38][pdf-38], [39][pdf-39]

```json
{
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "authorization": {
            "authorizationToken": "155082098e134fa14279e7baa4cf8270",
            "authorizedIndicator": true,
            "authorizedDescription": "Sucesso"
        },
        "protocolNumber": "20241214005224751927",
        "requestedTransactionId": "BTG-909103090009",
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionTypeCode": 3,
        "assetsAccount": [
            {
                "originAccountNumber": "1234",
                "accountTypeCode": "LISTADOS",
                "assets": [
                    {
                        "assetCode": "PETR4",
                        "assetQuantity": 5000,
                        "eventIndicator": true
                    },
                    {
                        "assetCode": "MGLU3",
                        "assetQuantity": 100,
                        "eventIndicator": false
                    },
                    {
                        "assetCode": "B3SA3",
                        "eventIndicator": true
                    }
                ]
            },
            {
                "originAccountNumber": "1111.11-11",
                "accountTypeCode": "BALCAO",
                "assets": [
                    {
                        "assetCode": "DEB12345",
                        "assetQuantity": 133
                    },
                    {
                        "assetCode": "DEB78910",
                        "assetQuantity": 234
                    }
                ]
            },
            {
                "originAccountNumber": "2121-12",
                "accountTypeCode": "OUTROS",
                "assets": [
                    {
                        "assetCode": "LCN38764539",
                        "assetQuantity": 133
                    }
                ]
            },
            {
                "originAccountNumber": "3123-11",
                "accountTypeCode": "OUTROS",
                "assets": [
                    {
                        "assetCode": "92837461713839",
                        "assetQuantity": 100
                    }
                ]
            }
        ]
    }
}
```

Obs.: Se na etapa “Passo 2.2.2 - Implementar serviço de confirmação (RCVM 210)" existir algum "assetsAccount" onde o campo totalTransferAssetIndicator for igual a true.

Nesta etapa de confirmação, a Instituição de origem deve enviar no Assets todos os produtos que existem nessa conta.

Conforme exemplo abaixo:

Dados preenchidos na etapa "Passo 2.2.2 - Implementar serviço de confirmação (RCVM 210)”

<a id="p-40"></a>

> PDF: [40][pdf-40] · página impressa 39

> Nota editorial: o trecho abaixo não é JSON válido isoladamente. Conferir grafia e quebras no PDF.

```json
"assetsAccount": [
            {
                "originAccountNumber": "1111",
                "accountTypeCode": "LISTADOS",
                "totalTransferAssetIndicator": true
            }
```

Na confirmação deverá informar todos os ativos e proventos da conta 1111

> Nota editorial: o trecho abaixo não é JSON válido isoladamente. Conferir grafia e quebras no PDF.

```json
"assetsAccount": [
            {
                "originAccountNumber": "1111",
                "accountTypeCode": "LISTADOS",
                "assets": [
                    {
                        "assetCode": "PETR4",
                        "assetQuantity": 5000,
                        "eventIndicator": true
                    },
                    {
                        "assetCode": "MGLU3",
                        "assetQuantity": 100,
                        "eventIndicator": false
                    },
                    {
                        "assetCode": "B3SA3",
                        "eventIndicator": true
                    }
                ]
            }
]
```

**Caso de rejeição**

<a id="p-41"></a>

> PDF: [40][pdf-40], [41][pdf-41]

```json
{
  "data": {
    "investor": {
      "investorName": "Rodrigo Magalhães Vasco",
      "documentNumber": "00011122299",
      "documentTypeName": "CPF"
    },
    "authorization": {
      "authorizationToken": "155082098e134fa14279e7baa4cf8270",
      "authorizedIndicator": false,
      "authorizedDescription": "Usuário não deseja continuar com a portabilidade."
    },
    "protocolNumber": "20241214005224751927",
    "requestedTransactionId": "BTG-909103090009",
    "transactionDateTime": "2024-01-01T08:00:00.0Z",
    "transactionTypeCode": 3,
    "assetsAccount": null
  }
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [41][pdf-41] | `data <início>` | - | - | - |
| [41][pdf-41] | `investor <início>` | - | - | - |
| [41][pdf-41] | `investorName` | String | Sim | Nome do investidor. Máximo 120 caracteres. |
| [41][pdf-41] | `documentNumber` | String | Sim | Número do documento, com zero à esquerda. Máximo 30 caracteres. |
| [41][pdf-41] | `documentTypeName` | Enum | Sim | Tipo de documento do investidor. Poderá ser CPF ou CNPJ. Máximo 4 caracteres.<br>• CPF<br>• CNPJ |
| [41][pdf-41] | `investor <fim>` | - | - | - |
| [41][pdf-41] | `authorization <início>` | - | - | - |
| [41][pdf-41] | `authorizationToken` | String | Sim | GUID que serve como token de autorização da portabilidade. deve ter um valor único por solicitação. Este valor será trafegado posteriormente na mensageria do iMercado na tag StmtId. Máximo 35 caracteres. Em .Net pode ser gerado da seguinte forma para os testes: Guid.NewGuid().ToString("N"). |
| [41][pdf-41] | `authorizedIndicator` | Boolean | Sim | true = investidor autorizou na origem false = investidor não autorizou na origem |
| [41][pdf-41] | `authorizedDescription` | String | Não | Obrigatório se authorized = false Descrição da autorização. |
| [41][pdf-41] | `authorization <fim>` | - | - | - |
| [41][pdf-41] | `protocolNumber` | String | Sim | Número do protocolo gerado pela Área do Investidor. Máximo 30 caracteres. |
| [41][pdf-41] | `requestedTransactionId` | String | Sim | ID de transação interno do Custodiante (não é trafegado nas mensagens do iMercado). Máximo 30 caracteres. |
| [41][pdf-41] | `transactionDateTime` | String | Sim | Data e hora da solicitação. String com data e hora da solicitação de acordo com a especificação RFC-3339, sempre utilizando o fuso horário UTC (formato de hora UTC). |
| <a id="p-42"></a>[42][pdf-42] | `transactionTypeCode` | Number | Sim | Indica por onde o fluxo dessa requisição foi iniciada, e estamos incluindo o novo código 3:<br>1 - Solicitação de listados iniciada pela Área do Investidor;<br>2 - Solicitação de balcão iniciada pela Área do Investidor;<br>3 - Solicitação iniciada pelo Custodiante Destino;<br>4 - Solicitação iniciada pelo Custodiante Origem;<br>-Nesse endpoint nunca existirá o código 4. (quando uma solicitação é iniciada pela origem não há necessidade de utilizar essa API para o duplo comando do investidor) |
| [42][pdf-42] | `assetsAccount <início> <lista>` | - | Não | Obrigatório só se transactionTypeCode for 3 |
| [42][pdf-42] | `originAccountNumber` | String | Sim | Número da conta do Investidor na origem, de onde sairão os ativos listados abaixo. Máximo 50 caracteres. |
| [42][pdf-42] | `accountTypeCode` | Enum | Sim | Informa o tipo da conta<br>• LISTADOS<br>• BALCAO<br>• OUTROS OUTROS compete a qualquer conta referente a produtos que não estão na B3, ou seja, não seja LISTADO ou BALCAO |
| [42][pdf-42] | `assets <início> <lista>` | - | - | - |
| [42][pdf-42] | `assetCode` | String | Não | Esse campo poderá ser retornado com códigos diferente, como:<br>• Código negociação (ticker);<br>• Código IF (balcão / outros);<br>• CNPJ fundo (fundos não registrados); |
| [42][pdf-42] | `assetQuantity` | Double | Não | Quantidade só é obrigatória se isEvent for false. |
| [42][pdf-42] | `eventIndicator` | boolean | Não | Se o ativo é ou não um evento. |
| [42][pdf-42] | `assets <fim> <lista>` | - | - | - |
| [42][pdf-42] | `assetsAccount <fim> <lista>` | - | - | - |
| [42][pdf-42] | `data <fim>` | - | - | - |

<a id="p-43"></a>

> PDF: [43][pdf-43] · página impressa 42

**Response (B3 > Custodiante)**

Sucesso:

Resposta Padrão - código de status HTTP 200:

{ "data": {} }

Portabilidade parcial contendo inconsistência em alguma conta ou assetCode informado, porém os demais dados podem dar continuidade a portabilidade - código de status HTTP 200.

Inconsistência na conta informada

```json
{
    "errors": [
        {
            "code": "041",
            "title": "Conta Não Encontrada",
            "detail": "A Conta origem de LISTADOS não foi encontrada.",
            "metaError": [
                {
                    "accountNumber": "20222",
                    "accountTypeCode": "LISTADOS"
                }
            ]
        }
    ]
}
```

Produto “assetCode” não encontrado

<a id="p-44"></a>

> PDF: [43][pdf-43], [44][pdf-44]

```json
{
    "data": {
        "errors": [
            {
                "code": "044",
                "title": "Ativo não Encontrado",
                "detail": "Um ou mais ativos de LISTADOS não foram encontrados em posição.",
                "metaError": [
                    {
                        "accountNumber": "2022",
                        "accountTypeCode": "LISTADOS",
                        "assetCode": "ABEV3"
                    }
                ]
            }
        ]
    }
}
```

Erro:

**Nesses cenários de erro, será utilizado o código de status HTTP 422**

```json
{
    "errors": [
        {
            "code": "<CODIGO>",
            "title": "<TITULO>",
            "detail": "<DETALHE>",
            "metaError": [
                {
                    "accountNumber": "<CONTA>",
                    "accountTypeCode": "<TIPO_CONTA>",
                    "assetCode": "<CODIGO_PRODUTO>"
                }
            ]
        }
    ]
}
```

<a id="sec-36"></a>

#### Cenários de erro

Erros de validação de campos e negócio (PADRÃO)

```json
{
    "errors": [
        {
            "code": "036",
            "title": "Portabilidade rejeitada",
            "detail": "Não foi possível confirmar a autenticação. A portabilidade já foi rejeitada."
        }
    ]
}
```

Erro ao validar a(s) conta(s) informada(s)

<a id="p-45"></a>

> PDF: [44][pdf-44], [45][pdf-45]

```json
{
    "errors": [
        {
            "code": "041",
            "title": "Conta Não Encontrada",
            "detail": "A Conta origem de LISTADOS não foi encontrada.",
            "metaError": [
                {
                    "accountNumber": "20222",
                    "accountTypeCode": "LISTADOS"
                }
            ]
        }
    ]
}
```

Erro ao validar o(s) produto(s) informado(s)

```json
{
    "errors": [
        {
            "code": "044",
            "title": "Ativo não Encontrado",
            "detail": "Um ou mais ativos de LISTADOS não foram encontrados em posição.",
            "metaError": [
                {
                    "accountNumber": "2022",
                    "accountTypeCode": "LISTADOS",
                    "assetCode": "ABEV3"
                }
            ]
        },
        {
            "code": "045",
            "title": "Provento não Encontrado",
            "detail": "Um ou mais proventos de LISTADOS não foram encontrados em posição.",
            "metaError": [
                {
                    "accountNumber": "2022",
                    "accountTypeCode": "LISTADOS",
                    "assetCode": "ABEV3"
                }
            ]
        }
    ]
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [45][pdf-45] | `errors <início> <lista>` | - | SIM | Obrigatório pelo menos um objeto na lista de errors |
| [45][pdf-45] | `code` | String | SIM | Código de erro específico do endpoint. |
| [45][pdf-45] | `title` | String | SIM | Título |
| <a id="p-46"></a>[46][pdf-46] | `detail` | String | SIM | Descrição detalhada do erro |
| [46][pdf-46] | `metaError <início> <lista>` | - | NÃO | Destinado a listar dados referente ao erro sinalizado |
| [46][pdf-46] | `accountNumber` | String | NÃO | Número da conta do Investidor que foi encontrado o erro. |
| [46][pdf-46] | `accountTypeCode` | String | NÃO | Informa o tipo da conta<br>• LISTADOS<br>• BALCAO Onde foi encontrado o erro. |
| [46][pdf-46] | `assetCode` | String | NÃO | Esse campo poderá ser retornado com códigos diferente, como:<br>• Código negociação (ticker);<br>• Código IF (balcão / outros); Onde foi encontrado erro. |
| [46][pdf-46] | `metaError <fim> <lista>` |  |  |  |
| [46][pdf-46] | `errors <fim> <lista>` |  |  |  |

<a id="sec-37"></a>

## Seção 4) Envio de portabilidades iniciadas nas Instituições de Origem ou Destino (RCVM 210)

Nesta seção serão descritas as orientações para a implementação do front do serviço de envio da portabilidade iniciada no Participante de Origem ou Participante de Destino para atender a RCVM 210, descrevendo os dados a serem enviados, bem como o padrão de URL.

Deve ser enviado os dados do investidor solicitante bem como os produtos que irão compor a Portabilidade no sentido Participante > B3.

<a id="sec-38"></a>

### Passo 4.1) Implementar o front para envio dos dados

Os participantes deverão disponibilizar uma interface digital ao investidor para informar quais produtos ele deseja transferir, bem como qual a instituição destino que irá receber e/ou de qual Instituição origem irá retirar esses produtos. Esta funcionalidade deve ser disponibilizada em ambiente autenticado e seguro em uma plataforma digital do participante de origem ou destino, com a finalidade de garantir que foi o próprio investidor que fez a solicitação.

Não há restrições de formato nem meios que o participante deve usar para coletar os dados, no entanto há algumas sugestões de boas práticas:

- A funcionalidade deve ser fácil de encontrar, preferencialmente em seções identificadas como “portabilidade” ou “transferência” dentro da área de investimentos.

<a id="p-47"></a>

> PDF: [47][pdf-47] · página impressa 46

- É recomendável a possibilidade de criação das portabilidades tanto via site web quanto via aplicativo.

- Lembrando que portabilidades iniciadas na Instituição de Destino, o investidor terá 4 horas para realizar a confirmação na Instituição de Origem, após esse prazo a solicitação estará expirada, não possibilitando mais realizar a aprovação ou rejeição.

- Quando iniciar na origem, não existe esse fluxo de aprovação que é descrito na Seção 3

- É recomendável ter um manual ou FAQ explicando como o investidor pode solicitar a portabilidade, tal como preparar as equipes de atendimento para tirar dúvidas dos investidores.

<a id="sec-39"></a>

### Passo 4.2) Envio da solicitação de Portabilidade à B3

No fluxo Origem → B3 as informações de categoria devem estar preenchidas e já com o devido token de autorização (já autorizado pelo investidor por estar iniciando pela origem).

Já no fluxo Destino → B3, a mensagem passa por aprovação do investidor na origem, a origem complementa os dados e envia para a B3.

Considerar que o envio foi realizado com sucesso apenas se a B3 retornar status 200 na requisição, caso contrário apresentar mensagem de erro para o investidor e permitir a retentativa de envio.

A URL do serviço é https://apib3i-cert.b3.com.br:2443/api/assets-transactions/v1/transactions

**Exemplo de payload**

O quadro abaixo mostra um exemplo de payload como deverá ser enviado para a B3.

<a id="p-48"></a> <a id="p-49"></a>

> PDF: [47][pdf-47], [48][pdf-48], [49][pdf-49]

```json
{
    "data": {
        "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "authorization": {
            "authorizationToken": "155082098e134fa14279e7baa4cf8270"
        },
        "originDocumentNumber": "35557544000133",
        "destinationDocumentNumber": "40374465000127",
        "originInvestorCode": "1111",
        "destinationInvestorCode": "2222",
        "transactionDateTime": "2024-01-01T08:00:00.0Z",
        "transactionLocationTypeCode": "STVM_ORIGEM",
        "totalPortabilityIndicator": true,
        "assetsAccount": [
            {
                "originAccountNumber": "1111",
                "destinationAccountNumber": "2222",
                "accountTypeCode": "LISTADOS",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "PETR4",
                        "assetQuantity": 133
                    },
                    {
                        "assetCode": "B3SA3",
                        "assetQuantity": 90,
                        "eventIndicator": true
                    },
                    {
                        "assetCode": "MGLU3",
                        "eventIndicator": true
                    }
                ]
            },
            {
                "originAccountNumber": "1111.11-11",
                "destinationAccountNumber": null,
                "accountTypeCode": "BALCAO",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "DEB12345",
                        "assetQuantity": 133
                    }
                ]
            },
            {
                "originAccountNumber": "3123-11",
                "destinationAccountNumber": "9100-22",
                "accountTypeCode": "OUTROS",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "92837461713839",
                        "assetQuantity": 133
                    }
                ]
            },
            {
                "originAccountNumber": "2121-12",
                "destinationAccountNumber": "8200-33",
                "accountTypeCode": "OUTROS",
                "totalTransferAssetIndicator": false,
                "assets": [
                    {
                        "assetCode": "LCN38764539",
                        "assetQuantity": 13
                    }
                ]
            }
        ]
    }
}
```

**Portabilidade Iniciada na Origem ou Destino**

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [49][pdf-49] | `data <início>` | - | - | - |
| [49][pdf-49] | `investor <início>` | - | - | - |
| [49][pdf-49] | `investorName` | String | Sim | Nome do investidor. Máximo 120 caracteres |
| [49][pdf-49] | `documentNumber` | String | Sim | Número do documento, com zero à esquerda. Máximo 30 caracteres |
| [49][pdf-49] | `documentTypeName` | Enum | Sim | • CPF<br>• CNPJ Máximo 4 caracteres |
| [49][pdf-49] | `investor <fim>` | - | - | - |
| [49][pdf-49] | `authorization <início>` | - | - | - |
| [49][pdf-49] | `authorizationToken` | String | Não | Objeto authorization só é obrigatório quando transactionType for STVM_ORIGEM. GUID que serve como token de autorização da portabilidade. deve ter um valor único por solicitação. Este valor será trafegado posteriormente na mensageria do iMercado na tag StmtId. Máximo 35 caracteres. Em .Net pode ser gerado da seguinte forma para os testes: Guid.NewGuid().ToString("N"). |
| [49][pdf-49] | `authorization <fim>` | - | - | - |
| [49][pdf-49] | `originDocumentNumber` | String | Sim | Número do documento (CNPJ) da origem (com zero à esquerda). Máximo 35 caracteres. |
| <a id="p-50"></a>[50][pdf-50] | `destinationDocumentNumber` | String | Sim | Número do documento (CNPJ) do destino (com zero à esquerda). Máximo 35 caracteres. |
| [50][pdf-50] | `destinationAccountNumber` | String | Sim | Número da conta do Investidor no destino. Máximo 50 caracteres. |
| [50][pdf-50] | `originInvestorCode` | String | Não | Código do Investidor (CCI) no Custodiante Origem. Quando accountType for Listado ou Balcão o campo originInvestorCode será obrigatório. Caso contrário, será opcional. |
| [50][pdf-50] | `destinationInvestorCode` | String | Não | Código do Investidor (CCI) no Custodiante Destino. Quando accountType for Listado ou Balcão o campo destinationInvestorCode será obrigatório. Caso contrário, será opcional. |
| [50][pdf-50] | `transactionDateTime` | String | Sim | Data e hora da solicitação. String com data e hora da solicitação de acordo com a especificação RFC-3339, sempre utilizando o fuso horário UTC (formato de hora UTC). |
| [50][pdf-50]<a id="p-51"></a>–[51][pdf-51] | `transactionLocationTypeCode` | Enum | Sim | Tipo da transação, se ela é da ORIGEM ou DESTINO:<br>• STVM_ORIGEM<br>• STVM_DESTINO |
| [51][pdf-51] | `totalPortabilityIndicator` | Boolean | Sim | Se o investir quer, ou não, aceitar somente uma portabilidade completa de todos os ativos. (ex: caso um ativo não seja possível a transferência, a portabilidade inteira deve falhar) |
| [51][pdf-51] | `assetsAccount <início> <lista>` | - | - | - |
| [51][pdf-51] | `originAccountNumber` | String | Não | Número da conta do Investidor na origem, de onde sairão os ativos listados abaixo. Máximo 50 caracteres.<br>1) Se transactionLocationTypeCode = STVM_DESTINO e accountType = LISTADOS o originAccountNumber será obrigatório.<br>Caso contrário, será opcional.<br>1.1) Se transactionLocationTypeCode = STVM_ORIGEM e accountType = LISTADOS ou BALCAO o originAccountNumber será obrigatório |
| [51][pdf-51]<a id="p-52"></a>–[52][pdf-52] | `destinationAccountNumber` | String | Não | Número da conta do Investidor no destino. (separado por segmento: listado, balcão ou outros - tem que ser o mesmo tipo de conta da origem)<br>1) Se transactionLocationTypeCode = STVM_ORIGEM e accountType = LISTADOS o destinationAccountNumber será obrigatório.<br>Caso contrário, será opcional.<br>1.2) Se transactionLocationTypeCode = STVM_DESTINO e accountType = LISTADOS ou BALCAO o destinationAccountNumber será obrigatório. |
| [52][pdf-52] | `accountTypeCode` | Enum | Sim | Enums disponíveis:<br>• LISTADOS<br>• BALCAO<br>• OUTROS Campo obrigatório sinalizado pelos custodiantes. Importante para identificar o segmento para a validação das contas originAccountNumber e destinationAccountNumber. |
| [52][pdf-52] | `totalTransferAssetIndicator` | Boolean | Sim | Se o investidor deseja, ou não, transferir todos os ativos dessa conta. |
| [52][pdf-52] | `assets <início> <lista>` | - | Não | Se allAssets for false, esse campo se torna obrigatório. |
| <a id="p-53"></a>[53][pdf-53] | `assetCode` | String | Não | Esse campo poderá ser retornado com códigos diferentes, como:<br>• Código negociação (ticker);<br>• Código IF (balcão / outros);<br>• CNPJ fundo (fundos não registrados); |
| [53][pdf-53] | `assetQuantity` | Double | Não | Quantidade só é obrigatória se eventIndicator for false. |
| [53][pdf-53] | `eventIndicator` | boolean | Não | Se o ativo é ou não um evento. Com base na regra do assetCode, se o ativo informado pertencer ao segmento de listado, então, será transferido todos os eventos para cada ativo sinalizado. |
| [53][pdf-53] | `assets <fim> <lista>` | - | - | - |
| [53][pdf-53] | `assetsAccount <fim> <lista>` | - | - | - |
| [53][pdf-53] | `data <fim>` | - | - | - |

**Response (B3> Custodiante)**

Sucesso: Sem nenhuma inconsistência nas contas e ou instituições desabilitadas para STVM

```json
{
  "data": {
    "protocolNumber": "20241214005224751927"
  }
}
```

Sucesso: Caso o totalPortabilityIndicator for “false”, ou seja, portabilidade for indicada como parcial e possuir alguma inconsistência em alguma conta de LISTADOS ou BALCAO, mas possuir pelo menos um assestAccount sem restrição, a portabilidade dará continuidade parcialmente <a id="p-54"></a>com os dados que estão válidos, porém a instituição requerente será informada das inconsistências encontradas.

> PDF: [53][pdf-53]–[54][pdf-54]

```json
{
  "data": {
    "protocolNumber": "20241214005224751927",
    "messages": [
      {
        "messageCode": "037",
        "messageTitle": " Conta Não Encontrada",
        "messageDetail": " A Conta Origem de LISTADOS não foi encontrada.",
"metaMessages": [
                {
                    "accountNumber": "2022",
                    "accountTypeCode": "LISTADOS"
                }
            ]
      },
      {
        "messageCode": "037",
        "messageTitle": " Conta Não Encontrada",
        "messageDetail": " A Conta Destino de LISTADOS não foi encontrada.",
"metaMessages": [
                {
                    "accountNumber": "1922",
                    "accountTypeCode": "LISTADOS"
                }
            ]
      }
    ]
  }
}
```

Sucesso: Caso o totalPortabilityIndicator for “false”, ou seja, portabilidade for indicada como parcial e possuir alguma inconsistência em algum assetCode, mas possuir pelo menos um assetCode sem restrição, a portabilidade dará continuidade parcialmente com os dados que estão válidos, porém a instituição requerente será informada das inconsistências encontradas.

<a id="p-55"></a>

> PDF: [54][pdf-54], [55][pdf-55]

```json
{
    "data": {
        "protocolNumber": "20251002190615568861",
        "messages": [
            {
                "messageCode": "054",
                "messageTitle": "Ativo não Encontrado",
                "messageDetail": "Um ou mais ativos de LISTADOS não foram encontrados em posição.",
                "metaMessages": [
                    {
                        "accountNumber": "2022",
                        "accountTypeCode": "LISTADOS",
                        "assetCode": "ABEV3"
                    }
                ]
            }
        ]
    }
}
```

Sendo:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [55][pdf-55] | `data <início>` | - | - | - |
| [55][pdf-55] | `protocolNumber` | String | Sim | Número do protocolo gerado na Área do Investidor |
| [55][pdf-55] | `messages <início> <lista>` | - | NÃO |  |
| [55][pdf-55] | `messageCode` | String | SIM | Código de erro específico do endpoint. |
| [55][pdf-55] | `messageTitle` | String | SIM | Título |
| [55][pdf-55] | `messageDetail` | String | SIM | Descrição detalhada do erro |
| [55][pdf-55] | `metaMessages <início> <lista>` | - | NÃO | Destinado a listar dados referente ao erro sinalizado |
| [55][pdf-55] | `accountNumber` | String | NÃO | Número da conta do Investidor que foi encontrado o erro. |
| [55][pdf-55] | `accountTypeCode` | String | NÃO | Informa o tipo da conta<br>• LISTADOS<br>• BALCAO Onde foi encontrado o erro. |
| [55][pdf-55]<a id="p-56"></a>–[56][pdf-56] | `assetCode` | String | NÃO | Esse campo poderá ser retornado com códigos diferente, como:<br>• Código negociação (ticker);<br>• Código IF (balcão / outros); Onde foi encontrado erro. |
| [56][pdf-56] | `metaMessages <fim> <lista>` |  |  |  |
| [56][pdf-56] | `messages <fim> <lista>` |  |  |  |
| [56][pdf-56] | `data <fim>` | - | - | - |

Erro:

**Nesses cenários de erro, será utilizado o código de status HTTP 422.**

```json
{
    "errors": [
        {
            "code": "<CODIGO>",
            "title": "<TITULO>",
            "detail": "<DETALHE>",
            "metaError": [
                {
                    "accountNumber": "<CONTA>",
                    "accountTypeCode": "<TIPO_CONTA>",
                    "assetCode": "<CODIGO_PRODUTO>"
                }
            ]
        }
    ]
}
```

<a id="sec-40"></a>

#### Cenários de erro

Erros de validação de campos e negócio (PADRÃO)

```json
{
    "errors": [
        {
            "code": "011",
            "title": "OriginDocumentNumber obrigatório",
            "detail": "O parametro OriginDocumentNumber não foi informado ou está nulo, informe o parametro, pois é um parametro Obrigatório."
        }
    ]
}
```

Erro ao validar as contas informadas

<a id="p-57"></a>

> PDF: [56][pdf-56], [57][pdf-57]

```json
{
    "errors": [
        {
            "code": "037",
            "title": "Conta Não Encontrada",
            "detail": "A Conta Origem de LISTADOS não foi encontrada.",
            "metaError": [
                {
                    "accountNumber": "20222",
                    "accountTypeCode": "LISTADOS"
                }
            ]
        }
    ]
}
```

Erro ao validar o(s) produto(s) informados

```json
{
    "errors": [
        {
            "code": "054",
            "title": "Ativo não Encontrado",
            "detail": "Um ou mais ativos de LISTADOS não foram encontrados em posição.",
            "metaError": [
                {
                    "accountNumber": "2022",
                    "accountTypeCode": "LISTADOS",
                    "assetCode": "ABEV3"
                }
            ]
        },
        {
            "code": "055",
            "title": "Provento não Encontrado",
            "detail": "Um ou mais proventos de LISTADOS não foram encontrados em posição.",
            "metaError": [
                {
                    "accountNumber": "2022",
                    "accountTypeCode": "LISTADOS",
                    "assetCode": "B3SA3"
                }
            ]
        }
    ]
}
```

Onde:

<a id="p-58"></a>

> PDF: [58][pdf-58] · página impressa 57

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [58][pdf-58] | `errors <início> <lista>` | - | SIM | Obrigatório pelo menos um objeto na lista de errors |
| [58][pdf-58] | `code` | String | SIM | Código de erro específico do endpoint. |
| [58][pdf-58] | `title` | String | SIM | Título |
| [58][pdf-58] | `detail` | String | SIM | Descrição detalhada do erro |
| [58][pdf-58] | `metaEror <início> <lista>` | - | NÃO | Destinado a listar dados referente ao erro sinalizado |
| [58][pdf-58] | `accountNumber` | String | NÃO | Número da conta do Investidor que foi encontrado o erro. |
| [58][pdf-58] | `accountTypeCode` | String | NÃO | Informa o tipo da conta<br>• LISTADOS<br>• BALCAO Onde foi encontrado o erro. |
| [58][pdf-58] | `assetCode` | String | NÃO | Esse campo poderá ser retornado com códigos diferente, como:<br>• Código negociação (ticker);<br>• Código IF (balcão / outros); Onde foi encontrado erro. |
| [58][pdf-58] | `metaError <fim> <lista>` |  |  |  |
| [58][pdf-58] | `errors <fim> <lista>` |  |  |  |

<a id="sec-41"></a>

## Seção 5) Serviço de recebimento de status das portabilidades iniciadas na Instituição de Destino (RCVM 210)

O participante deverá implementar um serviço que, após obtido o token citado no passo 2.1, permita que o participante de destino receba a resposta que o investidor realizou no participante de origem referente a portabilidade criada no destino.

<a id="p-59"></a>

> PDF: [59][pdf-59] · página impressa 58

Esse novo endpoint será utilizado pelo Custodiante Destino quando uma portabilidade for iniciada nele. O endpoint tem como objetivo atualizar o status da solicitação após o Investidor realizar a confirmação ou rejeição no Custodiante Origem.

No passo 5.1 explicaremos como a URL deste serviço deverá ser informada à B3, o modelo de payload e a descrição dos campos a serem informados.

<a id="sec-42"></a>

### Passo 5.1) Retorno do status de Confirmação ou Rejeição

Na próxima seção explicaremos como a URL deste serviço deverá ser informada à B3, mas neste passo é importante salientar algumas características de formato desta URL:

“{host_custodiante}/api/assets-transactions/v1/transactions/status”

Sendo:

{host_custodiante} = Host do serviço do custodiante

Exemplo:

Para {host_custodiante} = “https://exemplo.com.br”

A URL seria: “https://exemplo.com.br/api/assets-transactions/v1/transactions/status”

Para {host_custodiante} = “https://exemplo.com.br/stvm”

A URL seria: “https://exemplo.com.br/stvm/api/assets-transactions/v1/transactions/status”

Para {host_custodiante} = “https://exemplo.com/stvm-b3”

A URL seria: https://exemplo.com/stvm-b3/api/assets-transactions/v1/transactions/status

**Exemplo de payload**

O quadro abaixo mostra um exemplo de payload que será enviado pela B3 no momento da resposta do investidor na Instituição de origem. O exemplo mostra um cenário onde o investidor aprovou/rejeitou a portabilidade

```json
{
  "data": {
    "protocolNumber": "20241214005224751927",
    "investor": {
      "investorName": "Rodrigo Magalhães Vasco",
      "documentNumber": "00011122299",
      "documentTypeName": "CPF"
    },
    "authorization": {
      "authorizedIndicator": true,
      "authorizedDescription": "Sucesso"
    }
  }
}
```

<a id="p-60"></a>

> PDF: [60][pdf-60] · página impressa 59

Sendo:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [60][pdf-60] | `data <início>` | - | - | - |
| [60][pdf-60] | `protocolNumber` | String | Sim | Número do protocolo gerado na Área do Investidor |
| [60][pdf-60] | `investor <início>` | - | - | - |
| [60][pdf-60] | `investorName` | String | Sim | Nome do investidor |
| [60][pdf-60] | `documentNumber` | String | Sim | Número do documento, com zero à esquerda |
| [60][pdf-60] | `documentTypeName` | Enum | Sim | • CPF<br>• CNPJ |
| [60][pdf-60] | `investor <fim>` | - | - | - |
| [60][pdf-60] | `authorization <início>` | - | - | - |
| [60][pdf-60] | `authorizedIndicator` | Boolean | Sim | true = investidor autorizou na origem false = investidor não autorizou na origem |
| [60][pdf-60] | `authorizedDescription` | String | Sim | Descrição da autorização, obrigatório só caso "autorizado" for "false" |
| [60][pdf-60] | `authorization <fim>` | - | - | - |
| [60][pdf-60] | `data <fim>` | - | - | - |

**Response (Custodiante > B3)**

Sucesso:

```json
{
  "data": {
    "protocolNumber": "20241214005224751927"
  }
}
```

Sendo:

<a id="p-61"></a>

> PDF: [61][pdf-61] · página impressa 60

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [61][pdf-61] | `data <início>` | - | - | - |
| [61][pdf-61] | `protocolNumber` | String | Sim | Número do protocolo gerado na Área do Investidor |
| [61][pdf-61] | `data <fim>` | - | - | - |

Erro:

```json
{
    "errors": [
        {
            "code": "<CODIGO>",
            "title": "<TITULO>",
            "detail": "<DETALHE>"
        }
    ]
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [61][pdf-61] | `errors <início> <lista>` | - | SIM | Obrigatório pelo menos um objeto na lista de errors |
| [61][pdf-61] | `code` | String | SIM | Código de erro específico do endpoint. |
| [61][pdf-61] | `title` | String | SIM | Título |
| [61][pdf-61] | `detail` | String | SIM | Descrição detalhada do erro |
| [61][pdf-61] | `errors <fim> <lista>` |  |  |  |

<a id="sec-43"></a>

## Seção 6) Serviço de cancelamento das portabilidades iniciadas na Instituição de Origem e Destino (RCVM 210)

Nesta seção serão descritas as orientações para a implementação do front do serviço de cancelamento da portabilidade iniciada no Participante de Origem ou Participante de Destino para atender a RCVM 210, descrevendo os dados a serem enviados, bem como o padrão de URL.

Deve ser enviado o Protocolo da portabilidade ou o Identificador de um produto a ser cancelado no sentido Participante > B3.

<a id="p-62"></a>

> PDF: [62][pdf-62] · página impressa 61

<a id="sec-44"></a>

### Passo 6.1) Implementar o front para envio dos dados

Os participantes deverão disponibilizar uma interface digital ao investidor para informar quais produtos ou protocolo ele deseja cancelar. Esta funcionalidade deve ser disponibilizada em ambiente autenticado e seguro em uma plataforma digital do participante de origem ou destino, com a finalidade de garantir que foi o próprio investidor que fez a solicitação.

Não há restrições de formato nem meios que o participante deve usar para coletar os dados, no entanto há algumas sugestões de boas práticas:

- A funcionalidade deve ser fácil de encontrar, preferencialmente em seções identificadas como “portabilidade” ou “transferência” dentro da área de investimentos.

- É recomendável a possibilidade de solicitação de cancelamento tanto via site web quanto via aplicativo.

- A solicitação de cancelamento só pode ser realizada para produtos/portabilidade que estão com status “Em Análise”, ou seja, que iniciou o fluxo de efetivação, porém o processamento da transferência ainda não está em andamento.

- Caso a portabilidade seja consentimento total do investidor (, o cancelamento só pode ser realizado por protocolo. Cancelando todos os produtos que fazem parte da portabilidade.

É recomendável ter um manual ou FAQ explicando como o investidor pode solicitar o cancelamento, tal como preparar as equipes de atendimento para tirar dúvidas dos investidores.

<a id="sec-45"></a>

### Passo 6.2) Envio da solicitação de Cancelamento à B3

Considerar que a solicitação foi realizada com sucesso apenas se a B3 retornar status 200 na requisição.

A URL do serviço é https://apib3i-cert.b3.com.br:2443/api/assets-transactions/v1/cancel

**Exemplo de payload**

O quadro abaixo mostra os exemplos de payload como deverão ser enviados para a B3.

Cancelamento por Protocolo – Cancelar todos os produtos existentes em uma portabilidade

```json
{
    "data":{
      "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "protocolNumber": "20241214005224751927"
    }
}
```

<a id="p-63"></a>

> PDF: [63][pdf-63] · página impressa 62

Cancelamento por Produto – Cancelar o produto informado em uma portabilidade

```json
{
    "data":{
      "investor": {
            "investorName": "Rodrigo Magalhães Vasco",
            "documentNumber": "00011122299",
            "documentTypeName": "CPF"
        },
        "transactionIdentification":"20241214005224751927-000030454-4000"
    }
}
```

**Observações**

O transactionIdentification é gerado pela B3 na solicitação de portabilidade e enviado para as instituições (Origem e Destino) via sese.37 através da mensageria do IMercado, dado esse descrito na documentação, vide imagem do catalogo do IMercado referente a esse campo:

> Transcrição editorial da linha visível na imagem. Não há cabeçalhos no recorte.

<table>
<tr><td>4.3</td><td></td><td><code>CommonIdentification</code></td><td><code>CmonId</code></td><td><code>[1..1]</code></td><td><code>Max35Text</code></td><td><code>string</code><br>maxLength = 35<br>minLength = 1</td><td>Identification of the transfer known to the parties.</td><td>Identificação da transferência conhecida pelas partes.</td><td></td></tr>
</table>

Segue trecho de exemplo referente a este campo em uma mensagem sese.37 enviado a uma instituição de Origem ou Destino.

> Transcrição editorial do fragmento XML visível na imagem; o recorte termina em `CmonId`. [Conferir a imagem no PDF][pdf-63].

```xml
<Document xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="urn:sese.037.001.06.xsd sese.037.001.06.xsd" xmlns="urn:sese.037.001.06.xsd">
    <PrtflTrfNtfctnV06>
        <Pgntn>
            <PgNb>1</PgNb>
            <LastPgInd>true</LastPgInd>
        </Pgntn>
        <StmtGnlDtls>
            <StmtDtTm>
                <Dt>2025-02-11</Dt>
            </StmtDtTm>
            <ActvtyInd>true</ActvtyInd>
            <StmtId>CBfQXGfoArrDVs3P+aZC7g==</StmtId>
        </StmtGnlDtls>
        <SfkpgAcct>
            <Id>NON REF</Id>
        </SfkpgAcct>
        <TrfNtfctnDtls>
            <NtfctnSndrTxId>c0faab96e85b4eee85ab8d24a7ab97cc</NtfctnSndrTxId>
            <CmonId>20250211120052650808-012623044-4000</CmonId>
```

Onde,

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [63][pdf-63] | `data <inicio>` | - |  |  |
| [63][pdf-63] | `investor <início>` | - | - | - |
| [63][pdf-63] | `investorName` | String | Sim | Nome do investidor |
| [63][pdf-63] | `documentNumber` | String | Sim | Número do documento, com zero à esquerda |
| [63][pdf-63] | `documentTypeName` | Enum | Sim | • CPF CNPJ |
| <a id="p-64"></a>[64][pdf-64] | `investor <fim>` | - | - | - |
| [64][pdf-64] | `protocolNumber` | String | Não, desde que exista um transactionIdentification válido | Número do protocolo da portabilidade. Campo Obrigatório para o cancelamento de todos os produtos de uma portabilidade. |
| [64][pdf-64] | `transactionIdentification` | String | Não, desde que exista um protocolNumber válido | Número do Common Identification (CommonID) do produto. Campo Obrigatório para o cancelamento de um único produto. |
| [64][pdf-64] | `Data <fim>` | - |  |  |

**Response (B3> Custodiante)**

Sucesso: Cancelamento por protocolo sem nenhuma inconsistência ou produto com status diferente de “Em Análise”.

```json
{
  "data": {
    "protocolNumber": "20241214005224751927"
  }
}
```

Sucesso: Cancelamento parcial (Protocolo)

Nesse cenário, o protocolo possui alguns produtos que estão com status “Em Análise”, ou seja, que podem ser cancelados, porém, também possui produtos com status diferente de “Em Análise”, seja “Em Processamento”, “Rejeitado”, “Cancelado”, “Finalizado” etc. Desta forma, irá seguir com o cancelamento parcial dos produtos.

<a id="p-65"></a>

> PDF: [64][pdf-64], [65][pdf-65]

```json
{
  "data": {
    "protocolNumber":"20241214005224751927",
    "messages": [
      {
        "messageCode": "003",
        "messageTitle": "Produtos com status inválido",
        "messageDetail": "Existem produtos que estão com status diferente de EM ANÁLISE",
        "metaMessages": [{
            "transactionIdentifications": [
              "20241214005224751927-000030454-4000",
              "20241214005224751927-000030454-5000",
              "20241214005224751927-000030454-6000"
            ]
        }]
      }
    ]
  }
}
```

Sucesso: Cancelamento por Produto sem nenhuma inconsistência.

```json
{
  "data": {
    "transactionIdentification":"20241214005224751927-000030454-4000"
  }
}
```

Onde,

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [65][pdf-65] | `data <inicio>` | - |  |  |
| [65][pdf-65] | `protocolNumber` | String | Não, desde que exista um transactionIdentification válido | Número do protocolo da portabilidade. Campo Obrigatório para o cancelamento de todos os produtos de uma portabilidade. |
| [65][pdf-65] | `transactionIdentification` | String | Não, desde que exista um protocolNumber válido | Número do Common Identification (CommonID) do produto. Campo Obrigatório para o cancelamento de um único produto. |
| [65][pdf-65] | `messages<início> <lista>` | - | NÃO | Informado quando possuir alguma inconsistência |
| [65][pdf-65] | `messageCode` | String | SIM | Código de erro específico do endpoint. |
| [65][pdf-65] | `messageTitle` | String | SIM | Título |
| [65][pdf-65] | `messageDetail` | String | SIM | Descrição detalhada do erro |
| [65][pdf-65] | `metaMessages <início> <lista>` |  | NÃO |  |
| [65][pdf-65]<a id="p-66"></a>–[66][pdf-66] | `transactionIdentifications <lista>` | Array de String | SIM | Lista de transactionIdentification que não foram encontradas ou não atendem as regras de solicitação de cancelamento. |
| [66][pdf-66] | `metaMessages <fim> <lista>` | - |  |  |
| [66][pdf-66] | `messages<fim> <lista>` | - |  |  |
| [66][pdf-66] | `Data <fim>` | - |  |  |

Erro:

**Nesses cenários de erro, será utilizado o código de status HTTP 422.**

```json
{
    "errors": [
        {
            "code": "<CODIGO>",
            "title": "<TITULO>",
            "detail": "<DETALHE>",
            "metaError": [
                {
                    "protocolNumber": "<NUMERO_PROTOCOLO>",
                    "transactionIdentifications": ["<NUMEROS_IDENTIFICADOR_TRANSACAO>"]
                }
            ]
        }
    ]
}
```

<a id="sec-46"></a>

#### Cenários de erro

Erros de validação de campos e negócio (PADRÃO)

```json
{
    "errors": [
        {
            "code": "001",
            "title": "Portabilidade Cancelada",
            "detail": "A portabilidade informada já foi solicitado o cancelamento."
        }
    ]
}
```

Erro ao validar protocolo não encontrado

<a id="p-67"></a>

> PDF: [66][pdf-66], [67][pdf-67]

```json
{
      "errors": [
        {
          "code": "001",
          "title": "Protocolo não encontrado",
          "detail": "O protocolo 20241214005224751927 não foi encontrado",
          "metaError": [{
              "protocolNumber": "20241214005224751927"
          }]
        }
      ]
  }
```

Erro ao validar produto(s) não encontrado

```json
{
    "errors": [
        {
          "code": "002",
          "title": "Produto(s) não encontrado",
          "detail": "O(s) produto(s) não foi/foram encontrado(s)",
          "metaError": [{
              "transactionIdentifications": [
              "20241214005224751927-000030454-4000",
              "20241214005224751927-000030454-5000",
              "20241214005224751927-000030454-6000"
            ]
          }]
        }
      ]
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [67][pdf-67] | `errors <início> <lista>` | - | SIM | Obrigatório pelo menos um objeto na lista de errors |
| [67][pdf-67] | `code` | String | SIM | Código de erro específico do endpoint. |
| [67][pdf-67] | `title` | String | SIM | Título |
| [67][pdf-67] | `detail` | String | SIM | Descrição detalhada do erro |
| [67][pdf-67] | `metaError <início> <lista>` | - | NÃO | Destinado a listar dados referente ao erro sinalizado |
| [67][pdf-67] | `protocolNumber` | String | NÃO | Protocolo da portabilidade que foi encontrado o erro. |
| [67][pdf-67]<a id="p-68"></a>–[68][pdf-68] | `transactionIdentifications` | Array de String | NÃO | Lista contendo o(s) identificador(es) do(s) produto(s) que possui alguma inconsistência. |
| [68][pdf-68] | `metaError <fim> <lista>` |  |  |  |
| [68][pdf-68] | `errors <fim> <lista>` |  |  |  |

<a id="sec-47"></a>

## Seção 7) Serviço de consulta das portabilidades (RCVM 210)

Nesta seção serão descritas as orientações para a implementação do front do serviço de consulta de portabilidades, descrevendo os dados, bem como o padrão de URL.

Novo endpoint disponibilizado pela B3 para que as Instituições Custodiantes — tanto de Origem quanto de Destino — possam consultar as solicitações de portabilidade nas quais estejam envolvidas.

<a id="sec-48"></a>

### Passo 7.1) Implementar a integração para consulta de portabilidades

Os participantes deverão integrar-se ao novo endpoint disponibilizado pela B3 para realizar a consulta de solicitações de portabilidade nas quais estejam envolvidos, seja na qualidade de Instituição Custodiante de Origem ou de Destino.

Essa funcionalidade é destinada ao uso em ambientes internos (backoffice) das instituições, com o objetivo de permitir acompanhamento, conciliação e gestão das portabilidades em andamento ou concluídas.

A consulta deve ser realizada por meio de requisição autenticada à API da B3, respeitando os critérios de segurança e controle de acesso definidos.

<a id="sec-49"></a>

### Passo 7.2) Parâmetros de Consulta

A API permite a utilização de filtros para refinamento das consultas. Recomenda-se que os sistemas internos ofereçam suporte a pelo menos os seguintes parâmetros:

- Data da solicitação

- Número do protocolo

- Identificador do Ativo

- Documento do investidor (CPF/CNPJ)

- Origem da portabilidade

- Página

<a id="p-69"></a>

> PDF: [69][pdf-69] · página impressa 68

Não há obrigatoriedade de utilização simultânea de todos os filtros, podendo a consulta ser realizada de forma combinada ou isolada, conforme necessidade operacional e regras de obrigatoriedades de filtros.

<a id="sec-50"></a>

### Passo 7.3) Controle de Acesso e Escopo das Informações

Cada instituição terá acesso exclusivamente às portabilidades nas quais possuir participação direta:

- Como Instituição de Origem, ou

- Como Instituição de Destino

O escopo dos dados retornados é determinado pelas credenciais utilizadas na autenticação da API.

Importante: É responsabilidade da instituição garantir que as credenciais utilizadas na requisição correspondam corretamente ao participante, assegurando que:

- Apenas dados autorizados sejam acessados

- Não haja inconsistência na visão das portabilidades consultadas

<a id="sec-51"></a>

### Passo 7.4) Estrutura das Informações Retornadas

A consulta retorna a visão das portabilidades segmentada por ativo, contemplando:

**Informações por ativo**

- Último status válido recebido

- Classificação final do status da portabilidade para o ativo

- Histórico completo de status do ativo

**Dados Gerais da Portabilidade**

- Número do protocolo

- Identificação do investidor

- Instituição de origem

- Instituição de destino

- Data da solicitação

- Origem da portabilidade

Sobre o filtro por página, ele se aplica a todos os filtros anteriores

<a id="p-70"></a>

> PDF: [70][pdf-70] · página impressa 69

<a id="sec-52"></a>

### Passo 7.5) Fluxo de Consulta

O processo de consulta segue o fluxo abaixo:

1. Sistema de backoffice da instituição prepara os parâmetros de consulta

2. Realiza autenticação na API da B3 utilizando credenciais válidas

3. Envia requisição ao endpoint de consulta de portabilidades

4. API valida: &#42; Autenticação &#42; Permissões da instituição &#42; Parâmetros informados

5. API retorna as portabilidades relacionadas à instituição, conforme filtros aplicados

6. Sistema consumidor processa e apresenta os dados para uso interno

<a id="sec-53"></a>

### Passo 7.6) Envio da solicitação de Consulta à B3

Considerar que a solicitação foi realizada com sucesso apenas se a B3 retornar status 200 na requisição.

A URL do serviço é https://apib3i-cert.b3.com.br:2443/api/assets-

**transactions/v1/portabilities**

**Exemplo de payload**

O quadro abaixo mostra os exemplos de payload como deverão ser enviados para a B3.

Consulta por Protocolo – Obter todos os produtos existentes em uma portabilidade

```http
GET /api/assets-transactions/v1/portabilities?
transactionTypeCode=1&
protocolNumber=20241214005224751927
```

Consulta por Produto – Obter os dados do produto existente em uma portabilidade

```http
GET /api/assets-transactions/v1/portabilities?
transactionTypeCode=1&
transactionIdentification=20241214005224751927-000030454-1000
```

Consulta por Data – Obter todas as portabilidades que foram criadas na data informada

```http
GET /api/assets-transactions/v1/portabilities?
requestDate=2026-06-10&
transactionTypeCode=1
```

Consulta por Investidor – Obter todas as portabilidades que foram criadas para determinado Investidor na data informada

<a id="p-71"></a>

> PDF: [71][pdf-71] · página impressa 70

```http
GET /api/assets-transactions/v1/portabilities?
documentNumber=00011122299&
documentTypeName=CPF&
requestDate=2026-06-10&
transactionTypeCode=1
```

Onde,

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [71][pdf-71] | `transactionTypeCode` | Integer | Sim | Indica por onde o fluxo dessa requisição foi iniciada.<br>1 - Solicitação de listados iniciada pela Área do Investidor;<br>2 - Solicitação de balcão iniciada pela Área do Investidor;<br>3 - Solicitação iniciada na Área logada do Custodiante de Origem ou Destino; |
| [71][pdf-71] | `requestDate` | String (ISO Date) | Não, desde que, seja informado um protocolNumber ou transactionIdentification | Data da solicitação no formato YYYY-MM-DD |
| [71][pdf-71] | `protocolNumber` | String | Não | Número do protocolo da portabilidade. |
| [71][pdf-71] | `transactionIdentification` | String | Não | Número do Common Identification (CommonID) do produto. |
| [71][pdf-71] | `documentNumber` | String | Não, desde que não informe dado no documentTypeName. | • Número do documento, com zero à esquerda |
| [71][pdf-71] | `documentTypeName` | Enum | Não, desde que não informe dado no documentNumber. | • CPF<br>• CNPJ |
| [71][pdf-71] | `page` | Integer | Não, Deve ser um número inteiro maior ou igual a 1. quanto não informado, será considerada a página 1. | Número da página que deverá ser retornada na consulta paginada. |
| [71][pdf-71] | `page-size` | Integer | Não, Deve ser um número inteiro maior ou igual a 1. e menor ou igual a 100 quanto não informado, será considerada o valor 100. | Quantidade total de registros a serem retornado |

<a id="p-72"></a>

> PDF: [72][pdf-72] · página impressa 71

**Response (B3> Custodiante)**

Sucesso:

<a id="p-73"></a> <a id="p-74"></a> <a id="p-75"></a> <a id="p-76"></a> <a id="p-77"></a>

> PDF: [72][pdf-72], [73][pdf-73], [74][pdf-74], [75][pdf-75], [76][pdf-76], [77][pdf-77]

```json
{
  "data": {
    "assets": [
      {
        "transactionDateTime": "2026-04-02T14:00:00.001Z",
        "investorDocumentNumber": "98765432100",
        "protocolNumber": "20260402204856707219",
        "settlementStartDate": null,
        "settlementEndDate": "2026-04-03",
        "transactionTypeCode": 2,
        "assetType": "ATIVO_BALCAO",
        "transactionLocationTypeCode": "B3 INVESTIDOR",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "60701190000104",
        "destinationDocumentNumber": "51014223000149",
        "originAccountNumber": "73410.10-8",
        "destinationAccountNumber": "28860.10-5",
        "originParticipantName": "TESTE - BCO ITAU S/A",
        "destinationParticipantName": "SANTANDER CORRETORA DE CAMBIO E VALORES MOBILIARIOS S.A",
        "assetCode": "VALE48",
        "assetQuantity": 10.0,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": "2026-04-03T14:00:00.001Z",
        "statusCode": 5,
        "statusDescription": "Cancelada. Esta solicitação de portabilidade está cancelada.",
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": "Portabilidade não confirmada pelo investidor na instituição origem. Não houve confirmação dentro do prazo máximo de 4 horas.",
        "registeredStatusCode": "35;2;5",
        "statusScreenCode": "35;2;5",
        "finalStatusNameName": "0 - Expirada - sem confirmação",
        "transactionIdentification": "20260402204856707219-073410108-3000"
      },
      {
        "transactionDateTime": "2026-04-10T14:00:00.001Z",
        "investorDocumentNumber": "98880198050",
        "protocolNumber": "20260410200441013897",
        "settlementStartDate": "2026-04-10",
        "settlementEndDate": "2026-04-22",
        "transactionTypeCode": 3,
        "assetType": "PROVENTOS",
        "transactionLocationTypeCode": "STVM_ORIGEM",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "61194353000164",
        "destinationDocumentNumber": "33775974000104",
        "originAccountNumber": "901121",
        "destinationAccountNumber": "2022",
        "originParticipantName": "ITAU CV S/A",
        "destinationParticipantName": "ATIVA INVESTIMENTOS S/A CTCV",
        "assetCode": "ABEV3",
        "assetQuantity": 200.0,
        "eventValue": 1390.6,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": "2026-04-22T14:00:00.001Z",
        "statusCode": 12,
        "statusDescription": "Não Realizada. Portabilidade não executada pela instituição de origem.",
        "statusDetailDescriptionDescription": "Erro interno no processamento da STVM",
        "rejectionReasonDescriptionDescription": "Outros",
        "registeredStatusCode": "1;3;35;26;8;25;9;12;11",
        "statusScreenCode": "1;3;35;8;9;12",
        "finalStatusNameName": "2 - Não realizada (recusa)",
        "transactionIdentification": "20260410200441013897-000901121-5001"
      },
      {
        "transactionDateTime": "2026-04-01T14:00:00.001Z",
        "investorDocumentNumber": "98880198050",
        "protocolNumber": "20260401183457744787",
        "settlementStartDate": "2026-04-01",
        "settlementEndDate": "2026-04-01",
        "transactionTypeCode": 3,
        "assetType": "ATIVO_BALCAO",
        "transactionLocationTypeCode": "STVM_ORIGEM",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "62232889000190",
        "destinationDocumentNumber": "61194353000164",
        "originAccountNumber": "79960.10-2",
        "destinationAccountNumber": "03412.10-7",
        "originParticipantName": "TESTE - BANCO DAYCOVAL S/A",
        "destinationParticipantName": "ITAU CV S/A",
        "assetCode": "CRA02200C7I",
        "assetQuantity": 1.0,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": "2026-04-01T14:00:00.001Z",
        "statusCode": 18,
        "statusDescription": "Portabilidade concluída com sucesso.",
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": null,
        "registeredStatusCode": "35;1;3;26;9;25;8;10;18",
        "statusScreenCode": "35;1;3;9;8;10;18",
        "finalStatusNameName": "1 - Concluído com sucesso",
        "transactionIdentification": "20260401183457744787-079960102-6000"
      },
      {
        "transactionDateTime": "2026-04-06T14:00:00.001Z",
        "investorDocumentNumber": "98880198050",
        "protocolNumber": "20260406205005305362",
        "settlementStartDate": "2026-04-06",
        "settlementEndDate": "2026-04-08",
        "transactionTypeCode": 3,
        "assetType": "OUTROS",
        "transactionLocationTypeCode": "STVM_ORIGEM",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "62232889000190",
        "destinationDocumentNumber": "61194353000164",
        "originAccountNumber": "79960.10-2",
        "destinationAccountNumber": "",
        "originParticipantName": "TESTE - BANCO DAYCOVAL S/A",
        "destinationParticipantName": "ITAU CV S/A",
        "assetCode": "32073525000143",
        "assetQuantity": 1.0,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": "2026-04-08T14:00:00.001Z",
        "statusCode": 12,
        "statusDescription": "Não Realizada. Portabilidade não executada pela instituição de origem.",
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": "Investidor com pendência cadastral",
        "registeredStatusCode": "35;1;3;9;25;26;12",
        "statusScreenCode": "35;1;3;9;12",
        "finalStatusNameName": "2 - Não realizada (recusa)",
        "transactionIdentification": "20260406205005305362-622328890-7001"
      },
      {
        "transactionDateTime": "2026-04-10T14:00:00.001Z",
        "investorDocumentNumber": "GGE4V5SAMWA305",
        "protocolNumber": "20260410125148876528",
        "settlementStartDate": "2026-04-10",
        "settlementEndDate": "2026-04-10",
        "transactionTypeCode": 1,
        "assetType": "ATIVO_LISTADOS",
        "transactionLocationTypeCode": "B3 INVESTIDOR",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "39337667000110",
        "destinationDocumentNumber": "44475667000116",
        "originAccountNumber": "6661",
        "destinationAccountNumber": "6661",
        "originParticipantName": "PARTICIPANTE 3013 - SINACOR",
        "destinationParticipantName": "PARTICIPANTE 3090 - SINACOR",
        "assetCode": "VALE3",
        "assetQuantity": 1.0,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": "2026-04-10T14:00:00.001Z",
        "statusCode": 12,
        "statusDescription": "Não Realizada. Portabilidade não executada pela instituição de origem.",
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": "Desistência do investidor (retenção)",
        "registeredStatusCode": "35;1;3;26;9;25;8;12",
        "statusScreenCode": "35;1;3;9;8;12",
        "finalStatusNameName": "2 - Não realizada (recusa)",
        "transactionIdentification": "20260410125148876528-000006661-1000"
      },
      {
        "transactionDateTime": "2026-03-19T18:57:31.440",
        "investorDocumentNumber": "98880198050",
        "protocolNumber": "20260319185731403861",
        "settlementStartDate": null,
        "settlementEndDate": null,
        "transactionTypeCode": null,
        "assetType": null,
        "transactionLocationTypeCode": "STVM_DESTINO",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "33775974000104",
        "destinationDocumentNumber": "74014747000135",
        "originAccountNumber": null,
        "destinationAccountNumber": null,
        "originParticipantName": "ATIVA INVESTIMENTOS S/A CTCV",
        "destinationParticipantName": "AGORA CTVM S/A",
        "assetCode": null,
        "assetQuantity": null,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": null,
        "statusCode": null,
        "statusDescription": null,
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": null,
        "registeredStatusCode": null,
        "statusScreenCode": null,
        "finalStatusNameName": "6 - Falha na integração com Origem",
        "transactionIdentification": null
      },
      {
        "transactionDateTime": "2026-03-03T19:42:23.547",
        "investorDocumentNumber": "98880198050",
        "protocolNumber": "20260303194221550847",
        "settlementStartDate": null,
        "settlementEndDate": null,
        "transactionTypeCode": null,
        "assetType": null,
        "transactionLocationTypeCode": "STVM_DESTINO",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "62287735000103",
        "destinationDocumentNumber": "48795256000169",
        "originAccountNumber": null,
        "destinationAccountNumber": null,
        "originParticipantName": "RENASCENCA DTVM LTDA",
        "destinationParticipantName": "BANCO ANDBANK (BRASIL) S/A",
        "assetCode": null,
        "assetQuantity": null,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": null,
        "statusCode": null,
        "statusDescription": null,
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": null,
        "registeredStatusCode": null,
        "statusScreenCode": null,
        "finalStatusNameName": "3 - Cancelada pelo investidor",
        "transactionIdentification": null
      },
      {
        "transactionDateTime": "2026-03-02T10:26:41.893",
        "investorDocumentNumber": "98880198050",
        "protocolNumber": "20260302102632619361",
        "settlementStartDate": null,
        "settlementEndDate": null,
        "transactionTypeCode": null,
        "assetType": null,
        "transactionLocationTypeCode": "STVM_DESTINO",
        "totalPortabilityIndicator": false,
        "originDocumentNumber": "05816451000115",
        "destinationDocumentNumber": "00000000000191",
        "originAccountNumber": null,
        "destinationAccountNumber": null,
        "originParticipantName": "GENIAL INSTITUCIONAL CCTVM S/A",
        "destinationParticipantName": "BANCO DO BRASIL S/A",
        "assetCode": null,
        "assetQuantity": null,
        "eventValue": null,
        "unitValue": null,
        "acquisitionDate": null,
        "statusDateTime": null,
        "statusCode": null,
        "statusDescription": null,
        "statusDetailDescriptionDescription": null,
        "rejectionReasonDescriptionDescription": null,
        "registeredStatusCode": null,
        "statusScreenCode": null,
        "finalStatusNameName": "0 - Expirada - sem confirmação",
        "transactionIdentification": null
      }
    ],
    "meta": {
      "totalRecords": 100,
      "totalPages": 100
    }
  }
}
```

Onde,

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [77][pdf-77] | `data <inicio>` | - |  |  |
| [77][pdf-77] | `assets <início> <lista>` | - |  |  |
| [77][pdf-77] | `transactionDateTime` | String | Sim | Data e hora da solicitação. String com data e hora da solicitação de acordo com a especificação RFC-3339. Fuso horário UTC (formato de hora UTC). |
| [77][pdf-77] | `investorDocumentNumber` | String | Sim | Número do documento do Investor, com zero a esquerda. CPF ou CNPJ do Investidor. Máximo 14 caracteres. |
| [77][pdf-77] | `protocolNumber` | String | Sim | Número do protocolo da portabilidade. Máximo 30 caracteres. |
| [77][pdf-77]<a id="p-78"></a>–[78][pdf-78] | `settlementStartDate` | String (ISO Date) | Não | Data da solicitação no formato YYYY-MM-DD Data de início da Efetivação da Portabilidade Corresponde à data em que foi iniciada a efetivação da portabilidade do produto. Essa informação pode ser obtida a partir das seguintes fontes:<br>• Data identificada no envio e/ou recebimento da SESE 37, que indica o início do processo de portabilidade do respectivo produto;<br>• Data de armazenamento do status interno no sistema B3i, considerando os status 25 ou 8. Para determinação da data oficial, deve-se considerar a menor data registrada entre os status 25 e 8 do B3i. |
| [78][pdf-78] | `settlementEndDate` | String (ISO Date) | Não | Data da solicitação no formato YYYY-MM-DD Data de finalização da Portabilidade Corresponde à data em que o processo de portabilidade foi concluído, independentemente do resultado, podendo ser classificado como:<br>• Finalizado com sucesso<br>• Cancelado<br>• Rejeitado<br>• Expirado A data deve ser obtida a partir do último status registrado entre os status internos do sistema B3I, considerando os seguintes códigos: 18, 12, 23, 20, 14, 4, 5, 37, 41 Para determinação da data de finalização, deve-se considerar a data mais recente (última data registrada) dentre os status listados. |
| [78][pdf-78] | `transactionTypeCode` | Integer | Sim. Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Indica por onde o fluxo dessa requisição foi iniciada.<br>1 - Solicitação de listados iniciada pela Área do Investidor;<br>2 - Solicitação de balcão iniciada pela Área do Investidor;<br>3 - Solicitação iniciada na Área logada do Custodiante de Origem ou Destino; |
| [78][pdf-78]<a id="p-79"></a>–[79][pdf-79] | `assetType` | Enum | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Identifica o tipo de produto da portabilidade:<br>• ATIVO_LISTADOS<br>• PROVENTOS<br>• ATIVO_BALCAO<br>• FUNDOS_NAO_REGISTRADOS<br>• OUTROS |
| [79][pdf-79] | `transactionLocationTypeCode` | Enum | Sim | Local onde foi iniciado a Portabilidade, se foi no B3 Investidor, Instituição de Origem ou Instituição de Destino:<br>• B3 INVESTIDOR<br>• STVM_ORIGEM<br>• STVM_DESTINO |
| [79][pdf-79] | `totalPortabilityIndicator` | Boolean | Sim | Se a portabilidade é PARCIAL ou TOTAL. true - TOTAL false - PARCIAL |
| [79][pdf-79] | `originDocumentNumber` | String | Sim | Número do documento (CNPJ) da Instituição de origem da Portabilidade (com zero a esquerda). Máximo 14 caracteres. |
| [79][pdf-79] | `destinationDocumentNumber` | String | Sim | Número do documento (CNPJ) da Instituição de destino da Portabilidade (com zero a esquerda). Máximo 14 caracteres. |
| [79][pdf-79]<a id="p-80"></a>–[80][pdf-80] | `originAccountNumber` | String | Não.<br>Para portabilidades iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Número da conta do Investidor na origem, de onde o ativo será/foi transferido. Máximo 35 caracteres. |
| [80][pdf-80] | `destinationAccountNumber` | String | Não.<br>Para portabilidades iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Número da conta do Investidor no destino, para onde o ativo será/foi transferido. Máximo 35 caracteres. |
| [80][pdf-80] | `originParticipantName` | String | Não | Nome/Razão Social da Instituição de Origem. Máximo 120 caracteres. |
| [80][pdf-80] | `destinationParticipantName` | String | Não | Nome/Razão Social da Instituição de Destino. Máximo 120 caracteres. |
| [80][pdf-80]<a id="p-81"></a>–[81][pdf-81] | `assetCode` | String | Não.<br>Para portabilidades iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Esse campo poderá ser retornado códigos diferentes, como:<br>• código negociação (ticker);<br>• código IF (balcão / outros);<br>• CNPJ fundo (fundos não registrados); Máximo 30 caracteres. |
| [81][pdf-81] | `assetQuantity` | Double | Não | Quantidade a transferir/transferido do respectivo produto. Dado informado pelo Investidor na criação da Portabilidade. Para proventos é a Quantidade do evento provisionado, dado que não é informado pelo investidor. Decimal (19,8) |
| [81][pdf-81] | `eventValue` | Double | Não | Valor do Evento Provisionado. Dado existente somente para portabilidade de Proventos. Decimal (13,2) |
| [81][pdf-81] | `unitValue` | Double | Não | Preço Unitário do Ativo de Balcão. Este dado é aplicável exclusivamente às portabilidades realizadas em Balcão. A informação é enviada pela Instituição de Origem no momento em que o processo de portabilidade é concluído com o status “Finalizado com sucesso”. Decimal (32,8) |
| [81][pdf-81] | `acquisitionDate` | String (ISO Date) | Não | Data da solicitação no formato YYYY-MM-DD Este dado é aplicável exclusivamente às portabilidades realizadas em Balcão. A informação é enviada pela Instituição de Origem no momento em que o processo de portabilidade é concluído com o status “Finalizado com sucesso”. |
| [81][pdf-81]<a id="p-82"></a>–[82][pdf-82] | `statusDateTime` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade, iniciando assim o fluxo de efetivação. | Data e hora em que foi armazenado o último status exibido em tela, considerando apenas os status que impactam o acompanhamento da Portabilidade. O campo deve refletir a data e hora do último status persistido dentre os seguintes valores válidos: 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 16, 18, 20, 22, 23, 31, 33, 35, 37, 41. String com data e hora da solicitação de acordo com a especificação RFC-3339. Fuso horário UTC (formato de hora UTC). |
| [82][pdf-82] | `statusCode` | Integer | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Código do último status exibido em tela que foi armazenado, considerando apenas os status que impactam o acompanhamento da Portabilidade. Códigos possíveis: 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 16, 18, 20, 22, 23, 31, 33, 35, 37, 41. Máximo 2 caracteres. |
| [82][pdf-82] | `statusDescription` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Descrição do último status que foi armazenado e que pode ser exibido em tela, considerando apenas os status que impactam o acompanhamento da Portabilidade. Descrição do último status persistido dentre os seguintes valores válidos: 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 16, 18, 20, 22, 23, 31, 33, 35, 37, 41. Máximo 200 caracteres. |
| [82][pdf-82]<a id="p-83"></a>–[83][pdf-83] | `statusDetailDescription` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Descrição complementar referente ao último status que foi armazenado e que pode ser exibido em tela, considerando apenas os status que impactam o acompanhamento da Portabilidade. No cenário de Rejeição, é exibido a descrição que a Instituição informa ao rejeitar a portabilidade Detalhe do último status persistido dentre os seguintes valores válidos: 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 16, 18, 20, 22, 23, 31, 33, 35, 37, 41. Máximo 1500 caracteres. |
| [83][pdf-83]<a id="p-84"></a>–[84][pdf-84] | `rejectionReasonDescription` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade iniciando assim o fluxo de efetivação. | Descrição do motivo de rejeição referente ao último status que foi armazenado e que pode ser exibido em tela, considerando apenas os status que impactam o acompanhamento da Portabilidade. Informação exibida somente para Portabilidade Rejeitadas, Expiradas por tempo ou não aprovada pelo Investidor. Motivo de rejeição do último status persistido dentre os seguintes valores válidos: 4, 5, 12 Verificar planilha em anexo: Status B3I STVM 20250115 Dados possíveis:<br>• Investidor com pendência cadastral<br>• Ativos indisponíveis para transferência<br>• Divergência na confirmação com o investidor<br>• Desistência do investidor (retenção)<br>• Outros<br>• Portabilidade não confirmada pelo investidor na instituição origem. Não houve confirmação dentro do prazo máximo de 4 horas.<br>• Portabilidade não autorizada pelo investidor na instituição origem. Máximo 200 caracteres. |
| [84][pdf-84] | `registeredStatusCode` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade, iniciando assim o fluxo de efetivação. | Exibe todos os status armazenados para o respectivo produto. Os status devem ser apresentados em ordem cronológica crescente, com base na data de ocorrência (do mais antigo para o mais recente). Exemplo de visualização: Exemplo de Visualização 35; 1; 3; 9; 25; 26; 12 O campo admite como valores válidos todos os códigos numéricos compreendidos entre 1 e 41. Máximo 80 caracteres. |
| [84][pdf-84] | `statusScreenCode` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade, iniciando assim o fluxo de efetivação. | Exibe todos os status elegíveis para apresentação em tela, considerando apenas aqueles que impactam o acompanhamento da Portabilidade para o respectivo produto. Os status devem ser apresentados em ordem cronológica crescente, com base na data de ocorrência (do mais antigo para o mais recente). Exemplo de Visualização 35; 1; 3; 9; 12 Códigos possíveis: 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 16, 18, 20, 22, 23, 31, 33, 35, 37, 41. Máximo 80 caracteres. |
| [84][pdf-84]<a id="p-85"></a>–[85][pdf-85] | `finalStatusName` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade, iniciando assim o fluxo de efetivação. | Indica o status atual da portabilidade, determinado com base no último status registrado que impacta o processo, considerando também as regras de autorização associadas. O Status Final é definido conforme as seguintes condições:<br>• 1 - Concluído com sucesso: quando o último status for 18<br>• 2 - Não realizada (recusa): quando o último status for 12, 20, 14 ou 41<br>• 3 - Cancelada pelo investidor: quando o último status for 23 ou 4, ou quando IND_AUTORIZACAO = 2 (Investidor não aprova a portabilidade iniciada na instituição de Destino)<br>• 0 - Expirada - sem confirmação: quando o último status for 5, ou quando IND_AUTORIZACAO = 3 (passou o tempo limite e o investidor não aprovou ou rejeitou a portabilidade na aplicação da Instituição de Origem)<br>• 6 - Falha na integração com Origem: quando IND_AUTORIZACAO = 4 (Portabilidade iniciada na Instituição de Destino e ocorreu falha na Integração/Autenticação com a Instituição de Origem)<br>• 4 - Em andamento: para os demais casos<br>Máximo 200 caracteres. |
| [85][pdf-85]<a id="p-86"></a>–[86][pdf-86] | `transactionIdentification` | String | Não.<br>Para portabilidade iniciadas fora da B3, esse dado é gerado somente para portabilidades iniciadas na Instituição de Origem e/ou quando iniciada na Instituição de Destino e o Investidor aprova a portabilidade, iniciando assim o fluxo de efetivação. | Número do Common Identification (CommonID) do produto. Máximo 35 caracteres. |
| [86][pdf-86] | `assets <fim> <lista>` | - |  |  |
| [86][pdf-86] | `meta<inicio>` |  |  |  |
| [86][pdf-86] | `totalRecords` | Integer | Número total de Itens encontrados |  |
| [86][pdf-86] | `totalPages` | Integer | Número total de paginas |  |
| [86][pdf-86] | `meta<fim>` |  |  |  |
| [86][pdf-86] | `Data <fim>` | - |  |  |

Erro:

**Nesses cenários de erro, será utilizado o código de status HTTP 422.**

```json
{
    "errors": [
        {
            "code": "<CODIGO>",
            "title": "<TITULO>",
            "detail": "<DETALHE>",
            "metaError": [
                {
                    "protocolNumber": "<NUMERO_PROTOCOLO>",
                   "transactionIdentifications": ["<NUMEROS_IDENTIFICADOR_TRANSACAO>"]
                }
            ]
        }
    ]
}
```

<a id="sec-54"></a>

#### Cenários de erro

Erros de validação de campos e negócio (PADRÃO)

```json
{
    "errors": [
        {
            "code": "00X",
            "title": "Campo Obrigatório",
            "detail": "O campo transactionTypeCode é Obrigatório."
        }
    ]
}
```

<a id="p-87"></a>

> PDF: [87][pdf-87] · página impressa 86

Erro ao validar protocolo não encontrado

```json
{
      "errors": [
        {
          "code": "00X",
          "title": "Protocolo não encontrado",
          "detail": "O protocolo 20241214005224751927 não foi encontrado",
          "metaError": [{
              "protocolNumber": "20241214005224751927"
          }]
        }
      ]
  }
```

Erro ao validar produto(s) não encontrado

```json
{
    "errors": [
        {
          "code": "00X",
          "title": "Produto não encontrado",
          "detail": "O produto 20251028171209848066-000002022-4008 não foi encontrado.",
          "metaError": [{
              "transactionIdentifications": [
                        "20251028171209848066-000002022-4008"
                    ]
                }
              ]
        }
      ]
}
```

Onde:

| PDF | Atributo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| [87][pdf-87] | `errors <início> <lista>` | - | SIM | Obrigatório pelo menos um objeto na lista de errors |
| [87][pdf-87] | `code` | String | SIM | Código de erro específico do endpoint. |
| [87][pdf-87] | `title` | String | SIM | Título |
| [87][pdf-87] | `detail` | String | SIM | Descrição detalhada do erro |
| [87][pdf-87] | `metaError <início> <lista>` | - | NÃO | Destinado a listar dados referente ao erro sinalizado |
| <a id="p-88"></a>[88][pdf-88] | `protocolNumber` | String | NÃO | Protocolo da portabilidade que foi encontrado o erro. |
| [88][pdf-88] | `transactionIdentifications` | lista &lt;string> | NÃO | Common Identification (CommonID) que não foi encontrado Erro. |
| [88][pdf-88] | `metaError <fim> <lista>` |  |  |  |
| [88][pdf-88] | `errors <fim> <lista>` |  |  |  |

<a id="sec-55"></a>

## Seção 8) Envio de URLs e credenciais para a B3

Esta seção traz as orientações para que o responsável pela funcionalidade envie todos os dados necessários para iniciar o processo de habilitação da portabilidade junto à B3.

<a id="sec-56"></a>

### Passo 8.1) Envio das URLs e credenciais via Portal de serviços – CERT/HML

O responsável pela funcionalidade deverá acessar o sistema CAU e realizar o login pelos links: extranet: https://auth4b3-corporativo.netb3.com.br/meusapps/ internet: https://csnet.b3.com.br/PortalDeServicosB3/

Acessar o Portal de serviços e selecionar “Nova solicitação” > “Solicitar ativação”.

Pesquisar por “STVM” ou “Portabilidade” usando os filtros e adicionar ao carrinho o item referente à portabilidade em CERTIFICAÇÃO.

Preencher todos os campos do formulário, que pede as seguintes informações:

- Dados cadastrais do responsável pelo processo de habilitação (nome, email, telefone)

- Dados cadastrais do participante (CNPJ e razão social)

- URL para obter token (URL da seção 2, passo 2.1)

- URL do serviço de confirmação (URL da seção 2, passo 2.2)

- URL recebimento de status das portabilidades iniciadas na Instituição de Destino (URL da seção 5)

- Certificado no formato .pfx e senha do certificado (conforme orientações da seção 2, passo 2.1)

- client_secret, client_id e scope (scope é opcional)

<a id="sec-57"></a>

### Passo 8.2) Testes de portabilidade no ambiente de CERT/HML

Ao receber os dados via formulário do portal de serviços, a B3 abrirá chamados automáticos de validação do cadastramento das informações preenchidas, habilitação do participante no ambiente de CERT/HML e criação da massa para testes.

Após a conclusão desses chamados, os responsáveis da equipe de certificação entrarão em contato via email com o responsável indicado no formulário do portal de serviços para dar início aos testes em CERT/HML. Após sucesso nos testes iniciais de conectividade via API será agendado o teste completo passando por todos os cenários do roteiro de testes do ambiente

<a id="p-89"></a>

> PDF: [89][pdf-89] · página impressa 88

(testes de API e de mensageria). Se todos os cenários forem realizados com sucesso, o participante poderá iniciar o processo de habilitação em produção (PROD).

<a id="sec-58"></a>

### Passo 8.3) Envio das URLs e credenciais via Portal de serviços – PROD

O responsável pela funcionalidade deverá seguir as mesmas etapas citadas no passo 4.1, porém adicionando ao carrinho o item referente à portabilidade em PRODUÇÃO.

Os dados a serem incluídos no formulário são os mesmos, porém considerando URLs e credenciais de PROD.

**VERSÃO ATUAL (V1)**

  - https://investidor.b3.com.br:2443/api/response-authorizations/v1/tokens

**VERSÃO RCVM 210 (V2)**

  - https://investidor.b3.com.br:2443/api/response-authorizations/v2/tokens

  - https://investidor.b3.com.br:2443/api/assets-transactions/v1/transactions

  - https://investidor.b3.com.br:2443/api/assets-transactions/v1/cancel

Ao receber os dados via formulário do portal de serviços, a B3 abrirá chamados automáticos de validação do cadastramento das informações preenchidas e habilitação do participante para a portabilidade em produção. A partir deste momento os investidores já poderão selecionar a instituição como origem e destino em uma solicitação de portabilidade.

<a id="sec-59"></a>

### Liberação de IPs para Conectividade com o Ambiente de Produção

Para garantir a conectividade entre a infraestrutura da B3 e o ambiente de produção do Hub de Portabilidade que atende à RCVM 210, é necessário que os participantes liberem os seguintes endereços IP na configuração de sua rede, quando estes possuírem alguma regra de firewall mais restrita:

- 20.201.99.82

- 20.201.99.81

- 20.206.185.245

- 191.233.25.233

- 4.228.166.45

Certifique-se de que sua equipe de rede ou responsável técnico realize a liberação desses IPs nas regras de segurança de firewall ou proxy. Caso tenha dúvidas ou encontre dificuldades, entre em contato com o suporte técnico da B3 (sat@b3.com.br) para mais informações.

<a id="p-90"></a>

> PDF: [90][pdf-90] · página impressa 89

<a id="sec-60"></a>

## Seção 9) Principais Contatos e Links Importantes

| PDF | Times | E-mail | Central de Atendimento | Temas principais |
| --- | --- | --- | --- | --- |
| [90][pdf-90] | Depositária de Renda Fixae Operações Balcão | portabilidade@b3.com.br depositaria.rendafixa@b3.com.br | - | Dúvidas gerais e regras de negócios |
| [90][pdf-90] | Depositária de RendaVariável | depositaria.listados@b3.com.br | - | Dúvidas gerais e regras de negócios |
| [90][pdf-90] | Contratação de Serviços | contratacao@b3.com.br | +55 11 2565-5080 (Opção URA: 2-1-2) | Fluxo de Contratação -Habilitação das APIs -Sessões 30 e 70 para mensageria iMercado) |
| [90][pdf-90] | Certificação de Listados | liquidacao.certifica@b3.com.br | +55 11 2565-5017 (Opção URA: 1-1-3) | Testes de massas e cenários |
| [90][pdf-90] | Certificação de Balcão | homologacaobalcao@b3.com.br | +55 11 2565-5045 (Opção URA: 2-1-2) | Suporte Api de Transferência s/ Financeiro (NoMe) |
| [90][pdf-90] | Suporte Avançado deTecnologia | sat@b3.com.br | +55 11 2565-5120 (Opção URA: 5) | Conectividade e configurações das Sessões (FIX) 30 e 70 para mensageria iMercado |
| [90][pdf-90] | Relacionamento comclientes | transicaoexterna@b3.com.br | - | Apoio aos participantes |
| [90][pdf-90] | RTM | relacoescomcliente@rtm.net.br | - | Fluxo de Fundos e Contratação Hub fundos |

<a id="sec-61"></a>

## Links Importantes

  - Tela IMBW

o Certificação

EXTRANET: https://corporativo.cert.bvmfnet.com.br/imbw/

INTERNET: https://imercado-cert.b3.com.br/imbw/

o Produção

EXTRANET: https://auth4b3-corporativo.netb3.com.br/imbw/

INTERNET: http://imercado.b3.com.br/imbw/

[pdf-1]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=1>
[pdf-2]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=2>
[pdf-3]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=3>
[pdf-4]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=4>
[pdf-5]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=5>
[pdf-6]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=6>
[pdf-7]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=7>
[pdf-8]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=8>
[pdf-9]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=9>
[pdf-10]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=10>
[pdf-11]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=11>
[pdf-12]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=12>
[pdf-13]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=13>
[pdf-14]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=14>
[pdf-15]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=15>
[pdf-16]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=16>
[pdf-17]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=17>
[pdf-18]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=18>
[pdf-19]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=19>
[pdf-20]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=20>
[pdf-21]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=21>
[pdf-22]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=22>
[pdf-23]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=23>
[pdf-24]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=24>
[pdf-25]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=25>
[pdf-26]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=26>
[pdf-27]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=27>
[pdf-28]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=28>
[pdf-29]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=29>
[pdf-30]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=30>
[pdf-31]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=31>
[pdf-32]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=32>
[pdf-33]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=33>
[pdf-34]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=34>
[pdf-35]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=35>
[pdf-36]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=36>
[pdf-37]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=37>
[pdf-38]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=38>
[pdf-39]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=39>
[pdf-40]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=40>
[pdf-41]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=41>
[pdf-42]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=42>
[pdf-43]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=43>
[pdf-44]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=44>
[pdf-45]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=45>
[pdf-46]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=46>
[pdf-47]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=47>
[pdf-48]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=48>
[pdf-49]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=49>
[pdf-50]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=50>
[pdf-51]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=51>
[pdf-52]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=52>
[pdf-53]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=53>
[pdf-54]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=54>
[pdf-55]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=55>
[pdf-56]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=56>
[pdf-57]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=57>
[pdf-58]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=58>
[pdf-59]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=59>
[pdf-60]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=60>
[pdf-61]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=61>
[pdf-62]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=62>
[pdf-63]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=63>
[pdf-64]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=64>
[pdf-65]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=65>
[pdf-66]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=66>
[pdf-67]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=67>
[pdf-68]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=68>
[pdf-69]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=69>
[pdf-70]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=70>
[pdf-71]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=71>
[pdf-72]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=72>
[pdf-73]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=73>
[pdf-74]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=74>
[pdf-75]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=75>
[pdf-76]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=76>
[pdf-77]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=77>
[pdf-78]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=78>
[pdf-79]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=79>
[pdf-80]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=80>
[pdf-81]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=81>
[pdf-82]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=82>
[pdf-83]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=83>
[pdf-84]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=84>
[pdf-85]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=85>
[pdf-86]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=86>
[pdf-87]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=87>
[pdf-88]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=88>
[pdf-89]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=89>
[pdf-90]: <../../fontes-oficiais/certificacao/Roteiro de certificação v.1.6.pdf#page=90>
