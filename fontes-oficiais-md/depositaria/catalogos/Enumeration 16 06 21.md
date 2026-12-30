# Documentação Enumeration

> Fonte: [Enumeration 16 06 21.pdf](<../../../fontes-oficiais/depositaria/catalogos/Enumeration 16 06 21.pdf>)  
> INFORMAÇÃO PÚBLICA – PUBLIC INFORMATION

> Navegação editorial: a coluna PDF indica a página física de cada registro.

## Índice de navegação

- [Lista de Domínio (Enumeration)](#sec-1)
  - [DeliveryReceiptType2Code](#sec-2)
  - [ReceiveDelivery1Code](#sec-3)
  - [AffirmationStatus1Code](#sec-4)
  - [CorporateActionMandatoryVoluntary1Code](#sec-5)
  - [CorporateActionOption16Code](#sec-6)
  - [CreditDebitCode](#sec-7)
  - [EventFrequency6Code](#sec-8)
  - [EventFrequency7Code](#sec-9)
  - [OptionNumber1Code](#sec-10)
  - [ShortLong1Code](#sec-11)
  - [StatementBasis2Code](#sec-12)
  - [StatementUpdateType1Code](#sec-13)

<a id="p-1"></a>

> PDF: [1][pdf-1]

<a id="sec-1"></a>

## Lista de Domínio (Enumeration)

Este documento fornece detalhes sobre um conjunto de lista de domínios (ISO 20022 and B3) utilizados nas mensagens da Central Depositária.

Lista de domínio (Enumeration) é um nome simbólico para um domínio de valores válidos.

<a id="sec-2"></a>

### DeliveryReceiptType2Code

**Description:** Specifies how the transaction is to be settled.

**Descrição:** Especifica como a transação será liquidada.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [1][pdf-1] | `APMT` | AgainstPaymentSettlement | Indicates that delivery is against payment. | Indica que a entrega é contra pagamento. |
| [1][pdf-1] | `FREE` | Free | Indicates delivery is exempt from payment. | Indica que a entrega está isenta de pagamento. |

<a id="sec-3"></a>

### ReceiveDelivery1Code

**Description:** Specifies whether the settlement transaction is a delivery or receipt.

**Descrição:** Especifica se a transação de liquidação é uma entrega ou recebimento.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [1][pdf-1] | `DELI` | Delivery | Financial instruments will be debited from the safekeeping account. | Os instrumentos financeiros serão debitados da conta custodiante. |
| [1][pdf-1] | `RECE` | Receive | Financial instruments will be credited to the safekeeping account. | Os instrumentos financeiros serão creditados na conta de custódia. |

<a id="sec-4"></a>

### AffirmationStatus1Code

**Description:** Specifies confirmation of the deal.

AFFI: Accepted

NAFI: Rejected

<a id="p-2"></a>

> PDF: [2][pdf-2]

**Descrição:** Especifica a confirmação do negócio.

AFFI: Aceito

NAFI: Rejeitado

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [2][pdf-2] | `AFFI` | Affirmed | Confirmation of transaction status. | Confirmação do status da transação. |
| [2][pdf-2] | `NAFI` | Unaffirmed | Transaction status not confirmed. | Status da transação não confirmado. |

<a id="sec-5"></a>

### CorporateActionMandatoryVoluntary1Code

**Description:** Specifies the nature of a statement update, for example, it is a complete statement.

**Descrição:** Especifica a natureza de uma atualização de instrução, por exemplo, é uma instrução completa.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [2][pdf-2] | `MAND` | Mandatory | Participation in CA event is mandatory. Further instructions from the account owner are not required. | A participação no evento CA é obrigatória. Não são necessárias instruções adicionais do proprietário da conta. |
| [2][pdf-2] | `VOLU` | Voluntary | Participation in the corporate action is voluntary. If the owner wishes to take part in the event, instructions from the account owner are required. | A participação na ação corporativa é voluntária. Se o proprietário deseja participar do evento, são necessárias instruções do proprietário da conta. |

<a id="sec-6"></a>

### CorporateActionOption16Code

**Description:** Specifies the type of corporate action options.

**Descrição:** Especifica o tipo de opções de ação corporativa.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [2][pdf-2] | `EXER` | Exercise | Exercise intermediate securities or warrants. | Exercer títulos intermediários ou bônus de subscrição. |

<a id="sec-7"></a>

### CreditDebitCode

<a id="p-3"></a>

> PDF: [3][pdf-3]

**Description:** Specifies if an operation is an increase or a decrease.

CRDT - Credit

DBIT - Debit .

**Descrição:** Especifica se uma operação é um aumento ou uma diminuição.

CRDT - Crédito

DBIT - Débito

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [3][pdf-3] | `CRDT` | Credit | Operation is an increase. | Operação de Crédito. |
| [3][pdf-3] | `DBIT` | Debit | Operation is a decrease. | Operação de Débito. |

<a id="sec-8"></a>

### EventFrequency6Code

**Description:** Specifies the regularity of an event.

**Descrição:** Especifica a regularidade de um evento.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [3][pdf-3] | `DAIL` | Daily | Event takes place every day. | O evento acontece todos os dias. |
| [3][pdf-3] | `ONDE` | OnDemand | Event takes place on demand. | O evento ocorre sob demanda. |

<a id="sec-9"></a>

### EventFrequency7Code

**Description:** Specifies the frequency of the event.

**Descrição:** Especifica a frequência do evento

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [3][pdf-3] | `DAIL` | Daily | Event takes place every day. | O evento acontece todos os dias. |
| [3][pdf-3] | `ONDE` | OnDemand | Event takes place on demand. | O evento ocorre sob demanda. |

<a id="p-4"></a>

> PDF: [4][pdf-4]

<a id="sec-10"></a>

### OptionNumber1Code

**Description:** Code identifying special corporate action option numbers.

**Descrição:** Código que identifica números de opção de ação corporativa especial.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [4][pdf-4] | `UNSO` | Unsolicited | The corporate action instruction is unsolicited, that is, the instruction has not been preceded by a corporate action notification. | A instrução de ação corporativa não é solicitada, ou seja, a instrução não foi precedida de notificação de ação corporativa. |

<a id="sec-11"></a>

### ShortLong1Code

**Description:** Indicates whether it is a Short Position or a Long Position.

**Descrição:** Indica se é uma Posição Vendida ou Posição Comprada.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [4][pdf-4] | `SHORT` | SHOR | Short Position. | Posição Vendida. |
| [4][pdf-4] | `LONG` | LONG | Long Position. | Posição Comprada. |

<a id="sec-12"></a>

### StatementBasis2Code

**Description:** Specifies the type of balances on which the statement is prepared.

**Descrição:** Especifica o tipo de saldo em que o extrato é preparado.

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [4][pdf-4] | `TRAD` | Traded | The statement is based on trade date positions. | A declaração é baseada nas posições de data de negociação. |

<a id="sec-13"></a>

### StatementUpdateType1Code

**Description:** Specifies the nature of a statement update, for example, it is a complete statement.

**Descrição:** Especifica a natureza de uma atualização de instrução, por exemplo, é uma instrução completa.

<a id="p-5"></a>

> PDF: [5][pdf-5]

**Columns**

| PDF | Code | Name | Description | Descrição |
| --- | --- | --- | --- | --- |
| [5][pdf-5] | `COMP` | Complete | Statement is complete. | A instrução está completa. |
| [5][pdf-5] | `DELT` | Delta | Statement contains changes only | A instrução contém apenas alterações. |

[pdf-1]: <../../../fontes-oficiais/depositaria/catalogos/Enumeration 16 06 21.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/depositaria/catalogos/Enumeration 16 06 21.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/depositaria/catalogos/Enumeration 16 06 21.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/depositaria/catalogos/Enumeration 16 06 21.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/depositaria/catalogos/Enumeration 16 06 21.pdf#page=5>
