# FLUXO STVM: fluxos ponta a ponta (seções 4.2 a 4.7)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

### 4.2 Saída pedida pelo cliente (RF, RV e fundos)

```mermaid
sequenceDiagram
  participant APP as App/Hub
  participant ORQ as Orquestrador
  participant B3I as B3i
  participant GIM as GiM
  participant B3 as B3 iMercado
  participant EXT as Extranet
  participant RV as Renda Variável
  participant FUN as Funds Core
  participant B3T as B3 Transfer
  APP->>ORQ: POST /api/v1/custody/portability/outgoing
  ORQ->>B3I: startPortabilityAsync (assets-transactions/v1/transactions)
  B3I-->>ORQ: protocolNumber
  B3-->>GIM: sese.037 (saída)
  GIM-->>ORQ: toro-imercado-delivery.fifo
  ORQ->>ORQ: ProcessInboundSese037UseCase (vincula commonId, lockAsset)
  EXT->>ORQ: POST custody/operations/{p} (aprovar)
  ORQ->>ORQ: ApproveBackOfficePortabilityUseCase
  ORQ->>ORQ: stvm-user-block.fifo (bloqueio PosRisk)
  ORQ->>GIM: gateway-imercado.fifo → POST /api/sese037 (status)
  GIM->>B3: FIX
  ORQ->>ORQ: application-events: PortabilityApprovedEvent (Funds/VariableIncome/Communication)
  ORQ->>RV: stvmReceiver (StvmRecebida)
  ORQ->>FUN: POST /stvm-out/orchestrator
  ORQ->>B3T: B3TransferSolicitationRequestedEvent → POST /transfer/solicitations (RF balcão)
  RV-->>ORQ: POST portability/result/variable-income/{p}
  B3-->>GIM: sese.037 0004 / sese.025
  GIM-->>ORQ: delivery
  ORQ->>ORQ: liquidação, débito Virtual Finance, Finalizada, comunicação
```

1. App → Orquestrador `startPortabilityOutgoing` (`StartPortabilityOutgoingUseCase`). A B3i devolve o protocolo, e
   `[dbo].[PortabilityRequests]` é gravada; sem conexão B3 para a CBLC, o protocolo é local.
2. B3 → GiM → Orquestrador: a sese.037 de saída chega pela fila I08. `ProcessInboundSese037UseCase` grava ou vincula os
   ativos (`commonId` oficial), leva os `Pending` para `InProcessing` (`lockAsset`), e a STVM fica em análise (1–4).
3. Extranet → `approveOperation` (`ApproveBackOfficePortabilityUseCase`):
   - publica o bloqueio na `stvm-user-block.fifo`, consumida pelo PosRisk;
   - leva a STVM a `EmProcessamento`;
   - no canal iMercado, enfileira 0001 e, se não há RF no conjunto a despachar, 0004 **antes** dos eventos
     dos módulos (`approve-backoffice.use-case.ts:298–329, 1043–1045`). A 0004 emitida aqui não comprova baixa;
   - publica na `application-events` os `PortabilityApprovedEvent` (`Funds`, `VariableIncome`, `Communication`) e o
     `B3TransferSolicitationRequestedEvent`, quando há RF de balcão.
4. O worker `applicationEventsWorker` (`ProcessApplicationEventsHandler`) despacha cada evento:
   - `VariableIncome`: fila do RV (I09);
   - `Funds`: chamada ao Funds Core (I11), com os ativos que falharem marcados como `Failed`;
   - `B3TransferSolicitationRequestedEvent`: `ProcessB3TransferSolicitationRequestedUseCase` faz o `POST /transfer/solicitations` (I13).
     Na saída, `otcAcquirerAccountCode` pode vir da notificação de balcão da B3, do cadastro da corretora ou da
     conta de destino da STVM (`b3-transfer-acquirer-account.service.ts` e
     `process-b3-transfer-solicitation-requested.use-case.ts:1485`).
