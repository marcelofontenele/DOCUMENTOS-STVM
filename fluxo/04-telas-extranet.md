# FLUXO STVM: telas da STVM no Extranet (seção 4.1)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 4. Fluxos ponta a ponta (somente STVM)

### 4.1 Telas da STVM no Extranet

Contratos conferidos nas referências `ExtranetClient` `fb7a0b86a`, Orquestrador `6986d0e1` e StvmIntegration `b877a08`:

- Painel Geral: grade e detalhe recebem `investorClientCode` e `brokerAccountFallback`. Para entradas OTC,
  `resolvePanelInvestors` pode consultar ToroUser por documento. A conta de reserva da origem não comprova a
  CBLC do investidor (`panel-investor.service.ts`, `stvm-general-panel-details.component.ts`).
- RF: `GET custody/operations/reports?layout=open-grid` inclui `missingDataFields`;
  `GET custody/operations/reports/download?layout=virtual-open` gera o XLSX com Cadastro Posição e Cadastro Título.
  O Orquestrador lê `[dbo].[GetPortabilityReports]` com `@VirtualOpen`, completa dados de cliente via ToroUser e
  consulta o cadastro pelo `GET /v1/virtual-rf/assets/{code}` do StvmIntegration, por código. `OpTitulo` está
  registrado no TypeORM com `[dbo].[OPTITULO]` da base `DB_VIRTUAL_RF`. Não há POST de posição nessa leitura.
  Evidências: `stvm-orchestrator.service.ts:156–162, 223–253`, `virtual-open-workbook.ts:96–128, 154–205`,
  `virtual-rf.proxy.ts:74–88`, `virtual-rf.repository.ts:40–43` do StvmIntegration.
- Fundos: `GET /stvm-all-data` aceita `protocol` na grade consolidada; as rotas do módulo mantêm os verbos e
  normalizam erros via `toApiError` (`list-stvm-funds.component.ts`, `stvm-all-funds.service.ts`).
  No serviço compartilhado `src/shared/services/funds/funds.service.ts`, `getFundById` usa
  `GET /extranet/funds/{fundId}`. Não confundir com a criação `/stvm-in/orchestrator`.

As rotas estão em `ExtranetClient: src/app/stvm/stvm.routing.module.ts`. As rotas `STVM/painel-geral...` redirecionam
para `stvm/painel-geral...`.

