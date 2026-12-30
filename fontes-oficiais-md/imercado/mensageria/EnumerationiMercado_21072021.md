# Documentação Enumeration

> Fonte: [EnumerationiMercado_21072021.pdf](<../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf>)  
> INFORMAÇÃO INTERNA – INTERNAL INFORMATION

> Navegação editorial: PDF indica a página física de cada registro.

## Índice de navegação

- [Lista de Domínio (Enumeration)](#sec-1)
  - [AddressType1Code](#sec-2)
  - [AffirmationStatus1Code](#sec-3)
  - [CancelledStatusReason16Code](#sec-4)
  - [CollateralOfferTypeCode](#sec-5)
  - [CreditDebitCode](#sec-6)
  - [DeliveryReceiptType2Code](#sec-7)
  - [GenderCode](#sec-8)
  - [MarketType2Code](#sec-9)
  - [MarketType5Code](#sec-10)
  - [Side3Code](#sec-11)
  - [ReceiveDelivery1Code](#sec-12)
  - [ResidentialStatus1Code](#sec-13)
  - [OptionType1Code](#sec-14)
  - [Side1Code](#sec-15)
  - [Side3Code](#sec-16)
  - [SideTradeSubTypeCode](#sec-17)
  - [NoReasonCode](#sec-18)
  - [UnmatchedReason4Code](#sec-19)

<a id="p-1"></a>

> PDF: [1][pdf-1]

<a id="sec-1"></a>

## Lista de Domínio (Enumeration)

Este documento fornece detalhes sobre um conjunto de lista de domínios (ISO 20022 e B3) utilizados nas mensagens (Ficha Cadastral, Pre Matching, Allocation e STVM) do iMercado que são validadas pela estrutura XSD.

Lista de domínio (Enumeration) é um nome simbólico para um domínio de valores válidos.

<a id="sec-2"></a>

### AddressType1Code

Definição: Especifica qual o AffirmationStatus1Code tipo de endereço.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [1][pdf-1] | `HOME` | Residential | Endereço residencial. |
| [1][pdf-1] | `BIZZ` | Business | Endereço comercial. |

<a id="sec-3"></a>

### AffirmationStatus1Code

Definição: Especifica a confirmação do negócio. AFFI: Aceito. NAFI: Rejeitado.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [1][pdf-1] | `AFFI` | Affirmed | Confirmação do status da transação. |
| [1][pdf-1] | `NAFI` | Unaffirmed | Status da transação não confirmado. |

<a id="sec-4"></a>

### CancelledStatusReason16Code

Definição: Specifies whether the settlement transaction is a delivery or receipt.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [1][pdf-1]<a id="p-2"></a>–[2][pdf-2] | `SCEX` | SecuritiesNoLongerEligible | Transação foi cancelada; o valor mobiliário deixou de existir ou deixou de ser elegível no mercado instruído. Para cancelamento relacionado à ação corporativa, CORP deve ser usado. |
| [2][pdf-2] | `OTHR` | Other | Outro. |
| [2][pdf-2] | `CXLR` | EndOfLife | A transação é rejeitada pelo executor, a rejeição é definitiva e o pedido é cancelado no sistema. |
| [2][pdf-2] | `BYIY` | CancelledDueToBuyIn | A instrução foi cancelada porque um buy-in foi iniciado. |
| [2][pdf-2] | `CTHP` | CancelledByThirdParty | A instrução foi cancelada por um terceiro. |
| [2][pdf-2] | `CANZ` | CancelledSplitPartialSettlement | A transação original foi cancelada e substituída para permitir uma liquidação parcial ou parcelada. |
| [2][pdf-2] | `CANT` | CancelledDueToTransformation | A transação original foi cancelada e substituída devido a uma ação corporativa. |
| [2][pdf-2] | `CSUB` | CancelledByAgent | A instrução foi cancelada pelo agente devido a uma extensão do prazo do evento. |
| [2][pdf-2] | `CANS` | CancelledBySystem | A transação é cancelada pelo sistema. |
| [2][pdf-2] | `CANI` | CancelledByYourself | A transação foi cancelada por você. |
| [2][pdf-2] | `CORP` | CancelledDueToCorporateAction | A transação foi cancelada devido a uma ação corporativa. |

<a id="sec-5"></a>

### CollateralOfferTypeCode

Definição: Informa se a oferta é garantida ou não.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [2][pdf-2] | `1` | Com garantia | Oferta com garantia |
| [2][pdf-2] | `2` | Sem garantia | Oferta sem garantia |

<a id="sec-6"></a>

### CreditDebitCode

Definição: Especifica se uma operação é um crédito ou débito.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [2][pdf-2] | `CRDT` | Credit | Define que a operação e de crédito. |
| [2][pdf-2] | `DBIT` | Debit | Define que a operação e de débito. |

<a id="sec-7"></a>

### DeliveryReceiptType2Code

Definição: Specifies how the transaction is to be settled.

**Columns**

<a id="p-3"></a>

> PDF: [3][pdf-3]

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [3][pdf-3] | `APMT` | AgainstPaymentSettlement | Indica que a entrega é contra pagamento. |
| [3][pdf-3] | `FREE` | Free | Indica que a entrega está isenta de pagamento. |
| [3][pdf-3] | `HOIC` | HoldInCustody | Indica que as garantias depositadas pelo tomador (dinheiro) não são efetivamente entregues ao emprestador. Em vez disso, ele é colocado em uma conta interna ("em custódia") pelo mutuário, para o credor, por toda a duração da negociação. |
| [3][pdf-3] | `TRIP` | Triparty | Indica que um banco custodiante ou organização de compensação internacional atua como intermediário entre as duas partes do acordo de recompra. |

<a id="sec-8"></a>

### GenderCode

Definição: Especifica o gênero do indivíduo.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [3][pdf-3] | `MALE` | Male | Genero masculino. |
| [3][pdf-3] | `FEMA` | Female | Genero feminino. |

<a id="sec-9"></a>

### MarketType2Code

Definição: Especifica o tipo de mercado em que a transação ocorre, por exemplo, primário.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [3][pdf-3] | `EXCH` | StockExchange | O lugar é uma bolsa de valores. |
| [3][pdf-3] | `OTCO` | OverTheCounter | O local é ao balcão. |

<a id="sec-10"></a>

### MarketType5Code

Definição: Especifica o tipo de lugar onde um comércio foi executado, um preço foi proveniente de um instrumento está listado.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [3][pdf-3] | `EXCH` | StockExchange | O lugar é uma bolsa de valores. |
| [3][pdf-3] | `OTCO` | OverTheCounter | O local é um balcão. |

<a id="p-4"></a>

> PDF: [4][pdf-4]

<a id="sec-11"></a>

### Side3Code

Definição: Indica o tipo de opção.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [4][pdf-4] | `CALL` | CALL | Opção de compra |
| [4][pdf-4] | `PUTT` | PUT | Opção de venda. |

<a id="sec-12"></a>

### ReceiveDelivery1Code

Definição: Specifies whether the settlement transaction is a delivery or receipt.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [4][pdf-4] | `DELI` | Delivery | Os instrumentos financeiros serão debitados da conta custodiante. |
| [4][pdf-4] | `RECE` | Receive | Os instrumentos financeiros serão creditados na conta de custódia. |

<a id="sec-13"></a>

### ResidentialStatus1Code

Definição: Identifica a situação de um determinado participante.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [4][pdf-4] | `RESI` | Resident | Residente. |
| [4][pdf-4] | `NRES` | NonResident | Não residente. |

<a id="sec-14"></a>

### OptionType1Code

Definição: Indica o tipo de opção.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [4][pdf-4] | `CALL` | CALL | Opção de compra |
| [4][pdf-4] | `PUTT` | PUT | Opção de venda. |

<a id="p-5"></a>

> PDF: [5][pdf-5]

<a id="sec-15"></a>

### Side1Code

Definição: Indica o lado do orçamento pedido, a partir da perspectiva do lado de compras.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [5][pdf-5] | `BUYI` | Buy | A ordem é conduzida a compra. |
| [5][pdf-5] | `SELL` | Sell | A ordem é dirigida a venda. |

<a id="sec-16"></a>

### Side3Code

Definição: Informa em qual lado da ordem o participante está posicionado. Ex.: Compra ou Venda.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [5][pdf-5] | `BUYI` | Buy | Compra |
| [5][pdf-5] | `SELL` | Sell | Venda |

<a id="sec-17"></a>

### SideTradeSubTypeCode

Definição: Indica se a estratégia é BOX ou POP.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [5][pdf-5] | `1100` | Result of an Exercise From a BOXStrategy | Identifica um exercício de opção de estratégia BOX. |

<a id="sec-18"></a>

### NoReasonCode

Definição: Especifica que não há nenhuma razão disponível.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| <a id="p-6"></a>[6][pdf-6] | `NORE` | NoReason | Nenhum motivo para relatar ou nenhuma razão disponível para relatar. |

<a id="sec-19"></a>

### UnmatchedReason4Code

Definição: Especifica a razão a instrução transação, transferência ou liquidação é incomparável.

**Columns**

| PDF | Code | Name | Description |
| --- | --- | --- | --- |
| [6][pdf-6] | `ACRS` | AccruedInterestAmount2 | Accrued Interest Amount 2 |
| [6][pdf-6] | `ACRU` | AccruedInterestAmount1 | Accrued Interest Amount 1 |
| [6][pdf-6] | `ADEA` | AccountServicerDeadlineMissed | Account Servicer Deadline Missed |
| [6][pdf-6] | `BOFE` | BorrowingFee | Borrowing Fee |
| [6][pdf-6] | `BOIA` | BorrowingInterestAmount | Borrowing Interest Amount |
| [6][pdf-6] | `BORT` | BorrowingRate | Borrowing Rate |
| [6][pdf-6] | `CADE` | RepurchaseCallDelay | Repurchase Call Delay |
| [6][pdf-6] | `CATI` | CallableTradeIndicator | Callable Trade Indicator |
| [6][pdf-6] | `CHAR` | ChargesAmount | Charges Amount |
| [6][pdf-6] | `CLSE` | ClearingSegment | Clearing Segment |
| [6][pdf-6] | `CMIS` | NoMatch | No Match |
| [6][pdf-6] | `COAX` | ConsumptionTax | Consumption Tax |
| [6][pdf-6] | `COID` | CommonIdentification | Common Identification |
| [6][pdf-6] | `CPCA` | CounterpartyCancelled | Counterparty Cancelled |
| [6][pdf-6] | `CUFC` | CurrentFactor | Current Factor |
| [6][pdf-6] | `DBNM` | StandingSettlementInstruction | Standing Settlement Instruction |
| [6][pdf-6] | `DDAT` | SettlementDate | Settlement Date |
| [6][pdf-6] | `DDEA` | DealPrice | Deal Price |
| [6][pdf-6] | `DEAL` | TransactionDealAmount | Transaction Deal Amount |
| [6][pdf-6] | `DEAS` | DealAmount2 | Deal Amount 2 |
| [6][pdf-6] | `DELN` | TransactionDirection | Transaction Direction |
| [6][pdf-6] | `DEPT` | ReceivingDeliveringDepository | Receiving Delivering Depository |
| [6][pdf-6] | `DMON` | SettlementAmount | Settlement Amount |
| [6][pdf-6] | `DQUA` | FinancialInstrumentQuantity | Financial Instrument Quantity |
| [6][pdf-6] | `DSEC` | FinancialInstrument | Financial Instrument |
| <a id="p-7"></a>[7][pdf-7] | `DTRD` | TradeDate | Trade Date |
| [7][pdf-7] | `ENFC` | EndFactor | End Factor |
| [7][pdf-7] | `EXEC` | ExecutionBrokerCommission | Execution Broker Commission |
| [7][pdf-7] | `FORF` | ForfeitRepurchaseAmount | Forfeit Repurchase Amount |
| [7][pdf-7] | `INTT` | InterestType | Interest Type |
| [7][pdf-7] | `LATE` | MarketDeadlineMissed | Market Deadline Missed |
| [7][pdf-7] | `LEOG` | LetterOfGuarantee | Letter Of Guarantee |
| [7][pdf-7] | `LTME` | LendingTransactionMethod | Lending Transaction Method |
| [7][pdf-7] | `LWCO` | LendingWithCollateral | Lending With Collateral |
| [7][pdf-7] | `MADA` | MaturityDate | Maturity Date |
| [7][pdf-7] | `MCAN` | MatchingRecordCancelled | Matching Record Cancelled |
| [7][pdf-7] | `NARR` | NarrativeReason | Narrative Reason |
| [7][pdf-7] | `OLID` | ClientOrderLinkIdentification | Client Order Link Identification |
| [7][pdf-7] | `OPLI` | OpeningLegIdentification | Opening Leg Identification |
| [7][pdf-7] | `OTHI` | OtherFinancialInstrumentIdentification | Other Financial Instrument Identification |
| [7][pdf-7] | `PHYS` | PhysicalSettlement | Physical Settlement |
| [7][pdf-7] | `PLCE` | PlaceOfTrade | PlaceOfTrade |
| [7][pdf-7] | `PODU` | PossibleDuplicate | Possible Duplicate |
| [7][pdf-7] | `POSE` | PositionEffect | Position Effect |
| [7][pdf-7] | `REPA` | RepurchaseAmount | Repurchase Amount |
| [7][pdf-7] | `REPO` | RepurchaseRate | Repurchase Rate |
| [7][pdf-7] | `REPP` | RepurchasePremiumAmount | Repurchase Premium Amount |
| [7][pdf-7] | `RERT` | RepurchaseRateType | Repurchase Rate Type |
| [7][pdf-7] | `RSPR` | RepurchaseSpreadRate | Repurchase Spread Rate |
| [7][pdf-7] | `RTGS` | RTGSSystem | RTGS System |
| [7][pdf-7] | `SAFE` | SafekeepingAccount | Safekeeping Account |
| [7][pdf-7] | `SCRA` | StandardCollateralRatio | Standard Collateral Ratio |
| [7][pdf-7] | `SDAT` | SettlementDate2 | Settlement Date 2 |
| [7][pdf-7] | `SETR` | SettlementTransaction | Settlement Transaction |
| [7][pdf-7] | `SETS` | SettlementSystemMethod | Settlement System Method |
| [7][pdf-7] | `SHAI` | SecuritiesHaircut | Securities Haircut |
| [7][pdf-7] | `TACR` | AccruedInterestTax1 | Accrued Interest Tax1 |
| [7][pdf-7] | `TACS` | AccruedInterestTax2 | Accrued Interest Tax 2 |

[pdf-1]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=5>
[pdf-6]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=6>
[pdf-7]: <../../../fontes-oficiais/imercado/mensageria/EnumerationiMercado_21072021.pdf#page=7>