5. Os módulos devolvem o resultado por `POST /api/v1/portability/result/{categoryType}/{p}` (I10/I12). A mensagem vai
   para a FIFO do módulo e passa pelo `SetPortabilityOutgoingResultUseCase`, que atualiza os ativos e consolida o status
   da STVM (transições na seção 4.9; regra: `Toro.STVM.Orquestrador: docs/ai/regras-de-negocio.md`, seção 2).
6. Separe a notificação por item (sese.037 0004), o aviso de status (sese.024, que pode indicar pendência)
   e a confirmação da Depositária (sese.025). No caminho `DELI`, `ProcessInboundSese025UseCase` registra
   a liquidação, verifica a conclusão e solicita o débito definitivo no Virtual Finance (I19). Se
   `portabilityFinalized`, registra o histórico, solicita desbloqueio e notifica o cliente (I21).
   Orquestrador: `process-sese-025.use-case.ts:158–204, 617–632`. Na RV, a própria revisão pode devolver
   `TRANSFERRED` (I10, `review-operation.use-case.ts:70–101, 133–136`); não equivale à confirmação da Depositária.

Saída pedida na custodiante destino (`transactionTypeCode` 3 `INICIADA_DESTINO`) ou na Área do Investidor da B3
(1 listados, 2 balcão; `b3.common.ts:29–33`, Roteiro 1.6, p. 31): a STVM pode nascer no webhook de
confirmação (`toro-stvm-orquestrador-webhook-<stage>-webhookConfirmation`, `PortabilityConfirmationService`) e o cliente
autoriza pelo `approvePortabilityAuthorization`. A conta `destinationInvestorCode` pode faltar; não se confunde
com `destinationCustodianCode` e `destinationDocumentNumber`. Orquestrador: `portability-confirmation.service.ts:49–60`.
Não inferir iniciador só pelo tipo gravado: no POST de saída da própria Toro, `start-portability.service.ts:421–423,
668–682` grava 1 ou 2 conforme a composição e inicia em 4. No convite externo, a rejeição pelo cliente leva
a 8 (`client-portability-authorization.service.ts:263–295`).

- A conta de destino é resolvida no Orquestrador (`portability-confirmation.service.ts` na criação,
  `resolveSese037AccountNumbers` em `portability-account-resolver.ts` no envio da sese.037). A sese.037 de saída da B3,
  em listados, pode corrigir a conta (`resolveOutgoingDestinationAccountNumberFromB3`).
- O Extranet edita a conta de destino pelo `POST custody/operations/status` (`updatePortabilityStatus`,
  `updatedFields: ["destinationAccount"]`).
- Regras da conta de destino, efeito da conta vazia na aprovação e na recusa por prazo, e o histórico de 30/10/2026
  (TOW-2929): `Toro.STVM.Orquestrador: docs/ai/regras-de-negocio.md`, seção 1.

### 4.3 Entrada iniciada pela B3 (sese.037 de entrada)

```mermaid
sequenceDiagram
  participant B3 as B3 iMercado
  participant GIM as GiM
  participant ORQ as Orquestrador
  participant B3T as B3 Transfer (NoMe)
  participant EXT as Extranet
  B3->>GIM: sese.037 (type=1, status null/0008) por item
  GIM->>ORQ: toro-imercado-delivery.fifo
  ORQ->>ORQ: ProcessInboundSese037UseCase: cria STVM (EmAnalise) / adiciona ativo
  ORQ->>GIM: sese.037 0008 quando aplicável (gateway-imercado.fifo)
  alt Tentativa automática
    ORQ->>ORQ: avaliação na última página ou pela conciliação de RF
  else Decisão manual
    EXT->>ORQ: aprovar / revisar / recusar
  end
  opt Aprovação integral com RF de balcão
    ORQ->>B3T: GET /transfer/operations?commonId= (trava TOW-2936)
    opt Aprovação liberada e confirmação aplicável
      ORQ->>GIM: enfileira sese.037 0001 no canal iMercado
      ORQ->>B3T: POST /transfer/confirmations
    end
  end
  opt Notificação de item
    B3->>GIM: sese.037 0004
    GIM->>ORQ: delivery → registro por item
  end
  opt Confirmação da Depositária
    B3->>GIM: sese.025
    GIM->>ORQ: delivery → liquidação e verificação de conclusão
  end
```

