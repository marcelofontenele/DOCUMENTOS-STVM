# Glossário de consulta — STVM

Guia editorial para localizar termos, não uma norma da B3. As referências apontam para o contexto de uso. Para escolher entre versões, consulte as [divergências do catálogo](README.md#divergencias). Não associe códigos apenas pelo valor numérico.

## Processo, participantes e sistemas

| Termo | Contexto de busca | Fonte |
| --- | --- | --- |
| STVM e OTA | Processos de transferência de ativos tratados no catálogo iMercado. A presença de um campo no catálogo comum não determina sua aplicação a ambos. | [Catálogo RCVM 210, p. 31](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-31>) |
| RCVM 210 | Resolução da CVM referenciada pelo ofício de adaptações. O ofício não é a íntegra da resolução. | [Ofício 180/2024-PRE](<regulatorio/comunicados/OC 180-2024 PRE - Adaptacoes a RCVM 210.md>) |
| Custodiante de origem / destino | Instituições de onde saem e para onde vão os ativos. Distinguir esses papéis do canal onde começou a solicitação. | [Roteiro 1.6, modalidades](<certificacao/Roteiro de certificação v.1.6.md#p-3>) |
| B3i / Área do Investidor | Para investigar a apresentação da portabilidade, pesquisar o código B3i, o histórico e o detalhamento, não só o código iMercado. | [Status da consulta](<b3i/codigos-e-erros/Status B3I_STVM_API_CONSULTA_STATUS_31.08.2026.md#aba-1>) |
| iMercado | Mensageria de solicitação e atualização da situação das transferências. | [Catálogo, p. 31](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-31>) |
| IMBW | Tela de consulta das solicitações recebidas. O roteiro distingue a consulta dos sistemas transacionais. | [Roteiro, p. 14](<certificacao/Roteiro de certificação v.1.6.md#p-14>) |
| Depositária | No cenário do roteiro, recebe o comando de transferência `sese.023`. Usar os schemas da Depositária para essa comunicação. | [Roteiro, p. 14](<certificacao/Roteiro de certificação v.1.6.md#p-14>) · [Schemas](depositaria/xsd/) |
| Balcão / OTC | Termos de pesquisa para efetivação de balcão e regras de preenchimento da mensageria. | [Roteiro, seção 2.2](<certificacao/Roteiro de certificação v.1.6.md#p-14>) · [Catálogo Balcão, p. 31](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.md#p-31>) |
| NoMe / PU | Sistema de lançamento da operação de balcão; PU significa Preço Unitário. Pesquisar também Data de Aquisição e Saldo Analítico. | [Roteiro, p. 15](<certificacao/Roteiro de certificação v.1.6.md#p-15>) |
| B3 Transfer | Termo de busca para efetivação de balcão. O acervo não inclui contrato autônomo dessa API. | [Escopo do acervo](README.md#operacao) · [Jornada IMBW](<imbw/STVM - Jornada operacional IMBW.md>) |

## Identificadores e operações REST

| Termo | Escopo | Fonte |
| --- | --- | --- |
| `protocolNumber` | Protocolo da portabilidade. Em `/cancel`, identifica o conjunto dos produtos. | [Swagger, `CancelReqPost` e `/cancel`](b3i/assets-transactions/contratos/1.1.0-rc5_assets-transactions.yaml) |
| `transactionIdentification` | CommonID do produto no pedido de cancelamento individual. Não é o número do protocolo. | [Swagger, `/cancel`](b3i/assets-transactions/contratos/1.1.0-rc5_assets-transactions.yaml) |
| CommonID / Common Identification / `CmonId` | Identificador por ativo. Antes de validar o formato, conferir canal e variante da R11. | [Roteiro, p. 11](<certificacao/Roteiro de certificação v.1.6.md#p-11>) · [Mensageria, p. 15](<imercado/mensageria/Mensageria STVM.md#p-15>) |
| `transactionTypeCode` | Código associado à origem da solicitação. Não usar como categoria do ativo no CommonID. | [Contrato de solicitação](b3i/autorizacao/contratos/2.0.0-rc2_request-authorizations.yaml) · [Divergências](README.md#divergencias) |
| `/investors` | Solicitação de autorização, `request-authorizations`. | [Swagger v2](b3i/autorizacao/contratos/2.0.0-rc2_request-authorizations.yaml) |
| `/tokens` | Resposta à solicitação de autorização, `response-authorizations`. | [Swagger v2](b3i/autorizacao/contratos/2.0.0-rc2_response-authorizations.yaml) |
| `/transactions`, `/transactions/status`, `/cancel` | Operações de `assets-transactions`. Para erros, selecionar a aba da operação correspondente. | [Swagger v1](b3i/assets-transactions/contratos/1.1.0-rc5_assets-transactions.yaml) · [Erros](<b3i/codigos-e-erros/Erros Endpoints STVM.md>) |
| `/portabilities` | Consulta de portabilidades. O acervo contém roteiro e exemplos, não o Swagger dessa operação. | [Roteiro 1.6, seção 7](<certificacao/Roteiro de certificação v.1.6.md>) · [Exemplos](b3i/assets-transactions/consulta/) |

## Mensagens, extensões e regras

| Termo | Contexto de busca | Fonte |
| --- | --- | --- |
| `sese.037.001.06` / `PrtflTrfNtfctnV06` | Notificação da transferência, usada para solicitar e informar a situação. | [Catálogo, p. 31](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-31>) · [XSD iMercado](imercado/xsd/stvm-ota-v1.7/sese.037.001.06.xsd) |
| `sese.020.001.06` / `SctiesTxCxlReqV06` | Pedido de cancelamento. | [Catálogo, p. 53](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-53>) · [XSD](imercado/xsd/stvm-ota-v1.7/sese.020.001.06.xsd) |
| `sese.027.001.05` / `SctiesTxCxlReqStsAdvcV05` | Informação sobre a situação do pedido de cancelamento. | [Catálogo, p. 58](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-58>) · [XSD](imercado/xsd/stvm-ota-v1.7/sese.027.001.05.xsd) |
| SUPL / `PrtflTrfNtfctnV06SD` | Extensão da `sese.037`. Para `AsstTp`, `DealRateFltgPctg` e `IntrstRateSprdPctg`, consultar a variante RCVM 210. | [SUPL RCVM 210](imercado/xsd/stvm-ota-v1.7/SUPL.sese.037.001.06.xsd) · [SUPL Balcão](imercado/xsd/stvm-balcao/SUPL.sese.037.001.06.xsd) |
| R7 / R11 | Subconta e formatação do CommonID, respectivamente. Comparar as variantes 1.7. | [RCVM 210, p. 31](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-31>) · [Balcão, pp. 31–32](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.md#p-31>) |
| R15 / R16 | R15: preenchimento no cenário OTC. R16: buscar `OUTROS` e `FUNDOS_NAO_REGISTRADOS` na variante Balcão. | [RCVM 210, p. 32](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.md#p-32>) · [Balcão, p. 32](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.md#p-32>) |
| FIX / ISO 20022 | Para transporte, sessão e `PostTradingMessage`, consultar a especificação técnica e o dicionário. | [Especificação](<imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.md>) · [Dicionário FIX](imercado/fix/FIX44iMercado.xml) |

## Domínios de códigos

Exemplos literais da lista específica STVM. Verifique a coluna e o domínio antes de pesquisar o número.

| Domínio | Exemplo na lista | Fonte |
| --- | --- | --- |
| `ExternalPortfolioTransferStatusCode` | `0001` Transferencia em processamento; `0004` Transferido e finalizado com sucesso; `0006` Rejected; `0008` Entry | [Aba 65](imercado/listas-externas/ExternalCodeList_iMERCADO_STVM.md#aba-65) |
| Portabilidade total no mesmo domínio | `0016` Aceita Portabilidade Total; `0017` Rejeita Portabilidade Total | [Aba 65, linhas 19–20](imercado/listas-externas/ExternalCodeList_iMERCADO_STVM.md#aba-65) |
| `ExternalReasonRejectionCode` | `0001` Investidor com pendência cadastral; `0002` Ativos indisponíveis para transferência | [Aba 76](imercado/listas-externas/ExternalCodeList_iMERCADO_STVM.md#aba-76) |
| `ExternaliMercadoRole` / `ExternalSubAccountTypeCode` | Papel e tipo de subconta. `0` SOLICITAÇÕES ORIGINADAS FORA DA B3 nesta variante; não generalizar. | [Aba 20](imercado/listas-externas/ExternalCodeList_iMERCADO_STVM.md#aba-22) · [Aba 75](imercado/listas-externas/ExternalCodeList_iMERCADO_STVM.md#aba-75) |
