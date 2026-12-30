# FLUXO STVM: contratos com os módulos e o Extranet (seções 3.3 a 3.7)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

### 3.3 Orquestrador ↔ Renda Variável (I09/I10)

**Envio (fila `toro-stvm-rendavariavel-stvmReceiver-<stage>`):**

| Lado | Tipo | Arquivo |
| --- | --- | --- |
| Orquestrador | `VariableIncomeOrchestratorMessage` (interface local) | `Toro.STVM.Orquestrador: src/business/use-cases/portability-confirmation/process-portability-approved-event.use-case.ts` (`buildVariableIncomeMessage`) |
| RV | `OrchestratorMessage<OperationOrchestrator>` | `Toro.STVM.RendaVariavel: src/business/entities/orchestrator-message.entity.ts`, `operation-orchestrator.entity.ts` |

| Campo | Tipo | Valor / significado |
| --- | --- | --- |
| `eventName` | string | `StvmRecebida` ou `StvmAtivosAtualizados` (TOW-3230, ativos fechados pelo Orquestrador). O RV também trata `StvmAutorizadaParaEfetivacao` e `StvmCancelada`, que o Orquestrador não envia hoje |
| `eventSource` | string | `orquestrador` (o RV ignora outro valor) |
| `eventGroup` | string | `rendaVariavel` |
| `protocolNumber`, `correlationId`, `timestamp` | string | `timestamp` em ISO |
| `payload.protocolNumber` | string | Protocolo da STVM |
| `payload.type` | `'I'` \| `'O'` | Entrada/saída (`transactionLocationTypeCode`) |
| `payload.investor` | `{ code, document, name }` | `code` = CBLC do cliente (destino na entrada, origem na saída) |
| `payload.originAccount` / `destinationAccount` | `{ institution, number }` | `institution` = CNPJ da custodiante, `number` = conta |
| `payload.requestDate`, `payload.dueDate` | string ISO (UTC) | — |
| `payload.assets[]` | `{ protocolNumber, type, isin, code, description, quantityTransferable?, quantityToTransfer?, value? }` | `protocolNumber` do ativo = `commonId` (ou `id`); `type`: `S` ação, `P` provento, `O` opção, `E` estruturado |

O nome muda entre os lados: o `commonId` do ativo no Orquestrador vai como `assets[].protocolNumber` e volta como
`commonId` no resultado.

```json
{
  "eventName": "StvmRecebida",
  "eventSource": "orquestrador",
  "eventGroup": "rendaVariavel",
  "protocolNumber": "20261106205202600843",
  "correlationId": "c0ffee00-0000-4000-8000-000000000002",
  "timestamp": "2026-11-11T13:00:00.000Z",
  "payload": {
    "protocolNumber": "20261106205202600843",
    "type": "I",
    "investor": { "code": "2022", "document": "00000000000", "name": "CLIENTE TESTE" },
    "originAccount": { "institution": "00000000000100", "number": "12345" },
    "destinationAccount": { "institution": "00000000000200", "number": "2022" },
    "requestDate": "2026-11-06T20:52:02.000Z",
    "dueDate": "2026-11-13T23:59:59.000Z",
    "assets": [
      { "protocolNumber": "20261106205202600843-012345000-1001", "type": "S", "isin": "BRXXXXACNOR0", "code": "XXXX3", "description": "XXXX3", "quantityToTransfer": 100, "value": 10.5 }
    ]
  }
}
```

**Resultado (HTTP `POST /api/v1/portability/result/variable-income/{protocolNumber}`):**

| Lado | Tipo | Arquivo |
| --- | --- | --- |
| RV | `OutgoingPortabilityResultRequest` | `Toro.STVM.RendaVariavel: src/business/interfaces/infrastructure/proxies/outgoing-portability-result.request.ts` |
| Orquestrador | `SetPortabilityOutgoingResultRequest` | `Toro.STVM.Orquestrador: src/business/use-cases/portability-result/types/index.ts` |