1. A B3 manda cada item numa mensagem. A primeira válida pode criar a STVM (`TransactionTypeCode` = `transactionType`
   da B3) com ativos `InProcessing` e `commonId` oficial. Os itens seguintes entram por `adicionando_ativo`, e a
   reentrega de um item já gravado é ignorada (`SESE_037_ITEM_REDELIVERY_IGNORED`).
2. Validações na chegada: `cpf-cnpj-cblc-mismatch-rejection.service.ts` e a regra de duplicidade em andamento. A recusa
   envia sese.037 0006 (I05/I06).
3. Na última página (`page.last`), a aprovação automática (`INCOMING_AUTO_APPROVAL_ENABLED`) pode chamar o
   `ApproveBackOfficePortabilityUseCase`.
4. Na aprovação, a trava `ensureCounterpartyTransferLocated` (`IncomingFixedIncomeTransferAcceptanceService`) consulta
   a B3 Transfer pelo `commonId` (I13). Sem o lançamento da contraparte, a aprovação é adiada (`ERR021`/`ERR022`/`ERR023`)
   e o Extranet mostra a STVM como "Aguardando contraparte". Com o lançamento, faz o acatar (`POST /transfer/confirmations`).
- Condições das validações, da aprovação automática e da trava: `Toro.STVM.Orquestrador: docs/ai/dominio-sese037.md` e
  `docs/ai/dominio-b3-transfer-rf.md` (TOW-2917, TOW-2936, TOW-2942, TOW-2949).
5. RV, fundos e comunicação seguem como na saída (eventos `PortabilityApprovedEvent`); na entrada, o Funds recebe
   `/stvm-in/orchestrator`.
6. `ProcessInboundSese037UseCase`: a 0004 recebida registra liquidação por item; não fecha o protocolo.
   `ProcessInboundSese025UseCase`: a sese.025 trata a liquidação, verifica a conclusão e pode chamar
   `executeAssetCredit` (Virtual Finance) na entrada. Para RF de balcão, a conciliação pode levar a
   `AguardandoEfetivacao` antes da conclusão operacional (seção 4.9).

### 4.4 Entrada pedida pela Toro/app

1. Contrato do App/Hub no Orquestrador (I22): `POST /stvm/orquestrador/api/v1/custody/portability/incoming`.
   `authVerifyHub` invoca `JWT_AUTHORIZER_FUNCTION_NAME`; `create-incoming-portability-handler.ts` usa a CBLC do
   autorizador. O transporte entre app e Hub é `A CONFIRMAR` (código do app ausente).
2. `StartPortabilityIncomingUseCase` → B3i `POST {B3_API_URL}/assets-transactions/v1/transactions` (I14).
   Em `STVM_DESTINO`, `b3.proxy.ts:747–780` omite `authorization` do corpo. A resposta traz `data.protocolNumber`.
   A injeção em `dependency-container.ts:658–669` executa `ProcessPortabilityIncomingCreatedEventUseCase` diretamente,
   sem publicar `PORTABILITY_INCOMING_CREATED` em SQS no caminho normal. A criação usa `[dbo].[CreatePortabilityRequest]`
   (tipo 3, `EmAnalise`, IDs provisórios de RF). O handler retorna 200 com o protocolo após a execução local.
3. A confirmação do investidor ocorre na origem. Para o retorno ao destino, B3i → `POST /webhook/api/v1/token`
   e `POST /webhook/api/assets-transactions/v1/transactions/status` (`serverless-webhook.yml`).
   `webhookStatusDestination` chama `PortabilityStatusWebhookUseCase` diretamente; `setAuthorization` usa
   `[dbo].[SetPortabilityAuthorization]` (4/9). `tsmt.016` segue ramo próprio. O POST de status retorna 200 ou 422.
4. Quando a sese.037 de entrada da B3 chega (I08), o Orquestrador vincula o item e grava o `commonId` oficial. Se ela
   não chegar, o backoffice edita os ativos com o valor do NoMe (`PUT custody/portability/operations/{p}/assets`).
