# Central Depositária de Renda Variável

> Fonte: [Catalogo-Central-Depositaria-v.1.11.pdf](<../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf>)  
> Definição – Catálogo de Mensagens e Arquivos XML · Central Depositária de Renda Variável · Data: 22/05/2023 · INFORMAÇÃO PÚBLICA – PUBLIC INFORMATION

> Navegação editorial: PDF indica a página física de cada registro.

## Índice de navegação

- [Relatório de Definições de Mensagens](#sec-1)
- [Histórico de Revisão](#sec-2)
- [Versão de Schema](#sec-3)
- [Conteúdo](#sec-4)
- [Visão geral](#sec-5)
  - [Escopo](#sec-6)
  - [Lista de Arquivos e Mensagens](#sec-7)
  - [Conteúdo dos Arquivos](#sec-8)
  - [Como Ler](#sec-9)
- [Fluxo de Mensagens e Arquivos](#sec-10)
  - [Solicita Transferência de Mesma Titularidade](#sec-11)
  - [Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia](#sec-14)
  - [Renda Fixa e Duplo Comando do Custodiante Destino – Aprovado.](#sec-16)
  - [Renda Fixa e Duplo Comando do Custodiante Destino – Reprovado.](#sec-18)
  - [Renda Fixa e Duplo Comando do Custodiante Destino – Aprovação do Destino com Erro.](#sec-20)
  - [Renda Fixa e Duplo Comando do Custodiante Destino – Ausência de Aprovação do Destino.](#sec-22)
  - [Renda Fixa e Duplo Comando do Custodiante Destino – Aprovação do Sistema Responsável pela Carteira - Aprovado](#sec-24)
  - [Renda Fixa e Duplo Comando do Custodiante Destino– Aprovação do sistema responsável pela carteira – Rejeitado.](#sec-26)
  - [do Destino - Sucesso](#sec-28)
  - [do Destino - Erro](#sec-30)
  - [Solicita Transferências com Troca de Titularidade](#sec-31)
  - [Solicita Transferências de Ativos com Troca de Titularidade e Troca de Agente de Custódia](#sec-34)
  - [B3 Informa Movimentação de Ativos](#sec-37)
  - [Posição de Ativos](#sec-42)
  - [Comunicação de Eventos (Voluntários e Financeiros)](#sec-45)
- [sese.023.001.09 - SecuritiesSettlementTransactionInstructionV09](#sec-50)
  - [Funcionalidade](#sec-51)
  - [Regras](#sec-52)
  - [Estrutura da mensagem sese.023.001.09 - SecuritiesSettlementTransactionInstructionV09](#sec-58)
  - [SUPL.sese.023.001.09 - SecuritiesSettlementTransactionInstructionSDV09](#sec-59)
- [sese.024.001.10 - SecuritiesSettlementTransactionStatusAdviceV10](#sec-60)
  - [Funcionalidade](#sec-61)
  - [Regras](#sec-62)
  - [Estrutura da mensagem sese.024.001.10 - SecuritiesSettlementTransactionStatusAdviceV10](#sec-63)
- [sese.025.001.09 - SecuritiesSettlementTransactionConfirmationV09](#sec-64)
  - [Funcionalidade](#sec-65)
  - [Regras](#sec-66)
  - [Estrutura da mensagem sese.025.001.09 - SecuritiesSettlementTransactionConfirmationV09](#sec-67)
- [sese.037.001.06 - PortfolioTransferNotificationV06](#sec-68)
  - [Funcionalidade](#sec-69)
  - [Regras](#sec-70)
  - [Estrutura da mensagem sese.037.001.06 - PortfolioTransferNotificationV06](#sec-82)
  - [Estrutura da mensagem SUPL.sese.037.001.06 - PortfolioTransferNotificationV06SD](#sec-83)
- [bvmf.800.02 – PortfolioTransferApprove](#sec-84)
  - [Funcionalidade](#sec-85)
  - [Regras](#sec-86)
  - [Estrutura da mensagem bvmf.800.02 - PortfolioTransferApprove](#sec-87)
- [BVBG.129.01 – CSDSecuritiesMovementReport ou semt.017.001.11 - SecuritiesTransactionPostingReportV11](#sec-88)
  - [Funcionalidade](#sec-89)
  - [Regras](#sec-90)
  - [Estrutura da mensagem semt.017.001.11 - SecuritiesTransactionPostingReportV11](#sec-94)
  - [SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11](#sec-95)
- [BVBG.130.01 – CSDCorporateEventReport ou semt.017.001.11 - SecuritiesTransactionPostingReportV11](#sec-96)
  - [Funcionalidade](#sec-97)
  - [Regras](#sec-98)
  - [Estrutura da mensagem semt.017.001.11 - SecuritiesTransactionPostingReportV11](#sec-102)
  - [SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11](#sec-103)
- [BVBG.131.01 – SecuritiesBalanceCustodyReportV10](#sec-104)
  - [Funcionalidade](#sec-105)
  - [Regras](#sec-106)
  - [Estrutura da mensagem semt.002.001.10- SecuritiesBalanceCustodyReportV10](#sec-110)
  - [SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportSDV10](#sec-111)
- [BVBG.132.01 – SecuritiesChangedBalanceCustodyReport](#sec-112)
  - [Funcionalidade](#sec-113)
  - [Regras](#sec-114)
  - [Estrutura da mensagem semt.002.001.10- SecuritiesBalanceCustodyReportV10](#sec-118)
- [BVBG.133.01 – CorporateActionMandatoryNotification](#sec-119)
  - [Funcionalidade](#sec-120)
  - [Regras:](#sec-121)
  - [Estrutura da mensagem b3.261.01 - CorporateActionNotification](#sec-125)
- [BVBG.134.01 – CorporateActionVoluntaryNotification](#sec-126)
  - [Funcionalidade](#sec-127)
  - [Regras:](#sec-128)
  - [Estrutura da mensagem b3.261.01 – CorporateActionNotification](#sec-132)
- [seev.033.001.11 - CorporateActionInstructionV11](#sec-133)
  - [Funcionalidade](#sec-134)
  - [Regras:](#sec-135)
  - [Estrutura da mensagem seev.033.001.11 - CorporateActionInstructionV11](#sec-142)
  - [SUPL.seev.033.001.11 - CorporateActionInstructionSDV11](#sec-143)
- [seev.034.001.12 - CorporateActionInstructionStatusAdviceV12](#sec-144)
  - [Funcionalidade](#sec-145)
  - [Regras:](#sec-146)
  - [Estrutura da mensagem seev.034.001.12 - CorporateActionInstructionStatusAdviceV12](#sec-147)
  - [SUPL.seev.034.001.12 - CorporateActionInstructionStatusAdviceSDV12](#sec-148)
- [seev.040.001.10 - CorporateActionInstructionCancellationRequestV10](#sec-149)
  - [Funcionalidade](#sec-150)
  - [Regras:](#sec-151)
  - [Estrutura da mensagem seev.040.001.10 - CorporateActionInstructionCancellationRequestV10](#sec-154)
  - [SUPL.seev.040.001.10 - CorporateActionInstructionCancellationRequestV10](#sec-155)
- [seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11](#sec-156)
  - [Funcionalidade](#sec-157)
  - [Regras:](#sec-158)
  - [Estrutura da mensagem seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11](#sec-159)
  - [SUPL.seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceSDV11](#sec-160)

<a id="p-1"></a>

> PDF: [1][pdf-1]

<a id="sec-1"></a>

## Relatório de Definições de Mensagens

Este documento descreve um conjunto de definições de arquivos e mensagens com protocolos .XML a serem utilizados nos processos da Central Depositária de Listados.

<a id="p-2"></a>

> PDF: [2][pdf-2]

<a id="sec-2"></a>

## Histórico de Revisão

| PDF | Data | Versão | Descrição |
| --- | --- | --- | --- |
| [2][pdf-2] | 30/11/2020 | 1.0 | Versão Inicial |
| [2][pdf-2] | 02/02/2020 | 1.1 | Criação da mensagem semt.017, BVBG.129 e BVBG.130. |
| [2][pdf-2] | 07/04/2020 | 1.2 | Alterações nas mensagens semt.017.001.11 e SUPL.semt.017.001.11 e nos arquivos BVBG.129.01 e BVBG.130.01 (trafegam a semt.017.001.11 e SUPL.semt.017.001.11). Criação das mensagens semt.021.001.07, SUPL.semt.021.001.07 e semt.002.001.10, SUPL.semt.002.001.10. Criação dos arquivos BVBG.131.01, BVBG.132.01. |
| [2][pdf-2] | 20/05/2021 | 1.3 | Criação das mensagens seev.033.001.11, SUPL.seev.033.001.11, seev.034.001.12, SUPL.seev.034.001.12, seev.040.001.10, SUPL.seev.040.001.10, seev.041.001.11, SUPL.seev.041.001.11 e criação dos arquivos BVBG.133.01 e BVBG.134.01 (trafegam a mensagem b3.261.01). |
| [2][pdf-2] | 31/05/2021 | 1.4 | Alterações nas mensagens sese.037.001.06 e SUPL. sese.037.001.06. Criação dos arquivos BVBG.135.01 e BVBG.136.01 (trafegam a mensagem b3.262.01). |
| [2][pdf-2] | 04/06/2021 | 1.5 | Criação da mensagem b3.264.01, b3.265.01 e b3.266.01 |
| [2][pdf-2] | 16/06/2021 | 1.6 | Alteração na mensagem semt.017.001.11 e nos arquivos BVBG.129.01 e BVBG.130,01. Alterações nas mensagens SUPL.sese.037.001.06 e SUPL.sese.023.001.09 |
| [2][pdf-2] | 22/07/2021 | 1.7 | Alteração na mensagem semt.017.001.11, SUPL. semt.017.001.11 e nos arquivos BVBG.129.01 e BVBG.130.01. |
| [2][pdf-2] | 04/08/2021 | 1.8 | Alterações na mensagem semt.002.001.10 e nos arquivos BVBG.131.01 e BVBG.132.01. |
| [2][pdf-2] | 23/09/2021 | 1.9 | Exclusão da mensagem bvmf.800.01 e arquivo BVBG.122.01 Criação da mensagem bvmf.800.02 e arquivo BVBG.122.02 Alteração na mensagem Supl.seev.040.001.10 |
| <a id="p-3"></a>[3][pdf-3] | 01/12/2021 | 1.10 | Alteração arquivo BVBG.134.01. Alterações nas mensagens SUPL.seev.033.001.11. e SUPL.seev.040.001.10. Alterações de exemplos de fluxos de negócios |
| [3][pdf-3] | 22/05/2023 | 1.11 | Atualização/correção de descrições e/ou casos de uso, sem alteração de layouts de arquivos ou funcionamentos dos artefatos. |

Descrição detalhada no documento “Histórico de Alterações”.

<a id="p-4"></a>

> PDF: [4][pdf-4]

<a id="sec-3"></a>

## Versão de Schema

A versão deste catálogo contempla as versões abaixo dos schemas XSDs.

| PDF | Nome Mensagem | Versão Schema XSD | Arquivo |
| --- | --- | --- | --- |
| [4][pdf-4] | `sese.023.001.09` | 1.0 |  |
| [4][pdf-4] | `SUPL.sese.023.001.09` | 1.0 |  |
| [4][pdf-4] | `sese.024.001.10` | 1.0 |  |
| [4][pdf-4] | `sese.025.001.09` | 1.0 |  |
| [4][pdf-4] | `sese.037.001.06` | 1.1 |  |
| [4][pdf-4] | `SUPL.sese.037.001.06` | 1.2 |  |
| [4][pdf-4] | `bvmf.800.02` | 2.0 |  |
| [4][pdf-4] | `semt.002.001.10` | 1.1 | BVBG.131.01 BVBG.132.01 |
| [4][pdf-4] | `SUPL.semt.002.001.10` | 1.0 | BVBG.131.01 BVBG.132.01 |
| [4][pdf-4] | `semt.017.001.11` | 1.1 | BVBG.129.01 BVBG.130.01 |
| [4][pdf-4] | `SUPL.semt.017.001.11` | 1.2 | BVBG.129.01 BVBG.130.01 |
| <a id="p-5"></a>[5][pdf-5] | `b3.261.01` | 1.1 | BVBG.133.01 BVBG.134.01 |
| [5][pdf-5] | `seev.033.001.11` | 1.0 |  |
| [5][pdf-5] | `SUPL.seev.033.001.11` | 1.1 |  |
| [5][pdf-5] | `seev.034.001.12` | 1.0 |  |
| [5][pdf-5] | `SUPL.seev.034.001.12` | 1.0 |  |
| [5][pdf-5] | `seev.040.001.10` | 1.0 |  |
| [5][pdf-5] | `SUPL.seev.040.001.10` | 1.2 |  |
| [5][pdf-5] | `seev.041.001.11` | 1.0 |  |
| [5][pdf-5] | `SUPL.seev.041.001.11` | 1.0 |  |

Descrição detalhada no documento “Manual Técnico”.

<a id="p-6"></a>

> PDF: [6][pdf-6]

<a id="sec-4"></a>

## Conteúdo

- [Este documento descreve um conjunto de definições de arquivos e mensagens com protocolos .XML a serem utilizados nos processos da Central Depositária de Listados.](#p-1) · 1

- [Histórico de Revisão](#p-2) · 2

- [Versão de Schema](#p-4) · 4

- [Visão geral](#p-12) · 12

- [Escopo](#p-12) · 12

- [Lista de Arquivos e Mensagens](#p-13) · 13

- [Conteúdo dos Arquivos](#p-15) · 15

- [Como Ler](#p-16) · 16

- [Fluxo de Mensagens e Arquivos](#p-17) · 17

- [Solicita Transferência de Mesma Titularidade](#p-17) · 17

- [Cenário 1: Agente de Custódia Solicita Transferência de Mesma Titularidade - Sucesso](#p-17) · 17

- [Cenário 2: Agente de Custódia Solicita Transferência de Mesma Titularidade – Erro](#p-18) · 18

- [Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia](#p-19) · 19

Cenário 3: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de Renda Fixa e Duplo Comando do

- [Custodiante Destino – Aprovado.](#p-19) · 19

Cenário 4: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de Renda Fixa e Duplo Comando do

- [Custodiante Destino – Reprovado.](#p-21) · 21

Cenário 5: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de Renda Fixa e Duplo Comando do

- [Custodiante Destino – Aprovação do Destino com Erro.](#p-23) · 23

<a id="p-7"></a>

> PDF: [7][pdf-7]

Cenário 6: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de Renda Fixa e Duplo Comando do

- [Custodiante Destino – Ausência de Aprovação do Destino.](#p-25) · 25

Cenário 7: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de Renda Fixa e Duplo Comando do

- [Custodiante Destino – Aprovação do Sistema Responsável pela Carteira - Aprovado](#p-27) · 27

Cenário 8: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de Renda Fixa e Duplo Comando do

- [Custodiante Destino– Aprovação do sistema responsável pela carteira – Rejeitado.](#p-29) · 29

- [Cenário 9: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia – Sem Aprovação do Destino - Sucesso](#p-31) · 31

- [Cenário 10: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia – Sem Aprovação do Destino - Erro](#p-32) · 32

- [Solicita Transferências com Troca de Titularidade](#p-33) · 33

- [Cenário 11: Agente de Custódia Solicita Transferência com Troca de Titularidade – Sucesso](#p-33) · 33

- [Cenário 12: Agente de Custódia Solicita Transferência com Troca de Titularidade - Erro](#p-34) · 34

- [Solicita Transferências de Ativos com Troca de Titularidade e Troca de Agente de Custódia](#p-35) · 35

- [Cenário 13: Agente de Custódia Solicita Transferência com Troca de Titularidade e Troca de Agente de Custódia - Sucesso](#p-35) · 35

- [Cenário 14: Agente de Custódia Solicita Transferência com Troca de Titularidade e Troca de Agente de Custódia - Erro](#p-37) · 37

- [B3 Informa Movimentação de Ativos](#p-39) · 39

- [Cenário 1: B3 Informa Movimentação de Ativos – Arquivo de Conciliação](#p-39) · 39

- [Cenário 2: B3 Informa Movimentação Decorrente de Eventos Corporativos - Arquivo de Conciliação](#p-40) · 40

- [Cenário 3: B3 Informa Movimentação de Ativos- Mensagem Intradiária](#p-41) · 41

- [Cenário 4: B3 Informa Movimentação Decorrente de Eventos Corporativos - Mensagem Intradiária](#p-42) · 42

- [Posição de Ativos](#p-43) · 43

- [Cenário 1: B3 Informa Posição de Ativos em Custódia – Arquivo de Conciliação Mensal](#p-43) · 43

- [Cenário 2: B3 Informa Posição de Ativos em Custódia – Arquivo de Sado Modificado (Diário)](#p-44) · 44

- A B3 envia o arquivo BVBG.132.01 – SecuritiesChangedBalanceCustodyReport ao Agente de Custódia, diariamente no processamento noturno, para informar saldos

- [modificados.](#p-44) · 44

- [Comunicação de Eventos (Voluntários e Financeiros)](#p-45) · 45

- [Cenário 1: B3 Informa Agente de Custódia Sobre Eventos Financeiros](#p-45) · 45

- [Cenário 2: B3 Informa Agente de Custódia Sobre Eventos Voluntários – Envio por Demanda - TELA](#p-46) · 46

<a id="p-8"></a>

> PDF: [8][pdf-8]

- [Cenário 4: Agente de Custódia envia para a B3 instruções para Exercícios de Eventos Voluntários](#p-47) · 47

- [Cenário 5: Agente de Custódia envia para a B3 Cancelamento para instruções de Exercícios de Eventos Voluntários](#p-48) · 48

- [sese.023.001.09 - SecuritiesSettlementTransactionInstructionV09](#p-49) · 49

- [Funcionalidade](#p-49) · 49

- [Regras](#p-49) · 49

- [Estrutura da mensagem sese.023.001.09 - SecuritiesSettlementTransactionInstructionV09](#p-49) · 49

- [SUPL.sese.023.001.09 - SecuritiesSettlementTransactionInstructionSDV09](#p-55) · 55

- [sese.024.001.10 - SecuritiesSettlementTransactionStatusAdviceV10](#p-58) · 58

- [Funcionalidade](#p-58) · 58

- [Regras](#p-58) · 58

- [Estrutura da mensagem sese.024.001.10 - SecuritiesSettlementTransactionStatusAdviceV10](#p-58) · 58

- [sese.025.001.09 - SecuritiesSettlementTransactionConfirmationV09](#p-60) · 60

- [Funcionalidade](#p-60) · 60

- [Regras](#p-60) · 60

- [Estrutura da mensagem sese.025.001.09 - SecuritiesSettlementTransactionConfirmationV09](#p-60) · 60

- [sese.037.001.06 - PortfolioTransferNotificationV06](#p-64) · 64

- [Funcionalidade](#p-64) · 64

- [Regras](#p-64) · 64

- [Estrutura da mensagem sese.037.001.06 - PortfolioTransferNotificationV06](#p-65) · 65

- [Estrutura da mensagem SUPL.sese.037.001.06 - PortfolioTransferNotificationV06SD](#p-74) · 74

- [bvmf.800.02 – PortfolioTransferApprove](#p-79) · 79

- [Funcionalidade](#p-79) · 79

<a id="p-9"></a>

> PDF: [9][pdf-9]

- [Regras](#p-79) · 79

- [Estrutura da mensagem bvmf.800.02 - PortfolioTransferApprove](#p-79) · 79

- [BVBG.129.01 – CSDSecuritiesMovementReport ou semt.017.001.11 - SecuritiesTransactionPostingReportV11](#p-81) · 81

- [Funcionalidade](#p-81) · 81

- [Regras](#p-81) · 81

- [Estrutura da mensagem semt.017.001.11 - SecuritiesTransactionPostingReportV11](#p-81) · 81

- [SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11](#p-91) · 91

- [BVBG.130.01 – CSDCorporateEventReport ou semt.017.001.11 - SecuritiesTransactionPostingReportV11](#p-98) · 98

- [Funcionalidade](#p-98) · 98

- [Regras](#p-98) · 98

- [Estrutura da mensagem semt.017.001.11 - SecuritiesTransactionPostingReportV11](#p-98) · 98

- [SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11](#p-108) · 108

- [BVBG.131.01 – SecuritiesBalanceCustodyReportV10](#p-115) · 115

- [Funcionalidade](#p-115) · 115

- [Regras](#p-115) · 115

- [Estrutura da mensagem semt.002.001.10- SecuritiesBalanceCustodyReportV10](#p-115) · 115

- [SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportSDV10](#p-120) · 120

- [BVBG.132.01 – SecuritiesChangedBalanceCustodyReport](#p-123) · 123

- [Funcionalidade](#p-123) · 123

- [Regras](#p-123) · 123

- [Estrutura da mensagem semt.002.001.10- SecuritiesBalanceCustodyReportV10](#p-123) · 123

- [SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportSDV10](#p-128) · 128

<a id="p-10"></a>

> PDF: [10][pdf-10]

- [BVBG.133.01 – CorporateActionMandatoryNotification](#p-131) · 131

- [Funcionalidade](#p-131) · 131

- [Estrutura da mensagem b3.261.01 - CorporateActionNotification](#p-131) · 131

- [BVBG.134.01 – CorporateActionVoluntaryNotification](#p-140) · 140

- [Funcionalidade](#p-140) · 140

- [Estrutura da mensagem b3.261.01 – CorporateActionNotification](#p-140) · 140

- [seev.033.001.11 - CorporateActionInstructionV11](#p-147) · 147

- [Funcionalidade](#p-147) · 147

- [Estrutura da mensagem seev.033.001.11 - CorporateActionInstructionV11](#p-147) · 147

- [SUPL.seev.033.001.11 - CorporateActionInstructionSDV11](#p-153) · 153

- [seev.034.001.12 - CorporateActionInstructionStatusAdviceV12](#p-154) · 154

- [Funcionalidade](#p-154) · 154

- [Estrutura da mensagem seev.034.001.12 - CorporateActionInstructionStatusAdviceV12](#p-155) · 155

- [SUPL.seev.034.001.12 - CorporateActionInstructionStatusAdviceSDV12](#p-159) · 159

- [seev.040.001.10 - CorporateActionInstructionCancellationRequestV10](#p-159) · 159

- [Funcionalidade](#p-159) · 159

- [Estrutura da mensagem seev.040.001.10 - CorporateActionInstructionCancellationRequestV10](#p-160) · 160

- [SUPL.seev.040.001.10 - CorporateActionInstructionCancellationRequestV10](#p-164) · 164

- [seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11](#p-164) · 164

- [Funcionalidade](#p-164) · 164

- [Estrutura da mensagem seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11](#p-165) · 165

<a id="p-11"></a>

> PDF: [11][pdf-11]

- [SUPL.seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceSDV11](#p-168) · 168

<a id="p-12"></a>

> PDF: [12][pdf-12]

<a id="sec-5"></a>

## Visão geral

<a id="sec-6"></a>

### Escopo

Este documento descreve o conjunto de mensagens desenvolvidas pela B3 para os fluxos de Central Depositária.

Os cenários de negócios foram modelados e uma série de mensagens XML foi concebida. No devido tempo, essas mensagens serão submetidas à ISO20022, órgão de registro, para aprovação. Cada cenário de negócio é representado por um fluxo de trabalho padronizado e um número fixo de mensagens normatizadas.

<a id="p-13"></a>

> PDF: [13][pdf-13]

<a id="sec-7"></a>

### Lista de Arquivos e Mensagens

**1. sese.023.001.09 – SecuritiesSettlementTransactionInstructionV09**

A mensagem SecuritiesSettlementTransactionInstructionV09 é enviada pelo Agente de Custódia à B3 para solicitar transferência de ativos, ouro ou proventos.

**2. sese.024.001.10 – SecuritiesSettlementTransactionStatusAdviceV10**

A mensagem SecuritiesSettlementTransactionStatusAdviceV10 é enviada pela B3 ao Agente de Custódia para informar situação da solicitação de transferência.

**3. sese.025.001.09 – SecuritiesSettlementTransactionConfirmationV09**

A mensagem SecuritiesSettlementTransactionConfirmationV09 é enviada pela B3 ao Agente de Custódia para informar transferência efetivada.

**4. sese.037.001.06 – PortfolioTransferNotificationV06**

A mensagem PortfolioTransferNotificationV06 é enviada pela B3 ao Agente de Custódia para informar pendência de aprovação de transferência.

**5. bvmf.800.02 – PortfolioTransferApprove**

A mensagem PortfolioTransferApprove é enviada pelo Agente de Custódia à B3 para aprovar a solicitação de transferência.

**6. BVBG.129.01 - CSDSecutiriesMovementReport**

O arquivo CSDSecutiriesMovementReport é enviado pela B3 ao Agente de Custódia para informar movimentação de ativos.

**7. BVBG.130.01 – CSDCorporateEventReport**

O arquivo CSDCorporateEventReport é enviado pela B3 ao Agente de Custódia para informar movimentações de eventos corporativos.

**8. semt.017.001.11 - SecuritiesTransactionPostingReportV11**

A mensagem SecuritiesTransactionPostingReportV11 é enviado(a) pela B3 ao Agente de Custódia para informar movimentação de ativos e/ou proventos.

**9. BVBG.131.01 - SecuritiesBalanceCustodyReport**

O arquivo SecuritiesBalanceCustodyReport é enviado pela B3 ao Agente de Custódia, diariamente no processamento noturno, para informar todas as posições de ativos em Custódia na Central Depositaria de Listados.

<a id="p-14"></a>

> PDF: [14][pdf-14]

**10. BVBG.132.01 - SecuritiesChangedBalanceCustodyReport**

O arquivo SecuritiesChangedBalanceCustodyReport é enviado pela B3 ao Agente de Custódia, diariamente no processamento noturno, para informar posições de ativos que tiveram modificação de saldo ao longo do dia.

**11. BVBG.133.01 - CorporateActionMandatoryNotification**

O arquivo CorporateActionMandatoryNotification é enviado pela B3 ao Agente de Custódia para comunicar Eventos Financeiros Provisionados.

**12. BVBG.134.01 - CorporateActionVoluntaryNotification**

O arquivo CorporateActionVoluntaryNotification é enviado pela B3 ao Agente de Custódia para comunicar Eventos Voluntários, diariamente, no processamento noturno ou por demanda.

**13. seev.033.001.11 - CorporateActionInstructionV11**

A mensagem CorporateActionInstructionV11 é enviada pelo Agente de Custódia a B3 para comunicar instruções para exercício de eventos voluntários.

**14. seev.034.001.12 - CorporateActionInstructionStatusAdviceV12**

A mensagem CorporateActionInstructionStatusAdviceV12 é enviada pela B3 ao Agente de Custódia para Comunicar o processamento ou a rejeição das instruções de exercício de eventos voluntários;

**15. seev.040.001.10 - CorporateActionInstructionCancellationRequestV10**

A mensagem CorporateActionInstructionCancellationRequestV10 é enviada pelo Agente de Custódia a B3 para comunicar o cancelamento de instruções de exercício de eventos voluntários.

**16. seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11**

A mensagem CorporateActionInstructionCancellationRequestStatusAdviceV11 é enviada pela B3 ao Agente de Custódia para comunicar o processamento ou a rejeição das instruções de cancelamento do exercício de eventos voluntários;

<a id="p-15"></a>

> PDF: [15][pdf-15]

<a id="sec-8"></a>

### Conteúdo dos Arquivos

| PDF | Arquivo | Conteúdo do Arquivo |
| --- | --- | --- |
| [15][pdf-15] | BVBG.129.01 - CSDSecutiriesMovementReport | semt.017.001.11 - SecuritiesTransactionPostingReportV11 SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11 |
| [15][pdf-15] | BVBG.130.01 – CSDCorporateEventReport | semt.017.001.11 - SecuritiesTransactionPostingReportV11 SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11 |
| [15][pdf-15] | BVBG.131.01 - SecuritiesBalanceCustodyReportV10 | semt.002.001.10 - SecuritiesBalanceCustodyReportV10 SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportV10 |
| [15][pdf-15] | BVBG.132.01 - SecuritiesChangedBalanceCustodyReport | semt.002.001.10 - SecuritiesBalanceCustodyReportV10 SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportV10 |
| [15][pdf-15] | BVBG.133.01- CorporateActionMandatoryNotification | b3.261.01 - CorporateActionNotification |
| [15][pdf-15] | BVBG.134.01- CorporateActionVoluntaryNotification | b3.261.01 - CorporateActionNotification |

<a id="p-16"></a>

> PDF: [16][pdf-16]

<a id="sec-9"></a>

### Como Ler

UML (Unified Modeling Language) tem sido usada para descrever modelos lógicos e de negócios. Como o entendimento de UML não é um requisito para a discussão de padrões de negócios, o formato de dados para as mensagens é apresentado de uma forma mais amigável. Esta forma de representação é gerada automaticamente a partir dos modelos, garantindo assim, a coerência absoluta entre as informações do modelo e a norma publicada.

<a id="p-17"></a>

> PDF: [17][pdf-17]

<a id="sec-10"></a>

## Fluxo de Mensagens e Arquivos

<a id="sec-11"></a>

### Solicita Transferência de Mesma Titularidade

<a id="sec-12"></a>

#### Cenário 1: Agente de Custódia Solicita Transferência de Mesma Titularidade - Sucesso

- O Agente de Custódia envia a mensagem sese.023 à B3 para solicitar transferência de mesma titularidade (transferência de carteira, transferência entre contas do mesmo investidor);

- A B3 envia a mensagem sese.025 ao Agente de Custódia para informar situação da solicitação.

> Transcrição editorial da figura · [PDF, página 17][pdf-17]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia | `sese.025` | Informa transferência efetivada | sucesso |

![Figura 1 do PDF, página 17](<Catalogo-Central-Depositaria-v.1.11 - figura 17.png>)

<a id="p-18"></a>

> PDF: [18][pdf-18]

<a id="sec-13"></a>

#### Cenário 2: Agente de Custódia Solicita Transferência de Mesma Titularidade – Erro

- O Agente de Custódia envia a mensagem sese.023 à B3 para solicitar transferência de mesma titularidade;

- A B3 envia a mensagem sese.024 ao Agente de Custódia para informar situação da solicitação – erro.

> Transcrição editorial da figura · [PDF, página 18][pdf-18]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia | `sese.024` | Informa situação | erro |

![Figura 1 do PDF, página 18](<Catalogo-Central-Depositaria-v.1.11 - figura 18.png>)

<a id="p-19"></a>

> PDF: [19][pdf-19]

<a id="sec-14"></a>

### Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia

<a id="sec-15"></a>

#### Cenário 3: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de

<a id="sec-16"></a>

### Renda Fixa e Duplo Comando do Custodiante Destino – Aprovado.

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de ativos de renda fixa, de mesma titularidade, com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 à B3 para aprovar a solicitação de transferência - aprovado;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Origem para informar transferência efetivada;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Destino para informar transferência efetivada.

<a id="p-20"></a>

> PDF: [20][pdf-20]

> Transcrição editorial da figura · [PDF, página 20][pdf-20]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/Reprova transferência | aprovado |
| 5 | B3 | Agente de Custódia Origem | `sese.025` | Informa transferência efetivada |  |
| 6 | B3 | Agente de Custódia Destino | `sese.025` | Informa transferência efetivada |  |

![Figura 1 do PDF, página 20](<Catalogo-Central-Depositaria-v.1.11 - figura 20.png>)

<a id="p-21"></a>

> PDF: [21][pdf-21]

<a id="sec-17"></a>

#### Cenário 4: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de

<a id="sec-18"></a>

### Renda Fixa e Duplo Comando do Custodiante Destino – Reprovado.

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de ativos de renda fixa, de mesma titularidade, com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 à B3 para aprovar a solicitação de transferência - reprovado;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – reprovado;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Destino para informar situação da solicitação – reprovado.

<a id="p-22"></a>

> PDF: [22][pdf-22]

> Transcrição editorial da figura · [PDF, página 22][pdf-22]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/Reprova transferência | reprovado |
| 5 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência |  |
| 6 | B3 | Agente de Custódia Destino | `sese.024` | Informa situação da transferência |  |

![Figura 1 do PDF, página 22](<Catalogo-Central-Depositaria-v.1.11 - figura 22.png>)

<a id="p-23"></a>

> PDF: [23][pdf-23]

<a id="sec-19"></a>

#### Cenário 5: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de

<a id="sec-20"></a>

### Renda Fixa e Duplo Comando do Custodiante Destino – Aprovação do Destino com Erro.

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de ativos de renda fixa, de mesma titularidade, com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 com status de aprovação não realizada (erro) ou guia expirada;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – aprovação não realizada (erro)/ guia expirada;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Destino para informar situação da solicitação – aprovação não realizada (erro)/ guia expirada.

<a id="p-24"></a>

> PDF: [24][pdf-24]

> Transcrição editorial da figura · [PDF, página 24][pdf-24]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/Reprova transferência | Não realizada (erro)/Guia expirada |
| 5 | B3 | Agente de Custódia Destino | `sese.024` | Informa situação da transferência | erro de negócio |
| 6 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | erro de negócio |

![Figura 1 do PDF, página 24](<Catalogo-Central-Depositaria-v.1.11 - figura 24.png>)

<a id="p-25"></a>

> PDF: [25][pdf-25]

<a id="sec-21"></a>

#### Cenário 6: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de

<a id="sec-22"></a>

### Renda Fixa e Duplo Comando do Custodiante Destino – Ausência de Aprovação do Destino.

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de ativos de renda fixa, de mesma titularidade, com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino não aprova/rejeita a solicitação de transferência através da mensagem bvfm.800 – ausência de aprovação

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação no final do dia como guia expirada – ausência de aprovação do destino;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Destino para informar situação da solicitação no final do dia como guia expirada – ausência de aprovação do destino.

<a id="p-26"></a>

> PDF: [26][pdf-26]

> Transcrição editorial da figura · [PDF, página 26][pdf-26]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/rejeita transferência | Ausência de aprovação |
| 5 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação de transferência | Guia expirada |
| 6 | B3 | Agente de Custódia Destino | `sese.024` | Informa situação de transferência | Guia expirada |

![Figura 1 do PDF, página 26](<Catalogo-Central-Depositaria-v.1.11 - figura 26.png>)

<a id="p-27"></a>

> PDF: [27][pdf-27]

<a id="sec-23"></a>

#### Cenário 7: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de

<a id="sec-24"></a>

### Renda Fixa e Duplo Comando do Custodiante Destino – Aprovação do Sistema Responsável pela Carteira - Aprovado

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de ativos de renda fixa, de mesma titularidade com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 à B3 para aprovar a solicitação de transferência - aprovado;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação pendente do sistema responsável pela carteira – pendente;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Destino para informar situação da solicitação pendente do sistema responsável pela carteira – pendente;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Origem para informar situação da solicitação com status de aprovação pelo sistema responsável da carteira – aprovado;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Destino para informar situação da solicitação com status de aprovação pelo sistema responsável da carteira – Aprovado.

<a id="p-28"></a>

> PDF: [28][pdf-28]

> Transcrição editorial da figura · [PDF, página 28][pdf-28]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente de aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/ Reprova transferência | aprovado |
| 5 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação de transferência | pendente do sistema responsável pela carteira |
| 6 | B3 | Agente de Custódia Destino | `sese.024` | Informa situação de transferência | pendente do sistema responsável pela carteira |
| 7 | B3 | Agente de Custódia Origem | `sese.025` | Informa transferência efetivada | aprovado pelo sistema responsável |
| 8 | B3 | Agente de Custódia Destino | `sese.025` | Informa transferência efetivada | aprovado pelo sistema responsável |

![Figura 1 do PDF, página 28](<Catalogo-Central-Depositaria-v.1.11 - figura 28.png>)

<a id="p-29"></a>

> PDF: [29][pdf-29]

<a id="sec-25"></a>

#### Cenário 8: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia para Ativos de

<a id="sec-26"></a>

### Renda Fixa e Duplo Comando do Custodiante Destino– Aprovação do sistema responsável pela carteira – Rejeitado.

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de ativos de renda fixa, de mesma titularidade com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 à B3 para aprovar a solicitação de transferência - aprovado;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação pendente do sistema responsável pela carteira – pendente;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Destino para informar situação da solicitação pendente do sistema responsável pela carteira – pendente;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação com status de rejeição pelo sistema responsável da carteira – rejeitado;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Destino para informar situação da solicitação com status de rejeição pelo sistema responsável da carteira – rejeitado.

<a id="p-30"></a>

> PDF: [30][pdf-30]

> Transcrição editorial da figura · [PDF, página 30][pdf-30]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente de aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/ Reprova transferência | aprovado |
| 5 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente do sistema responsável pela carteira |
| 6 | B3 | Agente de Custódia Destino | `sese.024` | Informa situação da transferência | pendente do sistema responsável pela carteira |
| 7 | B3 | Agente de Custódia Origem | `sese.024` | Informa transferência efetivada | rejeitado pelo sistema responsável |
| 8 | B3 | Agente de Custódia Destino | `sese.024` | Informa transferência efetivada | rejeitado pelo sistema responsável |

![Figura 1 do PDF, página 30](<Catalogo-Central-Depositaria-v.1.11 - figura 30.png>)

<a id="p-31"></a>

> PDF: [31][pdf-31]

<a id="sec-27"></a>

#### Cenário 9: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia – Sem Aprovação

<a id="sec-28"></a>

### do Destino - Sucesso

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de mesma titularidade com troca de agente de custódia;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Origem para informar transferência efetivada;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Destino para informar transferência efetivada.

> Transcrição editorial da figura · [PDF, página 31][pdf-31]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: B3 · Agente de Custódia Origem · Agente de Custódia Destino.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.025` | Informa transferência efetivada |  |
| 3 | B3 | Agente de Custódia Destino | `sese.025` | Informa transferência efetivada |  |

![Figura 1 do PDF, página 31](<Catalogo-Central-Depositaria-v.1.11 - figura 31.png>)

<a id="p-32"></a>

> PDF: [32][pdf-32]

<a id="sec-29"></a>

#### Cenário 10: Agente de Custódia Solicita Transferência de Mesma Titularidade com Troca de Agente de Custódia – Sem Aprovação

<a id="sec-30"></a>

### do Destino - Erro

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência de mesma titularidade com troca de agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – erro.

> Transcrição editorial da figura · [PDF, página 32][pdf-32]. A numeração indica a posição das setas, não uma regra adicional de processamento.

Participantes da figura: B3 · Agente de Custódia Origem · Agente de Custódia Destino.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | erro |

![Figura 1 do PDF, página 32](<Catalogo-Central-Depositaria-v.1.11 - figura 32.png>)

<a id="p-33"></a>

> PDF: [33][pdf-33]

<a id="sec-31"></a>

### Solicita Transferências com Troca de Titularidade

<a id="sec-32"></a>

#### Cenário 11: Agente de Custódia Solicita Transferência com Troca de Titularidade – Sucesso

- O Agente de Custódia envia a mensagem sese.023 à B3 para solicitar transferência com troca de titularidade;

- A B3 envia a mensagem sese.025 ao Agente de Custódia para informar transferência efetivada.

> Transcrição editorial da figura · [PDF, página 33][pdf-33]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia | `sese.025` | Informa transferência efetivada |  |

![Figura 1 do PDF, página 33](<Catalogo-Central-Depositaria-v.1.11 - figura 33.png>)

<a id="p-34"></a>

> PDF: [34][pdf-34]

<a id="sec-33"></a>

#### Cenário 12: Agente de Custódia Solicita Transferência com Troca de Titularidade - Erro

- O Agente de Custódia envia a mensagem sese.023 à B3 para solicitar transferência com troca de titularidade;

- A B3 envia a mensagem sese.024 ao Agente de Custódia para informar situação da solicitação – erro.

> Transcrição editorial da figura · [PDF, página 34][pdf-34]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia | `sese.024` | Informa situação da transferência | erro |

![Figura 1 do PDF, página 34](<Catalogo-Central-Depositaria-v.1.11 - figura 34.png>)

<a id="p-35"></a>

> PDF: [35][pdf-35]

<a id="sec-34"></a>

### Solicita Transferências de Ativos com Troca de Titularidade e Troca de Agente de Custódia

<a id="sec-35"></a>

#### Cenário 13: Agente de Custódia Solicita Transferência com Troca de Titularidade e Troca de Agente de Custódia - Sucesso

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência com troca de titularidade e agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 à B3 para aprovar a solicitação de transferência;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Origem para informar transferência efetivada;

- A B3 envia a mensagem sese.025 ao Agente de Custódia Destino para informar transferência efetivada.

<a id="p-36"></a>

> PDF: [36][pdf-36]

> Transcrição editorial da figura · [PDF, página 36][pdf-36]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/Reprova transferência |  |
| 5 | B3 | Agente de Custódia Origem | `sese.025` | Informa transferência efetivada |  |
| 6 | B3 | Agente de Custódia Destino | `sese.025` | Informa transferência efetivada |  |

![Figura 1 do PDF, página 36](<Catalogo-Central-Depositaria-v.1.11 - figura 36.png>)

<a id="p-37"></a>

> PDF: [37][pdf-37]

<a id="sec-36"></a>

#### Cenário 14: Agente de Custódia Solicita Transferência com Troca de Titularidade e Troca de Agente de Custódia - Erro

- O Agente de Custódia Origem envia a mensagem sese.023 à B3 para solicitar transferência com troca de titularidade e agente de custódia;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – pendente de aprovação Destino;

- A B3 envia a mensagem sese.037 ao Agente de Custódia Destino para informar pendência de aprovação de transferência;

- O Agente de Custódia Destino envia a mensagem bvmf.800 à B3 para aprovar a solicitação de transferência;

- A B3 envia a mensagem sese.024 ao Agente de Custódia Origem para informar situação da solicitação – erro.

<a id="p-38"></a>

> PDF: [38][pdf-38]

> Transcrição editorial da figura · [PDF, página 38][pdf-38]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia Origem | B3 | `sese.023` | Solicita transferência |  |
| 2 | B3 | Agente de Custódia Origem | `sese.024` | Informa situação da transferência | pendente aprovação destino |
| 3 | B3 | Agente de Custódia Destino | `sese.037` | Informa transferência pendente |  |
| 4 | Agente de Custódia Destino | B3 | `bvmf.800` | Aprova/Reprova transferência |  |
| 5 | B3 | Agente de Custódia Destino | `sese.024` | Informa situação da transferência | erro |

![Figura 1 do PDF, página 38](<Catalogo-Central-Depositaria-v.1.11 - figura 38.png>)

<a id="p-39"></a>

> PDF: [39][pdf-39]

<a id="sec-37"></a>

### B3 Informa Movimentação de Ativos

<a id="sec-38"></a>

#### Cenário 1: B3 Informa Movimentação de Ativos – Arquivo de Conciliação

- A B3 envia o arquivo BVBG.129 ao Agente de Custódia para informar movimentação de ativos.

> Transcrição editorial da figura · [PDF, página 39][pdf-39]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `BVBG.129` | Informa Movimentação de Ativos | conciliação |

![Figura 1 do PDF, página 39](<Catalogo-Central-Depositaria-v.1.11 - figura 39.png>)

<a id="p-40"></a>

> PDF: [40][pdf-40]

<a id="sec-39"></a>

#### Cenário 2: B3 Informa Movimentação Decorrente de Eventos Corporativos - Arquivo de Conciliação

- A B3 envia o arquivo BVBG.130 ao Agente de Custódia para informar movimentação decorrente de eventos corporativos.

> Transcrição editorial da figura · [PDF, página 40][pdf-40]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `BVBG.130` | Informa Movimentação Decorrente de Eventos Corporativos | conciliação |

![Figura 1 do PDF, página 40](<Catalogo-Central-Depositaria-v.1.11 - figura 40.png>)

<a id="p-41"></a>

> PDF: [41][pdf-41]

<a id="sec-40"></a>

#### Cenário 3: B3 Informa Movimentação de Ativos- Mensagem Intradiária

- A B3 envia a mensagem semt.017 ao Agente de Custódia para informar movimentação de ativos.

> Transcrição editorial da figura · [PDF, página 41][pdf-41]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `semt.017` | Informa Movimentação de Ativos |  |

![Figura 1 do PDF, página 41](<Catalogo-Central-Depositaria-v.1.11 - figura 41.png>)

<a id="p-42"></a>

> PDF: [42][pdf-42]

<a id="sec-41"></a>

#### Cenário 4: B3 Informa Movimentação Decorrente de Eventos Corporativos - Mensagem Intradiária

- A B3 envia a mensagem semt.017 ao Agente de Custódia para informar movimentação decorrente de eventos corporativos.

> Transcrição editorial da figura · [PDF, página 42][pdf-42]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `semt.017` | Informa Movimentação Decorrente de Eventos Corporativos |  |

![Figura 1 do PDF, página 42](<Catalogo-Central-Depositaria-v.1.11 - figura 42.png>)

<a id="p-43"></a>

> PDF: [43][pdf-43]

<a id="sec-42"></a>

### Posição de Ativos

<a id="sec-43"></a>

#### Cenário 1: B3 Informa Posição de Ativos em Custódia – Arquivo de Conciliação Mensal

- A B3 envia o arquivo BVBG.131.01 - SecuritiesBalanceCustodyReportV10 ao Agente de Custódia para informar posição de ativos em custódia ao final do mês.

> Transcrição editorial da figura · [PDF, página 43][pdf-43]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `BVBG.131.01` | Informa Posição de Ativos | semt.002.001.10 |

![Figura 1 do PDF, página 43](<Catalogo-Central-Depositaria-v.1.11 - figura 43.png>)

<a id="p-44"></a>

> PDF: [44][pdf-44]

<a id="sec-44"></a>

#### Cenário 2: B3 Informa Posição de Ativos em Custódia – Arquivo de Sado Modificado (Diário)

- A B3 envia o arquivo BVBG.132.01 – SecuritiesChangedBalanceCustodyReport ao Agente de Custódia, diariamente no processamento noturno, para informar saldos modificados.

> Transcrição editorial da figura · [PDF, página 44][pdf-44]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `BVBG.132.01` | Informa Posição de Ativos | semt.002.001.10 |

![Figura 1 do PDF, página 44](<Catalogo-Central-Depositaria-v.1.11 - figura 44.png>)

<a id="p-45"></a>

> PDF: [45][pdf-45]

<a id="sec-45"></a>

### Comunicação de Eventos (Voluntários e Financeiros)

<a id="sec-46"></a>

#### Cenário 1: B3 Informa Agente de Custódia Sobre Eventos Financeiros

- A B3 envia o arquivo BVBG.133.01 - Comunicação Eventos Financeiros Provisionados ao Agente de Custódia, diariamente, durante o processamento noturno, para comunicar as provisões de eventos financeiros, mantidos sob a custódia do participante que recebeu o arquivo, no fechamento do dia;

> Transcrição editorial da figura · [PDF, página 45][pdf-45]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `BVBG.133.01` | Informa Eventos Financeiros |  |

![Figura 1 do PDF, página 45](<Catalogo-Central-Depositaria-v.1.11 - figura 45.png>)

<a id="p-46"></a>

> PDF: [46][pdf-46]

<a id="sec-47"></a>

#### Cenário 2: B3 Informa Agente de Custódia Sobre Eventos Voluntários – Envio por Demanda - TELA

- A B3 envia o arquivo BVBG.134.01 - Comunicação Eventos Voluntários ao Agente de Custódia, mediante demanda, para comunicar a situação dos eventos voluntários que estão relacionados aos investidores mantidos sob o participante, no momento da solicitação do arquivo;

> Transcrição editorial da figura · [PDF, página 46][pdf-46]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | B3 | Agente de Custódia | `BVBG.134.01` | Informa Eventos Voluntários |  |

![Figura 1 do PDF, página 46](<Catalogo-Central-Depositaria-v.1.11 - figura 46.png>)

<a id="p-47"></a>

> PDF: [47][pdf-47]

<a id="sec-48"></a>

#### Cenário 4: Agente de Custódia envia para a B3 instruções para Exercícios de Eventos Voluntários

- O Agente de Custódia envia a mensagem seev.033.001.11 - CorporateActionInstructionV11 para a B3, para comunicar instruções para exercício de eventos voluntários;

- A B3 envia a mensagem seev.034.001.12 - CorporateActionInstructionStatusAdviceV12 para o Agente de Custódia, para comunicar o processamento ou a rejeição das instruções de exercício de eventos voluntários;

> Transcrição editorial da figura · [PDF, página 47][pdf-47]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | B3 | `seev.033.001.11` | Comunica instruções para exercício de eventos voluntários |  |
| 2 | B3 | Agente de Custódia | `seev.034.001.12` | Informa situação das instruções para exercício de eventos voluntários |  |

![Figura 1 do PDF, página 47](<Catalogo-Central-Depositaria-v.1.11 - figura 47.png>)

<a id="p-48"></a>

> PDF: [48][pdf-48]

<a id="sec-49"></a>

#### Cenário 5: Agente de Custódia envia para a B3 Cancelamento para instruções de Exercícios de Eventos Voluntários

- O Agente de Custódia envia a mensagem seev.040.001.10 - CorporateActionInstructionCancellationRequestV10 para a B3, para comunicar o cancelamento de instruções de exercício de eventos voluntários;

- A B3 envia a mensagem seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11 para o Agente de Custódia, para comunicar o processamento ou a rejeição das instruções de cancelamento do exercício de eventos voluntários;

> Transcrição editorial da figura · [PDF, página 48][pdf-48]. A numeração indica a posição das setas, não uma regra adicional de processamento.

| Ordem | Origem | Destino | Mensagem / arquivo | Rótulo da seta | Indicação na figura |
| --- | --- | --- | --- | --- | --- |
| 1 | Agente de Custódia | B3 | `seev.040.001.10` | Comunica cancelamento de instruções para exercício de eventos voluntários() |  |
| 2 | B3 | Agente de Custódia | `seev.041.001.11` | Informa situação dos cancelamentos das instruções para exercício de eventos voluntários() |  |

![Figura 1 do PDF, página 48](<Catalogo-Central-Depositaria-v.1.11 - figura 48.png>)

<a id="p-49"></a>

> PDF: [49][pdf-49]

<a id="sec-50"></a>

## sese.023.001.09 - SecuritiesSettlementTransactionInstructionV09

<a id="sec-51"></a>

### Funcionalidade

A mensagem SecuritiesSettlementTransactionInstructionV09 é enviado pelo Agente de Custódia à B3 para solicitar transferência de ativos, ouro ou proventos.

<a id="sec-52"></a>

### Regras

<a id="sec-53"></a>

#### R1

- Preenchimento obrigatório, se o SecurityClassification indicar Moviemtação de provento (“5").

<a id="sec-54"></a>

#### R2

- Preenchimento obrigatório, se o SecurityClassification indicar Moviemtação de renda fixa (“4").

<a id="sec-55"></a>

#### R3

- Preenchimento obrigatório, se o SecurityClassification indicar Movimentação de instrumento (“6").

<a id="sec-56"></a>

#### R4

- Preenchimento com "0000" caso não haja troca de titularidade - processo Transferências - CAC.

<a id="sec-57"></a>

#### R5

- Atributo de preenchimento obrigatório para o processo de Transferências - CAC.

<a id="sec-58"></a>

### Estrutura da mensagem sese.023.001.09 - SecuritiesSettlementTransactionInstructionV09

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [49][pdf-49] | `1.0` |  | `TransactionIdentification` | `TxId` | `[1..1]` | `Max14Text` | `string`<br>`maxLength = 14`<br>`minLength = 1` | Unique transaction ID, known by the participant. | Identificação única da transação, conhecida pelo participante. |  |
| [49][pdf-49] | `2.0` |  | `SettlementTypeAndAdditionalParameters` | `SttlmTpAndAddtlParams` | `[1..1]` | `+` |  | Provides settlement type and identification information. | Fornece informações do tipo de liquidação e sua identificação. |  |
| [49][pdf-49] | `2.1` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies if the movement on a securities account results from a deliver or a receive instruction. This field is not used in the B3 and must be filled with default value = "RECE". | Especifica se a movimentação nos ativos é de depósito ou de retirada. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "RECE". |  |
| [49][pdf-49] | `2.2` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used in the B3 and must be filled with default value = "APMT". | Especifica como a transação será liquidada, por exemplo, contra-pagamento. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "APMT". |  |
| <a id="p-50"></a>[50][pdf-50] | `2.3` |  | `CommonIdentification` | `CmonId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transfer known by parties. | Identificação da transferência conhecida pelas partes. |  |
| [50][pdf-50] | `2.4` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification assigned by the account servicer to unambiguously identify a corporate action event. | Identificação atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. | `R1` |
| [50][pdf-50] | `3.0` |  | `TradeDetails` | `TradDtls` | `[1..1]` | `+` |  | Details of the trade. | Este bloco fornece detalhes do negócio. |  |
| [50][pdf-50] | `3.1` |  | `TradeDate` | `TradDt` | `[0..1]` | `ISODateTime` | `dateTime` | Provides the date and time of trade transaction. | Data em que o instrumento foi negociado. | `R2` |
| [50][pdf-50] | `3.2` |  | `DealPrice` | `DealPric` | `[0..1]` | `+` |  | Provides the price of the trade. | Informa o preço de aquisição do instrumento. | `R2` |
| [50][pdf-50] | `3.2.1` |  | `Value` | `Val` | `[1..1]` | `+` |  | Value of the price, for example, as a currency and value. | Valor do preço, por exemplo, como moeda e valor. |  |
| [50][pdf-50] | `3.2.1.1` |  | `Amount` | `Amt` | `[1..1]` | `ActiveOrHistoricCurrencyAnd13DecimalAmount` | `decimal`<br>`fractionDigits = 13`<br>`totalDigits = 18` | Price expressed as a currency and value. | Preço expresso em valor e moeda. |  |
| [50][pdf-50] | `3.3` |  | `SettlementDate` | `SttlmDt` | `[1..1]` | `+` |  | This bloc is not used by the B3. It should be filled with the default value = 1900-01-01. | Este bloco não é utilizado pela B3. O conteúdo a ser preenchido está definido no campo abaixo. com o valor 1900-01-01. |  |
| [50][pdf-50] | `3.3.1` |  | `Date` | `Dt` | `[1..1]` | `+` |  | This bloc is not used by the B3. It should be filled with the default value = 1900-01-01 | Este bloco não é utilizado pela B3. O conteúdo a ser preenchido está definido no campo abaixo. com o valor 1900-01-01. |  |
| [50][pdf-50] | `3.3.1.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [50][pdf-50] | `4.0` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Financial instrument Identification | Fornece detalhes da identificação do instrumento. |  |
| [50][pdf-50]<a id="p-51"></a>–[51][pdf-51] | `4.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [51][pdf-51] | `5.0` |  | `QuantityAndAccountDetails` | `QtyAndAcctDtls` | `[1..1]` | `+` |  | Details related to the account and quantity involved in the transaction. | Detalhes relacionados à conta e quantidade envolvidos na transação. |  |
| [51][pdf-51] | `5.1` |  | `SettlementQuantity` | `SttlmQty` | `[1..1]` | `+` |  | Total quantity of securities to be settled. | Quantidade total de instrumentos a liquidar. |  |
| [51][pdf-51] | `5.1.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [51][pdf-51] | `5.1.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [51][pdf-51] | `5.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | This block identifies the account of the destination custodian. | Este bloco identifica a conta do custodiante destino. |  |
| [51][pdf-51] | `5.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [51][pdf-51] | `5.3` |  | `SafekeepingPlace` | `SfkpgPlc` | `[1..1]` | `+` |  | This block identifies the destination custodian. | Este bloco identifica o custodiante destino. |  |
| [51][pdf-51] | `5.3.1` |  | `SafekeepingPlaceFormat` | `SfkpgPlcFrmt` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação do agente de custódia. |  |
| <a id="p-52"></a>[52][pdf-52] | `5.3.1.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Place of safekeeping expressed with a propriety identification scheme. | Identificação proprietária do custodiante. |  |
| [52][pdf-52] | `5.3.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante. Exemplo: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [52][pdf-52] | `5.3.1.1.2` |  | `Type` | `Tp` | `[1..1]` | `+` |  | Proprietary information, often a code, issued by the data source scheme issuer. | Informações proprietárias, muitas vezes um código, emitido pelo esquema emissor. |  |
| [52][pdf-52] | `5.3.1.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Proprietary information, often a code, issued by the data source scheme issuer. This field is not used by BM&amp;FBOVESPA. This field should be filled with default "ACST". | Informações proprietárias, muitas vezes um código, emitido pelo esquema emissor. Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "ACST". |  |
| [52][pdf-52] | `5.3.1.1.2.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [52][pdf-52] | `6.0` |  | `SettlementParameters` | `SttlmParams` | `[1..1]` | `+` |  | Parameters which explicitly state the conditions that must be fulfilled before a particular transaction of a financial instrument can be settled. These parameters are defined by the instructing party in compliance with settlement rules in the market the transaction will settle in. | Parâmetros que explicitamente indicam as condições que devem ser cumpridas antes que uma determinada transação de um instrumento financeiro possa ser resolvida. Esses parâmetros são definidos pela parte instruidora em conformidade com as regras de liquidação no mercado em que a transação será liquidada. |  |
| <a id="p-53"></a>[53][pdf-53] | `6.1` |  | `SecuritiesTransactionType` | `SctiesTxTp` | `[1..1]` | `+` |  | Identifies the type of securities transaction. | Identifica o tipo de transferência. |  |
| [53][pdf-53] | `6.1.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Securities transaction type expressed as a proprietary code. | Tipo de transação de valores mobiliários expresso como um código proprietário. |  |
| [53][pdf-53] | `6.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Proprietary information, transfer reason. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalSecurityTransactionTypeCode in the file ExternalCodeLists_BVMF.xls. | Identificação do motivo de transferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalSecurityTransactionTypeCode no arquivo ExternalCodeLists_BVMF.xls. | `R4` |
| [53][pdf-53] | `6.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [53][pdf-53] | `7.0` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[0..1]` | `+` |  | This block identify the Custodian identification e account identification. | Este bloco identifica o custodiante e conta origem. |  |
| [53][pdf-53] | `7.1` |  | `Party1` | `Pty1` | `[1..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Identificação do agente de custódia. |  |
| [53][pdf-53] | `7.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [53][pdf-53] | `7.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [53][pdf-53]<a id="p-54"></a>–[54][pdf-54] | `7.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [54][pdf-54] | `7.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [54][pdf-54] | `7.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [54][pdf-54] | `7.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [54][pdf-54] | `7.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [54][pdf-54] | `8.0` |  | `SupplementaryData` | `SplmtryDt` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [54][pdf-54] | `8.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [54][pdf-54] | `8.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [54][pdf-54] | `8.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="p-55"></a>

> PDF: [55][pdf-55]

<a id="sec-59"></a>

### SUPL.sese.023.001.09 - SecuritiesSettlementTransactionInstructionSDV09

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [55][pdf-55] | `1.0` |  | `FinancialInstrumentIdentificationExtension` | `FinInstrmIdXtnsn` | `[1..1]` | `+` |  | Financial instruments representing a sum of rights of the investor vis-a-vis the issuer. “Extention of "SecurityIdentification19" message block containing data elements which are not covered by original message with global/market values mapped to B3´s values”. | Extensão dos detalhes sobre a identificação do instrumento. |  |
| [55][pdf-55] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesStmtQry/AddtlQryParams/FinInstrmId | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesStmtQry/AddtlQryParams/FinInstrmId |  |
| [55][pdf-55] | `1.2` |  | `SecurityClassification` | `SctyClssfctn` | `[0..1]` | `ExternalSecurityClassificationCode` | `int` | Security Classification This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalSecurityClassificationCode in the file ExternalCodeLists_BVMF.xls. | Classificação do instrumento. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalSecurityClassificationCode no arquivo ExternalCodeLists_BVMF.xls. | `R5` |
| [55][pdf-55] | `1.3` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF3 | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 | `R3` |
| [55][pdf-55]<a id="p-56"></a>–[56][pdf-56] | `1.4` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [56][pdf-56] | `2.0` |  | `DeliveringInvestor` | `DlvrgInvstr` | `[0..1]` | `+` |  | Delivering Investor | Documento do investidor final cedente. |  |
| [56][pdf-56] | `2.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesStmtQry | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesStmtQry |  |
| [56][pdf-56] | `2.2` |  | `DocumentInvestorIdentification` | `DocInvstrId` | `[1..1]` | `+` |  | Identifies the investor by document. | Identificação do investidor pelo seu documento. |  |
| [56][pdf-56] | `2.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Document identification number. | Número do documento de identificação. |  |
| [56][pdf-56] | `2.2.2` |  | `ExtendedIdentificationType` | `XtndedIdTp` | `[1..1]` | `Extended350Code` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Specifies the nature of the identification. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalIdentificationTypeCode in the file ExternalCodeLists_BVMF.xls. | Especifica a natureza da identificação. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_BVMF.xls |  |
| [56][pdf-56] | `3.0` |  | `ReceivingInvestor` | `RcvgInvstr` | `[0..1]` | `+` |  | Receiving Investor. | Documento do investidor final cessionário. |  |
| [56][pdf-56] | `3.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesStmtQry | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesStmtQry |  |
| [56][pdf-56] | `3.2` |  | `DocumentInvestorIdentification` | `DocInvstrId` | `[1..1]` | `+` |  | Identifies the investor by document. | Identificação do investidor pelo seu documento. |  |
| [56][pdf-56] | `3.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Document identification number. | Número do documento de identificação. |  |
| [56][pdf-56]<a id="p-57"></a>–[57][pdf-57] | `3.2.2` |  | `ExtendedIdentificationType` | `XtndedIdTp` | `[1..1]` | `Extended350Code` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Specifies the nature of the identification. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalIdentificationTypeCode in the file ExternalCodeLists_BVMF.xls. | Especifica a natureza da identificação. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_BVMF.xls |  |
| [57][pdf-57] | `4.0` |  | `DeliveringSettlementPartiesInformation` | `DlvrgSttlmPtiesInf` | `[1..1]` | `+` |  | Provides the origin custody portfolio. | Fornece a carteira de custódia origem. |  |
| [57][pdf-57] | `4.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesSttlmTxInstr | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesSttlmTxInstr |  |
| [57][pdf-57] | `4.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [57][pdf-57] | `5.0` |  | `ReceivingSettlementPartiesInformation` | `RcvgSttlmPtiesInf` | `[1..1]` | `+` |  | Provides the destination custody portfolio. | Fornece a carteira de custódia destino. |  |
| [57][pdf-57] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesSttlmTxInstr | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesSttlmTxInstr |  |
| [57][pdf-57] | `5.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |

<a id="p-58"></a>

> PDF: [58][pdf-58]

<a id="sec-60"></a>

## sese.024.001.10 - SecuritiesSettlementTransactionStatusAdviceV10

<a id="sec-61"></a>

### Funcionalidade

A mensagem SecuritiesSettlementTransactionStatusAdviceV10 é enviado pela B3 ao Agente de Custódia para informar situação da solicitação de transferência. Para o envio desta resposta, a B3 respeitará o formato de envio da instrução, utilizando o formato mensagem ou arquivo de acordo com o formato recepcionado.

<a id="sec-62"></a>

### Regras

N/A.

<a id="sec-63"></a>

### Estrutura da mensagem sese.024.001.10 - SecuritiesSettlementTransactionStatusAdviceV10

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [58][pdf-58] | `1.0` |  | `TransactionIdentification` | `TxId` | `[1..1]` | `+` |  | Details about transaction identification. | Detalhamento da identificação da transação. |  |
| [58][pdf-58] | `1.1` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the account owner (or the instructing party managing the account). | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta) |  |
| [58][pdf-58] | `1.2` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction generated by the B3. | Identificação da transação gerada pela B3. |  |
| [58][pdf-58] | `1.3` |  | `CommonIdentification` | `CmonId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transfer known by parties. | Identificação da transferência conhecida pelas partes. |  |
| [58][pdf-58] | `2.0` |  | `ProcessingStatus` | `PrcgSts` | `[1..1]` | `+` |  | Provides details on the processing status of the transaction. | Fornece detalhes sobre o status de processamento da transação. |  |
| [58][pdf-58] | `2.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Status that cannot be reported using one of the available standard status. | Identificação proprietária do status da transação. |  |
| [58][pdf-58] | `2.1.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary identification of the status related to an instruction. | Identificação do status relacionado a uma instrução. |  |
| [58][pdf-58]<a id="p-59"></a>–[59][pdf-59] | `2.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Provides a proprietary status of each processing requested. This field requires an external code list. These codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external file is ExternalBalanceTransferStatusCode in the file ExternalCodeLists_BVMF.xls. | Identificação proprietária da situação de cada processamento solicitado na mensagem. Este campo requer uma lista de códigos externos. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalBalanceTransferStatusCode localizado no arquivo ExternalCodeLists_BVMF.xls. |  |
| [59][pdf-59] | `2.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [59][pdf-59] | `2.1.2` |  | `ProprietaryReason` | `PrtryRsn` | `[0..*]` | `+` |  | Identification of the error (s). | Identificação do(s) erro(s). |  |
| [59][pdf-59] | `2.1.2.1` |  | `AdditionalReasonInformation` | `AddtlRsnInf` | `[0..1]` | `Max210Text` | `string`<br>`maxLength = 210`<br>`minLength = 1` | Provides additional information about the processed instruction. | Fornece informações adicionais sobre a instrução processada. |  |
| [59][pdf-59] | `3.0` |  | `SupplementaryData` | `SplmtryData` | `[0..*]` | `+` |  | Additional information that can´t be captured in the structured fields and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões BM&amp;FBOVESPA. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [59][pdf-59] | `3.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [59][pdf-59] | `3.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [59][pdf-59] | `3.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="p-60"></a>

> PDF: [60][pdf-60]

<a id="sec-64"></a>

## sese.025.001.09 - SecuritiesSettlementTransactionConfirmationV09

<a id="sec-65"></a>

### Funcionalidade

A mensagem SecuritiesSettlementTransactionConfirmationV09 é enviado pela B3 ao Agente de Custódia para informar transferência efetivada.

<a id="sec-66"></a>

### Regras

N/A.

<a id="sec-67"></a>

### Estrutura da mensagem sese.025.001.09 - SecuritiesSettlementTransactionConfirmationV09

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [60][pdf-60] | `1.0` |  | `TransactionIdentificationDetails` | `TxIdDtls` | `[1..1]` | `+` |  | Provides transaction type and identification information. | Fornece tipo de transação e informações de identificação. |  |
| [60][pdf-60] | `1.1` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the account owner (or the instructing party managing the account). | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta) |  |
| [60][pdf-60] | `1.2` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Movement number generated by B3. | Número do movimento gerado pela B3. |  |
| [60][pdf-60] | `1.3` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies if the movement on a securities account results from a deliver or a receive instruction. This field is not used in the B3 and must be filled with default value = "RECE". | Especifica se a movimentação nos ativos é de depósito ou de retirada. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "RECE". |  |
| [60][pdf-60] | `1.4` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used in the B3 and must be filled with default value = "APMT". | Específica como a transação será liquidada, por exemplo, contra-pagamento. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "APMT". |  |
| [60][pdf-60] | `1.5` |  | `CommonIdentification` | `CmonId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transfer known by parties. | Identificação da transferência conhecida pelas partes. |  |
| <a id="p-61"></a>[61][pdf-61] | `2.0` |  | `TradeDetails` | `TradDtls` | `[1..1]` | `+` |  | Details of the trade. | Este bloco fornece detalhes do negócio. |  |
| [61][pdf-61] | `2.1` |  | `EffectiveSettlementDate` | `FctvSttlmDt` | `[1..1]` | `+` |  | Effective date of the transfer. | Data da efetivação da transferência. |  |
| [61][pdf-61] | `2.1.1` |  | `Date` | `Dt` | `[1..1]` | `+` |  | Date in ISO format. | Data no formato ISO. |  |
| [61][pdf-61] | `2.1.1.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [61][pdf-61] | `3.0` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Financial instrument representing a sum of rights of the investor vis-a-vis the issuer. | Fornece detalhes da identificação do instrumento. |  |
| [61][pdf-61] | `3.1` |  | `ISIN` | `ISIN` | `[0..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| <a id="p-62"></a>[62][pdf-62] | `4.0` |  | `QuantityAndAccountDetails` | `QtyAndAcctDtls` | `[1..1]` | `+` |  | Details related to the account and quantity involved in the transaction. | Detalhes relacionados à conta e quantidade envolvidos na transação. |  |
| [62][pdf-62] | `4.1` |  | `SettledQuantity` | `SttldQty` | `[1..1]` | `+` |  | Quantity of financial instrument effectively settled. | Quantidade liquidada. |  |
| [62][pdf-62] | `4.1.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [62][pdf-62] | `4.1.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [62][pdf-62] | `4.2` |  | `RemainingToBeSettledQuantity` | `RmngToBeSttldQty` | `[0..1]` | `+` |  | Quantity of financial instrument remaining to be settled. | Quantidade remanescente após liquidação. |  |
| [62][pdf-62] | `4.2.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [62][pdf-62] | `4.3` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account to or from which a securities entry is made. | Conta para ou a partir da qual é feita uma entrada de valores mobiliários. |  |
| [62][pdf-62] | `4.3.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [62][pdf-62] | `5.0` |  | `SettlementParameters` | `SttlmParams` | `[1..1]` | `+` |  | Parameters which explicitly state the conditions that must be fulfilled before a particular transaction of a financial instrument can be settled. These parameters are defined by the instructing party in compliance with settlement rules in the market the transaction will settle in. | Parâmetros que explicitamente indicam as condições que devem ser cumpridas antes que uma determinada transação de um instrumento financeiro possa ser resolvida. Esses parâmetros são definidos pela parte instruidora em conformidade com as regras de liquidação no mercado em que a transação será liquidada. |  |
| [62][pdf-62] | `5.1` |  | `SecuritiesTransactionType` | `SctiesTxTp` | `[1..1]` | `+` |  | Identifies transfer reason. | Identifica o motivo de transferência. |  |
| [62][pdf-62] | `5.1.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Securities transaction type expressed as a proprietary code. | Tipo de transação de valores mobiliários expresso como um código proprietário. |  |
| [62][pdf-62]<a id="p-63"></a>–[63][pdf-63] | `5.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Proprietary information, transfer reason. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalSecurityTransactionTypeCode in the file ExternalCodeLists_BVMF.xls. | Identificação do motivo de transferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalSecurityTransactionTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [63][pdf-63] | `5.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [63][pdf-63] | `6.0` |  | `SupplementaryData` | `SplmtryData` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem necessário (PlaceAndName). Usados para incorporar as extensões BM&amp;FBOVESPA. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [63][pdf-63] | `6.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [63][pdf-63] | `6.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [63][pdf-63] | `6.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |
| [63][pdf-63] |  |  |  |  |  |  |  |  |  |  |

<a id="p-64"></a>

> PDF: [64][pdf-64]

<a id="sec-68"></a>

## sese.037.001.06 - PortfolioTransferNotificationV06

<a id="sec-69"></a>

### Funcionalidade

A mensagem PortfolioTransferNotificationV06é enviado pela B3 ao Agente de Custódia para informar pendência de aprovação de transferência.

<a id="sec-70"></a>

### Regras

<a id="sec-71"></a>

#### R1

Obrigatório para ativos com controle de saldo analítico (ex. renda fixa).

<a id="sec-72"></a>

#### R2

Bloco de preenchimento obrigatório para o processo de Transferências - CAC.

<a id="sec-73"></a>

#### R3

Atributo de preenchimento obrigatório para o processo STVM - iMercado.

<a id="sec-74"></a>

#### R4

Atributo de preenchimento obrigatório para o processo de Transferências - CAC.

<a id="sec-75"></a>

#### R5

Preenchimento obrigatório, se o SecurityClassification indicar Movimentação de provento (“5").

<a id="sec-76"></a>

#### R6

Preenchimento obrigatório com o código de negociação (CódigoIF) para o processo STVM - OTC. Exemplo: CDB1210ZP90.

<a id="sec-77"></a>

#### R7

O preenchimento deste atributo, requer uma lista de código externo se o processo for STVM – OTC. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalSubAccountTypeCode no arquivo ExternalCodeLists_iMERCADO.xls.

<a id="sec-78"></a>

#### R8

Bloco de preenchimento obrigatório, se o item 4.6.1.1.1 - Identification (Status da Transferência) for "0006" – Reject, informando no item 4.6.1.2.1.1 - Identification pelo menos 1 motivo da rejeição.

<a id="sec-79"></a>

#### R9

Preenchimento obrigatório, se o item 4.6.1.1.1 - Identification (Motivo da Rejeição) for igual a "0005" - Outros.

<a id="sec-80"></a>

#### R10

Bloco de preenchimento obrigatório para o processo STVM quando a solicitação de transferência advir do site B3.

<a id="sec-81"></a>

#### R11

Para as transferências originadas do site B3, processo STVM, seguir a formatação padronizada e de preenchimento obrigatório. Exemplo:

**commonID = AAAAMMDDhhmmssxxxyyy-CCCCCCCCC-tsss**

- AAAA = ano

- MM = Mês

- DD = Dia

<a id="p-65"></a>

> PDF: [65][pdf-65]

- hh = hora

- mm = minuto

- ss = segundo

- xxx = milisegundo

- yyy = número aleatório de 3 dígitos para diferenciar protocolos q forem feitos no mesmo milisegundo

- CCCCCCCCC = número da conta do investidor no cust. origem com 9 dígitos

- t= Identifica se trata de um provento ou ativo (1=Ativo, 2=Provento)

- sss = sequencial de 3 dígitos referente ao número do ativo/provento dentro do protocolo

<a id="sec-82"></a>

### Estrutura da mensagem sese.037.001.06 - PortfolioTransferNotificationV06

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [65][pdf-65] | `1.0` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Page number of the message (within a statement) and continuation indicator to indicate that the statement is to continue or that the message is the last page of the statement. | Número da página da mensagem (dentro de uma instrução) e indicador de continuação, informando se é a última página ou se existem mais. |  |
| [65][pdf-65] | `1.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [65][pdf-65] | `1.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [65][pdf-65] | `2.0` |  | `StatementGeneralDetails` | `StmtGnlDtls` | `[1..1]` | `+` |  | Provides general information on the notification. | Dados gerais da notificação. |  |
| [65][pdf-65] | `2.1` |  | `StatementDateTime` | `StmtDtTm` | `[1..1]` | `+` |  | Date and time of the statement. | Data e hora da notificação. |  |
| [65][pdf-65] | `2.1.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [65][pdf-65] | `2.2` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | This field is not used by B3. This field should be filled with default "true". | Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "true". |  |
| [65][pdf-65]<a id="p-66"></a>–[66][pdf-66] | `2.3` |  | `StatementIdentification` | `StmtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Provide the identification of the Authentication Token. | Fornece a identificação do Autentication Token. | `R10` |
| [66][pdf-66] | `3.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [66][pdf-66] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by the B3 and should be filled with the default value "NON REF". | Este campo não é usado pelo B3 e deve ser preenchido com o valor padrão ”NON REF”. |  |
| [66][pdf-66] | `4.0` |  | `TransferNotificationDetails` | `TrfNtfctnDtls` | `[1..1]` | `+` |  | Details of the transfer. | Detalhes da transferência. |  |
| [66][pdf-66] | `4.1` |  | `NotificationSenderTransactionIdentification` | `NtfctnSndrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the issuer of the notification. | Identificação inequívoca da transação conforme conhecida pelo emissor da notificação. |  |
| [66][pdf-66] | `4.2` |  | `NotificationReceiverTransactionIdentification` | `NtfctnRcvrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the notification receiver. | Identificação inequívoca da transação conforme conhecida pelo receptor da notificação. |  |
| [66][pdf-66] | `4.3` |  | `CommonIdentification` | `CmonId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transfer known to the parties. | Identificação da transferência conhecida pelas partes. | `R11` |
| [66][pdf-66] | `4.4` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies if the movement on a securities account results from a deliver or a receive instruction. | Indica se a transferência de instrumentos se refere a um depósito (RECE) ou retirada (DELI) |  |
| [66][pdf-66] | `4.5` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used by B3. This field should be filled with default "FREE". | Especifica como a transação será liquidada, por exemplo, após o pagamento. Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "FREE". |  |
| [66][pdf-66] | `4.6` |  | `Status` | `Sts` | `[0..1]` | `+` |  | Status of the transfer. | Situação da transferência. |  |
| [66][pdf-66] | `4.6.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Status that cannot be reported using one of the available standard status. | Status que não pode ser relatado usando um dos status padrão disponíveis. |  |
| [66][pdf-66] | `4.6.1.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary identification of the status related to an instruction. | Identificação do status relacionado a uma instrução. |  |
| <a id="p-67"></a>[67][pdf-67] | `4.6.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Status of the transfer request. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalPortfolioTransferStatusCode in the file ExternalCodeLists_BVMF.xls | Status da solicitação de transferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalPortfolioTransferStatusCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [67][pdf-67] | `4.6.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_BVMF.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [67][pdf-67] | `4.6.1.2` |  | `ProprietaryReason` | `PrtryRsn` | `[0..*]` | `+` |  | Proprietary identification of the reason related to a proprietary status. | Identificação proprietária da razão relacionada a um status de propriedade. | `R8` |
| [67][pdf-67] | `4.6.1.2.1` |  | `Reason` | `Rsn` | `[0..1]` | `+` |  | Proprietary identification of the reason related to a status. | Identificação da razão relacionada a um status. |  |
| [67][pdf-67] | `4.6.1.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Reasons for Rejection. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalReasonRejectionCode in the file ExternalCodeLists_BVMF.xls | Motivos da Rejeição. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalReasonRejectionCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| <a id="p-68"></a>[68][pdf-68] | `4.6.1.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_BVMF.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [68][pdf-68] | `4.6.1.2.2` |  | `AdditionalReasonInformation` | `AddtlRsnInf` | `[0..1]` | `Max210Text` | `string`<br>`maxLength = 210`<br>`minLength = 1` | Provides additional information about the processed instruction. | Fornece informações adicionais sobre a instrução processada. | `R9` |
| [68][pdf-68] | `4.7` |  | `TradeDate` | `TradDt` | `[0..1]` | `+` |  | Specifies the date/time on which the trade was executed. | Especifica a data / hora em que a negociação foi executada. | `R1, R2` |
| [68][pdf-68] | `4.7.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [68][pdf-68] | `4.8` |  | `SettlementDate` | `SttlmDt` | `[1..1]` | `+` |  | Date and time at which the securities are to be delivered or received. | Data e hora em que os valores mobiliários devem ser entregues ou recebidos. |  |
| [68][pdf-68] | `4.8.1` |  | `Date` | `Dt` | `[1..1]` | `+` |  | This bloc is not used by the B3. It should be filled with the default value = 1900-01-01 | Este bloco não é utilizado pela B3. O conteúdo a ser preenchido está definido no campo abaixo. com o valor 1900-01-01. |  |
| [68][pdf-68] | `4.8.1.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [68][pdf-68] | `4.9` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Identification of the security | Fornece a identificação do instrumento. |  |
| [68][pdf-68]<a id="p-69"></a>–[69][pdf-69] | `4.9.1` |  | `ISIN` | `ISIN` | `[0..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle | `R4` |
| [69][pdf-69] | `4.10` |  | `QuantityDetails` | `QtyDtls` | `[1..1]` | `+` |  | Details about the financial instrument quantity involved in the transfer. | Detalhes sobre a quantidade de instrumento financeiro envolvida na transferência. |  |
| [69][pdf-69] | `4.10.1` |  | `SettlementQuantity` | `SttlmQty` | `[1..1]` | `+` |  | Total quantity of securities to be transferred. | Quantidade total de títulos a serem transferida. |  |
| [69][pdf-69] | `4.10.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [69][pdf-69] | `4.11` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[1..1]` | `+` |  | This block identify the Custodian identification e account identification. | Este bloco identifica o custodiante e conta origem. |  |
| [69][pdf-69] | `4.11.1` |  | `Party1` | `Pty1` | `[1..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Parte que, em uma cadeia de liquidação, interage com o depositário. |  |
| [69][pdf-69] | `4.11.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| <a id="p-70"></a>[70][pdf-70] | `4.11.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [70][pdf-70] | `4.11.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [70][pdf-70] | `4.11.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_BVMF.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [70][pdf-70]<a id="p-71"></a>–[71][pdf-71] | `4.11.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Type of identification document. This field requires an external code list. These codes and values were made in external spreadsheets to allow flexible maintenance in accordance with B3's update requirements. In this case the external is ExternalIdentificationTypeCode in the ExternalCodeLists_BVMF.xls. file. | Tipo do documento de identificação. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [71][pdf-71] | `4.11.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [71][pdf-71] | `4.11.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [71][pdf-71] | `4.12` |  | `ReceivingSettlementParties` | `RcvgSttlmPties` | `[1..1]` | `+` |  | This block identifies the Custodian identification e account destination. | Este bloco identifica o custodiante e conta destino. |  |
| [71][pdf-71] | `4.12.1` |  | `Party1` | `Pty1` | `[1..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Parte que, em uma cadeia de liquidação, interage com o depositário. |  |
| [71][pdf-71] | `4.12.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [71][pdf-71] | `4.12.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [71][pdf-71]<a id="p-72"></a>–[72][pdf-72] | `4.12.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [72][pdf-72] | `4.12.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_BVMF.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [72][pdf-72] | `4.12.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE IMERCADO. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIdentificationTypeCode in the file ExternalCodeLists_BVMF.xls. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE IMERCADO. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [72][pdf-72] | `4.12.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account identification. | Identificação da conta. |  |
| [72][pdf-72] | `4.12.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [72][pdf-72] | `4.13` |  | `OtherBusinessParties` | `OthrBizPties` | `[0..1]` | `+` |  | Other business parties relevant to the transaction | Outras partes comerciais relevantes para a transação. |  |
| [72][pdf-72] | `4.13.1` |  | `Investor` | `Invstr` | `[1..1]` | `+` |  | Party, either an individual or organisation, whose assets are being invested. | Parte, um indivíduo ou organização, cujos ativos estão sendo investidos. |  |
| [72][pdf-72] | `4.13.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única de um participante. |  |
| <a id="p-73"></a>[73][pdf-73] | `4.13.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um esquema de identificação proprietário. |  |
| [73][pdf-73] | `4.13.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. Eg.: CNPJ Number. | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Ex.: Número do CNPJ. |  |
| [73][pdf-73] | `4.13.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g iMercado. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIssuerCode in the file ExternalCodeLists_BVMF.xls | Entidade que emitiu a identificação.Ex: iMercado. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIssuerCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [73][pdf-73] | `4.13.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE IMERCADO. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements. In this case the external is ExternalIdentificationTypeCode in the file ExternalCodeLists_BVMF.xls. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE IMERCADO. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações. Neste caso o externo é ExternalIdentificationTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [73][pdf-73] | `4.14` |  | `SupplementaryData` | `SplmtryData` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| <a id="p-74"></a>[74][pdf-74] | `4.14.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [74][pdf-74] | `4.14.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [74][pdf-74] | `4.14.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-83"></a>

### Estrutura da mensagem SUPL.sese.037.001.06 - PortfolioTransferNotificationV06SD

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [74][pdf-74] | `1.0` |  | `FinancialInstrumentIdentificationExtension` | `FinInstrmIdXtnsn` | `[1..1]` | `+` |  | Details about the identification of the instrument. Extension of the “SecurityIdentification19” message block containing elements that are not covered by the original message with global / market values mapped to B3 values. | Detalhes sobre a identificação do instrumento. Extensão do bloco de mensagem “SecurityIdentification19” contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [74][pdf-74] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls |  |
| [74][pdf-74]<a id="p-75"></a>–[75][pdf-75] | `1.2` |  | `SecurityClassification` | `SctyClssfctn` | `[0..1]` | `ExternalSecurityClassificationCode` | `int` | Security Classification This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalSecurityClassificationCode in the file ExternalCodeLists_BVMF.xls. | Classificação do instrumento. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalSecurityClassificationCode no arquivo ExternalCodeLists_BVMF.xls. | `R3, R4` |
| [75][pdf-75] | `1.3` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF3 | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 | `R3, R6` |
| [75][pdf-75] | `1.4` |  | `DistributionIdentification` | `DstrbtnId` | `[0..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. | `R3, R4` |
| [75][pdf-75] | `2.0` |  | `TransferNotificationDetailsExtension` | `TrfNtfctnDtlsXtnsn` | `[1..1]` | `+` |  | Details about the transfer notification. Message block extension "SecuritiesTradeDetails111" containing elements that are not covered by the original message with global / market values mapped to B3 values. | Detalhes sobre a notificação de transferência. Extensão do bloco de mensagem "SecuritiesTradeDetails111" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [75][pdf-75]<a id="p-76"></a>–[76][pdf-76] | `2.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls |  |
| [76][pdf-76] | `2.2` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Movement number generated by B3. | Número do movimento gerado pela B3. | `R4` |
| [76][pdf-76] | `2.3` |  | `TransferReasons` | `TrfRsns` | `[0..1]` | `ExternalTransferReasonsCode` | `int` | Reasons for the Transfer. This field requires an external code list. These codes and values were made in external spreadsheets to allow flexible maintenance in accordance with B3's update requirements. In this case, the external is ExternalTransferReasonsCode in the ExternalCodeLists_BVMF.xls file. | Motivos da Tranferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalTransferReasonsCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [76][pdf-76] | `2.4` |  | `UnitPrice` | `UnitPric` | `[0..1]` | `RestrictedBVMF3ActiveOrHistoricCurrencyAnd8DecimalAmount` | `decimal`<br>`totalDigits = 24`<br>`fractionDigits = 8` | Trade price converted to unit price. | Preço de negócio convertido em preço unitário. | `R1` |
| [76][pdf-76] | `2.5` |  | `EarningValue` | `ErngVal` | `[0..1]` | `RestrictedBVMF3ActiveOrHistoricCurrencyAnd2DecimalAmount` | `decimal`<br>`fractionDigits = 2`<br>`totalDigits = 18` | Amounts distributed by a certain publicly traded company to its shareholders. | Valores distribuídos por determinada empresa de capital aberto para seus acionistas. | `R5` |
| [76][pdf-76] | `2.6` |  | `DealPrice` | `DealPric` | `[0..1]` | `RestrictedBVMF2ActiveOrHistoricCurrencyAnd4DecimalAmount` | `decimal`<br>`fractionDigits = 4`<br>`totalDigits = 19` | Amount of money for which goods or services are offered, sold, or bought. | Quantidade em dinheiro (preço) negociada do instrumento (comprado ou vendido). | `R4` |
| [76][pdf-76] | `2.7` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification assigned by the account servicer to unambiguously identify a corporate action event. | Identificação atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. | `R5` |
| [76][pdf-76]<a id="p-77"></a>–[77][pdf-77] | `3.0` |  | `DeliveringSettlementPartiesExtension` | `DlvrgSttlmPtiesXtnsn` | `[1..1]` | `+` |  | Provides the custody subaccount. Message block extension "PartyIdentificationAndAccount168" containing elements that are not covered by the original message with global / market values mapped to B3 values. | Fornece a carteira de custódia. Extensão do bloco de mensagem "PartyIdentificationAndAccount168" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [77][pdf-77] | `3.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls |  |
| [77][pdf-77] | `3.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [77][pdf-77] | `4.0` |  | `ReceivingSettlementPartiesExtension` | `RcvgSttlmPtiesXtnsn` | `[1..1]` | `+` |  | Provides the custody subaccount. Message block extension "PartyIdentificationAndAccount168" containing elements that are not covered by the original message with global / market values mapped to B3 values. | Fornece a carteira de custódia. Extensão do bloco de mensagem "PartyIdentificationAndAccount168" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. |  |
| [77][pdf-77] | `4.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls |  |
| [77][pdf-77] | `4.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [77][pdf-77] | `5.0` |  | `OtherBusinessPartiesExtension` | `OthrBizPtiesXtnsn` | `[0..1]` | `+` |  | Additional investor information. Message block extension "PartyIdentification134Choice" containing elements that are not covered by the original message with global / market values mapped to B3 values. | Informações adicionais do investidor. Extensão do bloco de mensagem "PartyIdentification134Choice" contendo elementos que não são cobertos pela mensagem original com valores globais/de mercado mapeados para os valores da B3. | `R2` |
| [77][pdf-77]<a id="p-78"></a>–[78][pdf-78] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/PrtflTrfNtfctnV06/TrfNtfctnDtls |  |
| [78][pdf-78] | `5.2` |  | `Name` | `Nm` | `[1..1]` | `RestrictedFINXMax140Text` | `string`<br>`maxLength = 140`<br>`minLength = 1`<br>`pattern = [0-9a-zA-Z/\-\?:\(\)\.,'\+ ]{1,140}` | Name by which a party is known and which is usually used to identify that party. | Nome pelo qual uma parte é conhecida e que geralmente é usada para identificar essa parte. |  |

<a id="p-79"></a>

> PDF: [79][pdf-79]

<a id="sec-84"></a>

## bvmf.800.02 – PortfolioTransferApprove

<a id="sec-85"></a>

### Funcionalidade

A mensagem PortfolioTransferApprove é enviado pelo Agente de Custódia à B3 para aprovar a solicitação de transferência.

<a id="sec-86"></a>

### Regras

N/A.

<a id="sec-87"></a>

### Estrutura da mensagem bvmf.800.02 - PortfolioTransferApprove

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [79][pdf-79] | `1.0` |  | `TransferNotificationDetails` | `TrfNtfctnDtls` | `[1..1]` | `+` |  | Details of transfer. | Detalhes da transferência. |  |
| [79][pdf-79] | `1.1` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Movement number generated by B3. | Número do movimento gerado pela B3. |  |
| [79][pdf-79] | `2.0` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[1..1]` | `+` |  | Identifies the chain of delivering settlement parties. | Indica a origem da transferência. |  |
| [79][pdf-79] | `2.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Informações proprietárias, muitas vezes um código, emitido pelo esquema emissor. |  |
| [79][pdf-79]<a id="p-80"></a>–[80][pdf-80] | `2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [80][pdf-80] | `2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [80][pdf-80] | `2.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [80][pdf-80] | `3.0` |  | `MovementApprovalInformation` | `MvmntApprvlInf` | `[1..1]` | `+` |  | Movement Approval Information. | Informação da Aprovação do Movimento. |  |
| [80][pdf-80] | `3.1` |  | `MovementApprovalIndicator` | `MvmntApprvlInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Movement Approva lIndicator. | Indica se a transferência foi aprovada. |  |

<a id="p-81"></a>

> PDF: [81][pdf-81]

<a id="sec-88"></a>

## BVBG.129.01 – CSDSecuritiesMovementReport ou semt.017.001.11 - SecuritiesTransactionPostingReportV11

<a id="sec-89"></a>

### Funcionalidade

O arquivo CSDSecutiriesMovementReport ou a mensagem SecuritiesTransactionPostingReportV11 é enviado(a) pela B3 ao Agente de Custódia para informar movimentação de ativos.

<a id="sec-90"></a>

### Regras

<a id="sec-91"></a>

#### R1

Este campo somente será preenchido nos fluxos de comunicação de movimentos assíncronos, comunicados por meio dos Arquivos BVBG.129 e BVBG.130.

<a id="sec-92"></a>

#### R2

Campo preenchimento obrigatório, se ComplementaryInformationType = "1 - Saldo Analítico".

<a id="sec-93"></a>

#### R3

Bloco de preenchimento obrigatório, se ComplementaryInformationType = "2 - Liquidação".

<a id="sec-94"></a>

### Estrutura da mensagem semt.017.001.11 - SecuritiesTransactionPostingReportV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [81][pdf-81] | `1.0` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Provides pagination information. | Fornece informações sobre a paginação. |  |
| [81][pdf-81] | `1.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [81][pdf-81] | `1.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [81][pdf-81] | `2.0` |  | `StatementGeneralDetails` | `StmtGnlDtls` | `[1..1]` | `+` |  | Provides general information to the report. | Fornece informações gerais para o relatório. |  |
| [81][pdf-81] | `2.1` |  | `QueryReference` | `QryRef` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Sequential Number used to identify and control the batches of movements communicated to the participant. | Número Sequencial utilizado para a identificação e controle dos lotes de movimentos comunicados ao participante. | `R1` |
| [81][pdf-81]<a id="p-82"></a>–[82][pdf-82] | `2.2` |  | `StatementIdentification` | `StmtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference common to all pages of a statement. | Número de controle B3. |  |
| [82][pdf-82] | `2.3` |  | `StatementPeriod` | `StmtPrd` | `[1..1]` | `+` |  | Period for the statement. | Período do movimento. |  |
| [82][pdf-82] | `2.3.1` |  | `FromDateToDate` | `FrDtToDt` | `[1..1]` | `+` |  | Time span defined by a start date and time, and an end date and time. | Período definido por uma data e hora de início e uma data e hora de término. |  |
| [82][pdf-82] | `2.3.1.1` |  | `FromDate` | `FrDt` | `[1..1]` | `ISODate` | `date` | Date at which the range starts. | Data início do movimento. |  |
| [82][pdf-82] | `2.3.1.2` |  | `ToDate` | `ToDt` | `[1..1]` | `ISODate` | `date` | Date at which the range ends. | Data fim do movimento. |  |
| [82][pdf-82] | `2.4` |  | `StatementBasis` | `StmtBsis` | `[1..1]` | `+` |  | Type of balance on which the statement is prepared. | Tipo de saldo sobre o qual o extrato é preparado. |  |
| [82][pdf-82] | `2.4.1` |  | `Code` | `Cd` | `[1..1]` | `StatementBasis2Code` | `string` | This field is not used by BM&amp;FBOVESPA. This field should be filled with default "TRAD". | Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "TRAD". |  |
| [82][pdf-82] | `2.5` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. This field is not used by B3. This field should be filled with default "true". | Indica se existe atualização de atividade ou de informação no documento. Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "true". |  |
| [82][pdf-82] | `2.6` |  | `SubAccountIndicator` | `SubAcctInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether the report displays holdings at the custodian account level. This field is not used by B3 and must be filled in with the default value "true". | Indica se o relatório exibe participações a nível de conta custodiante.Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "true". |  |
| [82][pdf-82] | `3.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account to or from which a securities entry is made. | Conta de ou para a qual é feito um lançamento de títulos. |  |
| [82][pdf-82] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by the B3 and should be filled with the default value "NON REF". | Este campo não é usado pelo B3 e deve ser preenchido com o valor padrão ”NON REF”. |  |
| [82][pdf-82] | `4.0` |  | `SubAccountDetails` | `SubAcctDtls` | `[1..*]` | `+` |  | Details at sub-account level. | Detalhes no nível da subconta. |  |
| <a id="p-83"></a>[83][pdf-83] | `4.1` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | This block identifies the origin participant. | Este bloco identifica o participante final. |  |
| [83][pdf-83] | `4.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [83][pdf-83] | `4.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [83][pdf-83] | `4.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [83][pdf-83] | `4.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [83][pdf-83]<a id="p-84"></a>–[84][pdf-84] | `4.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [84][pdf-84] | `4.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Provides safekeeping account identification. | Fornece dados de identificação da conta de custódia final. |  |
| [84][pdf-84] | `4.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| [84][pdf-84] | `4.3` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. This field is not used by B3. This field should be filled with default "true". | Indica se há alguma atividade no relatório, ou há apenas atualização de informações reportadas. Este campo não é utilizado pela B3. Este campo deve ser preenchido com padrão "true". |  |
| [84][pdf-84] | `4.4` |  | `FinancialInstrumentDetails` | `FinInstrmDtls` | `[1..*]` | `+` |  | Provides details about financial instrument. | Fornece detalhes do instrumento financeiro. |  |
| [84][pdf-84] | `4.4.1` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Provides financial instrument identification. | Informações de identificação de instrumentos financeiros. |  |
| [84][pdf-84]<a id="p-85"></a>–[85][pdf-85] | `4.4.1.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2- character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [85][pdf-85] | `4.4.2` |  | `Transaction` | `Tx` | `[1..*]` | `+` |  | Provides information about transaction. | Fornece informação sobre a transação. |  |
| [85][pdf-85] | `4.4.2.1` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Complementary sequential number assigned to control the generated movements. | Número sequencial complementar atribuído para controle dos movimentos gerados. |  |
| [85][pdf-85] | `4.4.2.2` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Movement number generated by B3. | Número do movimento gerado pela B3. |  |
| <a id="p-86"></a>[86][pdf-86] | `4.4.2.3` |  | `ProcessorTransactionIdentification` | `PrcrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Provides identification of the deposit movement. | Fornece a identificação do movimento de depósito. |  |
| [86][pdf-86] | `4.4.2.4` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification assigned by the account servicer to unambiguously identify a corporate action event. | Identificação atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. |  |
| [86][pdf-86] | `4.4.2.5` |  | `TransactionDetails` | `TxDtls` | `[0..1]` | `+` |  | Identifies the details of the transaction. | Identifica os detalhes da transação. |  |
| [86][pdf-86] | `4.4.2.5.1` |  | `TransactionActivity` | `TxActvty` | `[1..1]` | `+` |  | This block provides the movement type. | Este bloco fornece o tipo do movimento. |  |
| [86][pdf-86] | `4.4.2.5.1.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Transaction type expressed as a proprietary code. | Tipo de transação expresso como um código proprietário. |  |
| [86][pdf-86] | `4.4.2.5.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Provides information about the type of collateral movement. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external is ExternalMovementCollateralTypeCode in the file ExternalCodeLists_BVMF.xls . | Fornece informações sobre o tipo de movimentação de garantia. Este campo requer uma lista de código externo. Esses códigos e os valores foram criados em uma planilha externa para permitir uma manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalMovementCollateralTypeCode no arquivo ExternalCodeLists_BVMF.xls . |  |
| [86][pdf-86] | `4.4.2.5.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [86][pdf-86] | `4.4.2.5.2` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies if the movement on a securities account results from a deliver or a receive instruction. | Especifica se o movimento em uma conta de títulos resulta de uma instrução de entrega ou recebimento. |  |
| <a id="p-87"></a>[87][pdf-87] | `4.4.2.5.3` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used in the B3 and must be filled with default value = "APMT". | Especifica como a transação será liquidada, por exemplo, contra-pagamento. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "APMT". |  |
| [87][pdf-87] | `4.4.2.5.4` |  | `PostingQuantity` | `PstngQty` | `[1..1]` | `+` |  | Total quantity of the movement. | Quantidade total do movimento. |  |
| [87][pdf-87] | `4.4.2.5.4.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [87][pdf-87] | `4.4.2.5.4.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [87][pdf-87] | `4.4.2.5.5` |  | `PostingAmount` | `PstngAmt` | `[0..1]` | `+` |  | Gross value of the event in cash that was moved. | Valor bruto do evento em dinheiro que foi movimentado. |  |
| [87][pdf-87] | `4.4.2.5.5.1` |  | `Amount` | `Amt` | `[1..1]` | `ActiveOrHistoricCurrencyAndAmount` | `decimal`<br>`fractionDigits = 5`<br>`minInclusive = 0`<br>`totalDigits = 18` | Amount of money in the cash entry. | Quantidade de dinheiro na entrada de caixa. |  |
| [87][pdf-87] | `4.4.2.5.5.2` |  | `CreditDebit` | `CdtDbt` | `[1..1]` | `CreditDebitCode` | `string` | Indicates whether an entry is a credit or a debit. | Indica se uma entrada é um crédito ou um débito. |  |
| [87][pdf-87] | `4.4.2.5.6` |  | `EffectiveSettlementDate` | `FctvSttlmDt` | `[1..1]` | `+` |  | Effective date of the movement | Data da efetivação do movimento. |  |
| [87][pdf-87] | `4.4.2.5.6.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [87][pdf-87] | `4.4.2.5.7` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of delivering settlement parties. | Identifica a cadeia de entrega das partes de liquidação. |  |
| [87][pdf-87] | `4.4.2.5.7.1` |  | `Party1` | `Pty1` | `[0..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Participante Origem. |  |
| [87][pdf-87] | `4.4.2.5.7.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| <a id="p-88"></a>[88][pdf-88] | `4.4.2.5.7.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [88][pdf-88] | `4.4.2.5.7.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [88][pdf-88] | `4.4.2.5.7.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [88][pdf-88]<a id="p-89"></a>–[89][pdf-89] | `4.4.2.5.7.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [89][pdf-89] | `4.4.2.5.7.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[0..1]` | `+` |  | Account to or from which a securities entry is made. | Conta Origem. |  |
| [89][pdf-89] | `4.4.2.5.7.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [89][pdf-89] | `4.4.2.5.8` |  | `ReceivingSettlementParties` | `RcvgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of receiving settlement parties. | Identifica a cadeia de recebimento das partes da liquidação. |  |
| [89][pdf-89] | `4.4.2.5.8.1` |  | `Party1` | `Pty1` | `[0..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Participante Destino. |  |
| [89][pdf-89] | `4.4.2.5.8.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [89][pdf-89] | `4.4.2.5.8.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [89][pdf-89]<a id="p-90"></a>–[90][pdf-90] | `4.4.2.5.8.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [90][pdf-90] | `4.4.2.5.8.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [90][pdf-90] | `4.4.2.5.8.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [90][pdf-90] | `4.4.2.5.8.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[0..1]` | `+` |  | Account to or from which a securities entry is made. | Conta Destino. |  |
| [90][pdf-90] | `4.4.2.5.8.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [90][pdf-90] | `4.4.2.5.9` |  | `TransactionAdditionalDetails` | `TxAddtlDtls` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Identifies the movement code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external is ExternalMovementCustodyCode in the file ExternalCodeLists_BVMF.xls | Identifica o código do movimento. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalMovementCustodyCode no arquivo ExternalCodeLists_BVMF.xls |  |
| <a id="p-91"></a>[91][pdf-91] | `4.4.2.6` |  | `SupplementaryData` | `SplmtryDt` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem necessário (PlaceAndName). Usados para incorporar as extensões BM&amp;FBOVESPA. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [91][pdf-91] | `4.4.2.6.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [91][pdf-91] | `4.4.2.6.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [91][pdf-91] | `4.4.2.6.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-95"></a>

### SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [91][pdf-91] | `1.0` |  | `FinancialInstrumentDetailsExtension` | `FinInstrmDtlsXtnsn` | `[1..*]` | `+` |  | Block extension of details about instrument identification and movements. | Extensão do bloco dos detalhes sobre a identificação do instrumento e os movimentos. |  |
| [91][pdf-91]<a id="p-92"></a>–[92][pdf-92] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesTxPstngRptV11/SubAcctDtls/FinInstrmDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesTxPstngRptV11/SubAcctDtls/FinInstrmDtls |  |
| [92][pdf-92] | `1.2` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Extension of details about the instrument identification. | Extensão do bloco dos detalhes sobre a identificação do instrumento. |  |
| [92][pdf-92] | `1.2.1` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF3 | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 |  |
| [92][pdf-92] | `1.2.2` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [92][pdf-92] | `1.3` |  | `Transaction` | `Tx` | `[1..*]` | `+` |  | Extension of details on transactions. | Extensão dos detalhes sobre as transações. |  |
| [92][pdf-92]<a id="p-93"></a>–[93][pdf-93] | `1.3.1` |  | `SecuritiesTransactionType` | `SctiesTxTp` | `[0..1]` | `ExternalSecurityTransactionTypeCode` | `int` | Transfer reason. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalSecurityTransactionTypeCode in the file ExternalCodeLists_BVMF.xls . | Identificação do motivo da transferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalSecurityTransactionTypeCode no arquivo ExternalCodeLists_BVMF.xls . |  |
| [93][pdf-93] | `1.3.2` |  | `ChangeOwnershipIndicator` | `ChngOwnrshInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates change of ownership. | Indica troca de titularidade. |  |
| [93][pdf-93] | `1.3.3` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of delivering settlement parties. | Identifica a cadeia de entrega das partes de liquidação. |  |
| [93][pdf-93] | `1.3.3.1` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [93][pdf-93] | `1.3.4` |  | `ReceivingSettlementParties` | `RcvgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of receiving settlement parties. | Identifica a cadeia de recebimento das partes da liquidação. |  |
| [93][pdf-93] | `1.3.4.1` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [93][pdf-93] | `1.3.5` |  | `SecuritiesDetails` | `SctiesDtls` | `[0..*]` | `+` |  | Provides details of securities acquisitions. | Fornece detalhes de aquisições de títulos. |  |
| [93][pdf-93]<a id="p-94"></a>–[94][pdf-94] | `1.3.5.1` |  | `ComplementaryInformationType` | `CmpyInfTp` | `[1..1]` | `ExternalComplementaryInformationTypeCode` | `int` | Informs the type of complementary information. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalComplementaryInformationTypeCode in the file ExternalCodeLists_BVMF.xls . | Informa o tipo de informação contemplementar. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalComplementaryInformationTypeCode no arquivo ExternalCodeLists_BVMF.xls . |  |
| [94][pdf-94] | `1.3.5.2` |  | `TradeDate` | `TradDt` | `[0..1]` | `ISODate` | `date` | Provides the date a security was traded. | Fornece a data em que um título foi transacionado. |  |
| [94][pdf-94] | `1.3.5.3` |  | `SettlementQuantity` | `SttlmQty` | `[0..1]` | `+` |  | Provides the quantity of instruments purchased. | Fornece a quantidade de instrumentos adquirida. |  |
| [94][pdf-94] | `1.3.5.3.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [94][pdf-94] | `1.3.5.3.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [94][pdf-94] | `1.3.5.4` |  | `DealPrice` | `DealPric` | `[0..1]` | `+` |  | Informs the instrument purchase price. | Informa o preço de aquisição do instrumento. |  |
| [94][pdf-94] | `1.3.5.4.1` |  | `Value` | `Val` | `[1..1]` | `+` |  | Value of the price, for example, as a currency and value. | Valor do preço, por exemplo, como moeda e valor. |  |
| [94][pdf-94] | `1.3.5.4.1.1` |  | `Amount` | `Amt` | `[1..1]` | `ActiveOrHistoricCurrencyAnd13DecimalAmount` | `decimal`<br>`fractionDigits = 13`<br>`totalDigits = 18` | Value of the price. | Valor da cotação negociada. |  |
| [94][pdf-94] | `1.3.5.5` |  | `SecuritiesLendingIndicator` | `SctiesLndgInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Securities Lending Indicator. | Campo é usado para indicar se é emprestimo de ativos. | `R2` |
| [94][pdf-94] | `1.3.5.6` |  | `CustodianIdentification` | `CtdnId` | `[0..1]` | `+` |  | Provides the identification of the custody agent who carried out the trading on the floor. | Fornece a identificação do agente de custódia que efetuou o negócio em pregão. | `R3` |
| [94][pdf-94] | `1.3.5.6.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificação única atribuída a uma instituição usando um schema de identificação proprietária. |  |
| [94][pdf-94]<a id="p-95"></a>–[95][pdf-95] | `1.3.5.6.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [95][pdf-95] | `1.3.5.6.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [95][pdf-95] | `1.3.5.6.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [95][pdf-95] | `1.3.6` |  | `CorporateActionDetails` | `CorpActnDtls` | `[0..1]` | `+` |  | Provides details about corporate actions. | Fornece detalhes sobre os eventos corporativos. |  |
| [95][pdf-95]<a id="p-96"></a>–[96][pdf-96] | `1.3.6.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINIdentifier` | `string`<br>`pattern = [A-Z0-9]{12,12}` | ISIN Corporate Event Base. International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2- character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | ISIN Base do Evento Corporativo. INTERNATIONAL SECURITIES IDENTIFICATION NUMBER – É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7, onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL; b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor; c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter sequência automática na segunda posição (sequência 1) e na terceira posição (sequência 2) ou não ter qualquer sequência; d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma sequência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias; e e) o último caractere (7) é o dígito de controle. |  |
| <a id="p-97"></a>[97][pdf-97] | `1.3.6.2` |  | `DistributionIdentification` | `DstrbtnId` | `[0..1]` | `int` | `int` | Corporate Event Base Distribution Code. Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de Distribuição Base do Evento Corporativo. Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [97][pdf-97] | `1.3.6.3` |  | `Quantity` | `Qty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Corporate Event base quantity. | Quantidade base do Evento Corporativo. |  |
| [97][pdf-97] | `1.3.6.4` |  | `IncomeTaxRate` | `IncmTaxRate` | `[0..1]` | `PercentageRate` | `decimal`<br>`fractionDigits = 10`<br>`totalDigits = 11` | Define the income tax rate percentage. Rate expressed as a percentage, that is, in hundredths, for example, 0.7 is 7/10 of a percent, and 7.0 is 7%. | Define o percentual alíquota de imposto de renda. Taxa expressa em porcentagem, ou seja, em centésimos, por exemplo, 0.7 é 7/10 de um por cento e 7.0 é 7%. |  |
| [97][pdf-97] | `1.3.6.5` |  | `PaymentDate` | `PmtDt` | `[0..1]` | `ISODate` | `date` | Corporate Event payment date. | Data de pagamento do Evento Corporativo. |  |

<a id="p-98"></a>

> PDF: [98][pdf-98]

<a id="sec-96"></a>

## BVBG.130.01 – CSDCorporateEventReport ou semt.017.001.11 - SecuritiesTransactionPostingReportV11

<a id="sec-97"></a>

### Funcionalidade

O arquivo CSDSecutiriesMovementReport ou a mensagem SecuritiesTransactionPostingReportV11 é enviado(a) pela B3 ao Agente de Custódia para informar movimentações de eventos.

Dependendo do volume de posições custodiadas pelo participante, será necessário avaliar a viabilidade do uso da mensagem de movimento em detrimento do uso dos arquivos de movimentos de eventos (BVBG.130 ou ARQ.CSD.130 [.csv]). Se acordado o uso da mensagem semt.017 apenas para a comunicação de movimentos de Ativos, a Central Depositária poderá omitir o envio de movimentos de Eventos por meio da mensagem SEMT.017.

<a id="sec-98"></a>

### Regras

<a id="sec-99"></a>

#### R1

Este campo somente será preenchido nos fluxos de comunicação de movimentos assincronos, comunicados por meio dos Arquivos BVBG.129 e BVBG.130.

<a id="sec-100"></a>

#### R2

Campo preenchimento obrigatório, se ComplementaryInformationType = "1 - Saldo Análitico".

<a id="sec-101"></a>

#### R3

Bloco de preenchimento obrigatório, se ComplementaryInformationType = "2 - Liquidação".

<a id="sec-102"></a>

### Estrutura da mensagem semt.017.001.11 - SecuritiesTransactionPostingReportV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [98][pdf-98] | `1.0` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Provides pagination information. | Fornece informações sobre a paginação. |  |
| [98][pdf-98] | `1.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [98][pdf-98] | `1.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [98][pdf-98] | `2.0` |  | `StatementGeneralDetails` | `StmtGnlDtls` | `[1..1]` | `+` |  | Provides general information to the report. | Fornece informações gerais para o relatório. |  |
| [98][pdf-98]<a id="p-99"></a>–[99][pdf-99] | `2.1` |  | `QueryReference` | `QryRef` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Sequential Number used to identify and control the batches of movements communicated to the participant. | Número Sequencial utilizado para a identificação e controle dos lotes de movimentos comunicados ao participante. | `R1` |
| [99][pdf-99] | `2.2` |  | `StatementIdentification` | `StmtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference common to all pages of a statement. | Número de controle B3. |  |
| [99][pdf-99] | `2.3` |  | `StatementPeriod` | `StmtPrd` | `[1..1]` | `+` |  | Period for the statement. | Período do movimento. |  |
| [99][pdf-99] | `2.3.1` |  | `FromDateToDate` | `FrDtToDt` | `[1..1]` | `+` |  | Time span defined by a start date and time, and an end date and time. | Período definido por uma data e hora de início e uma data e hora de término. |  |
| [99][pdf-99] | `2.3.1.1` |  | `FromDate` | `FrDt` | `[1..1]` | `ISODate` | `date` | Date at which the range starts. | Data início do movimento. |  |
| [99][pdf-99] | `2.3.1.2` |  | `ToDate` | `ToDt` | `[1..1]` | `ISODate` | `date` | Date at which the range ends. | Data fim do movimento. |  |
| [99][pdf-99] | `2.4` |  | `StatementBasis` | `StmtBsis` | `[1..1]` | `+` |  | Type of balance on which the statement is prepared. | Tipo de saldo sobre o qual o extrato é preparado. |  |
| [99][pdf-99] | `2.4.1` |  | `Code` | `Cd` | `[1..1]` | `StatementBasis2Code` | `string` | This field is not used by BM&amp;FBOVESPA. This field should be filled with default "TRAD". | Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "TRAD". |  |
| [99][pdf-99] | `2.5` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. This field is not used by B3. This field should be filled with default "true". | Indica se existe atualização de atividade ou de informação no documento. Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "true". |  |
| [99][pdf-99] | `2.6` |  | `SubAccountIndicator` | `SubAcctInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether the report displays holdings at the custodian account level. This field is not used by B3 and must be filled in with the default value "true". | Indica se o relatório exibe participações a nível de conta custodiante.Este campo não é utilizado pela B3 e deve ser preenchido com o valor padrão "true". |  |
| [99][pdf-99] | `3.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Account to or from which a securities entry is made. | Conta de ou para a qual é feito um lançamento de títulos. |  |
| [99][pdf-99]<a id="p-100"></a>–[100][pdf-100] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by the B3 and should be filled with the default value "NON REF". | Este campo não é usado pelo B3 e deve ser preenchido com o valor padrão ”NON REF”. |  |
| [100][pdf-100] | `4.0` |  | `SubAccountDetails` | `SubAcctDtls` | `[1..*]` | `+` |  | Details at sub-account level. | Detalhes no nível da subconta. |  |
| [100][pdf-100] | `4.1` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | This block identifies the origin participant. | Este bloco identifica o participante final. |  |
| [100][pdf-100] | `4.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [100][pdf-100] | `4.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [100][pdf-100] | `4.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [100][pdf-100]<a id="p-101"></a>–[101][pdf-101] | `4.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [101][pdf-101] | `4.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [101][pdf-101] | `4.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Provides safekeeping account identification. | Fornece dados de identificação da conta de custódia final. |  |
| [101][pdf-101] | `4.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| [101][pdf-101] | `4.3` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. This field is not used by B3. This field should be filled with default "true". | Indica se há alguma atividade no relatório, ou há apenas atualização de informações reportadas. Este campo não é utilizado pela B3. Este campo deve ser preenchido com padrão "true". |  |
| [101][pdf-101] | `4.4` |  | `FinancialInstrumentDetails` | `FinInstrmDtls` | `[1..*]` | `+` |  | Provides details about financial instrument. | Fornece detalhes do instrumento financeiro. |  |
| [101][pdf-101] | `4.4.1` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Provides financial instrument identification. | Informações de identificação de instrumentos financeiros. |  |
| [101][pdf-101]<a id="p-102"></a>–[102][pdf-102] | `4.4.1.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2- character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [102][pdf-102] | `4.4.2` |  | `Transaction` | `Tx` | `[1..*]` | `+` |  | Provides information about transaction. | Fornece informação sobre a transação. |  |
| [102][pdf-102] | `4.4.2.1` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Complementary sequential number assigned to control the generated movements. | Número sequencial complementar atribuído para controle dos movimentos gerados. |  |
| [102][pdf-102]<a id="p-103"></a>–[103][pdf-103] | `4.4.2.2` |  | `AccountServicerTransactionIdentification` | `AcctSvcrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique reference for securities transfer whithin the CSD known by the two contherparties to identify the movement. | Número do movimento de custódia. Identificação da transferência conhecida pelas partes. |  |
| [103][pdf-103] | `4.4.2.3` |  | `ProcessorTransactionIdentification` | `PrcrTxId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Provides identification of the deposit movement. | Fornece a identificação do movimento de depósito. |  |
| [103][pdf-103] | `4.4.2.4` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification assigned by the account servicer to unambiguously identify a corporate action event. | Identificação atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. |  |
| [103][pdf-103] | `4.4.2.5` |  | `TransactionDetails` | `TxDtls` | `[0..1]` | `+` |  | Identifies the details of the transaction. | Identifica os detalhes da transação. |  |
| [103][pdf-103] | `4.4.2.5.1` |  | `TransactionActivity` | `TxActvty` | `[1..1]` | `+` |  | This block provides the movement type. | Este bloco fornece o tipo do movimento. |  |
| [103][pdf-103] | `4.4.2.5.1.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Transaction type expressed as a proprietary code. | Tipo de transação expresso como um código proprietário. |  |
| [103][pdf-103] | `4.4.2.5.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Provides information about the type of collateral movement. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external is ExternalMovementCollateralTypeCode in the file ExternalCodeLists_BVMF.xls . | Fornece informações sobre o tipo de movimentação de garantia. Este campo requer uma lista de código externo. Esses códigos e os valores foram criados em uma planilha externa para permitir uma manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalMovementCollateralTypeCode no arquivo ExternalCodeLists_BVMF.xls . |  |
| [103][pdf-103] | `4.4.2.5.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [103][pdf-103]<a id="p-104"></a>–[104][pdf-104] | `4.4.2.5.2` |  | `SecuritiesMovementType` | `SctiesMvmntTp` | `[1..1]` | `ReceiveDelivery1Code` | `string` | Specifies if the movement on a securities account results from a deliver or a receive instruction. | Especifica se o movimento em uma conta de títulos resulta de uma instrução de entrega ou recebimento. |  |
| [104][pdf-104] | `4.4.2.5.3` |  | `Payment` | `Pmt` | `[1..1]` | `DeliveryReceiptType2Code` | `string` | Specifies how the transaction is to be settled, for example, against payment. This field is not used in the B3 and must be filled with default value = "APMT". | Especifica como a transação será liquidada, por exemplo, contra-pagamento. Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "APMT". |  |
| [104][pdf-104] | `4.4.2.5.4` |  | `PostingQuantity` | `PstngQty` | `[1..1]` | `+` |  | Total quantity of the movement. | Quantidade total do movimento. |  |
| [104][pdf-104] | `4.4.2.5.4.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [104][pdf-104] | `4.4.2.5.4.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [104][pdf-104] | `4.4.2.5.5` |  | `PostingAmount` | `PstngAmt` | `[0..1]` | `+` |  | Gross value of the event in cash that was moved. | Valor bruto do evento em dinheiro que foi movimentado. |  |
| [104][pdf-104] | `4.4.2.5.5.1` |  | `Amount` | `Amt` | `[1..1]` | `ActiveOrHistoricCurrencyAndAmount` | `decimal`<br>`fractionDigits = 5`<br>`minInclusive = 0`<br>`totalDigits = 18` | Amount of money in the cash entry. | Quantidade de dinheiro na entrada de caixa. |  |
| [104][pdf-104] | `4.4.2.5.5.2` |  | `CreditDebit` | `CdtDbt` | `[1..1]` | `CreditDebitCode` | `string` | Indicates whether an entry is a credit or a debit. | Indica se uma entrada é um crédito ou um débito. |  |
| [104][pdf-104] | `4.4.2.5.6` |  | `EffectiveSettlementDate` | `FctvSttlmDt` | `[1..1]` | `+` |  | Effective date of the movement | Data da efetivação do movimento. |  |
| [104][pdf-104] | `4.4.2.5.6.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [104][pdf-104] | `4.4.2.5.7` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of delivering settlement parties. | Identifica a cadeia de entrega das partes de liquidação. |  |
| [104][pdf-104] | `4.4.2.5.7.1` |  | `Party1` | `Pty1` | `[0..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Participante Origem. |  |
| <a id="p-105"></a>[105][pdf-105] | `4.4.2.5.7.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [105][pdf-105] | `4.4.2.5.7.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [105][pdf-105] | `4.4.2.5.7.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [105][pdf-105] | `4.4.2.5.7.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [105][pdf-105]<a id="p-106"></a>–[106][pdf-106] | `4.4.2.5.7.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [106][pdf-106] | `4.4.2.5.7.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[0..1]` | `+` |  | Account to or from which a securities entry is made. | Conta Origem. |  |
| [106][pdf-106] | `4.4.2.5.7.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [106][pdf-106] | `4.4.2.5.8` |  | `ReceivingSettlementParties` | `RcvgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of receiving settlement parties. | Identifica a cadeia de recebimento das partes da liquidação. |  |
| [106][pdf-106] | `4.4.2.5.8.1` |  | `Party1` | `Pty1` | `[0..1]` | `+` |  | Party that, in a settlement chain interacts with the depository. | Participante Destino. |  |
| [106][pdf-106] | `4.4.2.5.8.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification of the party. | Identificação do participante. |  |
| [106][pdf-106] | `4.4.2.5.8.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, conforme atribuído a uma instituição financeira usando um proprietário esquema de identificação. |  |
| [106][pdf-106]<a id="p-107"></a>–[107][pdf-107] | `4.4.2.5.8.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [107][pdf-107] | `4.4.2.5.8.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [107][pdf-107] | `4.4.2.5.8.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [107][pdf-107] | `4.4.2.5.8.1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[0..1]` | `+` |  | Account to or from which a securities entry is made. | Conta Destino. |  |
| [107][pdf-107] | `4.4.2.5.8.1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number. | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta. |  |
| [107][pdf-107]<a id="p-108"></a>–[108][pdf-108] | `4.4.2.5.9` |  | `TransactionAdditionalDetails` | `TxAddtlDtls` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Identifies the movement code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external is ExternalMovementCustodyCode in the file ExternalCodeLists_BVMF.xls | Identifica o código do movimento. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalMovementCustodyCode no arquivo ExternalCodeLists_BVMF.xls |  |
| [108][pdf-108] | `4.4.2.6` |  | `SupplementaryData` | `SplmtryDt` | `[0..*]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem necessário (PlaceAndName). Usados para incorporar as extensões BM&amp;FBOVESPA. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [108][pdf-108] | `4.4.2.6.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [108][pdf-108] | `4.4.2.6.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [108][pdf-108] | `4.4.2.6.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-103"></a>

### SUPL.semt.017.001.11 - SecuritiesTransactionPostingReportSDV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [108][pdf-108] | `1.0` |  | `FinancialInstrumentDetailsExtension` | `FinInstrmDtlsXtnsn` | `[1..*]` | `+` |  | Block extension of details about instrument identification and movements. | Extensão do bloco dos detalhes sobre a identificação do instrumento e os movimentos. |  |
| <a id="p-109"></a>[109][pdf-109] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SctiesTxPstngRptV11/SubAcctDtls/FinInstrmDtls | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SctiesTxPstngRptV11/SubAcctDtls/FinInstrmDtls |  |
| [109][pdf-109] | `1.2` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Extension of details about the instrument identification. | Extensão do bloco dos detalhes sobre a identificação do instrumento. |  |
| [109][pdf-109] | `1.2.1` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF3 | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 |  |
| [109][pdf-109] | `1.2.2` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [109][pdf-109] | `1.3` |  | `Transaction` | `Tx` | `[1..*]` | `+` |  | Extension of details on transactions. | Extensão dos detalhes sobre as transações. |  |
| [109][pdf-109]<a id="p-110"></a>–[110][pdf-110] | `1.3.1` |  | `SecuritiesTransactionType` | `SctiesTxTp` | `[0..1]` | `ExternalSecurityTransactionTypeCode` | `int` | Transfer reason. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalSecurityTransactionTypeCode in the file ExternalCodeLists_BVMF.xls . | Identificação do motivo da transferência. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalSecurityTransactionTypeCode no arquivo ExternalCodeLists_BVMF.xls . |  |
| [110][pdf-110] | `1.3.2` |  | `ChangeOwnershipIndicator` | `ChngOwnrshInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates change of ownership. | Indica troca de titularidade. |  |
| [110][pdf-110] | `1.3.3` |  | `DeliveringSettlementParties` | `DlvrgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of delivering settlement parties. | Identifica a cadeia de entrega das partes de liquidação. |  |
| [110][pdf-110] | `1.3.3.1` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [110][pdf-110] | `1.3.4` |  | `ReceivingSettlementParties` | `RcvgSttlmPties` | `[0..1]` | `+` |  | Identifies the chain of receiving settlement parties. | Identifica a cadeia de recebimento das partes da liquidação. |  |
| [110][pdf-110] | `1.3.4.1` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [110][pdf-110] | `1.3.5` |  | `SecuritiesDetails` | `SctiesDtls` | `[0..*]` | `+` |  | Provides details of securities acquisitions. | Fornece detalhes de aquisições de títulos. |  |
| [110][pdf-110]<a id="p-111"></a>–[111][pdf-111] | `1.3.5.1` |  | `ComplementaryInformationType` | `CmpyInfTp` | `[1..1]` | `ExternalComplementaryInformationTypeCode` | `int` | Informs the type of complementary information. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalComplementaryInformationTypeCode in the file ExternalCodeLists_BVMF.xls . | Informa o tipo de informação contemplementar. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalComplementaryInformationTypeCode no arquivo ExternalCodeLists_BVMF.xls . |  |
| [111][pdf-111] | `1.3.5.2` |  | `TradeDate` | `TradDt` | `[0..1]` | `ISODate` | `date` | Provides the date a security was traded. | Fornece a data em que um título foi transacionado. |  |
| [111][pdf-111] | `1.3.5.3` |  | `SettlementQuantity` | `SttlmQty` | `[0..1]` | `+` |  | Provides the quantity of instruments purchased. | Fornece a quantidade de instrumentos adquirida. |  |
| [111][pdf-111] | `1.3.5.3.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [111][pdf-111] | `1.3.5.3.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [111][pdf-111] | `1.3.5.4` |  | `DealPrice` | `DealPric` | `[0..1]` | `+` |  | Informs the instrument purchase price. | Informa o preço de aquisição do instrumento. |  |
| [111][pdf-111] | `1.3.5.4.1` |  | `Value` | `Val` | `[1..1]` | `+` |  | Value of the price, for example, as a currency and value. | Valor do preço, por exemplo, como moeda e valor. |  |
| [111][pdf-111] | `1.3.5.4.1.1` |  | `Amount` | `Amt` | `[1..1]` | `ActiveOrHistoricCurrencyAnd13DecimalAmount` | `decimal`<br>`fractionDigits = 13`<br>`totalDigits = 18` | Value of the price. | Valor da cotação negociada. |  |
| [111][pdf-111] | `1.3.5.5` |  | `SecuritiesLendingIndicator` | `SctiesLndgInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Securities Lending Indicator. | Campo é usado para indicar se é emprestimo de ativos. | `R2` |
| [111][pdf-111] | `1.3.5.6` |  | `CustodianIdentification` | `CtdnId` | `[0..1]` | `+` |  | Provides the identification of the custody agent who carried out the trading on the floor. | Fornece a identificação do agente de custódia que efetuou o negócio em pregão. | `R3` |
| [111][pdf-111] | `1.3.5.6.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificação única atribuída a uma instituição usando um schema de identificação proprietária. |  |
| <a id="p-112"></a>[112][pdf-112] | `1.3.5.6.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls . The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls . A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [112][pdf-112] | `1.3.5.6.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [112][pdf-112] | `1.3.5.6.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [112][pdf-112] | `1.3.6` |  | `CorporateActionDetails` | `CorpActnDtls` | `[0..1]` | `+` |  | Provides details about corporate actions. | Fornece detalhes sobre os eventos corporativos. |  |
| [112][pdf-112]<a id="p-113"></a>–[113][pdf-113]<a id="p-114"></a>–[114][pdf-114] | `1.3.6.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINIdentifier` | `string`<br>`pattern = [A-Z0-9]{12,12}` | ISIN Corporate Event Base. International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2- character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | ISIN Base do Evento Corporativo. INTERNATIONAL SECURITIES IDENTIFICATION NUMBER – É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7, onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL; b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor; c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter sequência automática na segunda posição (sequência 1) e na terceira posição (sequência 2) ou não ter qualquer sequência; d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma sequência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias; e e) o último caractere (7) é o dígito de controle. |  |
| [114][pdf-114] | `1.3.6.2` |  | `DistributionIdentification` | `DstrbtnId` | `[0..1]` | `int` | `int` | Corporate Event Base Distribution Code. Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de Distribuição Base do Evento Corporativo. Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [114][pdf-114] | `1.3.6.3` |  | `Quantity` | `Qty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Corporate Event base quantity. | Quantidade base do Evento Corporativo. |  |
| [114][pdf-114] | `1.3.6.4` |  | `IncomeTaxRate` | `IncmTaxRate` | `[0..1]` | `PercentageRate` | `decimal`<br>`fractionDigits = 10`<br>`totalDigits = 11` | Define the income tax rate percentage. Rate expressed as a percentage, that is, in hundredths, for example, 0.7 is 7/10 of a percent, and 7.0 is 7%. | Define o percentual alíquota de imposto de renda. Taxa expressa em porcentagem, ou seja, em centésimos, por exemplo, 0.7 é 7/10 de um por cento e 7.0 é 7%. |  |
| [114][pdf-114] | `1.3.6.5` |  | `PaymentDate` | `PmtDt` | `[0..1]` | `ISODate` | `date` | Corporate Event payment date. | Data de pagamento do Evento Corporativo. |  |

<a id="p-115"></a>

> PDF: [115][pdf-115]

<a id="sec-104"></a>

## BVBG.131.01 – SecuritiesBalanceCustodyReportV10

<a id="sec-105"></a>

### Funcionalidade

O arquivo SecuritiesBalanceCustodyReportV10 é enviado(a) pela B3 ao Agente de Custódia diariamente, durante o processamento noturno, para informar posição de ativos em Custódia na Central Depositaria de Listados.

<a id="sec-106"></a>

### Regras

<a id="sec-107"></a>

#### R1

Se relatório de posição ou resposta a requisição de saldo, campo assume o valor = “COMP”, se relatório de saldo modificado, campo assume valor = “DELT” .

<a id="sec-108"></a>

#### R2

Informações somente são disponibilizadas se ativo admite saldo analítico.

<a id="sec-109"></a>

#### R3

Informações somente são disponibilizadas se a posição informada possuir algum tipo de bloqueio de movimento atrelada a ela.

<a id="sec-110"></a>

### Estrutura da mensagem semt.002.001.10- SecuritiesBalanceCustodyReportV10

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [115][pdf-115] | `1.0` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Provides pagination information. | Fornece informações sobre a paginação. |  |
| [115][pdf-115] | `1.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [115][pdf-115] | `1.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [115][pdf-115] | `2.0` |  | `StatementGeneralDetails` | `StmtGnlDtls` | `[1..1]` | `+` |  | Provides general information for the report. | Fornece informações gerais para o relatório. |  |
| [115][pdf-115] | `2.1` |  | `QueryReference` | `QryRef` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the SecuritiesStatementQuery message sent to request this statement. | Identificação da mensagem SecuritiesStatementQuery enviada para solicitar este extrato. |  |
| [115][pdf-115] | `2.2` |  | `StatementIdentification` | `StmtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique transaction identification, generated by B3 for sending the statement. | Identificação única da transação, gerada pela B3 para o envio do extrato. |  |
| [115][pdf-115] | `2.3` |  | `StatementDateTime` | `StmtDtTm` | `[1..1]` | `+` |  | Date and time of the statement. | Data e hora do relatório. |  |
| [115][pdf-115] | `2.3.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Provides the reference date for the report. | Fornece a data de referência do relatório. |  |
| [115][pdf-115] | `2.4` |  | `Frequency` | `Frqcy` | `[1..1]` | `+` |  | Frequency of the statement. | Frequência da declaração. |  |
| <a id="p-116"></a>[116][pdf-116] | `2.4.1` |  | `Code` | `Cd` | `[1..1]` | `EventFrequency7Code` | `string` | Frequency expressed as an ISO 20022 code. This field is not used by BM&amp;FBOVESPA. This field should be filled with default "ONDE". | Especifica a frequência do evento.Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "ONDE". |  |
| [116][pdf-116] | `2.5` |  | `UpdateType` | `UpdTp` | `[1..1]` | `+` |  | Indicates whether the statement is complete or contains changes only. | Indica se o documento é completo ou contém somente alterações. |  |
| [116][pdf-116] | `2.5.1` |  | `Code` | `Cd` | `[1..1]` | `StatementUpdateType1Code` | `string` | Indicates whether the statement is complete or contains changes only. Valid values for this field are: COMP = Complete DELT = Delta | Indica se o documento é completo ou se contém somente alterações (diferenças). Os valores válidos para este campo são: COMP = Completo DELT = Delta | `R1` |
| [116][pdf-116] | `2.6` |  | `StatementBasis` | `StmtBsis` | `[1..1]` | `+` |  | Type of balance on which the statement is prepared. | Tipo de saldo sobre o qual o extrato é preparado. |  |
| [116][pdf-116] | `2.6.1` |  | `Code` | `Cd` | `[1..1]` | `StatementBasis1Code` |  | This field is not used by BM&amp;FBOVESPA. This field should be filled with default "TRAD". | Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "TRAD". |  |
| [116][pdf-116] | `2.7` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. | Indica se há alguma atividade no relatório, ou há apenas atualização de informações reportadas. Este campo não é utilizado pela BM&amp;FBOVESPA. Este campo deve ser preenchido com padrão "true". |  |
| [116][pdf-116] | `2.8` |  | `SubAccountIndicator` | `SubAcctInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether the statement reports holdings at subsafekeeping account level. | Indica se o relatório exibe participações a nível de conta custodiante.Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "true". |  |
| [116][pdf-116] | `3.0` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Provides details about the custodian identification. | Fornece detalhes de identificação do agente de custódia. |  |
| [116][pdf-116] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [116][pdf-116] | `3.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [116][pdf-116]<a id="p-117"></a>–[117][pdf-117] | `3.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [117][pdf-117] | `3.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [117][pdf-117] | `3.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [117][pdf-117] | `4.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Investor account identification. | Identificação da conta do investidor. |  |
| [117][pdf-117] | `4.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by the B3 and should be filled with the default value "NON REF". | Este campo não é usado pelo B3 e deve ser preenchido com o valor padrão ”NON REF”. |  |
| [117][pdf-117] | `5.0` |  | `SubAccountDetails` | `SubAcctDtls` | `[1..*]` | `+` |  | Sub-account of the safekeeping or investment account. | Detalhes da conta de custódia. |  |
| [117][pdf-117] | `5.1` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Provides identification details of the final custodian. | Fornece detalhes de identificação do agente de custódia final. |  |
| [117][pdf-117] | `5.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [117][pdf-117] | `5.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [117][pdf-117]<a id="p-118"></a>–[118][pdf-118] | `5.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [118][pdf-118] | `5.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [118][pdf-118] | `5.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [118][pdf-118] | `5.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Provides the identification of the final investor's account. | Fornece dados de identificação da conta de custódia final. |  |
| [118][pdf-118] | `5.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| [118][pdf-118] | `5.3` |  | `BalanceForSubAccount` | `BalForSubAcct` | `[1..1]` | `+` |  | Provides information about balance. | Fornece informações do saldo. |  |
| [118][pdf-118] | `5.3.1` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Provides financial instrument identification. | Informações de identificação de Instrumentos Financeiros. |  |
| [118][pdf-118]<a id="p-119"></a>–[119][pdf-119] | `5.3.1.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [119][pdf-119] | `5.3.2` |  | `AggregateBalance` | `AggtBal` | `[1..1]` | `+` |  | Total quantity of financial instruments of the balance. | Quantidade total de instrumentos financeiros no saldo. |  |
| [119][pdf-119] | `5.3.2.1` |  | `ShortLongIndicator` | `ShrtLngInd` | `[1..1]` | `ShortLong1Code` | `string` | Specifies whether the securities position is short or long, that is, whether the balance is a negative or positive balance. | Indica se é posição de compra ou de venda, ou seja, se o saldo é negativo ou positivo. Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "LONG". |  |
| [119][pdf-119] | `5.3.2.2` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Total quantity of financial instruments of the balance. | Quantidade total de instrumentos financeiros do saldo. |  |
| [119][pdf-119] | `5.3.2.2.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumento financeiro em unidades, valor nominal original ou valor de face atual. |  |
| [119][pdf-119] | `5.3.2.2.1.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [119][pdf-119] | `5.3.2.2.1.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [119][pdf-119]<a id="p-120"></a>–[120][pdf-120] | `5.4` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. | Indica se há alguma atividade no relatório, ou há apenas atualização de informações reportadas. Este campo não é utilizado pela BM&amp;FBOVESPA. Este campo deve ser preenchido com padrão "true". |  |
| [120][pdf-120] | `5.5` |  | `SupplementaryData` | `SplmtryDt` | `[1..1]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [120][pdf-120] | `5.5.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [120][pdf-120] | `5.5.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [120][pdf-120] | `5.5.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-111"></a>

### SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportSDV10

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [120][pdf-120] | `1.0` |  | `SubAccountDetailsExtension` | `SubAcctDtlsXtnsn` | `[1..1]` | `+` |  | Extension of details about the custody account. | Extensão dos detalhes sobre a conta de custódia. |  |
| [120][pdf-120] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SubAcctDtls | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SubAcctDtls |  |
| [120][pdf-120] | `1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Provides investor account identification. | Fornece a identificação da conta do investidor. |  |
| [120][pdf-120] | `1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| <a id="p-121"></a>[121][pdf-121] | `1.3` |  | `BalanceForSubAccount` | `BalForSubAcct` | `[1..1]` | `+` |  | Provides information about balance. | Fornece informações do saldo. |  |
| [121][pdf-121] | `1.3.1` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [121][pdf-121] | `1.3.2` |  | `FinancialInstrumentAttributes` | `FinInstrmAttrbts` | `[1..1]` | `+` |  | Elements characterising a financial instrument. | Elementos que caracterizam um instrumento financeiro. |  |
| [121][pdf-121] | `1.3.2.1` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF3 | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 |  |
| [121][pdf-121] | `1.3.2.2` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [121][pdf-121] | `1.3.3` |  | `AnalyticalBalanceDetails` | `AnlytclBalDtls` | `[0..*]` | `+` |  | Details of analytical balances. | Detalhes dos saldos analíticos. | `R2` |
| [121][pdf-121] | `1.3.3.1` |  | `AcquisitionDate` | `AcqstnDt` | `[0..1]` | `ISODate` | `date` | Provides Acquisition Date | Fornece a data de aquisição. |  |
| [121][pdf-121] | `1.3.3.2` |  | `AcquisitionPrice` | `AcqstnPric` | `[0..1]` | `ActiveCurrencyAndAmount` | `decimal`<br>`fractionDigits = 5`<br>`minInclusive = 0`<br>`totalDigits = 18` | Provides acquisition price. | Fornece o preço de aquisição. |  |
| [121][pdf-121] | `1.3.3.3` |  | `Quantity` | `Qty` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity of assets in custody, including those blocked. | Quantidade de ativos em custódia, inclusive os bloqueados. |  |
| [121][pdf-121] | `1.3.3.4` |  | `SecuritiesLendingIndicator` | `SctiesLndgInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicates whether the position was generated by borrowing ETF assets. | Indica se posição foi gerada por empréstimo de ativos de ETF. |  |
| [121][pdf-121] | `1.3.4` |  | `BlockedBalanceDetails` | `BlckdBalDtls` | `[0..*]` | `+` |  | Details of blocked balances. | Detalhes dos saldos bloqueados. | `R3` |
| <a id="p-122"></a>[122][pdf-122] | `1.3.4.1` |  | `BlockType` | `BlckTp` | `[1..1]` | `ExternalBlockTypeCode` | `string`<br>`maxLength = 2` | Provides Block Type Code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalBlockTypeCode in the file ExternalCodeLists_BVMF.xls | Informação do código do tipo de bloqueio. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalBlockTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [122][pdf-122] | `1.3.4.2` |  | `StartBlockedBalanceDate` | `StartBlckdBalDt` | `[0..1]` | `ISODate` | `date` | Provides start blocked balance date. | Data do início do bloqueio do saldo. |  |
| [122][pdf-122] | `1.3.4.3` |  | `BlockExpirationDate` | `BlckXprtnDt` | `[0..1]` | `ISODate` | `date` | Expiration date of the block. | Data de expiração do bloqueio. |  |
| [122][pdf-122] | `1.3.4.4` |  | `BlockedQuantity` | `BlckdQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity of blocked assets. | Quantidade de ativos bloqueados. |  |

<a id="p-123"></a>

> PDF: [123][pdf-123]

<a id="sec-112"></a>

## BVBG.132.01 – SecuritiesChangedBalanceCustodyReport

<a id="sec-113"></a>

### Funcionalidade

O arquivo SecuritiesChangedBalanceCustodyReport é enviado pela B3 ao Agente de Custódia, diariamente no processamento noturno, para informar posição de ativos que tiveram modificação de saldo no dia anterior.

<a id="sec-114"></a>

### Regras

<a id="sec-115"></a>

#### R1

Se relatório de posição ou resposta a requisição de saldo, campo assume o valor = “COMP”, se relatório de saldo modificado, campo assume valor = “DELT” .

<a id="sec-116"></a>

#### R2

Informações somente são disponibilizadas se ativo admite saldo análitico.

<a id="sec-117"></a>

#### R3

Informações somente são disponibilizadas se a posição informada possuir algum tipo de bloqueio de movimento atrelada a ela.

<a id="sec-118"></a>

### Estrutura da mensagem semt.002.001.10- SecuritiesBalanceCustodyReportV10

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [123][pdf-123] | `1.0` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Provides pagination information. | Fornece informações sobre a paginação. |  |
| [123][pdf-123] | `1.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [123][pdf-123] | `1.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [123][pdf-123] | `2.0` |  | `StatementGeneralDetails` | `StmtGnlDtls` | `[1..1]` | `+` |  | Provides general information for the report. | Fornece informações gerais para o relatório. |  |
| [123][pdf-123] | `2.1` |  | `QueryReference` | `QryRef` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the SecuritiesStatementQuery message sent to request this statement. | Identificação da mensagem SecuritiesStatementQuery enviada para solicitar este extrato. |  |
| [123][pdf-123] | `2.2` |  | `StatementIdentification` | `StmtId` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique transaction identification, generated by B3 for sending the statement. | Identificação única da transação, gerada pela B3 para o envio do extrato. |  |
| [123][pdf-123] | `2.3` |  | `StatementDateTime` | `StmtDtTm` | `[1..1]` | `+` |  | Date and time of the statement. | Data e hora do relatório. |  |
| [123][pdf-123] | `2.3.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Provides the reference date for the report. | Fornece a data de referência do relatório. |  |
| [123][pdf-123] | `2.4` |  | `Frequency` | `Frqcy` | `[1..1]` | `+` |  | Frequency of the statement. | Frequência da declaração. |  |
| <a id="p-124"></a>[124][pdf-124] | `2.4.1` |  | `Code` | `Cd` | `[1..1]` | `EventFrequency7Code` | `string` | Frequency expressed as an ISO 20022 code. This field is not used by BM&amp;FBOVESPA. This field should be filled with default "ONDE". | Especifica a frequência do evento.Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "ONDE". |  |
| [124][pdf-124] | `2.5` |  | `UpdateType` | `UpdTp` | `[1..1]` | `+` |  | Indicates whether the statement is complete or contains changes only. | Indica se o documento é completo ou contém somente alterações. |  |
| [124][pdf-124] | `2.5.1` |  | `Code` | `Cd` | `[1..1]` | `StatementUpdateType1Code` | `string` | Indicates whether the statement is complete or contains changes only. Valid values for this field are: COMP = Complete DELT = Delta | Indica se o documento é completo ou se contém somente alterações (diferenças). Os valores válidos para este campo são: COMP = Completo DELT = Delta | `R1` |
| [124][pdf-124] | `2.6` |  | `StatementBasis` | `StmtBsis` | `[1..1]` | `+` |  | Type of balance on which the statement is prepared. | Tipo de saldo sobre o qual o extrato é preparado. |  |
| [124][pdf-124] | `2.6.1` |  | `Code` | `Cd` | `[1..1]` | `StatementBasis1Code` |  | This field is not used by BM&amp;FBOVESPA. This field should be filled with default "TRAD". | Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "TRAD". |  |
| [124][pdf-124] | `2.7` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. | Indica se há alguma atividade no relatório, ou há apenas atualização de informações reportadas. Este campo não é utilizado pela BM&amp;FBOVESPA. Este campo deve ser preenchido com padrão "true". |  |
| [124][pdf-124] | `2.8` |  | `SubAccountIndicator` | `SubAcctInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether the statement reports holdings at subsafekeeping account level. | Indica se o relatório exibe participações a nível de conta custodiante.Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "true". |  |
| [124][pdf-124] | `3.0` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Provides details about the custodian identification. | Fornece detalhes de identificação do agente de custódia. |  |
| [124][pdf-124] | `3.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [124][pdf-124] | `3.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [124][pdf-124]<a id="p-125"></a>–[125][pdf-125] | `3.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [125][pdf-125] | `3.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [125][pdf-125] | `3.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [125][pdf-125] | `4.0` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Investor account identification. | Identificação da conta do investidor. |  |
| [125][pdf-125] | `4.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by the B3 and should be filled with the default value "NON REF". | Este campo não é usado pelo B3 e deve ser preenchido com o valor padrão ”NON REF”. |  |
| [125][pdf-125] | `5.0` |  | `SubAccountDetails` | `SubAcctDtls` | `[1..*]` | `+` |  | Sub-account of the safekeeping or investment account. | Detalhes da conta de custódia. |  |
| [125][pdf-125] | `5.1` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Provides identification details of the final custodian. | Fornece detalhes de identificação do agente de custódia final. |  |
| [125][pdf-125] | `5.1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification of the party. | Identificação única do participante. |  |
| [125][pdf-125] | `5.1.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [125][pdf-125]<a id="p-126"></a>–[126][pdf-126] | `5.1.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [126][pdf-126] | `5.1.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [126][pdf-126] | `5.1.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [126][pdf-126] | `5.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Provides the identification of the final investor's account. | Fornece dados de identificação da conta de custódia final. |  |
| [126][pdf-126] | `5.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| [126][pdf-126] | `5.3` |  | `BalanceForSubAccount` | `BalForSubAcct` | `[1..1]` | `+` |  | Provides information about balance. | Fornece informações do saldo. |  |
| [126][pdf-126] | `5.3.1` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Provides financial instrument identification. | Informações de identificação de Instrumentos Financeiros. |  |
| [126][pdf-126]<a id="p-127"></a>–[127][pdf-127] | `5.3.1.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [127][pdf-127] | `5.3.2` |  | `AggregateBalance` | `AggtBal` | `[1..1]` | `+` |  | Total quantity of financial instruments of the balance. | Quantidade total de instrumentos financeiros no saldo. |  |
| [127][pdf-127] | `5.3.2.1` |  | `ShortLongIndicator` | `ShrtLngInd` | `[1..1]` | `ShortLong1Code` | `string` | Specifies whether the securities position is short or long, that is, whether the balance is a negative or positive balance. | Indica se é posição de compra ou de venda, ou seja, se o saldo é negativo ou positivo. Este campo não é utilizado pela BM&amp;FBOVESPA e deve ser preenchido com o valor padrão "LONG". |  |
| [127][pdf-127] | `5.3.2.2` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Total quantity of financial instruments of the balance. | Quantidade total de instrumentos financeiros do saldo. |  |
| [127][pdf-127] | `5.3.2.2.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumento financeiro em unidades, valor nominal original ou valor de face atual. |  |
| [127][pdf-127] | `5.3.2.2.1.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumentos financeiros em unidades, quantia original ou quantia atual. |  |
| [127][pdf-127] | `5.3.2.2.1.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [127][pdf-127]<a id="p-128"></a>–[128][pdf-128] | `5.4` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. | Indica se há alguma atividade no relatório, ou há apenas atualização de informações reportadas. Este campo não é utilizado pela BM&amp;FBOVESPA. Este campo deve ser preenchido com padrão "true". |  |
| [128][pdf-128] | `5.5` |  | `SupplementaryData` | `SplmtryDt` | `[1..1]` | `+` |  | Additional information that cannot be captured in the structured elements and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [128][pdf-128] | `5.5.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [128][pdf-128] | `5.5.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [128][pdf-128] | `5.5.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

**SUPL.semt.002.001.10 - SecuritiesBalanceCustodyReportSDV10**

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [128][pdf-128] | `1.0` |  | `SubAccountDetailsExtension` | `SubAcctDtlsXtnsn` | `[1..1]` | `+` |  | Extension of details about the custody account. | Extensão dos detalhes sobre a conta de custódia. |  |
| [128][pdf-128] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/SubAcctDtls | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/SubAcctDtls |  |
| [128][pdf-128] | `1.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Provides investor account identification. | Fornece a identificação da conta do investidor. |  |
| [128][pdf-128] | `1.2.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| <a id="p-129"></a>[129][pdf-129] | `1.3` |  | `BalanceForSubAccount` | `BalForSubAcct` | `[1..1]` | `+` |  | Provides information about balance. | Fornece informações do saldo. |  |
| [129][pdf-129] | `1.3.1` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [129][pdf-129] | `1.3.2` |  | `FinancialInstrumentAttributes` | `FinInstrmAttrbts` | `[1..1]` | `+` |  | Elements characterising a financial instrument. | Elementos que caracterizam um instrumento financeiro. |  |
| [129][pdf-129] | `1.3.2.1` |  | `TickerSymbol` | `TckrSymb` | `[0..1]` | `TickerIdentifier` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Ticker that identifies a stock traded on a stock exchange. The Ticker Symbol is a short and convenient way of identifying a stock. Eg.: BVMF3 | Código que identifica um instrumento negociado/registrado em bolsa de valores. O símbolo é uma forma curta e conveniente de identificar um instrumento. Ex: BVMF3 |  |
| [129][pdf-129] | `1.3.2.2` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [129][pdf-129] | `1.3.3` |  | `AnalyticalBalanceDetails` | `AnlytclBalDtls` | `[0..*]` | `+` |  | Details of analytical balances. | Detalhes dos saldos analíticos. | `R2` |
| [129][pdf-129] | `1.3.3.1` |  | `AcquisitionDate` | `AcqstnDt` | `[0..1]` | `ISODate` | `date` | Provides Acquisition Date | Fornece a data de aquisição. |  |
| [129][pdf-129] | `1.3.3.2` |  | `AcquisitionPrice` | `AcqstnPric` | `[0..1]` | `ActiveCurrencyAndAmount` | `decimal`<br>`fractionDigits = 5`<br>`minInclusive = 0`<br>`totalDigits = 18` | Provides acquisition price. | Fornece o preço de aquisição. |  |
| [129][pdf-129] | `1.3.3.3` |  | `Quantity` | `Qty` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity of assets in custody, including those blocked. | Quantidade de ativos em custódia, inclusive os bloqueados. |  |
| [129][pdf-129] | `1.3.3.4` |  | `SecuritiesLendingIndicator` | `SctiesLndgInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicates whether the position was generated by borrowing ETF assets. | Indica se posição foi gerada por empréstimo de ativos de ETF. |  |
| [129][pdf-129] | `1.3.4` |  | `BlockedBalanceDetails` | `BlckdBalDtls` | `[0..*]` | `+` |  | Details of blocked balances. | Detalhes dos saldos bloqueados. | `R3` |
| <a id="p-130"></a>[130][pdf-130] | `1.3.4.1` |  | `BlockType` | `BlckTp` | `[1..1]` | `ExternalBlockTypeCode` | `string`<br>`maxLength = 2` | Provides Block Type Code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalBlockTypeCode in the file ExternalCodeLists_BVMF.xls | Informação do código do tipo de bloqueio. Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalBlockTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [130][pdf-130] | `1.3.4.2` |  | `StartBlockedBalanceDate` | `StartBlckdBalDt` | `[0..1]` | `ISODate` | `date` | Provides start blocked balance date. | Data do início do bloqueio do saldo. |  |
| [130][pdf-130] | `1.3.4.3` |  | `BlockExpirationDate` | `BlckXprtnDt` | `[0..1]` | `ISODate` | `date` | Expiration date of the block. | Data de expiração do bloqueio. |  |
| [130][pdf-130] | `1.3.4.4` |  | `BlockedQuantity` | `BlckdQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity of blocked assets. | Quantidade de ativos bloqueados. |  |

<a id="p-131"></a>

> PDF: [131][pdf-131]

<a id="sec-119"></a>

## BVBG.133.01 – CorporateActionMandatoryNotification

<a id="sec-120"></a>

### Funcionalidade

O arquivo CorporateActionMandatoryNotification é enviado pela B3 ao Agente de Custódia para comunicar Eventos Financeiros Provisionados.

<a id="sec-121"></a>

### Regras:

<a id="sec-122"></a>

#### R1

Este campo é de preenchimento obrigatório, se o campo 4.8.5 - StatusCode (Situação do Investidor) for preenchido com o domínio "E" .

<a id="sec-123"></a>

#### R2

Bloco de preenchimento obrigatório, somente se o campo 4.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras).

<a id="sec-124"></a>

#### R3

Campo de preenchimento obrigatório, somente se o campo 4.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras).

<a id="sec-125"></a>

### Estrutura da mensagem b3.261.01 - CorporateActionNotification

> Nota editorial: nas páginas 131–139, a última coluna ultrapassa a margem visível do PDF. A camada textual registra “Regra” no cabeçalho e “R1” na página 138. A coluna sem título entre OR e Message Item está vazia no cabeçalho original.

| PDF | INDEX | OR |  | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [131][pdf-131] | `1.0` |  |  | `ReportParameters` | `RptParams` | `[1..1]` | `+` |  | Provides the report parameters. | Fornece os parâmetros usados na geração do relatório. |  |
| [131][pdf-131] | `1.1` |  |  | `Frequency` | `Frqcy` | `[1..1]` | `EventFrequency6Code` | `string` | Frequency of the report. E.g: DAIL - Event takes place every day. ONDE - Event takes place on demand | Informa a regularidade em que o relatório é enviado. Exemplos: DAIL = Evento que ocorre todo dia ONDE = Evento que ocorre sobre demanda |  |
| [131][pdf-131] | `1.2` |  |  | `ReportNumber` | `RptNb` | `[0..1]` | `Exact5NumericText` | `string`<br>`pattern = [0-9]{5}` | Sequential number of the report. | Número dado ao relatório. |  |
| [131][pdf-131] | `1.3` |  |  | `ReportDateAndTime` | `RptDtAndTm` | `[1..1]` | `+` |  | Reference date of the information. | Data de referência da informação. |  |
| [131][pdf-131] | `1.3.1` |  |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [131][pdf-131]<a id="p-132"></a>–[132][pdf-132] | `1.4` |  |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. This field is not used by B3. This field should be filled with default "true". | Indica se existe atualização de atividade ou de informação no documento. Este campo não é utilizado pela B3, e deve ser preenchido com o valor padrão "true". |  |
| [132][pdf-132] | `1.5` |  |  | `NetPositionIdentification` | `NetPosId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by B3. This field should be filled with default "XXXX". | Este campo não é utilizado pela B3. Este campo deve ser preenchido com o valor default "XXXX". |  |
| [132][pdf-132] | `1.6` |  |  | `UpdateType` | `UpdTp` | `[1..1]` | `StatementUpdateType1Code` | `string` | Indicates whether the statement is complete or contains changes only. Valid values for this field are: COMP = Complete DELT = Delta | Indica se o documento é completo ou se contém somente alterações (diferenças). Os valores válidos para este campo são: COMP = Completo DELT = Delta |  |
| [132][pdf-132] | `2.0` |  |  | `PaginationInformation` | `PgntnInf` | `[1..1]` | `+` |  | Provides pagination information. | Fornece informação sobre a paginação. |  |
| [132][pdf-132] | `2.1` |  |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification for the group partitioned messages. | Identificação única para o conjunto de mensagens particionadas. |  |
| [132][pdf-132] | `2.1.1` |  |  | `PaginationIdentification` | `PgntnId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique identification for the group partitioned messages | Identificação única para o conjunto de mensagens particionadas. |  |
| [132][pdf-132] | `2.2` |  |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Page number of the message (within a statement) and continuation indicator to indicate that the statement is to continue or that the message is the last page of the statement. | Número da página da mensagem (dentro de uma instrução) e indicador de continuação, informando se é a última página ou se existem mais. |  |
| [132][pdf-132] | `2.2.1` |  |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [132][pdf-132] | `2.2.2` |  |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| <a id="p-133"></a>[133][pdf-133] | `3.0` |  |  | `CustodianIdentification` | `CtdnId` | `[1..1]` | `+` |  | Provides custodian identification. | Fornece dados de identificação do agente de custódia. |  |
| [133][pdf-133] | `3.1` |  |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificação única atribuída a uma instituição usando um schema de identificação proprietária. |  |
| [133][pdf-133] | `3.1.1` |  |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante. Exemplo: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [133][pdf-133] | `3.1.2` |  |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40 | Entidade que emitiu a identificação. Exemplo: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [133][pdf-133] | `3.1.3` |  |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g., CÓDIGO PARTICIPANTE BM&amp;FBOVESPA This field should be filled with default value = 39. | Código do tipo de documento. Exemplo: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| <a id="p-134"></a>[134][pdf-134] | `4.0` |  |  | `CorporateActionDetails` | `CorpActnDtls` | `[1..*]` | `+` |  | Provides details about corporation action event. | Fornece os detalhes dos eventos corporativos. |  |
| [134][pdf-134] | `4.1` |  |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference assigned by the central depository to unequivocally identify a corporate event (Process Number) ”. | Referência atribuída pela depositária central para identificar inequivocamente um evento corporativo (Número de Processo)” |  |
| [134][pdf-134] | `4.2` |  |  | `EventType` | `EvtTp` | `[1..1]` | `+` |  | Type of corporate action event. | Tipo de evento corporativo. |  |
| [134][pdf-134] | `4.2.1` |  |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Event type expressed as a proprietary code. | Tipo de evento expresso como um código proprietário. |  |
| [134][pdf-134] | `4.2.1.1` |  |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate event code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalEventTypeCode no in the file ExternalCodeLists_BVMF.xls. | Código do evento corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalEventTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [134][pdf-134] | `4.2.1.2` |  |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [134][pdf-134] | `4.3` |  |  | `MandatoryVoluntaryEventType` | `MndrVlntryEvtTp` | `[1..1]` | `+` |  | Specifies whether the event is mandatory, mandatory with options or voluntary. | Especifica se o evento é obrigatório, obrigatório com opções ou voluntário. |  |
| [134][pdf-134]<a id="p-135"></a>–[135][pdf-135] | `4.3.1` |  |  | `Code` | `Cd` | `[1..1]` | `CorporateActionMandatoryVoluntary1Code` | `string` | Standard code to specify whether the event is mandatory, mandatory with options or voluntary. Domain value: MAND = Mandatory VOLU = Voluntary | Código padrão para especificar se o evento é obrigatório, obrigatório com opções ou voluntário. Domínios válidos: MAND = Mandatório VOLU = Voluntário |  |
| [135][pdf-135] | `4.4` |  |  | `StatusCode` | `StsCd` | `[1..1]` | `Max10Text` | `string`<br>`maxLength = 10`<br>`minLength = 1` | Status corporate action code. Domain value: 2 - DEFINITIVO 4 - PENDENTE 5 - AUTORIZADO This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalCorporateActionStatusCode no in the file ExternalCodeLists_BVMF.xls. | Situação do evento corporativo. Domínios válidos: 2 - DEFINITIVO 4 - PENDENTE 5 - AUTORIZADO Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalCorporateActionStatusCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [135][pdf-135] | `4.5` |  |  | `PaymentDate` | `PmtDt` | `[1..1]` | `ISODate` | `date` | Payment date. | Data de pagamento. |  |
| [135][pdf-135] | `4.6` |  |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Identifies the financial instrument. | Identifica o instrumento financeiro. |  |
| [135][pdf-135]<a id="p-136"></a>–[136][pdf-136] | `4.6.1` |  |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2- character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [136][pdf-136] | `4.7` |  |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [136][pdf-136] | `4.8` | `{OR` |  | `CorporateActionMandatoryInformation` | `CorpActnMndrInf` | `[1..*]` | `+` |  | Provides information about corporation action mandatory. | Fornece informações sobre os eventos corporativos financeiros provisionados. |  |
| [136][pdf-136] | `4.8.1` |  |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Investor account identification. | Identificação da conta do investidor. |  |
| <a id="p-137"></a>[137][pdf-137] | `4.8.1.1` |  |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Unique identifier for an account. It is assigned by the account servicer using a proprietary identification scheme. | Identificador único para uma conta, usando um schema de identificação proprietária. |  |
| [137][pdf-137] | `4.8.1.1.1` |  |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| [137][pdf-137] | `4.8.2` |  |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [137][pdf-137] | `4.8.3` |  |  | `IncomeTaxRate` | `IncmTaxRate` | `[0..1]` | `PercentageRate` | `decimal`<br>`fractionDigits = 10`<br>`totalDigits = 11` | Define the income tax rate percentage. Rate expressed as a percentage, that is, in hundredths, for example, 0.7 is 7/10 of a percent, and 7.0 is 7%. | Define o percentual alíquota de imposto de renda. Taxa expressa em porcentagem, ou seja, em centésimos, por exemplo, 0.7 é 7/10 de um por cento e 7.0 é 7%. |  |
| [137][pdf-137] | `4.8.4` |  |  | `CorporateActionGrossValue` | `CorpActnGrssVal` | `[1..1]` | `RestrictedBVMFActiveOrHistoricCurrencyAnd12DecimalAmount` | `decimal`<br>`totalDigits = 28`<br>`fractionDigits = 12` | Gross corporate action value. | Valor bruto. |  |
| [137][pdf-137]<a id="p-138"></a>–[138][pdf-138] | `4.8.5` |  |  | `StatusCode` | `StsCd` | `[1..1]` | `Max10Text` | `string`<br>`maxLength = 10`<br>`minLength = 1` | Investor situation in relation to the corporate event. Domains values: A - Ativo E - Excluído This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external is ExternalInvestorCorporateEventStatusCode in the file ExternalCodeLists_BVMF.xls | Situação do investidor em relação ao evento corporativo. Valores válidos: A - Ativo E - Excluído Este campo requer uma lista de código externo. Esses códigos e valores foram feitas em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3.Neste caso o externo é ExternalInvestorCorporateEventStatusCode no arquivo ExternalCodeLists_BVMF.xls |  |
| [138][pdf-138] | `4.8.6` |  |  | `InvestorExclusionReason` | `InvstrExclsnRsn` | `[0..1]` | `ExternalInvestorReasonExclusionCorporateEventCode` | `int` | Provides the reason related to the exclusion of the investor in the corporate event. This field requires an external code list. These codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external file is ExternalInvestorReasonExclusionCorporateEventCode in the file ExternalCodeLists_BVMF.xls | Fornece o motivo relacionado a exclusão do investidor no evento corporativo. Este campo requer uma lista de códigos externos. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalInvestorReasonExclusionCorporateEventCode localizado no arquivo ExternalCodeLists_BVMF.xls | `R1` |
| [138][pdf-138] | `4.8.7` |  |  | `Quantity` | `Qty` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity base of the asset. | Quantidade base do ativo. |  |
| [138][pdf-138] | `4.8.8` |  |  | `AnalyticalBalanceInformation` | `AnlytclBalInf` | `[0..*]` | `+` |  | Provides information about analytical balance. | Fornece informação sobre o saldo analítico. |  |
| [138][pdf-138] | `4.8.8.1` |  |  | `Quantity` | `Qty` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity base of the asset. | Quantidade base do ativo. |  |
| [138][pdf-138]<a id="p-139"></a>–[139][pdf-139] | `4.8.8.2` |  |  | `CorporateActionGrossValue` | `CorpActnGrssVal` | `[1..1]` | `RestrictedBVMFActiveOrHistoricCurrencyAnd12DecimalAmount` | `decimal`<br>`totalDigits = 28`<br>`fractionDigits = 12` | Gross corporate action value. | Valor bruto. |  |

<a id="p-140"></a>

> PDF: [140][pdf-140]

<a id="sec-126"></a>

## BVBG.134.01 – CorporateActionVoluntaryNotification

<a id="sec-127"></a>

### Funcionalidade

O arquivo CorporateActionVoluntaryNotification é enviado pela B3 ao Agente de Custódia para comunicar Eventos Voluntários, diariamente, no processamento noturno ou por demanda.

<a id="sec-128"></a>

### Regras:

<a id="sec-129"></a>

#### R1

Este campo é de preenchimento obrigatório, se o campo 4.8.5 - StatusCode (Situação do Investidor) for preenchido com o domínio "E" .

<a id="sec-130"></a>

#### R2

Bloco de preenchimento obrigatório, somente se o campo 4.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras).

<a id="sec-131"></a>

#### R3

Campo de preenchimento obrigatório, somente se o campo 4.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras).

<a id="sec-132"></a>

### Estrutura da mensagem b3.261.01 – CorporateActionNotification

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [140][pdf-140] | `1.0` |  | `ReportParameters` | `RptParams` | `[1..1]` | `+` |  | Provides the report parameters. | Fornece os parâmetros usados na geração do relatório. |  |
| [140][pdf-140] | `1.1` |  | `Frequency` | `Frqcy` | `[1..1]` | `EventFrequency6Code` | `string` | Frequency of the report. E.g: DAIL - Event takes place every day. ONDE - Event takes place on demand | Informa a regularidade em que o relatório é enviado. Exemplos: DAIL = Evento que ocorre todo dia ONDE = Evento que ocorre sobre demanda |  |
| [140][pdf-140] | `1.2` |  | `ReportNumber` | `RptNb` | `[0..1]` | `Exact5NumericText` | `string`<br>`pattern = [0-9]{5}` | Sequential number of the report. | Número dado ao relatório. |  |
| [140][pdf-140] | `1.3` |  | `ReportDateAndTime` | `RptDtAndTm` | `[1..1]` | `+` |  | Reference date of the information. | Data de referência da informação. |  |
| [140][pdf-140] | `1.3.1` |  | `Date` | `Dt` | `[1..1]` | `ISODate` | `date` | Specified date. | Especifica uma data. |  |
| [140][pdf-140]<a id="p-141"></a>–[141][pdf-141] | `1.4` |  | `ActivityIndicator` | `ActvtyInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is activity or information update reported in the statement. This field is not used by B3. This field should be filled with default "true". | Indica se existe atualização de atividade ou de informação no documento. Este campo não é utilizado pela B3, e deve ser preenchido com o valor padrão "true". |  |
| [141][pdf-141] | `1.5` |  | `NetPositionIdentification` | `NetPosId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | This field is not used by B3. This field should be filled with default "XXXX". | Este campo não é utilizado pela B3. Este campo deve ser preenchido com o valor default "XXXX". |  |
| [141][pdf-141] | `1.6` |  | `UpdateType` | `UpdTp` | `[1..1]` | `StatementUpdateType1Code` | `string` | Indicates whether the statement is complete or contains changes only. Valid values for this field are: COMP = Complete DELT = Delta | Indica se o documento é completo ou se contém somente alterações (diferenças). Os valores válidos para este campo são: COMP = Completo DELT = Delta |  |
| [141][pdf-141] | `2.0` |  | `PaginationInformation` | `PgntnInf` | `[1..1]` | `+` |  | Provides pagination information. | Fornece informação sobre a paginação. |  |
| [141][pdf-141] | `2.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identification for the group partitioned messages. | Identificação única para o conjunto de mensagens particionadas. |  |
| [141][pdf-141] | `2.1.1` |  | `PaginationIdentification` | `PgntnId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique identification for the group partitioned messages | Identificação única para o conjunto de mensagens particionadas. |  |
| [141][pdf-141] | `2.2` |  | `Pagination` | `Pgntn` | `[1..1]` | `+` |  | Page number of the message (within a statement) and continuation indicator to indicate that the statement is to continue or that the message is the last page of the statement. | Número da página da mensagem (dentro de uma instrução) e indicador de continuação, informando se é a última página ou se existem mais. |  |
| [141][pdf-141] | `2.2.1` |  | `PageNumber` | `PgNb` | `[1..1]` | `Max5NumericText` | `string`<br>`pattern = [0-9]{1,5}` | Page number. | Número da página. |  |
| [141][pdf-141] | `2.2.2` |  | `LastPageIndicator` | `LastPgInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates the last page. | Indica se é a última página do relatório. |  |
| [141][pdf-141] | `3.0` |  | `CustodianIdentification` | `CtdnId` | `[1..1]` | `+` |  | Provides custodian identification. | Fornece dados de identificação do agente de custódia. |  |
| [141][pdf-141] | `3.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificação única atribuída a uma instituição usando um schema de identificação proprietária. |  |
| [141][pdf-141]<a id="p-142"></a>–[142][pdf-142] | `3.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso, o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante. Exemplo: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [142][pdf-142] | `3.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40 | Entidade que emitiu a identificação. Exemplo: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [142][pdf-142] | `3.1.3` |  | `SchemeName` | `SchmeNm` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g., CÓDIGO PARTICIPANTE BM&amp;FBOVESPA This field should be filled with default value = 39. | Código do tipo de documento. Exemplo: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [142][pdf-142] | `4.0` |  | `CorporateActionDetails` | `CorpActnDtls` | `[1..*]` | `+` |  | Provides details about corporation action event. | Fornece os detalhes dos eventos corporativos. |  |
| [142][pdf-142] | `4.1` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference assigned by the central depository to unequivocally identify a corporate event (Process Number) ”. | Referência atribuída pela depositária central para identificar inequivocamente um evento corporativo (Número de Processo)” |  |
| [142][pdf-142] | `4.2` |  | `EventType` | `EvtTp` | `[1..1]` | `+` |  | Type of corporate action event. | Tipo de evento corporativo. |  |
| [142][pdf-142] | `4.2.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Event type expressed as a proprietary code. | Tipo de evento expresso como um código proprietário. |  |
| [142][pdf-142] | `4.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate event code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalEventTypeCode no in the file ExternalCodeLists_BVMF.xls. | Código do evento corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalEventTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [142][pdf-142] | `4.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| <a id="p-143"></a>[143][pdf-143] | `4.3` |  | `MandatoryVoluntaryEventType` | `MndrVlntryEvtTp` | `[1..1]` | `+` |  | Specifies whether the event is mandatory, mandatory with options or voluntary. | Especifica se o evento é obrigatório, obrigatório com opções ou voluntário. |  |
| [143][pdf-143] | `4.3.1` |  | `Code` | `Cd` | `[1..1]` | `CorporateActionMandatoryVoluntary1Code` | `string` | Standard code to specify whether the event is mandatory, mandatory with options or voluntary. Domain value: MAND = Mandatory VOLU = Voluntary | Código padrão para especificar se o evento é obrigatório, obrigatório com opções ou voluntário. Domínios válidos: MAND = Mandatório VOLU = Voluntário |  |
| [143][pdf-143] | `4.4` |  | `StatusCode` | `StsCd` | `[1..1]` | `Max10Text` | `string`<br>`maxLength = 10`<br>`minLength = 1` | Status corporate action code. Domain value: 2 - DEFINITIVO 4 - PENDENTE 5 - AUTORIZADO This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalCorporateActionStatusCode no in the file ExternalCodeLists_BVMF.xls. | Situação do evento corporativo. Domínios válidos: 2 - DEFINITIVO 4 - PENDENTE 5 - AUTORIZADO Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalCorporateActionStatusCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [143][pdf-143] | `4.5` |  | `PaymentDate` | `PmtDt` | `[1..1]` | `ISODate` | `date` | Payment date. | Data de pagamento. |  |
| [143][pdf-143] | `4.6` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Identifies the financial instrument. | Identifica o instrumento financeiro. |  |
| [143][pdf-143]<a id="p-144"></a>–[144][pdf-144] | `4.6.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [144][pdf-144] | `4.7` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the instrument Code that identifies the asset version. The pair "ISIN" + "Distribution Identification" is required for instruments that have a depositary, such as stocks and gold. There is no distribution for derivatives. | Código de distribuição do papel Este código identifica a versão do ativo. O par "ISIN" + "Código de Distribuição" é necessário para instrumentos que têm depositária, como ações e ouro. Não há distribuição de derivativos. |  |
| [144][pdf-144] | `4.9` | `OR}` | `CorporateActionVoluntaryInformation` | `CorpActnVlntryInf` | `[1..1]` | `+` |  | Provides information about corporate action voluntary. | Fornece informações sobre os eventos corporativos voluntários. |  |
| [144][pdf-144] | `4.9.1` |  | `RetractionPossibilityIndicator` | `RtrnPsbyInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is a possibility of retraction. | Indica se há possibilidade de retratação. | `R3` |
| [144][pdf-144] | `4.9.2` |  | `TotalExerciseIndicator` | `TtlExrcInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether the voluntary event requires total exercise. | Indica se o evento voluntário exige o exercício total. |  |
| [144][pdf-144] | `4.9.3` |  | `ExercisePeriod` | `ExrcPrd` | `[1..1]` | `+` |  | Provides the exercise period. | Fornece o período do exercício. |  |
| [144][pdf-144] | `4.9.3.1` |  | `FromDate` | `FrDt` | `[1..1]` | `ISODate` | `date` | Date at which the range starts. | Data início |  |
| [144][pdf-144] | `4.9.3.2` |  | `ToDate` | `ToDt` | `[1..1]` | `ISODate` | `date` | Date at which the range ends. | Data Fim |  |
| <a id="p-145"></a>[145][pdf-145] | `4.9.4` |  | `CompensationPossibilityIndicator` | `CompstnPsbyInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicates whether there is a possibility of compensation. | Indica se há a possibilidade de compensação. | `R3` |
| [145][pdf-145] | `4.9.5` |  | `LeftoversPossibilityIndicator` | `LftsPsbyInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicates if there is a possibility of leftovers. | Indica se há possibilidade de sobras. | `R3` |
| [145][pdf-145] | `4.9.6` |  | `MaximumAllowableQuantity` | `MaxAllwblQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Provides the maximum complementary quantity allowed. | Fornece a quantidade máxima complementar permitida. | `R3` |
| [145][pdf-145] | `4.9.7` |  | `CorporateActionVoluntaryDetails` | `CorpActnVlntryDtls` | `[1..*]` | `+` |  | Provides details about the investor, subaccount and additional information on leftovers and subscriptions. | Fornece detalhes sobre o investidor, carteira e informações adicionais de sobras e subscrições. |  |
| [145][pdf-145] | `4.9.7.1` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `+` |  | Investor account identification. | Identificação da conta do investidor. |  |
| [145][pdf-145] | `4.9.7.1.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Unique identifier for an account. It is assigned by the account servicer using a proprietary identification scheme. | Identificador único para uma conta, usando um schema de identificação proprietária. |  |
| [145][pdf-145] | `4.9.7.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Number account identification. Unique identification for the account investors. e.g 115 = Account Number | Número de identificação da conta. Identificação única para a conta do investidor. Ex: 115 = Número da Conta |  |
| [145][pdf-145] | `4.9.7.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [145][pdf-145] | `4.9.7.3` |  | `AvailableQuantity` | `AvlblQty` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Available quantity of the asset. | Quantidade disponível do ativo. |  |
| [145][pdf-145] | `4.9.7.4` |  | `RequestQuantity` | `ReqQty` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Provides the quantity requested. | Fornece a quantidade solicitada. |  |
| [145][pdf-145] | `4.9.7.5` |  | `AdditionalInformation` | `AddtlInf` | `[0..1]` | `+` |  | Provides additional information about subscriptions and surplus. | Fornece informações complementares sobre subscrições e sobras. | `R2` |
| [145][pdf-145] | `4.9.7.5.1` |  | `SubscriptionLeftoversIndicator` | `SbcptLftsInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates if there is participation in the subscription leftovers. | Indica se há participação nas sobras de subscrição. |  |
| [145][pdf-145]<a id="p-146"></a>–[146][pdf-146] | `4.9.7.5.2` |  | `RetractionParticipationType` | `RtrnPrtcptnTp` | `[0..1]` | `ExternalRetractionParticipationTypeCode` | `string`<br>`maxLength = 1` | Informs the type of retraction adopted by the investor. This field requires an external code list. These codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external file is ExternalRetractionParticipationTypeCode in the file ExternalCodeLists_BVMF.xls | Informa o tipo de retratação adotada pelo investidor. Este campo requer uma lista de códigos externos. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção flexível de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalRetractionParticipationTypeCode localizado no arquivo ExternalCodeLists_BVMF.xls |  |
| [146][pdf-146] | `4.9.7.5.3` |  | `AdditionalRequestedQuantity` | `AddtlReqdQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Provide the requested additional quantity. | Fornece a quantidade solicitada complementar. |  |
| [146][pdf-146] | `4.9.7.5.4` |  | `AttendQuantity` | `AtndQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Provides the complementary quantity attend. | Fornece a quantidade complementar atendida. |  |
| [146][pdf-146] | `4.9.7.5.5` |  | `AssignmentRequestedQuantity` | `AssgnmtReqdQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Informs the number of assignment requests made for subscription and surplus events. | Informa a quantidade de pedidos de cessão realizados para eventos de subscrição e sobras. |  |
| [146][pdf-146] | `4.9.7.5.6` |  | `CompensationIndicator` | `CompstnInd` | `[1..1]` | `YesNoIndicator` | `boolean` | Indicates whether the investor has chosen to compensate the subscription or surplus or not. | Indica se o investidor optou por compensar ou não a subscrição ou sobras. |  |

<a id="p-147"></a>

> PDF: [147][pdf-147]

<a id="sec-133"></a>

## seev.033.001.11 - CorporateActionInstructionV11

<a id="sec-134"></a>

### Funcionalidade

A mensagem CorporateActionInstructionV11 é enviada pelo Agente de Custódia a B3 para comunicar instruções para exercício de eventos voluntários.

<a id="sec-135"></a>

### Regras:

<a id="sec-136"></a>

#### R1

Campo de preenchimento obrigatório, somente se o campo 2.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras). Nestas condições, na ausência de indicação, o exercício assumirá a opção default sobras "Sim".

<a id="sec-137"></a>

#### R2

Campo de preenchimento obrigatório, somente se o campo 2.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição) e existir a existir a hipótese de opção por Retratação. Nestas condições, na ausência de indicação, o exercício assumirá a opção default sobras "Não" retrata.

<a id="sec-138"></a>

#### R3

Campo de preenchimento obrigatório, somente se o campo 2.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras) e existir a hipótese de manifestação por montante adicional. Nestas condições, na ausência de indicação, o exercício assumirá a opção default montante adicional solicitado igual a "0".

<a id="sec-139"></a>

#### R4

Campo de preenchimento obrigatório, somente se o campo 2.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras) e existe hipótese de compensação. Nestas condições, na ausência de indicação, o exercício assumirá a opção default "Não" Compensa.

<a id="sec-140"></a>

#### R5

Campo de preenchimento obrigatório, somente se o campo 2.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição) e o campo 4.4.1.1.1.1 - Unit for preenchido com "0" (Zero).

<a id="sec-141"></a>

#### R6

Se a intenção do investidor for realizar a cessão de seus direitos para o livro, o valor informado no campo 2.2.1.1 - Identification (Tipo do Evento) deverá ser igual a ("0050" – Subscrição), este campo deverá ser preenchido com "0" (Zero) e a quantidade a ser retirada do livro (Cessão) deverá ser informada no campo 1.6 - AssignmentRequestedQuantity.

<a id="sec-142"></a>

### Estrutura da mensagem seev.033.001.11 - CorporateActionInstructionV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [147][pdf-147] | `1.0` |  | `OtherDocumentIdentification` | `OthrDocId` | `[1..1]` | `+` |  | Unique transaction ID. | Identificação única da transação. |  |
| [147][pdf-147]<a id="p-148"></a>–[148][pdf-148] | `1.1` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Unique identifier of the message assigned either by the account servicer or the account owner. | Identificador único da mensagem atribuído pelo gestor da conta ou pelo proprietário da conta. |  |
| [148][pdf-148] | `1.1.1` |  | `AccountOwnerDocumentIdentification` | `AcctOwnrDocId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta). | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta). |  |
| [148][pdf-148] | `2.0` |  | `CorporateActionGeneralInformation` | `CorpActnGnlInf` | `[1..1]` | `+` |  | General information about the corporate action event. | Informações gerais sobre o evento de ação corporativa. |  |
| [148][pdf-148] | `2.1` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference assigned by the central depository to unequivocally identify a corporate event (Process Number) ”. | Referência atribuída pela depositária central para identificar inequivocamente um evento corporativo (Número de Processo)” |  |
| [148][pdf-148] | `2.2` |  | `EventType` | `EvtTp` | `[1..1]` | `+` |  | Type of corporate event. | Tipo de evento corporativo. |  |
| [148][pdf-148] | `2.2.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Event types expressed as a proprietary code. | Tipos de eventos expressos como um código proprietário. |  |
| [148][pdf-148] | `2.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate event code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalEventTypeCode no in the file ExternalCodeLists_BVMF.xls. | Código do evento corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalEventTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [148][pdf-148]<a id="p-149"></a>–[149][pdf-149] | `2.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [149][pdf-149] | `3.0` |  | `AccountDetails` | `AcctDtls` | `[1..1]` | `+` |  | General information about the safekeeping account, owner and account balance. | Informações gerais sobre a conta de custódia, proprietário e saldo da conta. |  |
| [149][pdf-149] | `3.1` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Custodian identification. | Identificação do agente de custódia. |  |
| [149][pdf-149] | `3.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [149][pdf-149] | `3.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| <a id="p-150"></a>[150][pdf-150] | `3.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [150][pdf-150] | `3.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [150][pdf-150] | `3.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Custody account identification. | Identificação da conta de custódia. |  |
| [150][pdf-150] | `4.0` |  | `CorporateActionInstruction` | `CorpActnInstr` | `[1..1]` | `+` |  | Information about the corporate action instruction | Informações sobre a instrução de ação corporativa. |  |
| [150][pdf-150] | `4.1` |  | `OptionNumber` | `OptnNb` | `[1..1]` | `+` |  | Number identifying the available corporate action options. | Número que identifica as opções de ação corporativa disponíveis. |  |
| [150][pdf-150] | `4.1.1` |  | `Code` | `Cd` | `[1..1]` | `OptionNumber1Code` | `string` | This field is not used in B3 and must be filled with the default value = "UNSO" | Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "UNSO" |  |
| [150][pdf-150] | `4.2` |  | `OptionType` | `OptnTp` | `[1..1]` | `+` |  | Specifies the corporate action options available to the account owner. | Especifica as opções de ação corporativa disponíveis para o proprietário da conta. |  |
| [150][pdf-150] | `4.2.1` |  | `Code` | `Cd` | `[1..1]` | `CorporateActionOption16Code` | `string` | Option type expressed as an ISO 20022 code. The valid code is"EXER" . | Tipo de opção expresso como um código ISO 20022. O código válido é EXER. |  |
| [150][pdf-150] | `4.3` |  | `SecurityIdentification` | `SctyId` | `[1..1]` | `+` |  | Identifies the financial instrument. | Identifica o instrumento financeiro. |  |
| [150][pdf-150]<a id="p-151"></a>–[151][pdf-151]<a id="p-152"></a>–[152][pdf-152] | `4.3.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| [152][pdf-152] | `4.4` |  | `SecuritiesQuantityOrInstructedAmount` | `SctiesQtyOrInstdAmt` | `[1..1]` | `+` |  | Provides information about securities quantity linked to a corporate action option. | Fornece informações sobre a quantidade de títulos vinculados a uma opção de ação corporativa. |  |
| [152][pdf-152] | `4.4.1` |  | `SecuritiesQuantity` | `SctiesQty` | `[1..1]` | `+` |  | Quantity of securities to which this instruction applies. | Fornece informações sobre a quantidade de títulos vinculados a uma opção de ação corporativa. |  |
| [152][pdf-152] | `4.4.1.1` |  | `InstructedQuantity` | `InstdQty` | `[1..1]` | `+` |  | Quantity of securities to which this instruction applies. | Quantidade de títulos aos quais esta instrução se aplica. | `R6` |
| [152][pdf-152] | `4.4.1.1.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumento financeiro em unidades, valor nominal original ou valor nominal atual. |  |
| [152][pdf-152] | `4.4.1.1.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [152][pdf-152] | `4.4.1.2` |  | `AdditionalRoundUpQuantity` | `AddtlRndUpQty` | `[0..1]` | `+` |  | Quantity of additional shares requested due to the difference of "round-up against payment" practice between the account servicer and the account holder. | Quantidade de ações adicionais solicitadas devido à diferença de prática de “arredondamento contra pagamento” entre o gestor de conta e o titular da conta. | `R3` |
| [152][pdf-152] | `4.4.1.2.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [152][pdf-152]<a id="p-153"></a>–[153][pdf-153] | `5.0` |  | `SupplementaryData` | `SplmtryDt` | `[1..1]` | `+` |  | Additional information that can´t be captured in the structured fields and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [153][pdf-153] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [153][pdf-153] | `5.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [153][pdf-153] | `5.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-143"></a>

### SUPL.seev.033.001.11 - CorporateActionInstructionSDV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [153][pdf-153] | `1.0` |  | `CorporateActionInstructionExtension` | `CorpActnInstrXtnsn` | `[1..1]` | `+` |  | Extension of the corporate action instruction information block. | Extensão do bloco de informações sobre a instrução de ação corporativa. |  |
| [153][pdf-153]<a id="p-154"></a>–[154][pdf-154] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/CorpActnInstrV11/CorpActnInstr | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/CorpActnInstrV11/CorpActnInstr |  |
| [154][pdf-154] | `1.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [154][pdf-154] | `1.3` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the paper corresponding to the active state of law. | Número de distribuição do papel. |  |
| [154][pdf-154] | `1.4` |  | `SubscriptionSurplusParticipationIndicator` | `SbcptSrpsPrtcptnInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicator of participation in unsubscribed shares. | Indicador de participação nas sobras de subscrição. | `R1` |
| [154][pdf-154] | `1.5` |  | `RetractionType` | `RtrnTp` | `[0..1]` | `ExternalRetractionTypeCode` | `string`<br>`maxLength = 1`<br>`minLength = 1` | Retraction Type. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalRetractionTypeCode no in the file ExternalCodeLists_BVMF.xls. | Tipo de retratação. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalRetractionTypeCode no arquivo ExternalCodeLists_BVMF.xls. | `R2` |
| [154][pdf-154] | `1.6` |  | `AssignmentRequestedQuantity` | `AssgnmtReqdQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Informs the number of assignment requests made for subscription and events. | Informa a quantidade de pedidos de cessão realizados para eventos de subscrição. | `R5` |
| [154][pdf-154] | `1.7` |  | `CompensationIndicator` | `CompstnInd` | `[0..1]` | `YesNoIndicator` | `boolean` | Indicates whether the investor has chosen to compensate the subscription or surplus or not. | Indica se o investidor optou por compensar ou não a subscrição ou sobras. | `R4` |

<a id="sec-144"></a>

## seev.034.001.12 - CorporateActionInstructionStatusAdviceV12

<a id="sec-145"></a>

### Funcionalidade

A mensagem CorporateActionInstructionStatusAdviceV12 pela B3 ao Agente de Custódia para Comunicar o processamento ou a rejeição das instruções de exercício de eventos voluntários

<a id="p-155"></a>

> PDF: [155][pdf-155]

<a id="sec-146"></a>

### Regras:

**N/A.**

<a id="sec-147"></a>

### Estrutura da mensagem seev.034.001.12 - CorporateActionInstructionStatusAdviceV12

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [155][pdf-155] | `1.0` |  | `InstructionIdentification` | `InstrId` | `[1..1]` | `+` |  | Unique transaction ID. | Identificação única da transação. |  |
| [155][pdf-155] | `1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transaction generated by B3. | Identificação da transação gerada pela B3. |  |
| [155][pdf-155] | `2.0` |  | `CorporateActionGeneralInformation` | `CorpActnGnlInf` | `[1..1]` | `+` |  | General information about the corporate action event. | Informações gerais sobre o evento de ação corporativa. |  |
| [155][pdf-155] | `2.1` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference assigned by the account servicer to unambiguously identify a corporate action event. | Referência atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. |  |
| [155][pdf-155] | `2.2` |  | `EventType` | `EvtTp` | `[1..1]` | `+` |  | Type of corporate event. | Tipo de evento corporativo. |  |
| [155][pdf-155] | `2.2.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Event types expressed as a proprietary code. | Tipos de eventos expressos como um código proprietário. |  |
| [155][pdf-155] | `2.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate event code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalEventTypeCode no in the file ExternalCodeLists_BVMF.xls. | Código do evento corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalEventTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| <a id="p-156"></a>[156][pdf-156] | `2.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [156][pdf-156] | `3.0` |  | `CorporateActionInstruction` | `CorpActnInstr` | `[1..1]` | `+` |  | Information about the corporate action instruction. | Informações sobre a instrução de ação corporativa. |  |
| [156][pdf-156] | `3.1` |  | `OptionNumber` | `OptnNb` | `[1..1]` | `+` |  | Number identifying the available corporate action options. | Número que identifica as opções de ação corporativa disponíveis. |  |
| [156][pdf-156] | `3.1.1` |  | `Code` | `Cd` | `[1..1]` | `OptionNumber1Code` | `string` | This field is not used in B3 and must be filled with the default value = "UNSO" | Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "UNSO" |  |
| [156][pdf-156] | `3.2` |  | `OptionType` | `OptnTp` | `[1..1]` | `+` |  | Specifies the corporate action options available to the account owner. | Número que identifica as opções de ação corporativa disponíveis. |  |
| [156][pdf-156] | `3.2.1` |  | `Code` | `Cd` | `[1..1]` | `CorporateActionOption16Code` | `string` | Option type expressed as an ISO 20022 code. The valid code is"EXER" . | Tipo de opção expresso como um código ISO 20022. O código válido é EXER. |  |
| [156][pdf-156] | `3.3` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Custodian identification. | Identificação do agente de custódia. |  |
| [156][pdf-156] | `3.3.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [156][pdf-156]<a id="p-157"></a>–[157][pdf-157] | `3.3.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [157][pdf-157] | `3.3.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [157][pdf-157] | `3.3.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [157][pdf-157] | `4.0` |  | `InstructionProcessingStatus` | `InstrPrcgSts` | `[1..1]` | `+` |  | Information about the processing status of the instruction. | Informações sobre o status de processamento da instrução. |  |
| [157][pdf-157] | `4.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary status related to an instruction. | Status proprietário relacionado a uma instrução. |  |
| [157][pdf-157] | `4.1.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary identification of the status related to an instruction. | Identificação do status relacionado a uma instrução. |  |
| [157][pdf-157] | `4.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate Event Instruction Status Code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalCorporateActionInstructionStatusCode no in the file ExternalCodeLists_BVMF.xls. | Código do Status da Instrução de Evento Corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalCorporateActionInstructionStatusCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [157][pdf-157]<a id="p-158"></a>–[158][pdf-158] | `4.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [158][pdf-158] | `4.1.2` |  | `ProprietaryReason` | `PrtryRsn` | `[0..*]` | `+` |  | Proprietary identification of the reason related to a proprietary status. | Identificação proprietária da razão relacionada a um status de propriedade. |  |
| [158][pdf-158] | `4.1.2.1` |  | `AdditionalReasonInformation` | `AddtlRsnInf` | `[0..1]` | `Max210Text` | `string`<br>`maxLength = 210`<br>`minLength = 1` | Provides additional information about the processed instruction. | Fornece informações adicionais sobre a instrução processada. |  |
| [158][pdf-158] | `5.0` |  | `SupplementaryData` | `SplmtryDt` | `[1..1]` | `+` |  | Additional information that can‘t be captured in the structured fields and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [158][pdf-158] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [158][pdf-158] | `5.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [158][pdf-158] | `5.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |
| [158][pdf-158] |  |  |  |  |  |  |  |  |  |  |

<a id="p-159"></a>

> PDF: [159][pdf-159]

<a id="sec-148"></a>

### SUPL.seev.034.001.12 - CorporateActionInstructionStatusAdviceSDV12

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [159][pdf-159] | `1.0` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification assigned to the message sent by B3, in response to the message sent by the participant. | Identificação atribuída para a mensagem enviada pela B3, em resposta a mensagem enviada pelo participante. |  |
| [159][pdf-159] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/CorpActnInstrStsAdvcV12 | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/CorpActnInstrStsAdvcV12 |  |
| [159][pdf-159] | `1.2` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the account owner (or the instructing party managing the account). | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta). |  |

<a id="sec-149"></a>

## seev.040.001.10 - CorporateActionInstructionCancellationRequestV10

<a id="sec-150"></a>

### Funcionalidade

A mensagem CorporateActionInstructionCancellationRequestV10 é enviada pelo Agente de Custódia a B3 para comunicar o cancelamento de instruções de exercício de eventos voluntários.

<a id="sec-151"></a>

### Regras:

<a id="sec-152"></a>

#### R1

Para os eventos cujo valor do campo 2.2.1.1 - Identification (Tipo do Evento) for igual a ( "0050" – Subscrição ou "0099" – Sobras), que possuem parâmetros adicionais à quantidade exercida (Sobras Sim/Não, Montante Adicional, Retratação, Compensar Sim/Não), é necessário o cancelamento total do exercício, para o envio de nova instrução que permita o ajuste destes parâmetros adicionais atrelados ao exercício destes eventos. Um Cancelamento Parcial irá gerar o cancelamento automático da quantidade de montante adicional solicitada, mantendo os demais parâmetros informados no exercício, inalterados.

<a id="p-160"></a>

> PDF: [160][pdf-160]

<a id="sec-153"></a>

#### R2

Preenchimento permitido somente para a solicitação de cancelamento de cessão de direitos, em que o pedido de cessão foi realizado na mesma data, nestas condições, o campo 2.2.1.1 - Identification (Tipo do Evento) deve estar preenchido com ("0050" – Subscrição) e o campo 4.3.1.1 - Unit deve ser preenchido com "0" (Zero).

<a id="sec-154"></a>

### Estrutura da mensagem seev.040.001.10 - CorporateActionInstructionCancellationRequestV10

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [160][pdf-160] | `1.0` |  | `InstructionIdentification` | `InstrId` | `[1..1]` | `+` |  | Unique transaction ID. | Identificação única da transação. |  |
| [160][pdf-160] | `1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique transaction ID, known by the participant. | Identificação única da transação, conhecida pelo participante. |  |
| [160][pdf-160] | `2.0` |  | `CorporateActionGeneralInformation` | `CorpActnGnlInf` | `[1..1]` | `+` |  | General information about the corporate action event. | Informações gerais sobre o evento de ação corporativa. |  |
| [160][pdf-160] | `2.1` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference assigned by the central depository to unequivocally identify a corporate event (Process Number) ”. | Referência atribuída pela depositária central para identificar inequivocamente um evento corporativo (Número de Processo)” |  |
| [160][pdf-160] | `2.2` |  | `EventType` | `EvtTp` | `[1..1]` | `+` |  | Type of corporate event. | Tipo de evento corporativo. |  |
| [160][pdf-160] | `2.2.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Event types expressed as a proprietary code. | Tipos de eventos expressos como um código proprietário. |  |
| [160][pdf-160]<a id="p-161"></a>–[161][pdf-161] | `2.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate event code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalEventTypeCode no in the file ExternalCodeLists_BVMF.xls. | Código do evento corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalEventTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [161][pdf-161] | `2.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [161][pdf-161] | `2.3` |  | `FinancialInstrumentIdentification` | `FinInstrmId` | `[1..1]` | `+` |  | Identification of the security concerned by the corporate action. | Identificação do instrumento financeiro envolvida pela ação corporativa. |  |
| [161][pdf-161] | `2.3.1` |  | `ISIN` | `ISIN` | `[1..1]` | `ISINOct2015Identifier` | `string`<br>`pattern = [A-Z]{2,2}[A-Z0-9]{9,9}[0-9]{1,1}` | International Securities Identification Number (ISIN). A numbering system designed by the United Nation's International Organisation for Standardisation (ISO). The ISIN is composed of a 2-character prefix representing the country of issue, followed by the national security number (if one exists), and a check digit. Each country has a national numbering agency that assigns ISIN numbers for securities in that country. | INTERNATIONAL SECURITIES IDENTIFICATION NUMBER - É uma padronização internacional na codificação de títulos financeiros, atribuindo a cada ativo um código único de identificação. O código para os títulos e valores mobiliários brasileiros apresenta a estrutura BR AAAA BBB CC 7 onde: a) os dois primeiros caracteres (BR) identificam o código do BRASIL. b) os quatro caracteres (AAAA) são alfanuméricos e identificam o emissor. c) os três caracteres (BBB) são alfanuméricos e identificam o tipo de ativo, podendo ter seqüência automática na segunda posição (Seqüência 1) e na terceira posição (Seqüência 2) ou não ter qualquer seqüência. d) os dois caracteres (CC) são alfanuméricos e identificam a espécie, quando se tratar de ações, ou representam uma seqüência automática, para identificar cada emissão de título e valor mobiliário, quando se tratar de outras categorias. e) o último caracter (7) é o dígito de controle |  |
| <a id="p-162"></a>[162][pdf-162] | `3.0` |  | `AccountDetails` | `AcctDtls` | `[1..1]` | `+` |  | General information about the safekeeping account and the account owner. | Informações gerais sobre a conta de custódia e o proprietário da conta. |  |
| [162][pdf-162] | `3.1` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Custodian identification. | Identificação do agente de custódia. |  |
| [162][pdf-162] | `3.1.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [162][pdf-162] | `3.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [162][pdf-162] | `3.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [162][pdf-162] | `3.1.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [162][pdf-162] | `3.2` |  | `SafekeepingAccount` | `SfkpgAcct` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Custody account identification. | Identificação da conta de custódia. |  |
| [162][pdf-162] | `4.0` |  | `CorporateActionInstruction` | `CorpActnInstr` | `[1..1]` | `+` |  | Information about the corporate action option. | Informações sobre a opção de ação corporativa. |  |
| [162][pdf-162] | `4.1` |  | `OptionNumber` | `OptnNb` | `[1..1]` | `+` |  | Number identifying the available corporate action options. | Número que identifica as opções de ação corporativa disponíveis. |  |
| <a id="p-163"></a>[163][pdf-163] | `4.1.1` |  | `Code` | `Cd` | `[1..1]` | `OptionNumber1Code` | `string` | This field is not used in B3 and must be filled with the default value = "UNSO" | Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "UNSO" |  |
| [163][pdf-163] | `4.2` |  | `OptionType` | `OptnTp` | `[1..1]` | `+` |  | Specifies the corporate action options available to the account owner. | Especifica as opções de ação corporativa disponíveis para o proprietário da conta. |  |
| [163][pdf-163] | `4.2.1` |  | `Code` | `Cd` | `[1..1]` | `CorporateActionOption16Code` | `string` | Option type expressed as an ISO 20022 code. The valid code is"EXER" . | Tipo de opção expresso como um código ISO 20022. O código válido é EXER. |  |
| [163][pdf-163] | `4.3` |  | `InstructedQuantity` | `InstdQty` | `[1..1]` | `+` |  | Quantity of securities to which this instruction applies. | Quantidade de títulos aos quais esta instrução se aplica. | `R1` |
| [163][pdf-163] | `4.3.1` |  | `Quantity` | `Qty` | `[1..1]` | `+` |  | Quantity of financial instrument in units, original face amount or current face amount. | Quantidade de instrumento financeiro em unidades, valor nominal original ou valor nominal atual. |  |
| [163][pdf-163] | `4.3.1.1` |  | `Unit` | `Unit` | `[1..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Quantity expressed as a number. | Quantidade expressa em um valor numérico. |  |
| [163][pdf-163] | `5.0` |  | `SupplementaryData` | `SplmtryDt` | `[1..1]` | `+` |  | Additional information that can’t be captured in the structured fields and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [163][pdf-163] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [163][pdf-163] | `5.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [163][pdf-163] | `5.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="p-164"></a>

> PDF: [164][pdf-164]

<a id="sec-155"></a>

### SUPL.seev.040.001.10 - CorporateActionInstructionCancellationRequestV10

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [164][pdf-164] | `1.0` |  | `CorporateActionInstructionExtension` | `CorpActnInstrXtnsn` | `[1..1]` | `+` |  | Extension of the corporate action instruction information block. | Extensão do bloco de informações sobre a instrução de ação corporativa. |  |
| [164][pdf-164] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/CorpActnInstrCxlReqV10/CorpActnInstr | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/CorpActnInstrCxlReqV10/CorpActnInstr |  |
| [164][pdf-164] | `1.2` |  | `SubAccount` | `SubAcct` | `[1..1]` | `Max5Text` | `string`<br>`maxLength = 5`<br>`minLength = 1` | Identification of the sub account. | Identificação da carteira na depositária. |  |
| [164][pdf-164] | `1.3` |  | `DistributionIdentification` | `DstrbtnId` | `[1..1]` | `int` | `int` | Distribution code of the paper corresponding to the active state of law. | Número de distribuição do papel. |  |
| [164][pdf-164] | `1.4` |  | `AssignmentRequestedQuantity` | `AssgnmtReqdQty` | `[0..1]` | `DecimalNumber` | `decimal`<br>`fractionDigits = 17`<br>`totalDigits = 18` | Informs the number of assignment requests made for subscription events. | Informa a quantidade de pedidos de cessão realizados para eventos de subscrição. | `R2` |

<a id="sec-156"></a>

## seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11

<a id="sec-157"></a>

### Funcionalidade

A mensagem CorporateActionInstructionCancellationRequestStatusAdviceV11 pela B3 ao Agente de Custódia para comunicar o processamento ou a rejeição das instruções de cancelamento do exercício de eventos voluntários;

<a id="sec-158"></a>

### Regras:

**N/A.**

<a id="p-165"></a>

> PDF: [165][pdf-165]

<a id="sec-159"></a>

### Estrutura da mensagem seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [165][pdf-165] | `1.0` |  | `InstructionCancellationRequestIdentification` | `InstrCxlReqId` | `[1..1]` | `+` |  | Unique transaction ID. | Identificação única da transação. |  |
| [165][pdf-165] | `1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification of the transaction generated by B3. | Identificação da transação gerada pela B3. |  |
| [165][pdf-165] | `2.0` |  | `CorporateActionGeneralInformation` | `CorpActnGnlInf` | `[1..1]` | `+` |  | General information about the corporate action event. | Informações gerais sobre o evento de ação corporativa. |  |
| [165][pdf-165] | `2.1` |  | `CorporateActionEventIdentification` | `CorpActnEvtId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Reference assigned by the account servicer to unambiguously identify a corporate action event. | Referência atribuída pelo gestor de conta para identificar inequivocamente um evento de ação corporativa. |  |
| [165][pdf-165] | `2.2` |  | `EventType` | `EvtTp` | `[1..1]` | `+` |  | Type of corporate event. | Tipo de evento corporativo. |  |
| [165][pdf-165] | `2.2.1` |  | `Proprietary` | `Prtry` | `[1..1]` | `+` |  | Event types expressed as a proprietary code. | Tipos de eventos expressos como um código proprietário. |  |
| [165][pdf-165] | `2.2.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate event code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from B3. In this case the external identification is ExternalEventTypeCode no in the file ExternalCodeLists_BVMF.xls. | Código do evento corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalEventTypeCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [165][pdf-165] | `2.2.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [165][pdf-165] | `3.0` |  | `CorporateActionInstruction` | `CorpActnInstr` | `[1..1]` | `+` |  | Information about the corporate action option. | Informações sobre a opção de ação corporativa. |  |
| [165][pdf-165] | `3.1` |  | `OptionNumber` | `OptnNb` | `[1..1]` | `+` |  | Number identifying the available corporate action options. | Número que identifica as opções de ação corporativa disponíveis. |  |
| <a id="p-166"></a>[166][pdf-166] | `3.1.1` |  | `Code` | `Cd` | `[1..1]` | `OptionNumber1Code` | `string` | This field is not used in B3 and must be filled with the default value = "UNSO" | Este campo não é utilizado na B3 e deve ser preenchido com o valor default = "UNSO" |  |
| [166][pdf-166] | `3.2` |  | `OptionType` | `OptnTp` | `[1..1]` | `+` |  | Specifies the corporate action options available to the account owner. | Número que identifica as opções de ação corporativa disponíveis. |  |
| [166][pdf-166] | `3.2.1` |  | `Code` | `Cd` | `[1..1]` | `CorporateActionOption16Code` | `string` | Option type expressed as an ISO 20022 code. The valid code is"EXER" . | Tipo de opção expresso como um código ISO 20022. O código válido é EXER. |  |
| [166][pdf-166] | `3.3` |  | `AccountOwner` | `AcctOwnr` | `[1..1]` | `+` |  | Custodian identification. | Identificação do agente de custódia. |  |
| [166][pdf-166] | `3.3.1` |  | `ProprietaryIdentification` | `PrtryId` | `[1..1]` | `+` |  | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. | Identificador único e inequívoco, como atribuído a uma instituição financeira usando um Identificação. |  |
| [166][pdf-166] | `3.3.1.1` |  | `Identification` | `Id` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unique and unambiguous identifier, as assigned to a financial institution using a proprietary identification scheme. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalRole in the file ExternalCodeLists_BVMF.xls. The identification of the party must be informed in the standard below: Role+PartyIdentification e.g 3-123456, where 3 means TP (Trading Participant). | Identificação única como é conhecida uma instituição usando um schema de identificação proprietária. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da BM&amp;FBOVESPA. Neste caso o externo é ExternalRole no arquivo ExternalCodeLists_BVMF.xls. A identificação do participante precisa ser informada no padrão abaixo: Categoria+Identificação do Participante ex: 3-123456, onde 3 significa PNP (Participante de Negociação Pleno). |  |
| [166][pdf-166]<a id="p-167"></a>–[167][pdf-167] | `3.3.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação. Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40. |  |
| [167][pdf-167] | `3.3.1.3` |  | `SchemeName` | `SchmeNm` | `[0..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Identification type code. E.g. CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. This field should be filled with default value = 39. | Código do tipo de documento. Ex: CÓDIGO PARTICIPANTE BM&amp;FBOVESPA. Este campo deve ser preenchido com o valor default = 39. |  |
| [167][pdf-167] | `4.0` |  | `InstructionCancellationRequestStatus` | `InstrCxlReqSts` | `[1..1]` | `+` |  | Provides information about the processing status of the instruction cancellation request. | Fornece informações sobre o status de processamento da solicitação de instrução de cancelamento . |  |
| [167][pdf-167] | `4.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary status related to an instruction cancellation request. | Status proprietário relacionado a uma solicitação de instrução de cancelamento. |  |
| [167][pdf-167] | `4.1.1` |  | `ProprietaryStatus` | `PrtrySts` | `[1..1]` | `+` |  | Proprietary identification of the status related to an instruction. | Identificação do status relacionado a uma instrução. |  |
| [167][pdf-167] | `4.1.1.1` |  | `Identification` | `Id` | `[1..1]` | `Exact4AlphaNumericText` | `string`<br>`pattern = [a-zA-Z0-9]{4}` | Corporate Event Cancelation Status Code. This field requires an external code list. Those codes and values have been made external spreadsheet files to allow a flexible maintenance according to the updates requirements from BM&amp;FBOVESPA. In this case the external identification is ExternalCorporateActionInstructionStatusCode no in the file ExternalCodeLists_BVMF.xls. | Código do Status da Cancelamento do Evento Corporativo. Este campo requer uma lista de código externo. Esses códigos e valores foram feitos em planilhas externas para permitir a manutenção de acordo com os requisitos de atualizações da B3. Neste caso o externo é ExternalCorporateActionInstructionStatusCode no arquivo ExternalCodeLists_BVMF.xls. |  |
| [167][pdf-167] | `4.1.1.2` |  | `Issuer` | `Issr` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Entity that assigns the identification.e.g BM&amp;FBOVESPA. This field should be filled with default value = 40. | Entidade que emitiu a identificação.Ex: BM&amp;FBOVESPA . Este campo deve ser preenchido com o valor default = 40 |  |
| [167][pdf-167] | `4.1.2` |  | `ProprietaryReason` | `PrtryRsn` | `[0..*]` | `+` |  | Proprietary identification of the reason related to a proprietary status. | Identificação proprietária da razão relacionada a um status de propriedade. |  |
| [167][pdf-167]<a id="p-168"></a>–[168][pdf-168] | `4.1.2.1` |  | `AdditionalReasonInformation` | `AddtlRsnInf` | `[0..1]` | `Max210Text` | `string`<br>`maxLength = 210`<br>`minLength = 1` | Provides additional information about the processed instruction. | Fornece informações adicionais sobre a instrução processada. |  |
| [168][pdf-168] | `5.0` |  | `SupplementaryData` | `SplmtryDt` | `[1..1]` | `+` |  | Additional information that can’t be captured in the structured fields and/or any other specific block. | Elemento opcional, que permite que dados adicionais sejam localizados em algum ponto específico na mensagem se necessário (PlaceAndName). Usados para incorporar as extensões B3. Essas extensões são dados ou conceitos que não são suportados pela mensagem ISO, porém, são necessários para o mercado brasileiro. |  |
| [168][pdf-168] | `5.1` |  | `PlaceAndName` | `PlcAndNm` | `[0..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. | Referência única para o local onde os dados adicionais devem ser inseridos na mensagem. Neste caso, deve ser usado o XPATH. |  |
| [168][pdf-168] | `5.2` |  | `Envelope` | `Envlp` | `[1..1]` | `+` |  | Technical element wrapping the supplementary data. | Elemento técnico que especifica os dados complementares. |  |
| [168][pdf-168] | `5.2.1` |  | `Contents` | `Cnts` | `[1..1]` | `+` |  | Technical element that specifies the supplementary data. Must be included the supplementary data XML structure in this point. | Elemento técnico envolvendo os dados complementares. No caso de um arquivo XML, este deve ser validado por um novo schema XSD. |  |

<a id="sec-160"></a>

### SUPL.seev.041.001.11 - CorporateActionInstructionCancellationRequestStatusAdviceSDV11

| PDF | INDEX | OR | Message Item | Tag | Mult. | Data Type | Data Type Details | Description | Descrição | Regra |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [168][pdf-168] | `1.0` |  | `Identification` | `Id` | `[1..1]` | `+` |  | Identification assigned to the message sent by B3, in response to the message sent by the participant. | Identificação atribuída para a mensagem enviada pela B3, em resposta a mensagem enviada pelo participante. |  |
| [168][pdf-168]<a id="p-169"></a>–[169][pdf-169] | `1.1` |  | `PlaceAndName` | `PlcAndNm` | `[1..1]` | `Max350Text` | `string`<br>`maxLength = 350`<br>`minLength = 1` | Unambiguous reference to the location where the supplementary data must be inserted in the message instance. XPath to the element that is being extended is //Document/CorpActnInstrCxlReqStsAdvcV11 | Referência inequívoca para o local onde os dados adicionais devem ser inseridos na mensagem. O xPath do elemento que está sendo estendido é //Document/CorpActnInstrCxlReqStsAdvcV11 |  |
| [169][pdf-169] | `1.2` |  | `AccountOwnerTransactionIdentification` | `AcctOwnrTxId` | `[1..1]` | `Max35Text` | `string`<br>`maxLength = 35`<br>`minLength = 1` | Unambiguous identification of the transaction as known by the account owner (or the instructing party managing the account). | Identificação única e inequívoca de uma transação da forma como é conhecida pelo detentor da conta (ou o participante que gerencia a conta). |  |

[pdf-1]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=5>
[pdf-6]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=6>
[pdf-7]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=7>
[pdf-8]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=8>
[pdf-9]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=9>
[pdf-10]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=10>
[pdf-11]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=11>
[pdf-12]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=12>
[pdf-13]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=13>
[pdf-14]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=14>
[pdf-15]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=15>
[pdf-16]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=16>
[pdf-17]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=17>
[pdf-18]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=18>
[pdf-19]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=19>
[pdf-20]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=20>
[pdf-21]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=21>
[pdf-22]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=22>
[pdf-23]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=23>
[pdf-24]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=24>
[pdf-25]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=25>
[pdf-26]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=26>
[pdf-27]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=27>
[pdf-28]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=28>
[pdf-29]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=29>
[pdf-30]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=30>
[pdf-31]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=31>
[pdf-32]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=32>
[pdf-33]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=33>
[pdf-34]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=34>
[pdf-35]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=35>
[pdf-36]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=36>
[pdf-37]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=37>
[pdf-38]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=38>
[pdf-39]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=39>
[pdf-40]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=40>
[pdf-41]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=41>
[pdf-42]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=42>
[pdf-43]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=43>
[pdf-44]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=44>
[pdf-45]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=45>
[pdf-46]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=46>
[pdf-47]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=47>
[pdf-48]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=48>
[pdf-49]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=49>
[pdf-50]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=50>
[pdf-51]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=51>
[pdf-52]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=52>
[pdf-53]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=53>
[pdf-54]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=54>
[pdf-55]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=55>
[pdf-56]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=56>
[pdf-57]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=57>
[pdf-58]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=58>
[pdf-59]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=59>
[pdf-60]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=60>
[pdf-61]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=61>
[pdf-62]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=62>
[pdf-63]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=63>
[pdf-64]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=64>
[pdf-65]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=65>
[pdf-66]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=66>
[pdf-67]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=67>
[pdf-68]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=68>
[pdf-69]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=69>
[pdf-70]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=70>
[pdf-71]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=71>
[pdf-72]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=72>
[pdf-73]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=73>
[pdf-74]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=74>
[pdf-75]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=75>
[pdf-76]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=76>
[pdf-77]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=77>
[pdf-78]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=78>
[pdf-79]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=79>
[pdf-80]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=80>
[pdf-81]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=81>
[pdf-82]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=82>
[pdf-83]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=83>
[pdf-84]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=84>
[pdf-85]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=85>
[pdf-86]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=86>
[pdf-87]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=87>
[pdf-88]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=88>
[pdf-89]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=89>
[pdf-90]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=90>
[pdf-91]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=91>
[pdf-92]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=92>
[pdf-93]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=93>
[pdf-94]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=94>
[pdf-95]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=95>
[pdf-96]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=96>
[pdf-97]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=97>
[pdf-98]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=98>
[pdf-99]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=99>
[pdf-100]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=100>
[pdf-101]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=101>
[pdf-102]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=102>
[pdf-103]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=103>
[pdf-104]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=104>
[pdf-105]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=105>
[pdf-106]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=106>
[pdf-107]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=107>
[pdf-108]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=108>
[pdf-109]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=109>
[pdf-110]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=110>
[pdf-111]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=111>
[pdf-112]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=112>
[pdf-113]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=113>
[pdf-114]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=114>
[pdf-115]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=115>
[pdf-116]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=116>
[pdf-117]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=117>
[pdf-118]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=118>
[pdf-119]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=119>
[pdf-120]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=120>
[pdf-121]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=121>
[pdf-122]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=122>
[pdf-123]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=123>
[pdf-124]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=124>
[pdf-125]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=125>
[pdf-126]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=126>
[pdf-127]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=127>
[pdf-128]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=128>
[pdf-129]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=129>
[pdf-130]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=130>
[pdf-131]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=131>
[pdf-132]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=132>
[pdf-133]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=133>
[pdf-134]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=134>
[pdf-135]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=135>
[pdf-136]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=136>
[pdf-137]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=137>
[pdf-138]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=138>
[pdf-139]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=139>
[pdf-140]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=140>
[pdf-141]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=141>
[pdf-142]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=142>
[pdf-143]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=143>
[pdf-144]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=144>
[pdf-145]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=145>
[pdf-146]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=146>
[pdf-147]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=147>
[pdf-148]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=148>
[pdf-149]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=149>
[pdf-150]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=150>
[pdf-151]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=151>
[pdf-152]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=152>
[pdf-153]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=153>
[pdf-154]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=154>
[pdf-155]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=155>
[pdf-156]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=156>
[pdf-157]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=157>
[pdf-158]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=158>
[pdf-159]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=159>
[pdf-160]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=160>
[pdf-161]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=161>
[pdf-162]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=162>
[pdf-163]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=163>
[pdf-164]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=164>
[pdf-165]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=165>
[pdf-166]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=166>
[pdf-167]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=167>
[pdf-168]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=168>
[pdf-169]: <../../../fontes-oficiais/depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf#page=169>
