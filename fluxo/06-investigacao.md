# FLUXO STVM: guia de investigação (seção 6)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 6. Guia de investigação

### 6.1 Logs por projeto

| Projeto | HML (conta `155600002562`, profile `default`) | PRD (conta `938213546162`, profile `CloudWatchFullAccess-938213546162`) |
| --- | --- | --- |
| Orquestrador | `/aws/lambda/toro-stvm-orquestrador-hml-<função>` (ex.: `imercado-delivery-worker`, `gatewayIMercadoWorker`, `applicationEventsWorker`, `b3TransferStatusReconciliationWorker`, `variableIncomeModuleResultWorker`, `fundsModuleResultWorker`, `fixedIncomeModuleResultWorker`, `startPortabilityOutgoing`, `approveOperation`) | `/aws/lambda/toro-stvm-orquestrador-prd-<função>` |
| Orquestrador (webhook B3i) | `/aws/lambda/toro-stvm-orquestrador-webhook-hml-<função>` | `/aws/lambda/toro-stvm-orquestrador-webhook-prd-<função>` |
| Renda Variável | `/aws/lambda/toro-stvm-rendavariavel-hml-<função>` (`stvmReceiverWorker`, `reviewOperation`...) | `/aws/lambda/toro-stvm-rendavariavel-prd-<função>` |
| StvmIntegration | `/aws/lambda/toro-stvm-integration-hml-<função>` (`main`, `b3EWatcherOperation`, `notifyOrquestratorResult`...) | `/aws/lambda/toro-stvm-integration-prd-<função>` |
| GiM | Arquivos na VM (`#{LOG_PATH}#/log_.json`, `#{FIX_FILE_LOG_PATH}#/fix_.json`); índices `imercado-fix-envio`/`imercado-fix-recebimento` (Elastic, `A CONFIRMAR`) | Idem |

Região `sa-east-1` (DEV do StvmIntegration em `us-east-1`). Logs do Orquestrador são JSON (`logLevel`, `message`,
`payload`, `awsRequestId`); no Git Bash use `MSYS_NO_PATHCONV=1`. Detalhes em `Toro.STVM.Orquestrador: docs/ai/diagnostico.md`.

Como seguir uma STVM entre os sistemas:

1. `protocolNumber`: filtre `@message like /<protocolo>/` nos log groups do Orquestrador; o mesmo valor está em
   `[dbo].[PortabilityRequests]`, no `protocolNumber` do RV e no `orqId` do Funds.
2. Item/ativo: `commonId` (`<protocolo>-<conta>-<item>`) liga a sese.037, a B3 Transfer, o RV (`assets[].protocolNumber`)
   e o resultado dos módulos.
3. Mensagem B3: `[dbo].[IMercadoDeliveryMessages]` (por `HeaderId`/`messageId`) ↔ `ClOrdID`/`MessageID` no log FIX do GiM.
4. Envio ao GiM: `GatewayExternalId` da STVM = `id` da mensagem enviada; no GiM, `MessageId` no escopo `imercado-fix-envio`.

### 6.2 Sintoma → onde olhar primeiro