5. A partir daí segue o fluxo 4.3, passos 3 a 6 (trava, acatar, módulos e liquidação).

### 4.5 Aprovação e recusa pelo backoffice (Extranet)

Na saída, a aprovação e a revisão podem responder `ERR029`/`ERR030` para item aguardando decisão
(`validation-error-type.ts`). Na autorização B3i da saída parcial com proventos, a seleção de itens de
`assetsAccount` é compartilhada com a validação via `approvalAssetFilter` (`portability-authorization-b3.service.ts`,
`outgoing-unprovisioned-proceeds.ts`). Não são novas etapas de aprovação da entrada.

- **Aprovar:** `POST custody/operations/{p}` → `ApproveBackOfficePortabilityUseCase`. A importação em lote
  (`POST custody/operations/import`) usa o mesmo use case.
  - No canal iMercado, enfileira `0001` e, sem RF a despachar, `0004` antes da troca para `EmProcessamento`.
    Na entrada, o proxy de bloqueio retorna antes de publicar no PosRisk (`asset-release.proxy.ts:239–312`).
  - Na entrada com RF elegível faz o acatar (B3 Transfer) antes de publicar os eventos de comunicação e módulos
    (`approve-backoffice.use-case.ts:290–538`). A importação pode postergar a atualização de status até depois dos
    envios (`import-portability-approvals.use-case.ts:185`).
- **Aprovação parcial:** `POST custody/review/{p}` → `ReviewPortabilityUseCase`, que aprova ou recusa por ativo e publica
  os mesmos `PortabilityApprovedEvent`.
- **Recusar:** `POST custody/operations/reject/{p}` → `RejectBackOfficePortabilityUseCase`.
  - Envia a sese.037 0006 pelo GiM; se o envio falhar, a STVM volta a `AguardandoConfirmacaoRecusa` para reenvio.
  - `unlockAsset` só publica no PosRisk na saída. O evento de comunicação é `PortabilityRejectEvent`.
  - Na entrega de 0006 integral elegível, `gatewayIMercadoWorker` enfileira `B3TransferRejectionReleaseRequestedEvent`
    na fila de conciliação (também há varredura no minuto 30). Na entrada, `FixedIncomeB3TransferReleaseService`
    pode chamar `POST /refusals`. Não atribuir essa chamada diretamente ao endpoint de recusa do painel.
- **Atualizar status em lote:** `POST custody/operations/status` → `UpdatePortabilityStatusUseCase`, que pode cancelar na
  B3i (`PortabilityB3CancelService`) e enviar mensagens ao GiM.

### 4.6 Validação de renda variável

```mermaid
sequenceDiagram
  participant ORQ as Orquestrador
  participant Q as SQS stvmReceiver
  participant RV as Renda Variável
  participant EXT as Extranet
  ORQ->>Q: StvmRecebida (payload OperationOrchestrator)
  Q->>RV: stvmReceiverWorker → OrchestratorHandlerUseCase → CreateOperationUseCase
  EXT->>RV: GET operations / PUT operations/{id}/review
  RV->>RV: ReviewOperationUseCase (status → Completed)
  RV->>ORQ: POST /api/v1/portability/result/variable-income/{p}
  ORQ->>ORQ: variable-income-module-result.fifo → SetPortabilityOutgoingResultUseCase
```

1. `ProcessPortabilityApprovedUseCase.sendVariableIncomePortability` envia os ativos de RV, com ações, proventos e opções
   como `S`/`P`/`O` e estruturados como `E`. Os status que entram no envio
   (`isAssetStatusAllowedForModuleTransaction`) estão em `Toro.STVM.Orquestrador: docs/ai/regras-de-negocio.md`, seção 3.
2. O RV cria a operação (idempotente por `protocolNumber`) em `ToroStvmRendaVariavel`.
3. O backoffice revisa na tela `/stvm/renda-variavel`. O RV devolve `TRANSFERRED`/`REJECTED` por `commonId`.
4. O Orquestrador consolida o resultado com os outros módulos (4.2, passo 5).

