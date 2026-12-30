# FLUXO STVM: pendências e última revisão (seção 9)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 9. Pendências e última revisão

### Itens `A CONFIRMAR`

1. Versão implantada do Funds Core e entrega do retorno de entrada em PRD (diferenças na seção 3.4).
2. Quem publica na fila `toro-stvm-orquestrador-b3-ewatcher-operation-events-<stage>` e quem chama
   `POST /api/v1/webhooks/imercado` e `POST /api/v1/portability/b3-transfer/status-reconciliation`.
3. Origem da mensagem `imercado.gateway.ack` tratada pelo Orquestrador; o GiM não a gera.
4. Pipeline de deploy do Extranet.
5. Envio dos logs do GiM para o Elastic (índices `imercado-fix-*`).
6. Relação entre os domínios `stvm-fixed-income-<stage>` (custom domain) e `toro-stvm-fixed-income-<stage>` (usado pelo
   Extranet; provável CloudFront `CLOUD_FRONT_DOMAIN_NAME`).
7. Nome do banco Virtual RF (`DB_VIRTUAL_RF`) do StvmIntegration.
8. Se a B3 manda sese.023 para a Toro: o GiM converte, mas o `imercado-delivery-worker` não tem handler para ela.
9. Comportamento do GiM quando a publicação na SQS falha após o recebimento FIX: `FixApplication.cs` relança depois
   das 3 tentativas do `SqsService.cs` e nada grava a mensagem; falta saber se a B3 reenvia.
10. Valor de `SQS_ORQUESTRATOR_B3_EWATCHER_CHARACTERISTICS` na pipeline do StvmIntegration (I24): deve ser a
    `toro-stvm-orquestrador-b3-ewatcher-characteristics-<stage>.fifo`.

### Riscos e inconsistências encontrados

1. **`/api/bvmf800` não existe no GiM.** O Orquestrador tem `ImercadoProxy.sendBvmf800Approval` → `POST /api/bvmf800`,
   chamado por `SetPortabilityOutgoingResultUseCase`, mas o `MessageController` do GiM não expõe esse endpoint. Se o
   fluxo for acionado, o envio dá 404, a mensagem vai para a DLQ e a STVM fica `GatewayDeliveryStatus=FAILED`.
2. **Status 202 x 204 com o StvmIntegration.** O `OrquestratorService.sendPortabilityResult` só aceita HTTP 204; o
   `setPortabilityOutgoingResult` responde 202. Todo resultado de RF enviado pelo StvmIntegration é tratado como erro e
   vai para `toroStvmIntegrationError`, embora o Orquestrador tenha aceitado. Hoje o fluxo de pré-operações está desligado.
3. **`header.relatedTo` objeto x string.** O GiM publica `relatedTo` como objeto; `resolveInboundRelatedTo`
   (`process-sese-037.resolver.ts`) chama `.trim()` sem checar o tipo. Uma sese.037 com `relatedTo` preenchido dá
   `TypeError` e vai para a DLQ após 3 tentativas. Outros pontos usam `resolveRelatedToId`, que trata os dois formatos.
4. **`MessageGroupId` da delivery mudou.** O GiM atual agrupa pelo protocolo base (até o primeiro `-`). O
   `Toro.STVM.Orquestrador: docs/ai/dominio-sese037.md` ainda descreve o agrupamento pelo protocolo do item, com itens da
   mesma STVM em paralelo, mas o `docs/ai/diagnostico.md` do mesmo repositório registra que em PRD, em 11/11, as
   mensagens da mesma STVM saíram em sequência (15 min entre falhas), o que indica o agrupamento pelo protocolo base em
   produção. Agrupar pela STVM serializa os itens e faz uma mensagem com erro segurar todas as seguintes da mesma STVM.
   Falta corrigir o texto do Orquestrador (`A CONFIRMAR` a versão do GiM em PRD).
5. **Campos `required` no GiM.** O `TransferNotification` exige `asset`, `page`, `originParty`, `destinationParty`,
   `otherParty` e `declineReasons`, que são opcionais no `Sese037OutboundDTO`. Montagem incompleta no Orquestrador vira 400.
6. **Endpoints do Orquestrador sem autorizador** no `serverless/functions/*.yml`: `b3TransferOperationsSync`
   (`GET /api/v1/b3/transfer/operations/sync`), `setPortabilityOutgoingResult`
   (`POST /api/v1/portability/result/{categoryType}/{protocolNumber}`) e `updatePortabilityStatus`
   (`POST /api/v1/custody/operations/status`). Não têm `authorizer` nem `private: true`. O RV e o StvmIntegration mandam
   `x-api-key`, mas a API não exige.
