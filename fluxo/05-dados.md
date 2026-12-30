# FLUXO STVM: dados (seção 5)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 5. Dados

| Projeto | Banco / schema | Tabelas e procedures principais |
| --- | --- | --- |
| Orquestrador | SQL Server `ToroStvmOrquestrador` (`bd-hml.toro.int.br` em HML; `STVM_ORQUESTRADOR_DB_SERVER`/`_DB_NAME`), schema `dbo` | `[dbo].[PortabilityRequests]` (STVM; inclui `IntegrationChannel`, `GatewayExternalId`, `GatewayDeliveryStatus`, `GatewaySentAt`), `[dbo].[Assets]`, `[dbo].[StockAssets]`, `[dbo].[FixedIncomeAssets]`, `[dbo].[FundAssets]`, `[dbo].[StructuredAssets]`, `[dbo].[PortabilityRequestStatusHistory]`, `[dbo].[PortabilityStatus]`, `[dbo].[AssetsStatus]`, `[dbo].[Brokerages]` (`OtcAccountCode`), `[dbo].[ExternalPortifolioTransferStatus]`, `[dbo].[ExternalRejectionReasons]`, `[dbo].[ExternalSecurityClassificationCode]`, `[dbo].[PortabilityRejectReasons]`, `[dbo].[IMercadoDeliveryMessages]`; procedures em `SQL/Procedures` (ex.: `[dbo].[GetAllPortabilityRequests]`, `[dbo].[UpdateItemSettlementByTxIdB3AndCheckCompletion]`) |
| Renda Variável | SQL Server `ToroStvmRendaVariavel` (`bd-hml.toro.int.br` / `bd.toro.int.br`), schema `dbo` | `[dbo].[Operation]`, `[dbo].[Asset]`, `[dbo].[Investor]`, `[dbo].[DeclineReason]`; procedures `[dbo].[SP_CREATE_OPERATION]`, `[dbo].[SP_GET_OPERATION_BY_PROTOCOL]`, `[dbo].[SP_LIST_OPERATIONS]`, `[dbo].[SP_REVIEW_OPERATION]`, `[dbo].[SP_UPDATE_OPERATION]`, `[dbo].[SP_REPORT_ASSETS]` (`assets/database`) |
| StvmIntegration | SQL Server `ToroSTVM` (`DB_TORO_NEW`), schema `Toro_Stvm`; Virtual RF (`DB_VIRTUAL_RF`, nome `A CONFIRMAR`), schema `dbo`; Redis; S3 (`B3_BUCKET_NAME`, `STVM_BUCKET_NAME`); DynamoDB | `[ToroSTVM].[Toro_Stvm].[Operations]`, `[PreOperations]`, `[PreOperationsControl]`, `[Customers]`, `[Characteristics]`, `[AssetEventsSchedule]`, `[Files]`, `[GrantingInstitutions]`, `[Minemonicos]` (`migrations/`); Virtual RF: `[dbo].[GBCLIENTE]`, `[dbo].[OPPOSICAO]`, `[dbo].[OPTITULO]` |
| GiM | Sem banco | — |
| Extranet | Sem banco | — |

Tabelas que guardam dado de outro sistema:

- `[dbo].[IMercadoDeliveryMessages]` (Orquestrador): toda mensagem B3 recebida via GiM, com header e `declineReasons`.
  É a única fonte do payload bruto da sese.037.
- `[dbo].[PortabilityRequests].[GatewayExternalId]` / `[GatewayDeliveryStatus]`: rastreio do envio ao GiM.
- `[dbo].[PortabilityRequests].[B3TransferOperationRequestCode]`/`[B3TransferSolicitationError]` (Orquestrador): código da
  requisição na B3 Transfer e erro da solicitação, por STVM (`SQL/Migrations/2026_09_09/AddB3TransferSolicitationTracking.sql`,
  `portability-request.repository.ts`).
- `[dbo].[FixedIncomeAssets]` (Orquestrador): `CommonId` e `TxIdB3` vindos da B3 Transfer e da sese.037.
- `[dbo].[Operation]` (RV): espelho da STVM enviada pelo Orquestrador (`ProtocolNumber`). O `RequestDate` fica em UTC.
- `[ToroSTVM].[Toro_Stvm].[Operations]` (StvmIntegration): operações da B3 Transfer/e-Watcher, com chave `OperationCode`.
  A tabela não tem `CommonId` (`Toro.StvmIntegration: migrations/stvm.operations.sql`); as características (vencimento,
  índice, taxas, PU atualizado) ficam em `[Characteristics]`, e a taxa da nota em `[Files].[FeeAcquisition]`.