### 4.7 Conciliação e sincronização com a B3 Transfer

- **Agendada (`reconcileExpiringPortabilities`, `src/handlers/reconcile-expiring-portabilities-handler.ts`):**
  - Hora cheia, 07h–19h BRT: `reconcileExpiringPortabilities`, expiração.
  - Minuto 15, 07h15–19h15 BRT: `scheduleB3TransferStatusReconciliation`, que enfileira na
    `toro-stvm-orquestrador-b3-transfer-status-reconciliation-<stage>` (`reconcileExpiringPortabilities.yml:51–57`).
  - A cada 15 min, 07h05–19h50 BRT: `scheduleIncomingCounterpartyTransferLookup`, que enfileira as entradas de RF antes
    da aprovação.
  - De hora em hora, 18h10–23h10 BRT: `b3iPortabilityStatusSync` (B3i, `B3I_SYNC_DRY_RUN`).
- **Worker `b3TransferStatusReconciliationWorker`:**
  - `ProcessB3TransferStatusReconciliationUseCase` consulta `GET {B3_TRANSFER_API_URL}/operations` e atualiza
    os itens. Na entrada, `FINALIZADA` no NoMe não significa status 6 do protocolo (ver seção 4.9);
  - completa o `commonId` e o PU;
  - pode guardar os dados das operações do NoMe para o Virtual Open via `[dbo].[UpdateFixedIncomeAssetNoMeData]`
    (`virtual-open-snapshot.ts`). A leitura de ativos de RF usa `openAcquisition` na data de operação quando
    disponível (`get-portability-operation-assets.use-case.ts:81–86`);
  - aprova automaticamente as entradas localizadas (`IncomingFixedIncomeAutoApprovalService`, TOW-2941).
- **Manual:**
  - "Sincronizar" no Extranet (`GET b3/transfer/operations/sync`), que usa a conciliação e pode delegar a
    autoaprovação à fila de conciliação (`QueuedIncomingAutoApprovalService`);
  - reenvio pelo Extranet (`POST custody/fixed-income/operations/{p}/b3-transfer/retry`); na entrada chama `accept`,
    não `/solicitations` (`fixed-income-operation-assets.use-case.ts:20–41`).
- **e-Watcher:**
  - A fila `toro-stvm-orquestrador-b3-ewatcher-operation-events-<stage>` (`ProcessB3EWatcherOperationEventsHandler`)
    só enfileira conciliação. O produtor é `A CONFIRMAR`.
  - O StvmIntegration consome o e-Watcher por conta própria (I17) e grava em `[ToroSTVM].[Toro_Stvm].[Operations]`.
    As características de RF também vão para a FIFO `toro-stvm-orquestrador-b3-ewatcher-characteristics-<stage>.fifo`
    do Orquestrador (I24, TOW-3236), gravadas pelo `ProcessB3EWatcherCharacteristicUseCase`.
  - O acatar e a localização da requisição da contraparte ficam no
    `Toro.STVM.Orquestrador: src/business/services/incoming-fixed-income-transfer-acceptance.service.ts`
    (`IncomingFixedIncomeTransferAcceptanceService.locate`), que consulta a B3 Transfer pelo `commonId` (I13).
  - Sem `commonId` informado, o canal separado `NOME` pode importar pelo `operationRequestCode` da B3 Transfer:
    `manualIncomingNoMeImport` ou `POST api/v1/b3/transfer/manual-incoming/import` →
    `ImportManualIncomingNoMeTransfersUseCase`. A decisão em lote é `POST custody/fixed-income/manual-incoming/decisions`.
    `ManualIncomingNoMeDecisionService` pode confirmar via `/confirmations`; a recusa dos itens selecionados é
    persistida localmente (`NOT_SENT_TO_NOME`).
  - Requisição já `FINALIZADA`, mudança na B3 durante o acatar e histórico: `Toro.STVM.Orquestrador:
    docs/ai/regras-de-negocio.md`, seção 4.