7. **Integração StvmIntegration desligada com configuração pendurada:** `SQS_STVM_INTEGRATION_*` aponta para outputs
   (`QueueToroStvmReceiveOrqMessagesUrl`...) que o stack `toro-stvm-integration` não exporta (resolvem para `''`). Os
   filtros SNS do StvmIntegration usam `eventSource = 'orquestrator'`, enquanto o RV usa `orquestrador`. Revisar antes de
   religar.
8. **`VirtualRfProxy` sem uso** no Orquestrador. Ele chama `/v1/virtual-rf/final-sell-positions/{ticker}`, que não
   existe no `virtual-rf.controller.ts` do StvmIntegration (só `documents`, `accounts` e `assets`).
9. **RV descarta mensagem inválida sem erro:** o `OrchestratorHandlerUseCase` devolve `invalid`/`notFound` sem lançar
   exceção, e o worker apaga a mensagem; não vai para a DLQ.
10. **RV: `ReviewOperationUseCase` fixa `OperationStatus.Completed`** (`// FIXME` de contingência).
11. **`AGENTS.md` do RV:** a `origin/release/0.0.6` cria um `AGENTS.md` na raiz, e o `master` local recebeu um
    `AGENTS.md` novo (12/11, ainda sem commit) que já incorpora todo o conteúdo dele, redistribuído em `docs/ai/`. No merge
    da release, o conflito add/add se resolve com a versão do `master`.

### Última revisão

O último commit mapeado de cada repositório fica em `fluxo/estado-mapeamento.json` (fonte única; a skill `stvm-delta`
lê e atualiza). O histórico das revisões do mapa é o `git log` deste diretório.

- 11/11/2026: análise completa sobre o `master` de cada repositório, atualizado com `git pull --ff-only` (commits de base
  no JSON).
- 12/11/2026: revisão só de documento. As regras de negócio e o histórico de incidentes das seções 3.3, 3.6, 4.1, 4.2,
  4.3, 4.6, 4.7 e 4.9 foram para o `docs/ai` do Orquestrador, do Extranet, do RV e do StvmIntegration; o mapa foi dividido
  em `FLUXO.md` mais `fluxo/*.md`; corrigido o lugar do `B3TransferOperationRequestCode` (`[dbo].[PortabilityRequests]`,
  por STVM, e não `[dbo].[FixedIncomeAssets]`).
- 12/11/2026: os 5 repositórios passaram ao mesmo modelo de contexto (`AGENTS.md` versionado como índice, `docs/ai/` por
  tema, `.devin/rules` sob demanda, `AGENTS.local.md` só com o apontador para este mapa); as referências do mapa foram
  ajustadas para os arquivos novos.
- 12/11/2026: os `AGENTS.local.md` foram removidos e o `AGENTS.md` desta pasta passou a ser o único apontador para o
  mapa (só entra no contexto no workspace multi-root). Os repositórios deixaram de citar o mapa; o índice dos temas
  passou a ser o `.devin/rules` de cada um, com prefixo (`orq-`, `ext-`, `rv-`, `int-`, `gim-`).
- 10/12/2026: delta do `origin/master` dos 5 repositórios (painel `visual/painel.html`): I24 (características do
  e-Watcher do StvmIntegration para a FIFO do Orquestrador), rota de cancelamento do Funds
  (`/stvm-orchestrator/cancellation`), evento `StvmAtivosAtualizados` para o RV, rotinas novas (liberação no NoMe,
  monitor de DLQ, importação do NoMe, parada em dia não útil), falha terminal do delivery sem DLQ e adiamento da
  conciliação B3 Transfer sem DLQ. Confirmado de novo que o GiM não tem `/api/bvmf800` e que o StvmIntegration só aceita
  204.
- 30/12/2026: revisão das referências locais `origin/master` do Orquestrador `6986d0e1`, Extranet `fb7a0b86a`
  e StvmIntegration `b877a08`; RV `8d9494c` e GiM `b9a3b7c` sem delta local (GiM sem fetch recente).
  Conferido também o Funds `6e953178`, fora do script. Contratos de RV, COE, Fundos, painel, Virtual Open,
  conta de balcão e webhook atualizados nas seções 3, 4 e 7. Sem novo contrato nos candidatos de histórico JSON,
  acertos de dados SQL, cache de conexão, componentes de apresentação e testes. Referência de código não comprova
  versão do deploy nem execução das migrations.