```json
{ "payload": { "assets": [ { "commonId": "20261106205202600843-012345000-1001", "status": "TRANSFERRED", "statusDescription": null } ] } }
```

- `status` no RV: `TRANSFERRED` \| `REJECTED` \| `FAILED`. O Orquestrador aceita também `APPROVED` e um `reasonCode` opcional.
- `statusDescription` na recusa = `<declineReason> - <declineObservation>`.
- O RV não manda `correlationId`.
- Resposta: `202 { "status": "QUEUED" }`. O evento `PortabilityModuleResultEvent` (`PORTABILITY_MODULE_RESULT`) vai para a
  FIFO do módulo. No caminho `variable-income`, o Orquestrador acrescenta `diagnosticEventId` ao evento interno
  (`enqueue-portability-module-result.use-case.ts`), não ao contrato HTTP exigido de RV. O worker correlaciona
  a ocorrência com o corpo e a identidade do produtor ou da entrega (`variable-income-occurrence.ts`).
- No Orquestrador v2.38.0, `[dbo].[VariableIncomeDiagnostic]` registra o diagnóstico do lote de RV.
  `[dbo].[UpdatePortabilityRequestAndSelectedAssetsStatus]` pode devolver a versão da transição 5 → 12.
  No caminho de instrução `sese.023` de RV, `[dbo].[TrackVariableIncomeInstruction]` reserva o ID antes do envio
  à FIFO do gateway e registra o enfileiramento depois. Isso não confirma liquidação. Dependências SQL:
  `SQL/Migrations/2026_12_15/README.md` e `set-portability-outgoing-result.use-case.ts:201–279, 2155–2178`.
- O RV fecha a operação depois da análise sem depender do `StvmAutorizadaParaEfetivacao` (regra:
  `Toro.STVM.RendaVariavel: docs/ai/regras-de-negocio.md`, seção 1).

Status da operação no RV (`Toro.STVM.RendaVariavel: src/business/entities/operation.entity.ts`, máquina em
`src/infrastructure/services/operation-actions.ts`):

- `1` Pendente
- `2` Extensão solicitada
- `3` Prazo estendido
- `4` Aprovada parcial
- `5` Aprovada total
- `6` Pronta para efetivar
- `7` Efetivada
- `8` Cancelada
- `9` Recusada

### 3.4 Orquestrador ↔ Funds Core (I11/I12)

Contrato do lado do Orquestrador
(`Toro.STVM.Orquestrador: src/business/interfaces/proxies/fund.proxy.ts`, `common.types.ts`).

| Chamada | Corpo | Resposta |
| --- | --- | --- |
| `POST {FUND_API}/stvm-out/orchestrator` (saída) | `{ startDate, orqId, codeTo, customer{cblc}, cessionary{cnpj, code}, fund[{ id, cnpj, name, quoteAmount, commonId }] }` | `FundModulePortabilityResult { created[{ id, commonId? }], failed[{ commonId, reason }] }` |
| `POST {FUND_API}/stvm-in/orchestrator` (entrada) | `{ startDate, orqId, codeTo, customer{cblc}, broker{cnpj, code}, fund[{ cnpj, quoteAmount, commonId }] }` | Idem |
| `POST {FUND_API}/stvm-orchestrator/cancellation` (TOW-3226) | `{ protocolNumber, rejectedByModule, reason, cancelledAssets[] }` (sem ativo de fundo não chama: `MODULE_REJECTION_CANCELLATION_SKIPPED`) | Resultado por ativo: `NOT_FOUND`/`NOT_CANCELLABLE` só avisam; `ERROR` ou erro HTTP lançam (retry pela fila) |
| `GET {FUND_GET_API}/positions/custody/{cblc}` | — | `FundResponse[]` (`src/business/entities/consolidated-position/fund-response.ts`) |

- `orqId` = `protocolNumber` da STVM; `quoteAmount` vai como string.
- `FUNDS_EVENT_DISPATCH_SUCCESS` é publicação interna, não o POST I11. No worker,
  `process-portability-approved-event.use-case.ts:221–260, 447–466, 605–642` prepara a lista de entrada,
  registra `FUNDS_DISPATCH_INVALID_ASSETS` para itens inválidos e não chama o Funds com a lista vazia.
