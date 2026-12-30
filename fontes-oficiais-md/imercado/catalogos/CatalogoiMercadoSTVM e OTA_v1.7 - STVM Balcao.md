# iMercado Transferência de Ativos (STVM e OTA)

> Fonte: [CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf](<../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf>)  
> Definição – Catálogo de Mensagens · iMercado Transferência de Ativos (STVM e OTA) · Data: A definir · INFORMAÇÃO PÚBLICA – PUBLIC INFORMATION

> Navegação editorial: PDF indica a página física de cada registro.

## Índice de navegação

- [Relatório de Definições de Mensagens](#sec-1)
- [Histórico de Revisão](#sec-2)
- [Versão de Schema](#sec-3)
- [Conteúdo](#sec-4)
- [Visão geral](#sec-5)
  - [Escopo](#sec-6)
  - [Lista de Mensagens e Arquivos](#sec-7)
  - [Como Ler](#sec-8)
- [Fluxo de Mensagens](#sec-9)
  - [Solicita Transferências de Ativos STVM](#sec-10)
  - [Custodiantes Origem ou Destino Detalham Situação de Transferências de Ativos (STVM) na B3](#sec-14)
  - [Custodiantes Origem ou Destino Informa Falha na Transferências de Ativos (STVM)](#sec-19)
  - [Investidor Solicita Cancelamento de Transferência de Ativos (STVM)](#sec-21)
  - [Solicita Transferência de Ativos OTA](#sec-23)
  - [Batimento de Dados Cadastrais entre Escriturador e Custodiante](#sec-27)
  - [Custodiante Detalha Situação de Transferências de Ativos (OTA)](#sec-30)
  - [Investidor Solicita Cancelamento de Transferências de Ativos (OTA)](#sec-33)
- [sese.037.001.06– PortfolioTransferNotificationV06](#sec-35)
  - [Funcionalidade da Mensagem](#sec-36)
  - [Regras](#sec-37)
  - [Estrutura da mensagem sese.037.001.06 – PortfolioTransferNotificationV06](#sec-54)
  - [Estrutura da mensagem SUPL.sese.037.001.06 - PortfolioTransferNotificationV06SD](#sec-55)
- [sese.020.001.06 - SecuritiesTransactionCancellationRequestV06](#sec-56)
  - [Funcionalidade da Mensagem](#sec-57)
  - [Regras](#sec-58)
  - [Estrutura da mensagem sese.020.001.06 - SecuritiesTransactionCancellationRequestV06](#sec-59)
- [sese.027.001.05 - SecuritiesTransactionCancellationRequestStatusAdviceV05](#sec-60)
  - [Funcionalidade da Mensagem](#sec-61)
  - [Regras](#sec-62)
  - [Estrutura da mensagem sese.027.001.05 - SecuritiesTransactionCancellationRequestStatusAdviceV05](#sec-63)

<a id="p-1"></a>

> PDF: [1][pdf-1]

<a id="sec-1"></a>

## Relatório de Definições de Mensagens

Este documento descreve um conjunto de definições de mensagens desenvolvidas pela B3, a serem utilizadas nos processos de transferências de ativos (STVM) do iMercado.

<a id="p-2"></a>

> PDF: [2][pdf-2]

<a id="sec-2"></a>

## Histórico de Revisão

| PDF | Data | Versão | Descrição |
| --- | --- | --- | --- |
| [2][pdf-2] | 01/07/2020 | 1.0 | Versão Inicial |
| [2][pdf-2] | 08/12/2020 | 1.1 | Alterações nas mensagens sese.037.001.06 e SUPL. sese.037.001.06 |
| [2][pdf-2] | 31/05/2021 | 1.2 | Alterações nas mensagens sese.037.001.06 e SUPL. sese.037.001.06 |
| [2][pdf-2] | 16/06/2021 | 1.3 | Alteração nas mensagens sese.037.001.06, SUPL.sese.037.001.06 e sese.020.001.06 |
| [2][pdf-2] | A definir | 1.4 | Alteração nas mensagens SUPL.sese.037.001.06 e sese.020.001.06 (Projeto: Modernização Transferência de custódia STVM – Balcão) |
| [2][pdf-2] | A definir | 1.5 | Criação da R15 e alteração da R2 na mensagem sese.037.001.06 Criação da R15, e alteração da R3 e R7 na lSUPL.sese.037.001.06 (Projeto: Modernização Transferência de custódia STVM – Balcão) |
| [2][pdf-2] | A definir | 1.6 | Alteração na R15 das mensagens sese.037.001.06 e SUPL. sese.037.001.06 (Projeto: Modernização Transferência de custódia STVM – Balcão) |
| [2][pdf-2] | A definir | 1.7 | Alteração na sese.037.001.06 e SUPL.sese.037.001.06 (Projeto Resolução CVM 210) |

Descrição detalhada no documento “Histórico de Alterações”.

<a id="p-3"></a>

> PDF: [3][pdf-3]

<a id="sec-3"></a>

## Versão de Schema

A versão deste catálogo contempla as versões abaixo dos schemas XSDs.

| PDF | Nome Mensagem | Versão Schema XSD |
| --- | --- | --- |
| [3][pdf-3] | `sese.037.001.06` | 1.2 |
| [3][pdf-3] | `SUPL.sese.037.001.06` | 1.5 |
| [3][pdf-3] | `sese.020.001.06` | 1.0 |
| [3][pdf-3] | `sese.027.001.05` | 1.0 |

<a id="p-4"></a>

> PDF: [4][pdf-4]

<a id="sec-4"></a>

## Conteúdo

- [Histórico de Revisão](#p-2) · 2

- [Versão de Schema](#p-3) · 3

- [Visão geral](#p-7) · 7

- [Escopo](#p-7) · 7

- [Lista de Mensagens e Arquivos](#p-8) · 8

- [Como Ler](#p-9) · 9

- [Fluxo de Mensagens](#p-10) · 10

- [Solicita Transferências de Ativos STVM](#p-10) · 10

- [Cenário1: Investidor Solicita Transferências de Ativos (STVM) para Custodiante Origem e Custodiante Destino](#p-10) · 10

- [Cenário2: Custodiante Origem ou Destino Rejeita a Solicitação de Transferências de Ativos (STVM) ao Investidor](#p-12) · 12

- [Cenário3: Custodiante Origem ou Destino Informa Erro de Solicitação de Transferências de Ativos (STVM) ao Investidor](#p-13) · 13

- [Custodiantes Origem ou Destino Detalham Situação de Transferências de Ativos (STVM) na B3](#p-14) · 14

- [Cenário1: Custodiante Origem Informa Situação da Solicitação de Transferência de Ativos na B3](#p-14) · 14

- [Cenário2: Custodiante Destino Informa Situação da Solicitação de Transferência de Ativos na B3](#p-15) · 15

- [Cenário3: Custodiantes Origem e Destino Informam Movimentação de Ativos na B3](#p-16) · 16

- [Cenário 4: Custodiante Destino Informa situação de Portabilidade Total para o Custodiante Origem](#p-17) · 17

- [Custodiantes Origem ou Destino Informa Falha na Transferências de Ativos (STVM)](#p-19) · 19

- [Cenário1: Custodiante Origem ou Destino Informa Falha na Transferência de Ativos na B3](#p-19) · 19

- [Investidor Solicita Cancelamento de Transferência de Ativos (STVM)](#p-20) · 20

- [Cenário1: Investidor Solicita Cancelamento de Transferência de Ativos na B3 aos Custodiantes Origem ou Destino](#p-20) · 20

- [Solicita Transferência de Ativos OTA](#p-21) · 21

<a id="p-5"></a>

> PDF: [5][pdf-5]

- [Cenário1: Investidor Solicita Transferências de Ativos (OTA) para Escriturador e Custodiante](#p-21) · 21

- [Cenário2: Escriturador Rejeita a Solicitação de Transferências de Ativos (OTA) ao Custodiante](#p-23) · 23

- [Cenário3: Custodiante Rejeita a Solicitação de Transferências de Ativos (OTA) ao Investidor](#p-24) · 24

- [Batimento de Dados Cadastrais entre Escriturador e Custodiante](#p-25) · 25

- [Cenário1: Custodiante envia Dados Cadastrais atualizados ao Escriturador](#p-25) · 25

- [Cenário2: Escriturador e Custodiante Confirmam Dados Cadastrais Entre Si (Opcional)](#p-26) · 26

- [Custodiante Detalha Situação de Transferências de Ativos (OTA)](#p-27) · 27

- [Cenário1: Custodiante Atualiza para o Investidor Status da Transferência de Ativos para a B3](#p-27) · 27

- [Cenário2: Custodiante Confirma para o Investidor Transferências de Ativos para a B3](#p-28) · 28

- [Investidor Solicita Cancelamento de Transferências de Ativos (OTA)](#p-29) · 29

- [Cenário1: Investidor Solicita o Cancelamento Transferência de Ativos para a B3](#p-29) · 29

- [sese.037.001.06– PortfolioTransferNotificationV06](#p-31) · 31

- [Funcionalidade da Mensagem](#p-31) · 31

- [Regras](#p-31) · 31

- [Estrutura da mensagem sese.037.001.06 – PortfolioTransferNotificationV06](#p-33) · 33

- [Estrutura da mensagem SUPL.sese.037.001.06 - PortfolioTransferNotificationV06SD](#p-43) · 43

- [sese.020.001.06 - SecuritiesTransactionCancellationRequestV06](#p-53) · 53

- [Funcionalidade da Mensagem](#p-53) · 53

- [Regras](#p-53) · 53

- [Estrutura da mensagem sese.020.001.06 - SecuritiesTransactionCancellationRequestV06](#p-54) · 54

- [sese.027.001.05 - SecuritiesTransactionCancellationRequestStatusAdviceV05](#p-58) · 58

- [Funcionalidade da Mensagem](#p-58) · 58

- [Regras](#p-58) · 58

<a id="p-6"></a>

> PDF: [6][pdf-6]

- [Estrutura da mensagem sese.027.001.05 - SecuritiesTransactionCancellationRequestStatusAdviceV05](#p-58) · 58

<a id="p-7"></a>

> PDF: [7][pdf-7]

<a id="sec-5"></a>

## Visão geral

<a id="sec-6"></a>

### Escopo

Este documento descreve o conjunto de mensagens desenvolvidas pela B3 para os fluxos de transferências de ativos (STVM).

Os cenários de negócios foram modelados e uma série de mensagens XML foi concebida. No devido tempo, essas mensagens serão submetidas à ISO20022, órgão de registro, para aprovação. Cada cenário de negócio é representado por um fluxo de trabalho padronizado e um número fixo de mensagens normatizadas.

<a id="p-8"></a>

> PDF: [8][pdf-8]

<a id="sec-7"></a>

### Lista de Mensagens e Arquivos

**1. PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt;**

A mensagem PortfolioTransferNotificationV06 é enviada pelo Investidor, Gestor, Custodiante Origem, Custodiante Destino e Escriturador ao Investidor, Gestor, Custodiante Origem, Custodiante Destino e Escriturador para solicitar e informar situação de Transferências de Ativos (STVM e OTA).

Em um fluxo opcional a mensagem pode ser utilizada para batimento entre Custodiante e Escriturador.

**2. SecuritiesTransactionCancellationRequestV06 &lt;sese.020.001.06&gt;**

A mensagem SecuritiesTransactionCancellationRequestV06 é enviada pelo Investidor aos Custodiantes e/ou Escriturador para solicitar cancelamento de solicitação de Transferências de Ativos (STVM e OTA).

**3. SecuritiesTransactionCancellationRequestStatusAdviceV05&lt;sese.027.001.05&gt;**

A mensagem SecuritiesTransactionCancellationRequestStatusAdviceV05 é enviada pelos Custodiantes ao Investidor para informar a situação do cancelamento da solicitação de Transferências de Ativos (STVM e OTA).

<a id="p-9"></a>

> PDF: [9][pdf-9]

<a id="sec-8"></a>

### Como Ler

UML (Unified Modeling Language) tem sido usada para descrever modelos lógicos e de negócios. Como o entendimento de UML não é um requisito para a discussão de padrões de negócios, o formato de dados para as mensagens é apresentado de uma forma mais amigável. Esta forma de representação é gerada automaticamente a partir dos modelos, garantindo assim, a coerência absoluta entre as informações do modelo e a norma publicada.

<a id="p-10"></a>

> PDF: [10][pdf-10]

<a id="sec-9"></a>

## Fluxo de Mensagens

<a id="sec-10"></a>

### Solicita Transferências de Ativos STVM

<a id="sec-11"></a>

#### Cenário1: Investidor Solicita Transferências de Ativos (STVM) para Custodiante Origem e Custodiante Destino

- Investidor envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante Origem solicitando Transferências de Ativos indicando que a movimentação se trata de uma retirada de instrumentos (“DELI”);

- Custodiante Origem envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando recebimento da solicitação;

- Investidor envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante Destino solicitando Transferências de Ativos indicando que a movimentação se trata de um depósito de instrumentos (“RECE”);

- Custodiante Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando recebimento da solicitação;

- Custodiante Origem envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando a situação de transferência de ativos em processamento, o que indica o aceite a solicitação para comando da transferência à Central Depositária;

- Custodiante Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando a situação de transferência de ativos em processamento, o que indica o aceite a solicitação para comando da transferência à Central Depositária.

<a id="p-11"></a>

> PDF: [11][pdf-11]

> Transcrição editorial da figura · [PDF, página 11][pdf-11]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Investidor | Agente de Custodia Origem | `sese.037.001.06` | Solicita transferência | DELI |
| 2 | Agente de Custodia Origem | Investidor | `sese.037.001.06` | Informa situação da solicitação | 8 - Entry |
| 3 | Investidor | Agente de Custodia Destino | `sese.037.001.06` | Solicita transferência | RECE |
| 4 | Agente de Custodia Destino | Investidor | `sese.037.001.06` | Informa situação da solicitação | 8 - Entry |
| 5 | Agente de Custodia Origem | Investidor | `sese.037.001.06` | Informa situação da solicitação | 1 - Transferencia em processamento |
| 6 | Agente de Custodia Destino | Investidor | `sese.037.001.06` | Informa situação da solicitação | 1 - Transferencia em processamento |

![Figura 1 do PDF, página 11](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 11.png>)

<a id="p-12"></a>

> PDF: [12][pdf-12]

<a id="sec-12"></a>

#### Cenário2: Custodiante Origem ou Destino Rejeita a Solicitação de Transferências de Ativos (STVM) ao Investidor

- Custodiante Origem ou Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor e ao Custodiante contraparte informando a rejeição da solicitação de transferência de Ativos STVM o que indica que não irá realizar a solicitação da transferência junto à Central Depositária.

> Transcrição editorial da figura · [PDF, página 12][pdf-12]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem/Destino | Investidor | `Sese.037.01.06` | Informa situação da solicitação | 6 - Rejected |
| 2 | Agente de Custódia Origem/Destino | Agente de Custódia Destino/Origem | `sese.037.001.06` | Informa situação da solicitação | 6 - Rejected |

![Figura 1 do PDF, página 12](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 12.png>)

<a id="p-13"></a>

> PDF: [13][pdf-13]

<a id="sec-13"></a>

#### Cenário3: Custodiante Origem ou Destino Informa Erro de Solicitação de Transferências de Ativos (STVM) ao Investidor

- Custodiante Origem ou Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando erro na solicitação de transferência de Ativos STVM, o que indica que não irá realizar a solicitação da transferência junto à Central Depositária.

> Transcrição editorial da figura · [PDF, página 13][pdf-13]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custodia Origem/Destino | Investidor | `sese.037.001.06` | Informa situação da solicitação | 9 - Error |

![Figura 1 do PDF, página 13](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 13.png>)

<a id="p-14"></a>

> PDF: [14][pdf-14]

<a id="sec-14"></a>

### Custodiantes Origem ou Destino Detalham Situação de Transferências de Ativos (STVM) na B3

<a id="sec-15"></a>

#### Cenário1: Custodiante Origem Informa Situação da Solicitação de Transferência de Ativos na B3

- Custodiante Origem envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando a confirmação do lançamento da transferência de ativos no sistema da Central Depositária.

> Transcrição editorial da figura · [PDF, página 14][pdf-14]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: Investidor · Agente de Custodia Origem · Agente de Custodia Destino.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custodia Origem | Investidor | `sese.037.001.06` | Informa situação da solicitação | 2 - Lançado pelo ACST Origem |

![Figura 1 do PDF, página 14](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 14.png>)

<a id="p-15"></a>

> PDF: [15][pdf-15]

<a id="sec-16"></a>

#### Cenário2: Custodiante Destino Informa Situação da Solicitação de Transferência de Ativos na B3

- Custodiante Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando a confirmação do lançamento da transferência de ativos no sistema da Central Depositária.

> Transcrição editorial da figura · [PDF, página 15][pdf-15]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: Investidor · Agente de Custodia Origem · Agente de Custodia Destino.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custodia Destino | Investidor | `sese.037.001.06` | Informa situação da solicitação | 3 - Lançado pelo ACST Destino |

![Figura 1 do PDF, página 15](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 15.png>)

<a id="p-16"></a>

> PDF: [16][pdf-16]

<a id="sec-17"></a>

#### Cenário3: Custodiantes Origem e Destino Informam Movimentação de Ativos na B3

- Custodiante Origem envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando que foi finalizado o processo de transferência de ativos no sistema da Central Depositária com a movimentação do saldo entre os Custodiantes;

- Custodiante Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando que foi finalizado o processo de transferência de ativos no sistema da Central Depositária com a movimentação do saldo entre os Custodiantes.

> Transcrição editorial da figura · [PDF, página 16][pdf-16]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custodia Origem | Investidor | `sese.037.001.06` | Informa situação da solicitação | 4 - Transferido e finalizado com sucesso |
| 2 | Agente de Custodia Destino | Investidor | `sese.037.001.06` | Informa situação da solicitação | 4 - Transferido e finalizado com sucesso |

![Figura 1 do PDF, página 16](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 16.png>)

<a id="p-17"></a>

> PDF: [17][pdf-17]

<a id="sec-18"></a>

#### Cenário 4: Custodiante Destino Informa situação de Portabilidade Total para o Custodiante Origem

- B3 envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante Origem solicitando a Portabilidade Total, indicando que a movimentação se trata de um depósito de instrumentos (“RECE”);

- B3 envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante Destino solicitando a Portabilidade Total, indicando que a movimentação se trata de uma retirada de instrumentos (“DELI”);

- [Opcional] Custodiante Origem envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante Destino solicitando a confirmação de Portabilidade Total;

- Custodiante Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante Origem informando o Aceite/Rejeição da Portabilidade Total.

<a id="p-18"></a>

> PDF: [18][pdf-18]

> Transcrição editorial da figura · [PDF, página 18][pdf-18]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: B3 · Custodiante Origem · Custodiante Destino.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Custodiante Origem | `sese.037.001.06` | Solicita portabilidade | DELI |
| 2 | B3 | Custodiante Destino | `sese.037.001.06` | Solicita portabilidade | RECE |
| 3 | Custodiante Origem | Custodiante Destino | `sese.037.001.06` | Solicita confirmação de "portabilidade total" | Seta tracejada |
| 4 | Custodiante Destino | Custodiante Origem | `sese.037.001.06` | Autoriza ou recusa "portabilidade total" | 16- Aceita Portabilidade/ 17- Rejeita Portabilidade |

![Figura 1 do PDF, página 18](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 18.png>)

<a id="p-19"></a>

> PDF: [19][pdf-19]

<a id="sec-19"></a>

### Custodiantes Origem ou Destino Informa Falha na Transferências de Ativos (STVM)

<a id="sec-20"></a>

#### Cenário1: Custodiante Origem ou Destino Informa Falha na Transferência de Ativos na B3

- Custodiante Origem ou Destino envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando falha na transferência de ativos.

> Transcrição editorial da figura · [PDF, página 19][pdf-19]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Custodiante Origem/Destino | Investidor | `sese.037.001.06` | Informa situação da solicitação | 5 - Failed |

![Figura 1 do PDF, página 19](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 19.png>)

<a id="p-20"></a>

> PDF: [20][pdf-20]

<a id="sec-21"></a>

### Investidor Solicita Cancelamento de Transferência de Ativos (STVM)

<a id="sec-22"></a>

#### Cenário1: Investidor Solicita Cancelamento de Transferência de Ativos na B3 aos Custodiantes Origem ou Destino

- Investidor envia a mensagem SecuritiesTransactionCancellationRequestV06 &lt;sese.020.001.06&gt; aos Custodiante Origem e Destino solicitando cancelamento da transferência de ativos;

- Custodiante Origem ou Destino envia a mensagem SecuritiesTransactionCancellationRequestStatusAdviceV05 &lt;sese.027.001.05&gt; ao Investidor com a situação da solicitação de cancelamento da transferência de ativos.

> Transcrição editorial da figura · [PDF, página 20][pdf-20]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Investidor | Agente de Custodia Origem/Destino | `sese.020.001.06` | Solicita o Cancelamento da Transferência de Ativos |  |
| 2 | Agente de Custodia Origem/Destino | Investidor | `sese.027.001.05` | Confirma Cancelamento da Transferência de Ativos |  |

![Figura 1 do PDF, página 20](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 20.png>)

<a id="p-21"></a>

> PDF: [21][pdf-21]

<a id="sec-23"></a>

### Solicita Transferência de Ativos OTA

<a id="sec-24"></a>

#### Cenário1: Investidor Solicita Transferências de Ativos (OTA) para Escriturador e Custodiante

- Investidor envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Escriturador solicitando Transferências de Ativos indicando que a movimentação se trata de uma retirada de instrumentos (“DELI”);

- Escriturador envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando recebimento da solicitação;

- Investidor envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante solicitando Transferências de Ativos indicando que a movimentação se trata de um depósito de instrumentos (“RECE”);

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando recebimento da solicitação;

<a id="p-22"></a>

> PDF: [22][pdf-22]

> Transcrição editorial da figura · [PDF, página 22][pdf-22]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Investidor | Escriturador | `sese.037.001.06` | Solicita transferência | DELI |
| 2 | Escriturador | Investidor | `sese.037.001.06` | Informa situação da solicitação | 8 - Entry |
| 3 | Investidor | Agente de Custódia | `sese.037.001.06` | Solicita transferência de ativos | RECE |
| 4 | Agente de Custódia | Investidor | `sese.037.001.06` | Informa situação de solicitação | 8 - Entry |

![Figura 1 do PDF, página 22](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 22.png>)

<a id="p-23"></a>

> PDF: [23][pdf-23]

<a id="sec-25"></a>

#### Cenário2: Escriturador Rejeita a Solicitação de Transferências de Ativos (OTA) ao Custodiante

- Escriturador envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante informando a rejeição da solicitação de transferência de Ativos OTA o que indica que não irá realizar a solicitação da transferência.

> Transcrição editorial da figura · [PDF, página 23][pdf-23]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: Investidor · Escriturador · Agente de Custódia.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Escriturador | Agente de Custódia | `sese.037` | Informa situação de solicitação | 6 - Rejected |
| 2 | Agente de Custódia | Investidor | `sese.037.001.06` | Informa situação de solicitação | 6 - Rejected |

![Figura 1 do PDF, página 23](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 23.png>)

<a id="p-24"></a>

> PDF: [24][pdf-24]

<a id="sec-26"></a>

#### Cenário3: Custodiante Rejeita a Solicitação de Transferências de Ativos (OTA) ao Investidor

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor e Escriturador informando a rejeição da solicitação de transferência de Ativos OTA o que indica que não irá realizar a solicitação da transferência.

> Transcrição editorial da figura · [PDF, página 24][pdf-24]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: Investidor · Agente de Custódia · Escriturador.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | Investidor | `sese.037.001.06` | Informa situação de solicitação | 6 - Rejected |
| 2 | Agente de Custódia | Escriturador | `sese.037.001.06` | Informa situação de solicitação | 6 - Rejected |

![Figura 1 do PDF, página 24](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 24.png>)

<a id="p-25"></a>

> PDF: [25][pdf-25]

<a id="sec-27"></a>

### Batimento de Dados Cadastrais entre Escriturador e Custodiante

<a id="sec-28"></a>

#### Cenário1: Custodiante envia Dados Cadastrais atualizados ao Escriturador

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Escriturador informando dados cadastrais atualizados.

> Transcrição editorial da figura · [PDF, página 25][pdf-25]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | Escriturador | `sese.037.001.06` | Informa situação da solicitação | Dados Cadastrais Atualizados |

![Figura 1 do PDF, página 25](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 25.png>)

<a id="p-26"></a>

> PDF: [26][pdf-26]

<a id="sec-29"></a>

#### Cenário2: Escriturador e Custodiante Confirmam Dados Cadastrais Entre Si (Opcional)

- Escriturador envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Custodiante solicitando dados cadastrais adicionais, para prosseguir com a transferência de ativos.

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Escriturador informando dados cadastrais adicionais solicitados.

> Transcrição editorial da figura · [PDF, página 26][pdf-26]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Escriturador | Agente de Custódia | `sese.037` | Informa situação da solicitação | Dados Cadastrais Adicionais |
| 2 | Agente de Custódia | Escriturador | `sese.037.001.06` | Informa situação da solicitação | Dados Cadastrais Adicionais |

![Figura 1 do PDF, página 26](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 26.png>)

<a id="p-27"></a>

> PDF: [27][pdf-27]

<a id="sec-30"></a>

### Custodiante Detalha Situação de Transferências de Ativos (OTA)

<a id="sec-31"></a>

#### Cenário1: Custodiante Atualiza para o Investidor Status da Transferência de Ativos para a B3

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando que o processo de transferência de ativos no sistema da Central Depositária foi iniciado pelo Escriturador.

> Transcrição editorial da figura · [PDF, página 27][pdf-27]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | Investidor | `sese.037.001.06` | Informa situação de solicitação | Iniciado pelo Escriturador |

![Figura 1 do PDF, página 27](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 27.png>)

<a id="p-28"></a>

> PDF: [28][pdf-28]

<a id="sec-32"></a>

#### Cenário2: Custodiante Confirma para o Investidor Transferências de Ativos para a B3

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Investidor informando que foi finalizado o processo de transferência de ativos no sistema da Central Depositária com a movimentação do saldo do livro escritural.

> Transcrição editorial da figura · [PDF, página 28][pdf-28]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | Investidor | `sese.037.001.06` | Informa situação de solicitação | Transferido e Finalizado com Sucesso |

![Figura 1 do PDF, página 28](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 28.png>)

<a id="p-29"></a>

> PDF: [29][pdf-29]

<a id="sec-33"></a>

### Investidor Solicita Cancelamento de Transferências de Ativos (OTA)

<a id="sec-34"></a>

#### Cenário1: Investidor Solicita o Cancelamento Transferência de Ativos para a B3

O Investidor poderá solicitar o cancelamento da transferência dos ativos, esta possibilidade estará disponível antes do recebimento do status “Iniciado pelo Escriturador”, após este ponto o processo estará em andamento, não sendo mais possível o cancelamento.

- Investidor envia a mensagem PortfolioTransferNotificationV06 &lt;sese.020.001.06&gt; ao Escriturador solicitando Cancelamento da Transferências de Ativos.

- Investidor envia a mensagem PortfolioTransferNotificationV06 &lt;sese.020.001.06&gt; ao Custodiante solicitando Cancelamento da Transferências de Ativos.

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.027.001.05&gt; ao Investidor informando cancelamento da solicitação;

- Custodiante envia a mensagem PortfolioTransferNotificationV06 &lt;sese.037.001.06&gt; ao Escriturador informando status de cancelamento da solicitação

<a id="p-30"></a>

> PDF: [30][pdf-30]

> Transcrição editorial da figura · [PDF, página 30][pdf-30]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: Investidor · Escriturador · Agente de Custódia.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Investidor | Escriturador | `sese.020.001.06` | Solicita Cancelamento da Transferência de Ativos |  |
| 2 | Investidor | Agente de Custódia | `sese.020.001.06` | Solicita Cancelamento da Transferência de Ativos |  |
| 3 | Agente de Custódia | Investidor | `sese.027.001.05` | Confirma Cancelamento da Transferência de Ativos |  |
| 4 | Agente de Custódia | Escriturador | `sese.037.001.06` | Informa situação de solicitação | Cancelado |

![Figura 1 do PDF, página 30](<CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao - figura 30.png>)

<a id="p-31"></a>

> PDF: [31][pdf-31]

<a id="sec-35"></a>

## sese.037.001.06– PortfolioTransferNotificationV06

<a id="sec-36"></a>

### Funcionalidade da Mensagem

A mensagem PortfolioTransferNotificationV06 é enviada pelo Investidor, Gestor, Custodiante Origem, Custodiante Destino e Escriturador ao Investidor, Gestor, Custodiante Origem, Custodiante Destino e Escriturador para solicitar e informar situação de Transferências de Ativos (STVM e OTA).

<a id="sec-37"></a>

### Regras

<a id="sec-38"></a>

#### R1

Obrigatório para ativos com controle de saldo analítico (ex. renda fixa).

<a id="sec-39"></a>

#### R2

Bloco de preenchimento obrigatório para o processo de Transferências - CAC.

<a id="sec-40"></a>

#### R3

Atributo de preenchimento obrigatório para o processo STVM/OTA Listado - iMercado.

<a id="sec-41"></a>

#### R4

Atributo de preenchimento obrigatório para o processo de Transferências - CAC.

<a id="sec-42"></a>

#### R5

Preenchimento obrigatório, se o SecurityClassification indicar Movimentação de provento (“5").

<a id="sec-43"></a>

#### R6

Preenchimento obrigatório com o código de negociação (CódigoIF) para o processo STVM - OTC. Exemplo: CDB1210ZP90.

<a id="sec-44"></a>

#### R7

O preenchimento deste atributo requer o uso de uma lista de códigos externos, dependendo do valor do campo 2.8 - TransactionTypeCode, conforme descrito abaixo:

- Se o processo for STVM – OTC e o campo 2.8 - TransactionTypeCode for "2", utilize o código da lista ExternalSubAccountTypeCode, disponível no arquivo ExternalCodeLists_iMERCADO.xls.

- Se o campo 2.8 - TransactionTypeCode for "3" ou "4", utilize o código do domínio (0 - SOLICITAÇÕES ORIGINADAS FORA DA B3) da mesma lista.

- Se o campo 2.8 - TransactionTypeCode for "1", o valor deste atributo será fixo em 21016. Esses códigos e valores são mantidos em planilhas externas para permitir atualizações flexíveis conforme os requisitos da B3.

<a id="sec-45"></a>

#### R8

Bloco de preenchimento obrigatório, se o item 4.6.1.1.1 - Identification (Status da Transferência) for "0006" – Reject, informando no item 4.6.1.2.1.1 - Identification pelo menos 1 motivo da rejeição.

<a id="sec-46"></a>

#### R9

Preenchimento obrigatório, se o item 4.6.1.1.1 - Identification (Motivo da Rejeição) for igual a "0005" - Outros.

<a id="sec-47"></a>

#### R10

Bloco de preenchimento obrigatório para o processo STVM quando a solicitação de transferência advir do site B3.

<a id="p-32"></a>

> PDF: [32][pdf-32]

<a id="sec-48"></a>

#### R11

Para transferências originadas do site B3 ou interfaces digitais diretamente do origem ou destino, processo STVM, seguir a formatação padronizada e de preenchimento obrigatório. Exemplo:

**commonID = AAMMDDhhmmssxxxyyPPPPPCCCCCCCCCtsss**

- AA = ano

- MM = Mês

- DD = Dia

- hh = hora

- mm = minuto

- ss = segundo

- xxx = milissegundo

- yy = número aleatório de 2 dígitos para diferenciar protocolos q forem feitos no mesmo milissegundo

- PPPPP = código do participante que recebeu a solicitação (B3=00000)

- CCCCCCCCC = número da conta do investidor no cust. origem com 9 dígitos

- t= Identifica se (1=Ativo Listado, 2=Provento, 3=Balcão, 4=Outros)

- sss = sequencial de 3 dígitos referente ao número do ativo/provento dentro do protocolo

<a id="sec-49"></a>

#### R12

Para processos de OTA preenchimento com valor padrão "000".

<a id="sec-50"></a>

#### R13

Bloco de preenchimento obrigatório para o processo de OTA.

<a id="sec-51"></a>

#### R14

Atributo de preenchimento obrigatório para o processo de OTA - Pessoa Física.

<a id="sec-52"></a>

#### R15

Campo de preenchimento obrigatório para o processo STVM - OTC, se o item 4.6.1.1.1 - Identification (Status da Transferência) for '0004' – Transferido e finalizado com sucesso e o item 4.4 - SecuritiesMovementType for 'DELI'.

<a id="sec-53"></a>

#### R16

Se o valor do item 2.10 - CategoryCode for "OUTROS" ou "FUNDOS_NAO_REGISTRADOS", preencha com o código correspondente ao domínio (0 - SOLICITAÇÕES ORIGINADAS FORA DA B3), conforme especificado em ExternaliMercadoRole.

<a id="p-33"></a>

> PDF: [33][pdf-33]

<a id="sec-54"></a>

### Estrutura da mensagem sese.037.001.06 – PortfolioTransferNotificationV06

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [33][pdf-33] | `1.0` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Page number of the message (within a statement) and continuation indicator to indicate that the statement is to continue or that the message is the last page of the statement. | Número da página da mensagem (dentro de uma instrução) e indicador de continuação, informando se é a última página ou se existem mais. |  |
| [33][pdf-33] | `1.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [33][pdf-33] | `1.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [33][pdf-33] | `2.0` |  | `StatementGeneralDetails` | `StmtGnlDtls` | `[1..1]` | `+` |  | Provides general information on the notification. | Dados gerais da notificação. |  |
| [33][pdf-33] | `2.1` |  | `StatementDateTime` | `StmtDtTm` | `[1..1]` | `+` |  | Date and time of the statement. | Data e hora da notificação. |  |
| [33][pdf-33] | `2.1.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [33][pdf-33] | `2.2` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean`<br>`default = true` | This field is not used by B3. This field should be filled with default "true". | Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "true". |  |
| [33][pdf-33] | `2.3` |  | `StatementIdentification` | `StmtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Provide the identification of the Authentication Token. | Fornece a identificação do Autentication Token. | `R10` |
| [33][pdf-33] | `3.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [33][pdf-33]<a id="p-34"></a>–[34][pdf-34] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by the B3 and should be filled with the default value "NON REF". | Este campo não é usado pelo B3 e deve ser preenchido com o valor padrão ”NON REF”. |  |
| [34][pdf-34] | `4.0` |  | `TransferNotificationDetails` | `TrfNtfctnDtls` | `[1..1]` | `+` |  | Details of the transfer. | Detalhes da transferência. |  |
| [34][pdf-34] | `4.1` |  | `NotificationSenderTransactionIdentification` | `NtfctnSndrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the issuer of the notification. | Identificação inequívoca da transação conforme conhecida pelo emissor da notificação. |  |
| [34][pdf-34] | `4.2` |  | `NotificationReceiverTransactionIdentification` | `NtfctnRcvrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the notification receiver. | Identificação inequívoca da transação conforme conhecida pelo receptor da notificação. |  |
| [34][pdf-34] | `4.3` |  | `CommonIdentification` | `CmonId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transfer known to the parties. | Identificação da transferência conhecida pelas partes. | `R11` |
| [34][pdf-34] | `4.4` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string`<br>`enum = DELI,RECE` | Specifies if the movement on a securities account results from a deliver or a receive instruction. | Indica se a transferência de instrumentos refere-se a um depósito (RECE) ou retirada (DELI) |  |
| <a id="p-35"></a>[35][pdf-35] | `4.5` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string`<br>`default = FREE`<br>`enum = APMT,FREE,HOIC,TRIP` | Specifies how the transaction is to be settled, for example, against payment. This field is not used by B3. This field should be filled with default "FREE". | Especifica como a transação será liquidada, por exemplo, após o pagamento. Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "FREE". |  |
| [35][pdf-35] | `4.6` |  | `Status` | `Sts` | `[0..1]` | `+` |  | Status of the transfer. | Situação da transferência. |  |
| [35][pdf-35] | `4.6.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Status that cannot be reported using one of the available standard status. | Status que não pode ser relatado usando um dos status padrão disponíveis. |  |
| [35][pdf-35] | `4.6.1.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary identification of the status related to an instruction. | Identificação do status relacionado a uma instrução. |  |
| [35][pdf-35] | `4.6.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Status of the transfer request. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalPortfolioTransferStatusCode in the file ExternalCodeLists_iMERCADO.xls | Status da solicitação de transferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalPortfolioTransferStatusCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [35][pdf-35]<a id="p-36"></a>–[36][pdf-36] | `4.6.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_iMERCADO.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [36][pdf-36] | `4.6.1.2` |  | `ProprietaryReason` | `PrtryRsn` | `[0..*]` | `+` |  | Proprietary identification of the reason related to a proprietary status. | Identificação proprietária da razão relacionada a um status de propriedade. | `R8` |
| [36][pdf-36] | `4.6.1.2.1` |  | `Reason` | `Rsn` | `[0..1]` | `+` |  | Proprietary identification of the reason related to a status. | Identificação da razão relacionada a um status. |  |
| [36][pdf-36] | `4.6.1.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Reasons for Rejection. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalReasonRejectionCode in the file ExternalCodeLists_iMERCADO.xls | Motivos da Rejeição. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalReasonRejectionCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [36][pdf-36] | `4.6.1.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_iMERCADO.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [36][pdf-36] | `4.6.1.2.2` |  | `AdditionalReasonInformation` | `AddtlRsnInf` | `[0..1]` | `Max210Text` | `string`<br>`maxLength = 210`<br>`minLength = 1` | Provides additional information about the processed instruction. | Fornece informações adicionais sobre a instrução processada. | `R9` |
| <a id="p-37"></a>[37][pdf-37] | `4.7` |  | `TradeDate` | `TradDt` | `[0..1]` | `+` |  | Specifies the date/time on which the trade was executed. | Especifica a data / hora em que a negociação foi executada. | `R1 , R2 , R15` |
| [37][pdf-37] | `4.7.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [37][pdf-37] | `4.8` |  | `SettlementDate` | `SttlmDt` | `[1..1]` | `+` |  | Date and time at which the securities are to be delivered or received. | Data e hora em que os valores mobiliários devem ser entregues ou recebidos. |  |
| [37][pdf-37] | `4.8.1` |  | `Date` | `Dt` | `[1..1]` | `+` |  | This bloc is not used by the B3. It should be filled with the default value = 1900-01-01 | Este bloco não é utilizado pela B3. O conteúdo a ser preenchido está definido no campo abaixo. com o valor 1900-01-01. |  |
| [37][pdf-37] | `4.8.1.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [37][pdf-37] | `4.9` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Identification of the security | Fornece a identificação do instrumento. |  |
| [37][pdf-37]<a id="p-38"></a>–[38][pdf-38] | `4.9.1` |  | `Isin` | `ISIN` | `[0..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle | `R4` |
| [38][pdf-38] | `4.10` |  | `QuantityDetails` | `QtyDtls` | `[1..1]` | `+` |  | Details about the financial instrument quantity involved in the transfer. | Detalhes sobre a quantidade de instrumento financeiro envolvida na transferência. |  |
| [38][pdf-38] | `4.10.1` |  | `SettlementQuantity` | `SttlmQty` | `[1..1]` | `+` |  | Total quantity of securities to be transferred. | Quantidade total de títulos a serem transferida. |  |
| [38][pdf-38] | `4.10.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`totalDigits = 18`<br>`fractionDigits = 17` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [38][pdf-38] | `4.11` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[1..1]` | `+` |  | This block identify the Custodian or Bookkeeper identification e account identification. | Este bloco identifica o custodiante ou escriturador e conta origem. |  |
| [38][pdf-38] | `4.11.1` |  | `Party1` | `Pty1` | `[1..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Parte que, em uma cadeia de liquidação, interage com o depositário. |  |
| [38][pdf-38] | `4.11.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [38][pdf-38]<a id="p-39"></a>–[39][pdf-39] | `4.11.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [39][pdf-39] | `4.11.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternaliMercadoRole in the file ExternalCodeLists_iMERCADO.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária.Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternaliMercadoRole no arquivo ExternalCodeLists_iMERCADO.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). | `R16` |
| [39][pdf-39] | `4.11.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_iMERCADO.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [39][pdf-39]<a id="p-40"></a>–[40][pdf-40] | `4.11.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Type of identification document. This field requires an external code list. These codes and values were made in external spreadsheets to allow flexible maintenance in accordance with B3's update requirements. In this case the external is ExternalIdentificationTypeCode in the ExternalCodeLists_iMERCADO.xls. file. | Tipo do documento de identificação. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [40][pdf-40] | `4.11.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[0..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [40][pdf-40] | `4.11.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [40][pdf-40] | `4.12` |  | `ReceivingSettlementParties` | `RcvgSttlmPties` | `[1..1]` | `+` |  | This block identifies the Custodian identification e account destination. | Este bloco identifica o custodiante e conta destino. |  |
| [40][pdf-40] | `4.12.1` |  | `Party1` | `Pty1` | `[1..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Parte que, em uma cadeia de liquidação, interage com o depositário. |  |
| [40][pdf-40] | `4.12.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [40][pdf-40] | `4.12.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [40][pdf-40]<a id="p-41"></a>–[41][pdf-41] | `4.12.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternaliMercadoRole in the file ExternalCodeLists_iMERCADO.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária.Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternaliMercadoRole no arquivo ExternalCodeLists_iMERCADO.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). | `R16` |
| [41][pdf-41] | `4.12.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_iMERCADO.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [41][pdf-41] | `4.12.1.1.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[0..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [41][pdf-41] | `4.12.1.1.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g: 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [41][pdf-41] | `4.13` |  | `OtherBusinessParties` | `OthrBizPties` | `[0..1]` | `+` |  | Other business parties relevant to the transaction | Outras partes comerciais relevantes para a transação. |  |
| [41][pdf-41] | `4.13.1` |  | `Investor` | `Invstr` | `[1..1]` | `+` |  | Party, either an individual or organisation, whose assets are being invested. | Parte, um indivíduo ou organização, cujos ativos estão sendo investidos. |  |
| [41][pdf-41] | `4.13.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única de um participante. |  |
| [41][pdf-41]<a id="p-42"></a>–[42][pdf-42] | `4.13.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [42][pdf-42] | `4.13.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. Eg.: CNPJ Number. | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Ex.: Número do CNPJ. |  |
| [42][pdf-42] | `4.13.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_iMERCADO.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [42][pdf-42] | `4.13.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE IMERCADO. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIdentificationTypeCode in the file ExternalCodeLists_iMERCADO.xls | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE IMERCADO. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [42][pdf-42]<a id="p-43"></a>–[43][pdf-43] | `4.14` |  | `SupplementaryData` | `SplmtryData` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [43][pdf-43] | `4.14.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [43][pdf-43] | `4.14.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [43][pdf-43] | `4.14.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-55"></a>

### Estrutura da mensagem SUPL.sese.037.001.06 - PortfolioTransferNotificationV06SD

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [43][pdf-43] | `1.0` |  | `FinancialInstrumentIdentificationExtension` | `FinInstrmIdXtnsn` | `[1..1]` | `+` |  | Details about the identification of the instrument. Extension of the “SecurityIdentification19” message block containing elements that are not covered by the original message with global / market values mapped to B3 values | Detalhes sobre a identificação do instrumento. Extensão do bloco de mensagem “SecurityIdentification19” contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [43][pdf-43]<a id="p-44"></a>–[44][pdf-44] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where additional data should be inserted in the message. The xPath of the element being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl |  |
| [44][pdf-44] | `1.2` |  | `SecurityClassification` | `SctyClssfctn` | `[0..1]` | `ExternalSecurityClassificationCode` | `int` | Security Classification This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalSecurityClassificationCode in the file ExternalCodeLists_iMERCADO.xl | Classificação do instrumento. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalSecurityClassificationCode no arquivo ExternalCodeLists_iMERCADO.xls. | `R3 , R4` |
| [44][pdf-44] | `1.3` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 | `R3 , R6` |
| [44][pdf-44] | `1.4` |  | `DistributionIdentification` | `DstrbtnId` | `[0..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivative | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. | `R3 , R4` |
| <a id="p-45"></a>[45][pdf-45] | `2.0` |  | `TransferNotificationDetailsExtension` | `TrfNtfctnDtlsXtnsn` | `[1..1]` | `+` |  | Details about the transfer notification. Message block extension "SecuritiesTradeDetails111" containing elements that are not covered by the original message with global / market values mapped to B3 values | Detalhes sobre a notificação de transferência. Extensão do bloco de mensagem "SecuritiesTradeDetails111" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [45][pdf-45] | `2.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where additional data should be inserted in the message. The xPath of the element being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl |  |
| [45][pdf-45] | `2.2` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Movement number generated by B3. | Número do movimento gerado pela B3. | `R4` |
| [45][pdf-45]<a id="p-46"></a>–[46][pdf-46] | `2.3` |  | `TransferReasons` | `TrfRsns` | `[0..1]` | `ExternalTransferReasonsCode` | `int` | Reasons for the Transfer. This field requires an external code list. These codes and values were made in external spreadsheets to allow flexible maintenance in accordance with B3's update requirements. In this case, the external is ExternalTransferReasonsCode in the ExternalCodeLists_iMERCADO.xls fil | Motivos da Tranferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalTransferReasonsCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [46][pdf-46] | `2.4` |  | `UnitPrice` | `UnitPric` | `[0..1]` | `RestrictedBVMF3ActiveOrHistoricCurrencyAnd8DecimalAmount` | `decimal`<br>`totalDigits = 24`<br>`fractionDigits = 8` | Trade price converted to unit price. | Preço de negócio convertido em preço unitário. | `R1 , R15` |
| [46][pdf-46] | `2.5` |  | `EarningValue` | `ErngVal` | `[0..1]` | `RestrictedBVMF3ActiveOrHistoricCurrencyAnd2DecimalAmount` | `decimal`<br>`totalDigits = 18`<br>`fractionDigits = 2` | Amounts distributed by a certain publicly traded company to its shareholders. | Valores distribuídos por determinada empresa de capital aberto para seus acionistas. | `R5` |
| [46][pdf-46] | `2.6` |  | `DealPrice` | `DealPric` | `[0..1]` | `RestrictedBVMF2ActiveOrHistoricCurrencyAnd4DecimalAmount` | `decimal`<br>`totalDigits = 19`<br>`fractionDigits = 4` | Amount of money for which goods or services are offered, sold, or bought. | Quantidade em dinheiro (preço) negociada do instrumento (comprado ou vendido). | `R4` |
| [46][pdf-46] | `2.7` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification assigned by the account servicer to unambiguously identify a corporate action event. | Identificação atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. | `R5` |
| [46][pdf-46]<a id="p-47"></a>–[47][pdf-47] | `2.8` |  | `TransactionTypeCode` | `TxTpCd` | `[0..1]` | `int` | `int` | Indicates the origin flow of the portability. Valid values: 1 - Listing request initiated by the Investor Area 2 - Counter request initiated by the Investor Area 3 - Request initiated by the Target Custodian 4 - Request initiated by the Source Custodian | Indica o fluxo origem da portabilidade. Valores válidos: 1 - Solicitação de listados iniciada pela Área do Investidor 2 - Solicitação de balcão iniciada pela Área do Investidor 3 - Solicitação iniciada no Custodiante Destino 4 - Solicitação iniciada no Custodiante Origem |  |
| [47][pdf-47] | `2.9` |  | `TotalPortabilityIndicator` | `TtlPrtbyInd` | `[0..1]` | `YesNoIndicator` | `boolean` | It indicates that the investor wants full portability of their assets. - true = Full portability of assets - false = Partial portability of assets | Indica que o investidor deseja a portabilidade total de seus ativos. - true = Portabilidade Total dos ativos - false = Portabilidade Parcial dos ativos |  |
| [47][pdf-47] | `2.10` |  | `CategoryCode` | `CtgyCd` | `[0..1]` | `Max22Text` | `string`<br>`maxLength = 22`<br>`minLength = 1` | Segments the flows in the execution. Valid domains: LISTADOS, BALCAO, FUNDOS_NAO_REGISTRADOS, OUTROS. | Segmenta os fluxos na efetivação. Domínios válidos: LISTADOS, BALCAO, FUNDOS_NAO_REGISTRADOS, OUTROS. |  |
| [47][pdf-47] | `2.11` |  | `AverageAssetPrice` | `AvrgAsstPric` | `[0..1]` | `RestrictedBVMF1ActiveOrHistoricCurrencyAnd6DecimalAmount` | `decimal`<br>`totalDigits = 21`<br>`fractionDigits = 6` | Represents the average price of the asset, from its acquisition to the date of the transfer request. | Representa o preço médio do ativo, desde a sua aquisição até a data da solicitação de transferência. |  |
| <a id="p-48"></a>[48][pdf-48] | `3.0` |  | `DeliveringSettlementPartiesExtension` | `DlvrgSttlmPtiesXtnsn` | `[1..1]` | `+` |  | Provides the custody subaccount. Message block extension "PartyIdentificationAndAccount168" containing elements that are not covered by the original message with global / market values mapped to B3 values | Fornece a carteira de custódia. Extensão do bloco de mensagem "PartyIdentificationAndAccount168" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [48][pdf-48] | `3.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where additional data should be inserted in the message. The xPath of the element being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl |  |
| [48][pdf-48] | `3.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. | `R7` |
| [48][pdf-48] | `3.3` |  | `OrganisationName` | `OrgNm` | `[0..1]` | `Max140Text` | `string`<br>`maxLength = 140`<br>`minLength = 1` | Name by which a party is known and which is usually used to identify that party. | Nome pelo qual uma entidade é conhecida e que é geralmente utilizado para identificá-la. |  |
| [48][pdf-48]<a id="p-49"></a>–[49][pdf-49] | `3.4` |  | `OrganisationIdentification` | `OrgId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number assigned by an entity to enable recognition of that entity, eg, CNPJ number. | Número atribuído por uma entidade para permitir o conhecimento, por exemplo, número do CNPJ |  |
| [49][pdf-49] | `4.0` |  | `ReceivingSettlementPartiesExtension` | `RcvgSttlmPtiesXtnsn` | `[1..1]` | `+` |  | Provides the custody subaccount. Message block extension "PartyIdentificationAndAccount168" containing elements that are not covered by the original message with global / market values mapped to B3 values | Fornece a carteira de custódia. Extensão do bloco de mensagem "PartyIdentificationAndAccount168" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [49][pdf-49] | `4.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where additional data should be inserted in the message. The xPath of the element being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl |  |
| [49][pdf-49] | `4.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. | `R7` |
| [49][pdf-49] | `4.3` |  | `OrganisationName` | `OrgNm` | `[0..1]` | `Max140Text` | `string`<br>`maxLength = 140`<br>`minLength = 1` | Name by which a party is known and which is usually used to identify that party. | Nome pelo qual uma entidade é conhecida e que é geralmente utilizado para identificá-la. |  |
| <a id="p-50"></a>[50][pdf-50] | `4.4` |  | `OrganisationIdentification` | `OrgId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number assigned by an entity to enable recognition of that entity, eg, CNPJ number. | Número atribuído por uma entidade para permitir o conhecimento, por exemplo, número do CNPJ |  |
| [50][pdf-50] | `5.0` |  | `OtherBusinessPartiesExtension` | `OthrBizPtiesXtnsn` | `[0..1]` | `+` |  | Additional investor information. Message block extension "PartyIdentification134Choice" containing elements that are not covered by the original message with global / market values mapped to B3 values | Informações adicionais do investidor. Extensão do bloco de mensagem "PartyIdentification134Choice" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. | `R13` |
| [50][pdf-50] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where additional data should be inserted in the message. The xPath of the element being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl |  |
| [50][pdf-50] | `5.2` |  | `Name` | `Nm` | `[1..1]` | `RestrictedFINXMax140Text` | `string`<br>`maxLength = 140`<br>`minLength = 1`<br>`pattern = [0-9a-zA-Z/\-\?:\(\)\.,'\+ ]{1,140}` | Name by which a party is known and which is usually used to identify that party. | Nome pelo qual uma parte é conhecida e que geralmente é usada para identificar essa parte. |  |
| <a id="p-51"></a>[51][pdf-51] | `5.3` |  | `CountryOfBirth` | `CtryOfBirth` | `[0..1]` | `ExternalCountryCode` | `string`<br>`maxLength = 3`<br>`minLength = 3` | Country where a person was born. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalCountryCode in the file ExternalCodeLists_BVMF.xl | País de nascimento. Este campo requer uma lista externa de códigos. Os códigos e valores foram disponibilizados em uma planilha externa para permitir uma manutenção flexível em consonância com os requisitos de atualização da BM&amp;FBOVESPA. Neste caso a lista externa é ExternalCountryCode e está disponível no arquivo ExternalCodeLists_BVMF.xls. | `R14` |
| [51][pdf-51] | `5.4` |  | `MaritalStatus` | `MrtlSts` | `[0..1]` | `ExternalMaritalStatusCode` | `int` | Status of an individual person according to marriage or conjugal partnership. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external is ExternalMaritalStatusCode in the file ExternalCodeLists_BVMF.xls | Status marital de uma pessoa. Os valores para este campo podem ser consultados nas listas de códigos da BM&amp;FBOVESPA (ExternalCodeLists). Os valores foram registrados em listas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso os valores podem ser obtidos na aba ExternalMaritalStatusCode no arquivo ExternalCodeLists_BVMF.xls. | `R14` |
| [51][pdf-51] | `5.5` |  | `BirthDate` | `BirthDt` | `[0..1]` | `ISODate` | `date` | Date on which a person is born. | Data de nascimento. | `R14` |
| [51][pdf-51] | `5.6` |  | `Email` | `Email` | `[0..1]` | `Max100Text` | `string`<br>`maxLength = 100` | Address for private electronic mail (e-mail). | Endereço eletrônico (e-mail) |  |
| [51][pdf-51] | `6.0` |  | `PostalAddressExtension` | `PstlAdrXtnsn` | `[0..1]` | `+` |  | Information that locates and identifies a specific address, as defined by postal services. | Endereço cadastrado no serviço de Correios. | `R13` |
| <a id="p-52"></a>[52][pdf-52] | `6.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where additional data should be inserted in the message. The xPath of the element being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtl |  |
| [52][pdf-52] | `6.2` |  | `StreetName` | `StrtNm` | `[1..1]` | `Max70Text` | `string`<br>`maxLength = 70`<br>`minLength = 1` | Name of a street or thoroughfare. | Nome de um logradouro. |  |
| [52][pdf-52] | `6.3` |  | `TownName` | `TwnNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Name of a built-up area, with defined boundaries, and a local government. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external is ExternalCityCode in the file ExternalCodeLists_BVMF.xls if the Country is Brazil (BRA) | Nome da cidade Este campo requer uma lista externa de códigos. Os códigos e valores foram disponibilizados em uma planilha externa para permitir uma manutenção flexível em consonância com os requisitos de atualização da BM&amp;FBOVESPA. Neste caso a lista externa é ExternalCityCode se o país for Brasil (BRA) e está disponível no arquivo ExternalCodeLists_BVMF.xls |  |
| [52][pdf-52] | `6.4` |  | `PostCode` | `PstCd` | `[1..1]` | `Max16Text` | `string`<br>`maxLength = 16`<br>`minLength = 1` | Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail. | Código de Endereçamento Postal |  |
| <a id="p-53"></a>[53][pdf-53] | `6.5` |  | `CountrySubDivision` | `CtrySubDvsn` | `[1..1]` | `Max50Text` | `string`<br>`maxLength = 50`<br>`minLength = 1` | Identifies a subdivision of a country eg, state, region, county. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external file is ExternalStateCode in the file ExternalCodeLists_BVMF.xls if the Country is Brazil (BRA) | Identifica o estado. Este campo requer uma lista externa de códigos. Os códigos e valores foram disponibilizados em uma planilha externa para permitir uma manutenção flexível em consonância com os requisitos de atualização da BM&amp;FBOVESPA. Neste caso a lista externa é ExternalStateCode se o país for Brasil (BRA) e está disponível no arquivo ExternalCodeLists_BVMF.xls. |  |

<a id="sec-56"></a>

## sese.020.001.06 - SecuritiesTransactionCancellationRequestV06

<a id="sec-57"></a>

### Funcionalidade da Mensagem

A mensagem SecuritiesTransactionCancellationRequestV06 é enviada pelo Investidor aos Custodiantes e/ou Escriturador para solicitar cancelamento de solicitação de Transferências de Ativos (STVM e OTA).

<a id="sec-58"></a>

### Regras

N/A.

<a id="p-54"></a>

> PDF: [54][pdf-54]

<a id="sec-59"></a>

### Estrutura da mensagem sese.020.001.06 - SecuritiesTransactionCancellationRequestV06

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [54][pdf-54] | `1.0` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `+` |  | Unambiguous identification of the transaction as known by the account owner (or the instructing party managing the account). | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta). |  |
| [54][pdf-54] | `1.1` |  | `SecuritiesSettlementTransactionIdentification` | `SctiesSttlmTxId` | `[1..1]` | `+` |  | Unambiguous identification of the securities settlement transaction. | Identificação inequívoca da transação de liquidação de valores mobiliários. |  |
| [54][pdf-54] | `1.1.1` |  | `TransactionIdentification` | `TxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction. | Identificação inequívoca da transação |  |
| [54][pdf-54] | `1.1.2` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies whether the request is a deposit or withdrawal. Valid values: DELI = withdrawal RECE = deposit | Especifica se a solicitação é de depósito ou de retirada. Valores válidos: DELI = Retirada RECE = Depósito |  |
| [54][pdf-54] | `1.1.3` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used in the B3 and must be filled with default value = "APMT". | Especifica como a transação será liquidada, por exemplo, contra-pagamento. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "APMT". |  |
| [54][pdf-54] | `2.0` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique reference agreed upon by the two trade counterparties to identify the trade. | Número do movimento de custódia. Identificação da transferência conhecida pelas partes. |  |
| [54][pdf-54] | `3.0` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Provides the custodian or Registrar identification. | Fornece a identificação do Agente de Custódia/Escriturador. |  |
| <a id="p-55"></a>[55][pdf-55] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [55][pdf-55] | `3.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [55][pdf-55] | `3.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternaliMercadoRole in the file ExternalCodeLists_iMERCADO.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternaliMercadoRole no arquivo ExternalCodeLists_iMERCADO.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [55][pdf-55] | `3.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_iMERCADO.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| <a id="p-56"></a>[56][pdf-56] | `3.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE IMERCADO. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIdentificationTypeCode in the file ExternalCodeLists_iMERCADO.xls. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE IMERCADO. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_iMERCADO.xls. |  |
| [56][pdf-56] | `4.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account to or from which a securities entry is made. | Conta para a qual é feita uma entrada de valores mobiliários. |  |
| [56][pdf-56] | `4.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [56][pdf-56] | `5.0` |  | `CancellationReason` | `CxlRsn` | `[0..1]` | `+` |  | Specifies the reason of the cancellation. | Especifica o motivo do cancelamento. |  |
| [56][pdf-56] | `5.1` |  | `Code` | `Cd` | `[1..1]` | `+` |  | Specifies the reason why the instruction is cancelled. | Especifica o motivo pelo qual a instrução é cancelada. |  |
| [56][pdf-56] | `5.1.1` |  | `Code` | `Cd` | `[1..1]` | `CancelledStatusReason16Code` | `string`<br>`minLength = 1`<br>`maxLength = 4` | Specifies the reason why the related instruction is cancelled, or the related cancellation request is executed. | Especifica o motivo pelo qual a instrução relacionada é cancelada ou a solicitação de cancelamento relacionada é executada. |  |
| [56][pdf-56]<a id="p-57"></a>–[57][pdf-57] | `6.0` |  | `SupplementaryData` | `SplmtryData` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [57][pdf-57] | `6.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [57][pdf-57] | `6.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [57][pdf-57] | `6.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="p-58"></a>

> PDF: [58][pdf-58]

<a id="sec-60"></a>

## sese.027.001.05 - SecuritiesTransactionCancellationRequestStatusAdviceV05

<a id="sec-61"></a>

### Funcionalidade da Mensagem

A mensagem SecuritiesTransactionCancellationRequestStatusAdviceV05 é enviada pelos Custodiantes e/ou Escriturador ao Investidor para informar a situação do cancelamento da solicitação de Transferências de Ativos (STVM e OTA).

<a id="sec-62"></a>

### Regras

N/A.

<a id="sec-63"></a>

### Estrutura da mensagem sese.027.001.05 - SecuritiesTransactionCancellationRequestStatusAdviceV05

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [58][pdf-58] | `1.0` |  | `CancellationRequestReference` | `CxlReqRef` | `[1..1]` | `+` |  | Reference to the unambiguous identification of the cancellation request as per the account owner. | Referência à identificação inequívoca da solicitação de cancelamento de acordo com o proprietário da conta. |  |
| [58][pdf-58] | `1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique identifier of a document, message or transaction. | Identificador exclusivo de um documento, mensagem ou transação. |  |
| [58][pdf-58] | `2.0` |  | `TransactionIdentification` | `TxId` | `[1..1]` | `+` |  | Unambiguous identification of the transaction as known by the account servicer. | Identificação inequívoca da transação, conhecida pelo responsável pela conta. |  |
| [58][pdf-58] | `2.1` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `+` |  | Unambiguous identification of the transaction as known by the account owner (or the instructing party managing the account). | Identificação inequívoca da transação, conhecida pelo proprietário da conta (ou pela parte instrutora que gerencia a conta). |  |
| [58][pdf-58] | `2.1.1` |  | `SecuritiesSettlementTransactionIdentification` | `SctiesSttlmTxId` | `[1..1]` | `+` |  | Unambiguous identification of the securities settlement transaction. | Identificação inequívoca da transação de liquidação de valores mobiliários. |  |
| [58][pdf-58]<a id="p-59"></a>–[59][pdf-59] | `2.1.1.1` |  | `TransactionIdentification` | `TxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction. | Identificação inequívoca da transação |  |
| [59][pdf-59] | `2.1.1.2` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies whether the request is a deposit or withdrawal. Valid values: DELI = withdrawal RECE = deposit | Especifica se a solicitação é de depósito ou de retirada. Valores válidos: DELI = Retirada RECE = Depósito |  |
| [59][pdf-59] | `2.1.1.3` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used in the B3 and must be filled with default value = "APMT". | Especifica como a transação será liquidada, por exemplo, contra-pagamento. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "APMT". |  |
| [59][pdf-59] | `3.0` |  | `ProcessingStatus` | `PrcgSts` | `[1..1]` | `+` |  | Provides details on the processing status of the request. | Fornece detalhes sobre o status de processamento da solicitação. |  |
| [59][pdf-59] | `3.1` | `OR` | `PendingCancellation` | `PdgCxl` | `[1..1]` | `+` |  | Cancellation is pending processing. | O cancelamento está com processamento pendente. |  |
| [59][pdf-59] | `3.1.1` |  | `NoSpecifiedReason` | `NoSpcfdRsn` | `[1..1]` | `NoReasonCode` | `string` | Indicates that there is no reason available or to report. | Indica que não há motivo disponível ou para relatar. |  |
| [59][pdf-59] | `3.2` | `OR` | `Rejected` | `Rjctd` | `[1..1]` | `+` |  | Instruction/Request has been rejected for further processing. | A instrução / solicitação foi rejeitada para processamento adicional. |  |
| [59][pdf-59] | `3.2.1` |  | `NoSpecifiedReason` | `NoSpcfdRsn` | `[1..1]` | `NoReasonCode` | `string` | Indicates that there is no reason available or to report. | Indica que não há motivo disponível ou para relatar. |  |
| [59][pdf-59] | `3.3` | `OR` | `Denied` | `Dnd` | `[1..1]` | `+` |  | Instruction/Request will not be executed. | Instrução / Solicitação não será executada. |  |
| [59][pdf-59] | `3.3.1` |  | `NoSpecifiedReason` | `NoSpcfdRsn` | `[1..1]` | `NoReasonCode` | `string` | Indicates that there is no reason available or to report. | Indica que não há motivo disponível ou para relatar. |  |
| [59][pdf-59] | `3.4` | `OR` | `Cancelled` | `Canc` | `[1..1]` | `+` |  | Cancellation requested executed. | Cancelamento solicitado executado. |  |
| [59][pdf-59] | `3.4.1` |  | `NoSpecifiedReason` | `NoSpcfdRsn` | `[1..1]` | `NoReasonCode` | `string` | Indicates that there is no reason available or to report. | Indica que não há motivo disponível ou para relatar. |  |

[pdf-1]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=5>
[pdf-6]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=6>
[pdf-7]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=7>
[pdf-8]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=8>
[pdf-9]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=9>
[pdf-10]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=10>
[pdf-11]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=11>
[pdf-12]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=12>
[pdf-13]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=13>
[pdf-14]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=14>
[pdf-15]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=15>
[pdf-16]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=16>
[pdf-17]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=17>
[pdf-18]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=18>
[pdf-19]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=19>
[pdf-20]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=20>
[pdf-21]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=21>
[pdf-22]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=22>
[pdf-23]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=23>
[pdf-24]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=24>
[pdf-25]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=25>
[pdf-26]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=26>
[pdf-27]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=27>
[pdf-28]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=28>
[pdf-29]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=29>
[pdf-30]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=30>
[pdf-31]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=31>
[pdf-32]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=32>
[pdf-33]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=33>
[pdf-34]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=34>
[pdf-35]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=35>
[pdf-36]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=36>
[pdf-37]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=37>
[pdf-38]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=38>
[pdf-39]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=39>
[pdf-40]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=40>
[pdf-41]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=41>
[pdf-42]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=42>
[pdf-43]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=43>
[pdf-44]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=44>
[pdf-45]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=45>
[pdf-46]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=46>
[pdf-47]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=47>
[pdf-48]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=48>
[pdf-49]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=49>
[pdf-50]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=50>
[pdf-51]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=51>
[pdf-52]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=52>
[pdf-53]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=53>
[pdf-54]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=54>
[pdf-55]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=55>
[pdf-56]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=56>
[pdf-57]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=57>
[pdf-58]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=58>
[pdf-59]: <../../../fontes-oficiais/imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf#page=59>