| Rota do front | Componente | Ação → serviço do Extranet | Endpoint | Função (Orquestrador) → use case |
| --- | --- | --- | --- | --- |
| `stvm/painel-geral` | `components/general-panel/operations-grid/stvm-general-panel-operations-grid.component.ts` | `getAll` | `GET custody/operations` | `getPortabilityPaginated` → `GetPortabilityPaginatedUseCase` (`[dbo].[GetAllPortabilityRequests]`) |
| | | `getOperationsCsvList` | `GET custody/operations/download` | `getOperationDownload` → `GetOperationsDownloadUseCase` |
| | | `importCsvFile` | `POST custody/operations/import` | `importOperations` → `ApproveBackOfficePortabilityUseCase` (lote) |
| | | `updateOperationStatus` | `POST custody/operations/status` | `updatePortabilityStatus` → `UpdatePortabilityStatusUseCase` |
| `stvm/painel-geral/:id` | `components/general-panel/operations-details/stvm-general-panel-details.component.ts` (+ `products-details`, `rejection-modal`, `partial-approve-assets`) | `get` | `GET custody/operations/{protocolNumber}` | `getPortability` → `GetPortabilityUseCase` |
| | | `getOperationalProgress` | `GET custody/operations/internal/progress/{protocolNumber}` | `getPortabilityOperationalProgress` → `GetPortabilityOperationalProgressUseCase` |
| | | `approve` | `POST custody/operations/{protocolNumber}` | `approveOperation` → `ApproveBackOfficePortabilityUseCase` |
| | | `getRejectionMotives` | `GET custody/operations/rejection-motives` | `getOperationsRejectionMotives` → `GetOperationRejectionMotivesUseCase` |
| | | `rejectOperation` | `POST custody/operations/reject/{protocolNumber}` | `rejectOperation` → `RejectBackOfficePortabilityUseCase` |
| | | `synchronizeB3FixedIncomeByProtocol` ("Sincronizar") | `GET b3/transfer/operations/sync?protocolNumber=` | `b3TransferOperationsSync` → conciliação B3 Transfer (`src/handlers/b3-transfer-operations-sync-handler.ts`) |
| `stvm/painel-geral/aprovacao-parcial/:id` | `components/general-panel/operations-details/partial-approve/stvm-general-panel-partial-approve.component.ts` | `get`, `getRejectionMotives`, `review` | `POST custody/review/{protocolNumber}` | `reviewOperation` → `ReviewPortabilityUseCase` |
| `stvm/relatorios` | `components/reports/stvm-reports.component.ts` | `getReports` | `GET custody/operations/reports` | `listPortabilityReports` → `GetPortabilityReportPaginatedUseCase` |
| | | `downloadReport` | `GET custody/operations/reports/download` | `exportPortabilityReports` → `GetPortabilityReportDownloadUseCase` |
| | | `requestReportExport` | `POST custody/operations/reports/exports` | `requestPortabilityReportExport` → `RequestPortabilityReportExportUseCase` → fila `...-portability-report-export-<stage>` → `portabilityReportExportWorker` |
| | | `getReportExportJobs` / `downloadReportExportJob` | `GET custody/operations/reports/exports[/{jobId}/download]` | `listPortabilityReportExportJobs` / `downloadPortabilityReportExportJob` |
| `stvm/renda-fixa` | `components/fixed-income/stvm-fixed-income-operations.component.ts` | `getReports`, `downloadReport` | (como acima) | (como acima) |
| | | `getFixedIncomeOperationAssets` | `GET custody/portability/operations/{p}/assets/fixed-income` | `getPortabilityOperationAssets` → `GetPortabilityOperationAssetsUseCase` |
| | | `updateFixedIncomeOperationAssets` | `PUT custody/portability/operations/{p}/assets` | `updatePortabilityOperationAssets` → `EnqueuePortabilityOperationAssetsUpdateUseCase` → `application-events` → `ProcessPortabilityOperationAssetsUpdateUseCase` |
| | | `retryFixedIncomeB3Transfer` | `POST custody/fixed-income/operations/{p}/b3-transfer/retry` | `retryFixedIncomeB3Transfer` → `RetryFixedIncomeB3TransferUseCase` |
| | | `decideFixedIncomeAssets` | `POST custody/fixed-income/operations/{p}/decision` | `setFixedIncomePortabilityDecision` → `SetPortabilityOutgoingResultUseCase` direto (200, sem FIFO de resultado) |
| | | `decideManualIncomingNoMeBatch` (lote das STVMs manuais do NoMe, TOW-3069) | `POST custody/fixed-income/manual-incoming/decisions` | `decideManualIncomingNoMeBatch` → `ManualIncomingNoMeDecisionService` (B3 Transfer `/confirmations`) |
| | | `setPortabilityModuleResult('fixed-income', ...)` | `POST portability/result/fixed-income/{p}` | `setPortabilityOutgoingResult` → `EnqueuePortabilityModuleResultUseCase` (202) → `fixed-income-module-result-<stage>.fifo` → `SetPortabilityOutgoingResultUseCase` |
| | `components/fixed-income/failed-operation-assets/failed-operation-assets.component.ts` | `getAll`, `getPortabilityOperationAssets`, `updatePortabilityOperationAssets` | `GET custody/operations`, `GET .../assets/fixed-income`, `PUT .../assets` | (como acima) |
| | `completed-operations`, `pending-operations-cetip`, `pending-operations-open`, `pre-stvm-operations`, `negotiation-note-validation`, `send-negotiation-note`, `stvm-fixed-income-action` (via `StvmService`) | listagem, arquivos, status e acatamento (tela antiga, sem uso) | StvmIntegration: `GET /v1/stvm`, `GET /v1/stvm/report/{open,events,table}`, `GET /v1/pre-operations`, `PUT /v1/pre-operations/...`, `POST /v1/pre-operations/status/batch`, `POST /v1/operations/confirmations/batch`, `PUT /v1/operations/{operationCode}/{status,confirmations}`, `/v1/operations/{operationCode}/files...` | `Toro.StvmIntegration: src/modules/stvm`, `operations`, `pre-operations`, `files` |
| `stvm/renda-variavel` | `components/variable-income/stvmvi-operations.component.ts` (+ `operations-grid`, `operation-modal`, `operation-decline-reason`) | `getAll`, `getById`, `listDeclineReason`, `review`, `execute`, `report` | RV: `GET operations`, `GET operations/{id}`, `GET decline-reasons`, `PUT operations/{id}/review`, `PUT operations/{id}/execute`, `GET report` | `Toro.STVM.RendaVariavel`: `listOperations`, `getOperation`, `listDeclineReasons`, `reviewOperation` (→ `ReviewOperationUseCase` → I10), `executeOperation`, `report` |
| `stvm/fundos/...` (lista, cadastros de corretora/administradora/gestora, motivos, STVM de saída/entrada e agrupadas) | `pages/funds/*`, `components/funds/*` | `services/funds/*.service.ts` | Funds Core: `/stvm`, `/stvm-in`, `/stvm-all-data`, `/broker`, `/administrator`, `/manager`, `/stvm-fund-reason` | `Toro.Funds.Core` |

O `decideFixedIncomeAssets` (`POST custody/fixed-income/operations/{p}/decision` → `SetPortabilityOutgoingResultUseCase`)
existe no `StvmOrchestratorService`, mas nenhum componente o chama.

Desde o commit `c6305fbaf` (16/10/2026), `stvm/renda-fixa` (`StvmFixedIncomeOperationsComponent`) só fala com o
Orquestrador. Os componentes legados da linha "tela antiga, sem uso" continuam declarados no `stvm.module.ts`, mas
nenhuma rota os renderiza, então hoje nenhuma tela faz as chamadas ao StvmIntegration listadas nessa linha. Comportamento dessas telas e da planilha do Virtual Open:
`ExtranetClient: docs/ai/regras-de-negocio.md` e `Toro.StvmIntegration: docs/ai/regras-de-negocio.md`.