- Headers: `X-Api-Key` (secret `SECRET_FUNDS_CORE_API_KEY`, campo `api_key`), `X-Toro-Platform-Origin: Orquestrador` e `x-correlation-id`.
- Retorno assíncrono: `Toro.Funds.Core` → `POST {BASE_URL_ORCHESTRATOR_PORTABILITY}/result/funds/{protocolNumber}`.
  Na entrada, em `6e953178`, `src/domain/services/stvm/stvm-in/stvm-in.service.ts` reserva a notificação e
  `stvm-in-integration-orchestrator.service.ts` envia `protocolNumber` (OrqId), `action: ORQUESTRATOR_EFFECTIVATED`,
  `eventSource` e `eventGroup` FUNDS, `timestamp` e `payload.assets[]` com `commonId`, `status` e `statusDescription`.
  Retentativa em `src/domain/services/stvm/stvm-out/stvm-out-orchestrator-notification-retry.service.ts` (direção `in`).
  O `RetryStvmOutOrchestratorNotificationJob` é agendado a cada dez minutos, com processamento condicionado a
  `RETRY_ORCHESTRATOR_NOTIFICATION_ENABLED` (`infra/aws/functions/jobs.yml:115–124`).
  Em `9cec7d08`, as chamadas de entrada de `stvm-in-status.service.ts` estão comentadas; a saída tem emissor em
  `stvm-out.service.ts`. Versão implantada e entrega efetiva em PRD: `A CONFIRMAR`.
- No caminho de entrada elegível da RTM, `Toro.Funds.Core: stvm-in-status.service.ts` →
  `stvm-in-integration-rtm.service.ts` → `POST {RTM_URL}/portability/v2/destination/upload/json` e
  `GET {RTM_URL}/portability/v2/find/{protocol}` com o protocolo da RTM (`rtm-portability-in.api.ts`,
  `rtm-portability.api.ts`). A sincronização agendada é `UpdateStatusRtmStvmInJob` (`infra/aws/functions/jobs.yml`).

### 3.5 Orquestrador ↔ StvmIntegration (I15/I16)

- **Orquestrador → StvmIntegration (desligado):**
  - Contrato: `CreateStvmIntegrationPreOperationsRequest`, com `orqId`, `eventGroup` (`rendaFixa`...),
    `grantingInstitutions{ document, otcAccountCode }`, `customer{ document, fullName, cblc }` e
    `operations[{ commonId, tickerSymbolTypeCode, tickerSymbol, transferQuantity, operationValue, acquisitionDate, status?, reason? }]`.
    O cancelamento usa `StvmIntegrationCancelRequest`.
  - Arquivo: `Toro.STVM.Orquestrador: src/business/interfaces/proxies/stvm-integration.proxy.ts`.
  - Do lado do StvmIntegration: `ReceiveMessageDto` (`eventName`, `eventSource`, `eventGroup`, `stvmId`, `protocolNumber?`,
    `correlationId?`, `timestamp?`, `payload: CommonPreStvmDto`), em
    `Toro.StvmIntegration: src/handlers/receive-message-from-orquestrator/receive-message-from-orquestrator.dto.ts`.
  - Os filtros SNS (`serverless/resources/sns-to-sqs.yml`) esperam `eventSource = 'orquestrator'` e `eventGroup = 'rendaFixa'`.
    O RV usa `orquestrador`.
- **StvmIntegration → Orquestrador:**
  - Contrato: `IOrquestratorPayload { eventSource, eventGroup, action, protocolNumber, timestamp, payload{ document, assets[{ commonId, tickerSymbol, status, statusDescription? }] } }`.
  - Arquivo: `Toro.StvmIntegration: src/services/orquestrator/interfaces/orquestrator.interface.ts`.
  - O Orquestrador lê só `payload.assets[].commonId/status/statusDescription` e `correlationId` (ausente).
