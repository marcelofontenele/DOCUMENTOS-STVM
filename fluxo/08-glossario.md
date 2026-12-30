# FLUXO STVM: glossário (seção 8)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 8. Glossário

| Termo | Significado | Projeto dono |
| --- | --- | --- |
| STVM | Solicitação de Transferência de Valores Mobiliários (portabilidade de custódia entre corretoras) | Orquestrador |
| Entrada / saída | Ativos vindo para a Toro (`TransferType` 1, `type` `I`) / saindo da Toro (0, `O`) | Orquestrador |
| iMercado | Mensageria da B3 para pós-negociação (ISO 20022 sobre FIX) | GiM |
| GWFix | Gateway FIX da B3 ao qual o GiM se conecta | GiM |
| sese.037 | `PortfolioTransferNotification`: notificação/status da portabilidade (por item) | GiM (formato) / Orquestrador (regra) |
| sese.023 / 024 / 025 | Instrução de liquidação / status da instrução / confirmação de liquidação | GiM / Orquestrador |
| sese.020 / 027 | Pedido de cancelamento / status do cancelamento | GiM / Orquestrador |
| tsmt.016 | `ErrorReport` da B3 (erro de XML/infra) | GiM / Orquestrador |
| BVMF.800 | Aprovação de transferência de RF listada (tipo no Orquestrador; sem endpoint no GiM) | Orquestrador |
| B3i / Investidor | API B3 de portabilidade iniciada pelo investidor (`assets-transactions`, autorizações, webhooks) | Orquestrador |
| B3 Transfer / NoMe | Plataforma de balcão da B3 (renda fixa) para solicitações, confirmação (acatar), recusa e cancelamento | Orquestrador (uso na STVM) / StvmIntegration (tela RF) |
| e-Watcher | Stream da B3 com eventos de operações e características de RF | StvmIntegration |
| Cedente / cessionário | Custodiante que transfere / que recebe (`PEND. APR. CESSIONARIO` = aguardando a Toro aceitar) | Orquestrador |
| Acatar | Confirmar na B3 Transfer a transferência lançada pela contraparte (`POST /transfer/confirmations`) | Orquestrador |
| CBLC | Código do cliente na custódia B3 (listados) | Orquestrador / PosRisk |
| Conta CETIP | Conta da custodiante no balcão B3 (`NNNNN.NN-N`; Toro `26886.10-5`) | Orquestrador (`[dbo].[Brokerages]`) |
| IF | Instrumento financeiro de balcão (código CETIP, ex.: CRA/CRI/DEB) | StvmIntegration / catálogo RF |
| `commonId` | Identificador do item/ativo da STVM, compartilhado com B3 e módulos | Orquestrador |
| PU | Preço unitário (`unitPrice`) | Orquestrador / catálogo RF |
| Pré-operação | Operação de RF criada no StvmIntegration a partir do Orquestrador (fluxo hoje desligado) | StvmIntegration |
| Módulo | Sistema que executa a parte de uma classe de ativo: RV (`Toro.STVM.RendaVariavel`), fundos (Funds Core), RF (B3 Transfer/Extranet) | Orquestrador |

