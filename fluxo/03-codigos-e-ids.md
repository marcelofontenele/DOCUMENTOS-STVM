# FLUXO STVM: enums, códigos e identificadores (seções 3.8 e 3.9)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

### 3.8 Enums e códigos

| Código | Onde é definido |
| --- | --- |
| Status da STVM (`PortabilityStatus` 1–12) | `Toro.STVM.Orquestrador: src/business/entities/portability-requests/types/portability.type.ts`; tabela `[dbo].[PortabilityStatus]` |
| Status do ativo (`AssetStatusOption` 1–7: Pending, Canceled, Aproved, Declined, InProcessing, Transferred, Failed) | Mesmo arquivo; tabela `[dbo].[AssetsStatus]` |
| Status da sese.037 (`ExternalPortfolioTransferStatusCode`) | `B3_STATUS_CODES`/`B3_SESE_037_*` em `Toro.STVM.Orquestrador: src/business/contracts/protocols/b3.constants.ts`; tabela `[dbo].[ExternalPortifolioTransferStatus]`; lista oficial em `Toro.iMercado.Gateway: docs/ExternalCodeLists_iMERCADO 1.xlsx` |
| Motivos de recusa B3 (`ExternalReasonRejectionCode`) | `[dbo].[ExternalRejectionReasons]`; `[dbo].[PortabilityRejectReasons]` (motivos do backoffice) |
| Classificação do ativo (`ExternalSecurityClassificationCode`) | `[dbo].[ExternalSecurityClassificationCode]` |
| Erros `ERRxxx` (ex.: `ERR017`, `ERR021`, `ERR022`, `ERR023`) | `ValidationErrorType` em `Toro.STVM.Orquestrador: src/business/errors` |
| Eventos internos (`EventType`: `PORTABILITY_APPROVED`, `PORTABILITY_MODULE_RESULT`, `B3_TRANSFER_*`...) | `Toro.STVM.Orquestrador: src/business/events/application-event.ts` |
| Eventos do RV (`StvmRecebida`, `StvmAtivosAtualizados`, `StvmAutorizadaParaEfetivacao`, `StvmEfetivada`, `StvmCancelada`) | `Toro.STVM.RendaVariavel: src/business/events/event-base.ts` |
| Eventos do StvmIntegration (`ReceiveMessageFromOrquestrator`...) | `Toro.StvmIntegration: src/common/enums/receive-message-from-orquestrator.enum.ts` |

### 3.9 Identificadores de correlação

| Identificador | Formato | Quem gera | Onde aparece |
| --- | --- | --- | --- |
| `protocolNumber` | 20 dígitos (`AAAAMMDDhhmmss` + aleatório; timestamp em UTC) | B3i (`startPortabilityAsync`) ou o Orquestrador (`createProtocolNumber`, modo local) ou a sese.037 de entrada | Chave de tudo: `[dbo].[PortabilityRequests].[ProtocolNumber]`, URLs do Extranet, `payload.protocolNumber` dos logs, `orqId` do Funds, `protocolNumber` do RV (`[dbo].[Operation]`), `MessageGroupId` das FIFOs |
| `commonId` (protocolo do item) | Oficial: `<protocolo>-<conta CETIP 9 dígitos>-<item>` (item `6000…`/`3000…` RF balcão, `1xxx`/`2xxx`/`4xxx` listados). Provisório: `<protocolo>-RF001` | B3 (sese.037) ou edição operacional; o provisório é gerado pelo Orquestrador | Ativos do Orquestrador; `assets[].protocolNumber` do RV; `fund[].commonId` do Funds; `GET /transfer/operations?commonId=` na B3 Transfer; `protocolNumber` da sese.037 |
| `operationRequestCode` / `operationCode` | 16 dígitos (`AAAAMMDD` + sequencial) | B3 Transfer | `[dbo].[PortabilityRequests].[B3TransferOperationRequestCode]` (por STVM); filtro dos relatórios do Extranet; `[ToroSTVM].[Toro_Stvm].[Operations]` |
| `txidOrigin` / `TxIdB3` | 15 dígitos | B3 (sese.037) | `TxIdB3` do ativo; liquidação (`UpdateItemSettlementByTxIdB3AndCheckCompletion`) |
| CBLC | Numérico (ex.: `2022` em HML) | Toro | `investor.code` (RV), `customer.cblc` (Funds), conta da sese.037 de listados, `B3_CBLCS_ALLOWED` |
| Conta CETIP | `NNNNN.NN-N` (Toro: `26886.10-5`) | B3/Sincad | `[dbo].[Brokerages].[OtcAccountCode]`, `originParty/destinationParty.number` de RF balcão, `otcTransferAccountCode`/`otcAcquirerAccountCode` |
| `correlationId` | UUID ou `ClOrdID` | Orquestrador (por fluxo) / GiM (`CorrelationClOrdID`) | Header `x-correlation-id` (GiM, Funds), `correlationId` dos logs estruturados |
| `messageId` / `HeaderId` / `ClOrdID` | 35 caracteres (`generateMessageId35`) ou id da B3 | Orquestrador (saída) / B3 (entrada) | `[dbo].[PortabilityRequests].[GatewayExternalId]`, `[dbo].[IMercadoDeliveryMessages]`, `MessageDeduplicationId` da delivery |
| `awsRequestId` | UUID | Lambda | Logs do CloudWatch de cada função |