- **B3 Transfer:** o Orquestrador **não** consome os endpoints `/v1/b3-transfer/*` do StvmIntegration; os dois chamam
  a B3 Transfer separadamente.
  - Os DTOs do StvmIntegration ficam em `src/modules/b3-transfer/dtos/` (`solicitation.dto.ts`, `confirmation.dto.ts`,
    `refusal-cancellations.dto.ts`, `operations.dto.ts`).
  - Os do Orquestrador ficam em `src/business/contracts/proxies/b3`.

### 3.6 Extranet ↔ Orquestrador (I01)

Os tipos do Extranet estão em `ExtranetClient: src/app/stvm/interfaces/general-panel` (`Operation`,
`PaginatedResponse`, `PortabilityReview`, `IUpdateOperationStatusRequest`, `PortabilityOperationAssetsResponse`...). O
mapa completo de endpoints está na seção 4.1. Contratos de destaque:

- `GET custody/operations`: query `page`, `pageSize`, `status` (repetido), `type`, `protocolNumber`, `investorCode`, `cpf`, `startAt`,
  `endAt`, `pendingEffectuation` e `awaitingCounterparty` (`exclude`|`include`). Resposta paginada; cada item traz
  `awaitingCounterparty`.
- `POST custody/operations/reject/{protocolNumber}`: `{ protocolNumber, rejectionMotiveId, reasonForRejection? }`.
- `POST custody/review/{protocolNumber}`: `PortabilityReview` (aprovação parcial por ativo).
- `POST portability/result/{categoryType}/{protocolNumber}`: mesmo contrato do 3.3, com `status` `APPROVED|TRANSFERRED|REJECTED|FAILED`.
- `PUT custody/portability/operations/{protocolNumber}/assets`: `UpdatePortabilityOperationAssetsRequest` (`assetCategory`
  + ativos). Também grava o `commonId` oficial copiado do NoMe (regra: `Toro.STVM.Orquestrador: docs/ai/dominio-b3-transfer-rf.md`, TOW-2936).

### 3.7 Demais integrações (contratos resumidos)

| Integração | Contrato (lado Toro) | Arquivo |
| --- | --- | --- |
| I13 B3 Transfer | Requests/responses de `solicitations`, `confirmations`, `refusals`, `cancellations`, `operations` (`operationsRequisitions[]` com `commonId`, `operationRequestCode`, status `PEND. APR. CESSIONARIO`/`FINALIZADA`...) | `Toro.STVM.Orquestrador: src/infrastructure/proxies/b3.proxy.ts`, `src/business/contracts/proxies/b3` |
| I14 B3i | `B3StartTransactionRequest` (abre a STVM), cancelamento (`b3-cancel-transaction.request.ts`), autorização (`b3-approve/reject-portability-authorization.request.ts`); webhooks de status e de autorização | `src/business/contracts/proxies/b3`, `src/handlers/workers/b3/*` |
| I18 PosRisk (fila) | `StvmBlockQueueMessage { cblc, protocolo, status (true = bloqueia, false = libera), correlationId? }` | `src/business/entities/stvm-block-queue-message.entity.ts`, `src/infrastructure/services/stvm-block.service.ts` |
| I18 PosRisk (HTTP) | `GET {CONSOLIDATE_POSITION_API}/{cblc}` → posição consolidada | `src/infrastructure/proxies/posrisk.proxy.ts`, `src/business/entities/consolidated-position/*` |
| I19 Virtual Finance | `VirtualFinanceCreateEntry` (débito `DELI` / crédito `RECE`, com chave de idempotência), restrições, proventos | `src/infrastructure/proxies/virtualfinance.proxy.ts`, `asset-release/asset-release.proxy.ts` |
| I20 Catálogo RF | `FixedIncomeCatalogAsset` (por id, código CETIP, taxas) | `src/infrastructure/proxies/fixed-income-catalog.proxy.ts` |
| I21 Communication / Corp | `POST /api/send` com template `ID_TEMPLATE_STVM_*`; dias úteis | `src/infrastructure/proxies/communication.proxy.ts`, `corp.proxy.ts` |