| Sintoma | Onde olhar |
| --- | --- |
| sese.037 da B3 não chegou | 1) `[dbo].[IMercadoDeliveryMessages]` (se não está lá, outro consumidor leu a fila: `aws lambda list-event-source-mappings --event-source-arn ...toro-imercado-delivery-<stage>.fifo`); 2) DLQ `toro-imercado-delivery-dlq-<stage>.fifo`; 3) log FIX do GiM (`fix_.json`) e sessão FIX (logon/logout) |
| Mensagem para a B3 não saiu | `[dbo].[PortabilityRequests].[GatewayDeliveryStatus]` (`PENDING`/`FAILED`); `gatewayIMercadoWorker` (`queue_publish_*`, `GatewayFailed`, "allowList"); DLQ `...-gateway-imercado-dlq-<stage>.fifo`; log do GiM (`endpoint_inbound_error`, `xml_schema_validation`) |
| B3 respondeu erro de XML/infra | `tsmt.016` em `[dbo].[IMercadoDeliveryMessages]` → `ProcessInboundTsmt016UseCase` |
| Saída presa em análise, sem "Conta Destino" no Extranet | Log `[PortabilityAccountResolver] Conta de destino inválida para sese.037` em `importOperations`, `approveOperation` e `reconcileExpiringPortabilities`; `DestinationAccountNumber` vazio em `[dbo].[PortabilityRequests]`; STVM aberta pelo `webhookConfirmation` sem sese.037 de saída vinculada (seção 4.2 e `Toro.STVM.Orquestrador: docs/ai/regras-de-negocio.md`, seção 1) |
| STVM parada em `EmAnalise` (entrada RF) | Logs `INCOMING_COUNTERPARTY_TRANSFER_LOOKUP`, `B3_TRANSFER_INCOMING_APPROVAL`, `INCOMING_AUTO_APPROVAL_*` no `b3TransferStatusReconciliationWorker`/`imercado-delivery-worker`; `commonId` provisório (`-RF001`)? |
| STVM parada em `EmProcessamento` | Resultado dos módulos: `applicationEventsWorker` (envio), FIFOs `...-<módulo>-module-result-<stage>.fifo` e DLQs; RV: `stvmReceiverWorker` e `[dbo].[Operation]`; Funds: log `SEND_OUTGOING_PORTABILITY`/`SEND_INCOMING_PORTABILITY`; liquidação: sese.025/0004 em `[dbo].[IMercadoDeliveryMessages]` |
| Erro na validação de RV / STVM não aparece no RV | `/aws/lambda/toro-stvm-rendavariavel-<stage>-stvmReceiverWorker`; DLQ `toro-stvm-rendavariavel-stvmReceiver-dlq-<stage>`; log `ModuleDispatch` `module: RendaVariavel` no `applicationEventsWorker` |
| Resultado do RV não refletiu | `reviewOperation` do RV (`[OrquestradorProxy] Erro no POST`); `setPortabilityOutgoingResult` e `variableIncomeModuleResultWorker` no Orquestrador |
| Falha na B3 Transfer (RF balcão) | `applicationEventsWorker` com `B3_TRANSFER_SOLICITATION_CREATE:B3_RESPOSTA`; `[B3TransferSolicitationError]` do ativo; OAuth B3 (`B3_INTEGRATION_*`) |
| Tela de RF do Extranet sem dados de operação | StvmIntegration (`main`, `b3SearchOperations`, `b3EWatcherOperation*`) e flags `*_ENABLED` |
| Fundos não enviados | `applicationEventsWorker` (`sendFundsPortability`, ativos `Failed` com "Ativo sem CNPJ de fundo válido") |

### 6.3 DLQs, retries e reprocessamento

| Fila | Retries | DLQ | Reprocessamento |
| --- | --- | --- | --- |
| `toro-imercado-delivery-<stage>.fifo` | 3 recebimentos, visibilidade 300 s | `toro-imercado-delivery-dlq-<stage>.fifo` (14 dias) | Reenviar da DLQ: o handler descarta o já `PROCESSED`/`IGNORED` e reprocessa o `FAILED`. Falha terminal de negócio (sem ativo válido, conta não localizada) fica `FAILED` na tabela e é consumida sem DLQ (`isTerminalBusinessFailure`) |
| `toro-stvm-orquestrador-gateway-imercado-<stage>.fifo` | 3 | `...-gateway-imercado-dlq-<stage>.fifo` | Recusa 0006 com falha volta para `AguardandoConfirmacaoRecusa` e pode ser reenviada pela tela |
| `toro-stvm-orquestrador-application-events-<stage>` | 3 | `...-application-events-dlq-<stage>` | Redrive da DLQ |
| `toro-stvm-orquestrador-<fixed-income\|variable-income\|funds>-module-result-<stage>.fifo` | 3 | `...-module-result-dlq-<stage>.fifo` | Redrive ou novo `POST portability/result/...` |
| `toro-stvm-orquestrador-b3-transfer-status-reconciliation-<stage>` | 3 | `...-dlq-<stage>` | Rotina agendada, "Sincronizar" ou `retry`. B3 Transfer indisponível ou tempo da Lambda no fim adia sem DLQ (`B3_TRANSFER_STATUS_RECONCILIATION_DEFERRED`) |
| `toro-stvm-orquestrador-b3-ewatcher-characteristics-<stage>.fifo` | 3 | `...-dlq-<stage>.fifo` | Redrive; a primeira falha do lote falha as seguintes |
| `toro-stvm-orquestrador-stvm-user-block-<stage>.fifo` | 3 | `...-stvm-user-block-dlq-<stage>.fifo` | Consumidor PosRisk |
| `toro-stvm-rendavariavel-stvmReceiver-<stage>` | 3 | `...-stvmReceiver-dlq-<stage>` | Redrive (a criação é idempotente por protocolo) |
| Filas do StvmIntegration (`queueToroStvm*`) | Ver `serverless/resources/sqs.yml` | `*Dlq[.fifo]` | Erros do `notifyOrquestratorResult` vão ao tópico `toroStvmIntegrationError` |
| Todas as DLQs do Orquestrador + 10 do StvmIntegration | — | — | `monitorDeadLetterQueues` (seg–sex 09h BRT) alerta no Slack: 7 dias no Orquestrador, 0,25 dia no StvmIntegration (`src/infrastructure/sqs/config.ts`) |
| GiM → SQS (publicação) | Polly: 3 tentativas com backoff exponencial em 500/503/408 ou exceção | — | Mensagem FIX recebida e não publicada não tem reprocessamento automático (`A CONFIRMAR`) |

