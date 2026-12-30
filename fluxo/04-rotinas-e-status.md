# FLUXO STVM: rotinas agendadas e máquina de status (seções 4.8 e 4.9)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

### 4.8 Rotinas agendadas

| Projeto | Função | Agenda (UTC) | O que faz |
| --- | --- | --- | --- |
| Orquestrador | `reconcileExpiringPortabilities` | `cron(0 10-22 * * ? *)` | Expiração (recusa por prazo) |
| Orquestrador | `reconcileExpiringPortabilities` | `cron(15 10-22 * * ? *)` | Agenda a conciliação B3 Transfer (`scheduleB3TransferStatusReconciliation`) |
| Orquestrador | `reconcileExpiringPortabilities` | `cron(30 10-22 * * ? *)` | Liberação da RF no NoMe após recusa (`scheduleB3TransferRejectionRelease`) |
| Orquestrador | `reconcileExpiringPortabilities` | `cron(5/15 10-22 * * ? *)` | Lookup da contraparte (entrada RF) |
| Orquestrador | `reconcileExpiringPortabilities` | `cron(10 21-23,0-2 * * ? *)` | Conciliação de status B3i |
| Orquestrador | `reconcileExpiringPortabilities` | `cron(0 12 ? * MON-FRI *)` | `monitorDeadLetterQueues`: alerta no Slack a DLQ do Orquestrador ou do StvmIntegration com mensagem acima do limite de idade |
| Orquestrador | `manualIncomingNoMeImport` | `cron(5/15 10-22 * * ? *)` | Importa as STVMs manuais de entrada do NoMe |

As rotinas da B3 Transfer ficam `SKIPPED` (`NON_BUSINESS_DAY`) em sábado, domingo e feriado
(`reconcile-expiring-portabilities-handler.ts`, `SLA_BUSINESS_DAY_HOLIDAYS`). Cada job pode ser desligado por variável
(`JOB_DISABLED_BY_ENVIRONMENT`).

| Projeto | Função | Agenda (UTC) | O que faz |
| --- | --- | --- | --- |
| StvmIntegration | `b3EWatcherOperation` | `cron(*/5 11-23 ? * MON-FRI *)` e `cron(30 2 ? * MON-SAT *)` | Lê operações do e-Watcher (`B3_EWATCHER_OPERATION_ENABLED`) |
| StvmIntegration | `b3EWatcherCharacteristic` | `cron(*/4 11-23 ? * MON-FRI *)` e `cron(30 2 ? * MON-SAT *)` | Lê características (`B3_EWATCHER_CHARACTERISTIC_ENABLED`) |
| StvmIntegration | `b3SearchOperations` | `cron(*/30 12-23 ? * MON-FRI *)` e `cron(0 1 ? * MON-FRI *)` | Confere a B3 Transfer x base (`B3_API_ENABLED`) |
| StvmIntegration | `b3RegisterCustomers` | `cron(*/30 12-22 ? * MON-FRI *)` | Cadastra comitentes na API Investors. Em PRD o log group não tem nenhum stream (11/2026): se roda, é `A CONFIRMAR` |
| StvmIntegration | `b3ConfirmOperations` | `cron(*/30 12-23 ? * MON-FRI *)`, `enabled: false` | Acatamento do mercado primário (manual pela tela). Último log em PRD: 23/12/2024 |
| StvmIntegration | `updateExpiredOperations` | `cron(30 9 ? * MON-SAT *)` | Expira operações |

### 4.9 Máquina de status da STVM (Orquestrador)

`PortabilityStatus` (`src/business/entities/portability-requests/types/portability.type.ts`):

- `1` AguardandoAprovacao
- `2` SolicitacaoAprovada
- `3` SolicitacaoRecebida
- `4` EmAnalise
- `5` EmProcessamento
- `6` Finalizada
- `7` Recusada
- `8` Cancelada
- `9` AutorizacaoRejeitada
- `10` AguardandoAprovacaoContraparte
- `11` AguardandoConfirmacaoRecusa
- `12` AguardandoEfetivacao

