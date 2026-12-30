# FLUXO STVM: ambientes e deploy (seção 7)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 7. Ambientes e deploy

| Projeto | HML | PRD | Pipeline / stack |
| --- | --- | --- | --- |
| Orquestrador | API `https://api-hml.toroinvestimentos.com.br/stvm/orquestrador`; webhook `https://stvm-hml.toroinvestimentos.com.br/webhook/api` | `https://api.toroinvestimentos.com.br/stvm/orquestrador`; `https://stvm.toroinvestimentos.com.br/webhook/api` | `azure-pipelines.yml`, stacks `toro-stvm-orquestrador-<stage>` e `toro-stvm-orquestrador-webhook-<stage>`; config em `stages/<stage>.stage.yml` |
| Renda Variável | `https://api-hml.toroinvestimentos.com.br/stvm/rendavariavel/api/v1` | `https://api.toroinvestimentos.com.br/stvm/rendavariavel/api/v1` | `azure-pipelines.yml`, stack `toro-stvm-rendavariavel-<stage>`; `stages/<stage>.stage.yml` |
| StvmIntegration | `https://toro-stvm-fixed-income-hml.toroinvestimentos.com.br` (Swagger em `/swagger`) | `https://toro-stvm-fixed-income-prd.toroinvestimentos.com.br` | `azure-pipelines.yml`, stack `toro-stvm-integration-<stage>`; variáveis da pipeline + secret `toro-stvm-integration` |
| GiM | `http://gateway-imercado-hml.toro.int.br:9014` | `http://gateway-imercado-prd.toro.int.br:9014` | `build/build-windows.yml` (serviço Windows, grupos `Toro_iMercado_Gateway_HML/PRD`) e `build-iac.yml` (stack `toro-imercado-integration-<stage>`, fila delivery) |
| Extranet | `environment-hml.json` | `environment.json` | `A CONFIRMAR` |

O webhook do Orquestrador usa a configuração `wafWebhook` em `serverless-webhook.yml` (PRD:
`waf-b3-stvm` em `stages/prd.stage.yml`), diferente de `waf` da API geral. Em 403 anterior à execução da
Lambda, confira a ACL correspondente ao domínio chamado.

Cuidados quando um contrato muda:

- **Orquestrador ↔ GiM:**
  - Campo novo obrigatório no GiM (`required`) quebra o Orquestrador antigo com HTTP 400. Suba o GiM aceitando o campo
    como opcional ou suba o Orquestrador primeiro.
  - Tipo ISO novo no GiM precisa de alias em `B3_MESSAGE_TYPE_ALIASES` no Orquestrador antes de entrar em produção.
- **GiM → Orquestrador (delivery):**
  - O Orquestrador precisa tolerar o campo novo antes de o GiM publicá-lo; ele já tolera campos extras.
  - Mudar o `MessageGroupId` muda a ordem e o paralelismo do processamento.
- **Orquestrador → RV:**
  - O RV ignora mensagens com `eventSource`/`eventGroup` diferentes (devolve `invalid`, sem erro, e a mensagem é
    apagada). Suba o RV primeiro quando mudar esses campos ou o `payload`.
- **Módulos → Orquestrador (`portability/result`):**
  - O contrato é compartilhado por RV, Funds Core, StvmIntegration e Extranet. Status novo precisa existir em
    `SetPortabilityOutgoingResultAssetStatus` antes de algum módulo enviá-lo.
- **Orquestrador → Extranet:**
  - O Extranet que manda filtro novo só sobe depois da migration do Orquestrador (ex.: `@AwaitingCounterpartyFilter`);
    o Orquestrador ignora parâmetro desconhecido.
- **Procedures (Orquestrador e RV):**
  - São aplicadas fora da pipeline (GMUD). Parâmetro novo entra com valor padrão para a lambda antiga continuar
    funcionando.
