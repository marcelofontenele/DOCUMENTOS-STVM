# iMERCADO STVM - Mensageria

> Fonte: [Mensageria STVM.pdf](<../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf>)  
> INFORMAÇÃO INTERNA – INTERNAL INFORMATION

> Nota editorial: as tabelas de leitura das figuras registram os vínculos desenhados. As setas não estabelecem uma ordem de processamento nem identificam mensagens que a figura não nomeia.

## Índice de navegação

- [Visão Geral](#sec-1)
- [Replicação de sessão](#sec-2)
- [Principais Características](#sec-3)
- [Informações Gerais](#sec-4)
  - [FIX](#sec-5)
- [Dados de Conectividade Fix](#sec-6)
- [Autenticação (Logon) Fix](#sec-7)
- [Campos Fix](#sec-8)
- [Logout Fix](#sec-9)
- [Informações Gerais](#sec-10)
  - [xml ISO](#sec-11)
- [BAH (head.001.001.01)](#sec-12)
- [Identificador Único de Mensagens](#sec-13)
  - [BusinessMessageIdentifier &lt;BizMsgIdr&gt;](#sec-14)
- [Estrutura do Payload](#sec-15)
  - [Business Message](#sec-16)
- [Estrutura de Paginação](#sec-17)
- [Composição do CommonId](#sec-18)
  - [CommonId &lt;CmonId&gt;](#sec-19)
- [Estrutura Origem/Destino](#sec-20)
- [Estrutura de Status (principais status)](#sec-21)
- [Campos de Destaque – sese.037](#sec-22)
- [Campos de Destaque – sese.037](#sec-23)
- [Campos de Destaque SUPL – sese.037](#sec-24)
- [Campos de Destaque – sese.037](#sec-25)
- [Campos de Destaque SUPL – sese.037](#sec-26)
- [Campos de Destaque - sese.020 (cancelamento)](#sec-27)

<a id="p-1"></a>

> PDF: [1][pdf-1]

<a id="p-2"></a>

> PDF: [2][pdf-2]

iMERCADO &#124; STVM

<a id="sec-1"></a>

## Visão Geral

> Leitura da figura · [PDF, página 2][pdf-2]

| Portabilidade | iMercado · sessão 30 – outros fluxo | sessão 70 – depositária |
| --- | --- | --- |
| Portabilidade iniciada na Área Logada do Investidor PF (B3) | INVESTIDOR · Área logada B3 ↔ CUSTODIANTE | CUSTODIANTE ↔ CAC e/ou NoMe |
| Portabilidade iniciada no Custodiante Origem/Destino (fora da B3) | HUB STVM ↔ CUSTODIANTE | CUSTODIANTE ↔ CAC e/ou NoMe |

![Figura 1 do PDF, página 2](<Mensageria STVM - figura 2.png>)

<a id="p-3"></a>

> PDF: [3][pdf-3]

iMERCADO &#124; STVM

<a id="sec-2"></a>

## Replicação de sessão

CUSTODIANTE · iMercado

**Sessão secundária sem replica:** permite que a aplicação já conectada distribua dados para maior performance

- Sessão 30 (primária) ↔ Aplicação/Sistema A
- Sessão 31 (secundária) ↔ Aplicação/Sistema A

**Sessão replicada:** possibilita que outra aplicação possa consumir informações do iMercado

- Sessão 30 (primária) ↔ Aplicação/Sistema A
- Sessão 31 (replicada) ↔ Aplicação/Sistema B

![Figura 1 do PDF, página 3](<Mensageria STVM - figura 3.png>)

<a id="p-4"></a>

> PDF: [4][pdf-4]

iMERCADO &#124; STVM

<a id="sec-3"></a>

## Principais Características

**Acelere Processos**

Agilidade na disponibilização de dados impactando positivamente prazos. Padronização!

**Comunicação eletrônica**

Menos etapas nos processos de transferências, substituindo processos não aderentes a RCVM 210

**Segurança**

Difusão de informações de maneira centralizada com soluções das plataformas B3.

**Disponibilidade**

Infraestrutura disponível segunda a sábado das 03:00 am às 01:00 am

<a id="p-5"></a>

> PDF: [5][pdf-5]

iMERCADO &#124; STVM

<a id="sec-4"></a>

## Informações Gerais

<a id="sec-5"></a>

### FIX

<a id="p-6"></a>

> PDF: [6][pdf-6]

iMERCADO &#124; STVM

<a id="sec-6"></a>

## Dados de Conectividade Fix

<table>
<tr><th>PDF</th><th>Ambiente</th><th>Endereço</th><th>IP</th><th>IP de contingencia</th><th>Porta</th><th>Target CompId</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/mensageria/Mensageria%20STVM.pdf#page=6">6</a></td><td rowspan="3">CERTIFICAÇÃO</td><td>imb01.cert.bvmfnet.com.br</td><td>200.19.60.163</td><td>n/a</td><td>21001</td><td>IMBISO01</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/mensageria/Mensageria%20STVM.pdf#page=6">6</a></td><td>imb02.cert.bvmfnet.com.br</td><td>200.19.60.217</td><td>n/a</td><td>21002</td><td>IMBISO02</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/mensageria/Mensageria%20STVM.pdf#page=6">6</a></td><td>imb03.cert.bvmfnet.com.br</td><td>200.19.60.218</td><td>n/a</td><td>21003</td><td>IMBISO03</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/mensageria/Mensageria%20STVM.pdf#page=6">6</a></td><td rowspan="3">PRODUÇÃO</td><td>imbfix.bvmfnet.com.br</td><td>177.54.211.96</td><td>177.54.212.96</td><td>21001</td><td>IMBISO01</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/mensageria/Mensageria%20STVM.pdf#page=6">6</a></td><td>imbfix.bvmfnet.com.br</td><td>177.54.211.96</td><td>177.54.212.96</td><td>21002</td><td>IMBISO02</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/mensageria/Mensageria%20STVM.pdf#page=6">6</a></td><td>imbfix.bvmfnet.com.br</td><td>177.54.211.96</td><td>177.54.212.96</td><td>21003</td><td>IMBISO03</td></tr>
</table>

<a id="p-7"></a>

> PDF: [7][pdf-7]

iMERCADO &#124; STVM

<a id="sec-7"></a>

## Autenticação (Logon) Fix

| PDF | Código | Nome | Valor/Exemplo |
| --- | --- | --- | --- |
| [7][pdf-7] | `8` | BeginString | FIX.4.4 |
| [7][pdf-7] | `9` | BodyLength | 4606 |
| [7][pdf-7] | `35` | MsgType | A (Logon) |
| [7][pdf-7] | `34` | MsgSeqNum | 1 |
| [7][pdf-7] | `49` | SenderCompID | C00093530 |
| [7][pdf-7] | `52` | SendingTime | 20251218-21:18:09.213 |
| [7][pdf-7] | `56` | TargetCompID | IMBISO01 |
| [7][pdf-7] | `95` | RawDataLength | 8 |
| [7][pdf-7] | `96` | RawData | senha@24351-teste-01 |
| [7][pdf-7] | `98` | EncryptMethod | 0 |
| [7][pdf-7] | `108` | HeartBtInt | 60 |
| [7][pdf-7] | `141` | ResetSeqNumFlag | Y |
| [7][pdf-7] | `553` | Username | s-935-1 |
| [7][pdf-7] | `10` | CheckSum | 252 |

<a id="p-8"></a>

> PDF: [8][pdf-8]

iMERCADO &#124; STVM

<a id="sec-8"></a>

## Campos Fix

| PDF | Código | Nome | Valor/Exemplo |
| --- | --- | --- | --- |
| [8][pdf-8] | `8` | BeginString | FIX.4.4 |
| [8][pdf-8] | `9` | BodyLength | 4606 |
| [8][pdf-8] | `35` | MsgType | n |
| [8][pdf-8] | `34` | MsgSeqNum | 4 |
| [8][pdf-8] | `49` | SenderCompID | C00093530 |
| [8][pdf-8] | `52` | SendingTime | 20251212-20:30:28.987 |
| [8][pdf-8] | `56` | TargetCompID | IMBISO01 |
| [8][pdf-8] | `129` | DeliverToSubID | 3090 |
| [8][pdf-8] | `11` | ClOrdID | 935202512122025000000000000000 |
| [8][pdf-8] | `60` | TransactTime | 20251212-20:30:28.984 |
| [8][pdf-8] | `453` | NoPartyIDs | 1 |
| [8][pdf-8] | `447` | PartyIDSource | D |
| [8][pdf-8] | `448` | PartyIDSource | 935 |
| [8][pdf-8] | `452` | PartyRole | 1 |
| [8][pdf-8] | `9225` | MessageID | sese.037.001.06 |
| [8][pdf-8] | `20001` | XMLContent | &lt;PayloadBVMF&gt; |
| [8][pdf-8] | `20002` | XMLContentLen | 4408 |
| [8][pdf-8] | `10` | CheckSum | 11 |

<a id="p-9"></a>

> PDF: [9][pdf-9]

iMERCADO &#124; STVM

<a id="sec-9"></a>

## Logout Fix

| PDF | Código | Nome | Valor/Exemplo |
| --- | --- | --- | --- |
| [9][pdf-9] | `8` | BeginString | FIX.4.4 |
| [9][pdf-9] | `9` | BodyLength | 101 |
| [9][pdf-9] | `35` | MsgType | 5 (Logout) |
| [9][pdf-9] | `34` | MsgSeqNum | 2 |
| [9][pdf-9] | `49` | SenderCompID | C00093530 |
| [9][pdf-9] | `52` | SendingTime | 20251217-20:52:26.075 |
| [9][pdf-9] | `56` | TargetCompID | IMBISO01 |
| [9][pdf-9] | `58` | Text | Session disabled and/or not scheduled |
| [9][pdf-9] | `10` | CheckSum | 138 |

<a id="p-10"></a>

> PDF: [10][pdf-10]

iMERCADO &#124; STVM

<a id="sec-10"></a>

## Informações Gerais

<a id="sec-11"></a>

### xml ISO

<a id="p-11"></a>

> PDF: [11][pdf-11]

iMERCADO &#124; XML ISO

<a id="sec-12"></a>

## BAH (head.001.001.01)

| PDF | Código &lt;AppHdr&gt; | Valor/Exemplo (Origem B3) | Valor/Exemplo(Origem Cliente) |
| --- | --- | --- | --- |
| [11][pdf-11] | From &lt;Fr&gt;...&lt;Id&gt; | B3 | 1-935 |
| [11][pdf-11] | To &lt;To&gt;...&lt;Id&gt; | 1-935 | B3 |
| [11][pdf-11] | BusinessMessageIdentifier &lt;BizMsgIdr&gt; | B3000470202512198965251219125159059 | 00003090202512180639016532886314951 |
| [11][pdf-11] | MessageDefinitionIdentifier &lt;MsgDefIdr&gt; | sese.037.001.06 | sese.037.001.06 |
| [11][pdf-11] | CreationDate &lt;CreDt&gt; | 2025-12-19T12:43:26.3Z | 2025-12-19T12:43:26.3Z |

<a id="p-12"></a>

> PDF: [12][pdf-12]

iMERCADO &#124; STVM

<a id="sec-13"></a>

## Identificador Único de Mensagens

<a id="sec-14"></a>

### BusinessMessageIdentifier &lt;BizMsgIdr&gt;

| PDF | Código do Cliente (8 posições) | Data (AAAAMMDD) | Número único (19 posições) |
| --- | --- | --- | --- |
| [12][pdf-12] | 00123456 | 20251228 | 0000000000000007890 |

<a id="p-13"></a>

> PDF: [13][pdf-13]

iMERCADO &#124; XML ISO

<a id="sec-15"></a>

## Estrutura do Payload

<a id="sec-16"></a>

### Business Message

> Leitura da figura · [PDF, página 13][pdf-13]. As reticências indicam trechos não detalhados no desenho.

- `PayloadBVMF`
  - `AppHdr` — ISO 20022 Business Appl. Header (`head.001.001.01`)
  - `Document` — ISO 20022 Message

![Figura 1 do PDF, página 13](<Mensageria STVM - figura 13.png>)

<a id="p-14"></a>

> PDF: [14][pdf-14]

iMERCADO &#124; XML ISO

<a id="sec-17"></a>

## Estrutura de Paginação

- `Pgntn`
  - `PgNb` — Número da página
  - `LastPgInd` — Indicador de última página

<a id="p-15"></a>

> PDF: [15][pdf-15]

iMERCADO &#124; STVM

<a id="sec-18"></a>

## Composição do CommonId

<a id="sec-19"></a>

### CommonId &lt;CmonId&gt;

| PDF | Data (AAAAMMDDhhmmssxxxyyy) | Hifen (1 posição) | Número da conta Custodiante Origem ou parte do documento do investidor (9 posições) | Hifen (1 posição) | T (1 posição) | Sequencial do protocolo (3 posições) |
| --- | --- | --- | --- | --- | --- | --- |
| [15][pdf-15] | 20251218225606282912 | - | 001477767 | - | 1 | 001 |

> Leitura da legenda ligada a `T` (1 posição) · [PDF, página 15][pdf-15]

| Portabilidade | T |
| --- | --- |
| Portabilidade iniciada na Área Logada do Investidor PF (B3) | `1`-Ativo<br>`2`-Provento<br>`3`-Balcao |
| Portabilidade iniciada no Custodiante Origem/Destino | `4`-Ativo<br>`5`-Provento<br>`6`-Balcao<br>`7`-Outros |

<a id="p-16"></a>

> PDF: [16][pdf-16]

iMERCADO &#124; XML ISO

<a id="sec-20"></a>

## Estrutura Origem/Destino

```xml
<SctiesMvmntTp>DELI</SctiesMvmntTp>
  ...
        <DlvrgSttlmPties>
         ...
              <Id>1-935</Id>
         ...
        </DlvrgSttlmPties>
        <RcvgSttlmPties>
         ...
              <Id>1-88711</Id>
         ...
        </RcvgSttlmPties>
```

```xml
<SctiesMvmntTp>RECE</SctiesMvmntTp>
  ...
        <DlvrgSttlmPties>
         ...
              <Id>1-935</Id>
         ...
        </DlvrgSttlmPties>
        <RcvgSttlmPties>
         ...
              <Id>1-88711</Id>
         ...
        </RcvgSttlmPties>
```

<a id="p-17"></a>

> PDF: [17][pdf-17]

iMERCADO &#124; XML ISO

<a id="sec-21"></a>

## Estrutura de Status (principais status)

| | INÍCIO | EM PROCESSAMENTO | TRANSFERIDO |
| --- | --- | --- | --- |
| EM ANÁLISE | Sem o bloco `Sts` | | |
| EM ANÁLISE | | `<Sts> ... <Id>0008</Id> ... </Sts>` | |
| EM PROCESSAMENTO | | `<Sts> ... <Id>0001</Id> ... </Sts>` | |
| TRANSFERIDO | | | `<Sts> ... <Id>0004</Id> ... </Sts>` |

<a id="p-18"></a>

> PDF: [18][pdf-18]

iMERCADO &#124; XML ISO

<a id="sec-22"></a>

## Campos de Destaque – sese.037

| Tags/Exemplo | Descrição |
| --- | --- |
| `<DlvrgSttlmPties>`<br>`<Pty1>`<br>`...`<br>`<SfkpgAcct>`<br>`<Id>100</Id>`<br>`</SfkpgAcct>`<br>`</Pty1>`<br>`</DlvrgSttlmPties>` | Conta Origem |
| `<RcvgSttlmPties>`<br>`<Pty1>`<br>`...`<br>`<SfkpgAcct>`<br>`<Id>200</Id>`<br>`</SfkpgAcct>`<br>`</Pty1>`<br>`<\RcvgSttlmPties>` | Conta Destino |

<a id="p-19"></a>

> PDF: [19][pdf-19]

iMERCADO &#124; XML ISO

<a id="sec-23"></a>

## Campos de Destaque – sese.037

| Tags/Exemplo | Descrição |
| --- | --- |
| `<QtyDtls>`<br>`...`<br>`<Unit>258.00000000</Unit>`<br>`...`<br>`</QtyDtls>`<br>`...` | Quantidade |
| `<OthrBizPties>`<br>`...`<br>`<Id>98880198050</Id>`<br>`...`<br>`</OthrBizPties>` | Documento investidor |

<a id="p-20"></a>

> PDF: [20][pdf-20]

iMERCADO &#124; XML ISO

<a id="sec-24"></a>

## Campos de Destaque SUPL – sese.037

| Tags/Exemplo | Descrição |
| --- | --- |
| `...`<br>`<TckrSymb>12345678000195</TckrSymb>` | Código de negociação (para fundos é representado o CNPJ) |
| `...`<br>`<TtlPrtbyInd>false</TtlPrtbyInd>`<br>`...` | Indicador Portabilidade Total |
| `<CtgyCd>OUTROS</CtgyCd>`<br>`...` | Segmentação dos Fluxo: LISTADOS, BALCAO, FUNDOS_NAO_REGISTRADOS, OUTROS. |

<a id="p-21"></a>

> PDF: [21][pdf-21]

iMERCADO &#124; XML ISO

<a id="sec-25"></a>

## Campos de Destaque – sese.037

| Tags/Exemplo | Descrição |
| --- | --- |
| `<TradDt>`<br>`<Dt>2025-12-19</Dt>`<br>`</TradDt>` | Data da Negociação |

<a id="p-22"></a>

> PDF: [22][pdf-22]

iMERCADO &#124; XML ISO

<a id="sec-26"></a>

## Campos de Destaque SUPL – sese.037

| Tags/Exemplo | Descrição |
| --- | --- |
| `<UnitPric Ccy="BRL">5.01</UnitPric>` | Preço de Negociação (informado pelo Custodiante Origem) |

<a id="p-23"></a>

> PDF: [23][pdf-23]

iMERCADO &#124; XML ISO

<a id="sec-27"></a>

## Campos de Destaque - sese.020 (cancelamento)

| Tags/Exemplo | Descrição |
| --- | --- |
| `<AcctOwnrTxId>`<br>`<SctiesSttlmTxId>`<br>`...`<br>`<SctiesMvmntTp>RECE</SctiesMvmntTp>`<br>`...` | Origem ou Destino |
| `</SctiesSttlmTxId>`<br>`</AcctOwnrTxId>`<br>`<AcctSvcrTxId>20251219124322537229-`<br>`000988801-1000</AcctSvcrTxId>`<br>`<AcctOwnr>` | Common Id (sese.037) |
| `...`<br>`<Id>1-6003</Id>`<br>`...` | Custodiante |
| `</AcctOwnr>`<br>`<SfkpgAcct>`<br>`<Id>2022</Id>`<br>`</SfkpgAcct>` | Conta de Custodia |

<a id="p-24"></a>

> PDF: [24][pdf-24]

PRODUTO IMERCADO

produtoimercado@b3.com.br

O N B O A R D I N G / C O N T R A T A Ç Ã O

contratacao@b3.com.br

S U P O R T E

sat@b3.com.br

liquidacao.imercado@b3.com.br

[pdf-1]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=5>
[pdf-6]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=6>
[pdf-7]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=7>
[pdf-8]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=8>
[pdf-9]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=9>
[pdf-10]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=10>
[pdf-11]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=11>
[pdf-12]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=12>
[pdf-13]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=13>
[pdf-14]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=14>
[pdf-15]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=15>
[pdf-16]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=16>
[pdf-17]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=17>
[pdf-18]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=18>
[pdf-19]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=19>
[pdf-20]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=20>
[pdf-21]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=21>
[pdf-22]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=22>
[pdf-23]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=23>
[pdf-24]: <../../../fontes-oficiais/imercado/mensageria/Mensageria STVM.pdf#page=24>