```mermaid
stateDiagram-v2
  [*] --> AguardandoAprovacao: webhook de autorização de saída
  AguardandoAprovacao --> EmAnalise: cliente aprova (ClientPortabilityAuthorizationService)
  AguardandoAprovacao --> Cancelada: cliente rejeita a saída ou vence sem autorização
  [*] --> EmAnalise: sese.037 inicial elegível / pedido digital na Toro (entrada ou saída)
  EmAnalise --> EmProcessamento: ApproveBackOffice / Review / autoaprovação de entrada
  SolicitacaoAprovada --> EmProcessamento: aprovação / resultado de módulo
  SolicitacaoRecebida --> EmProcessamento: aprovação
  EmAnalise --> Recusada: RejectBackOffice / CPF x CBLC / prazo
  EmAnalise --> AguardandoConfirmacaoRecusa: recusa enviada (0006) aguardando B3
  AguardandoConfirmacaoRecusa --> Recusada: ack/tsmt.016/sese.024
  EmProcessamento --> AguardandoEfetivacao: resultado dos módulos / conciliação RF de entrada
  EmProcessamento --> Finalizada: sese.025 / conciliação de saída / resultado RF após Virtual Open
  AguardandoEfetivacao --> Finalizada: conclusão operacional / liquidação
  EmProcessamento --> Recusada: sese.024 REJT / módulo recusa total
  EmProcessamento --> Cancelada: sese.020/027 / conciliação
```

Quem muda cada status (busca por `PortabilityStatus.` nos use cases):

| Transição | Projeto → componente |
| --- | --- |
| → `EmAnalise` | Orquestrador: `ProcessInboundSese037UseCase`, `incoming-portability-request.builder.ts`, `start-portability.service.ts`, `client-portability-authorization.service.ts` |
| → `EmProcessamento` | `ApproveBackOfficePortabilityUseCase`, `ReviewPortabilityUseCase`, `SetPortabilityOutgoingResultUseCase`, `ProcessB3TransferSolicitationRequestedUseCase`/`ResultUseCase`, `process-sese-023`/`024` |
| → `AguardandoEfetivacao` | `SetPortabilityOutgoingResultUseCase`, `ProcessB3TransferStatusReconciliationUseCase`, `UpdatePortabilityStatusUseCase` |
| → `Finalizada` | `ProcessInboundSese025UseCase`, `CompletePortabilityOutgoingUseCase`, `ProcessB3TransferStatusReconciliationUseCase`, `B3iPortabilityStatusSyncUseCase`, `ProcessIMercadoGatewayAckUseCase` |
| → `Recusada` / `AguardandoConfirmacaoRecusa` | `RejectBackOfficePortabilityUseCase`, `ProcessTotalPortabilityRejectionUseCase`, `ProcessInboundTsmt016UseCase`, `process-sese-024`, `ReconcileExpiringPortabilitiesUseCase`, `cpf-cnpj-cblc-mismatch-rejection.service.ts`, `ProcessGatewayIMercadoHandler` (reverte `Recusada` → `AguardandoConfirmacaoRecusa` em falha de envio) |
| → `Cancelada` | `process-sese-020`/`027`, `RejectRequestUseCase`, `ProcessB3TransferStatusReconciliationUseCase`, `B3iPortabilityStatusSyncUseCase` |
| Qualquer (manual) | `UpdatePortabilityStatusUseCase` (`POST custody/operations/status`, Extranet) |

O Extranet exibe os status 1–4 como "Pendente Análise de risco". O indicador `awaitingCounterparty` vem do Orquestrador
(`[dbo].[GetAllPortabilityRequests]`) e não muda o status no banco. Regra e exibição: `Toro.STVM.Orquestrador: docs/ai/dominio-painel-geral.md` e
`ExtranetClient: docs/ai/painel-geral.md`.
