# FLUXO.md: mapa de integração das aplicações da STVM

## 0. Como usar este documento

- **Para que serve:** é o mapa de como as aplicações da STVM (portabilidade de custódia) conversam entre si e com a B3.
  Leia-o antes de investigar um erro, analisar um impacto ou planejar uma melhoria que atravesse mais de um repositório.
- **Quando ler:** só quando a tarefa precisa saber de onde vem ou para onde vai uma requisição ou um processo (chamada
  HTTP entre aplicações, fila/tópico SQS/SNS, evento, mensagem da B3, rotina agendada, tela do Extranet ligada a um
  backend). Este arquivo tem só as seções 0 a 2 (sem a tabela de integrações); as demais ficam em `fluxo/`. Abra só o
  arquivo da seção necessária, pelo índice abaixo.
- **Mapeamento entre repositórios:** para levantar um fluxo que atravessa mais de um repositório, use o subagente
  `subagent_explore` e traga só o resumo, para não encher o contexto principal. Antes de reanalisar código, rode a skill
  `stvm-delta`: ela lista só o que mudou desde o último mapeamento (`fluxo/estado-mapeamento.json`).
- **Investigar uma STVM:** skill `stvm-seguir` (protocolo ou `commonId` → banco, logs e B3, em linha do tempo).
- **O que ele não cobre:** regra de negócio não entra neste documento. As regras de domínio, os comandos e as pegadinhas
  de cada projeto ficam no repositório dele: `.devin/rules` (índice) e `docs/ai/*.md` por tema (links na
  seção 1). Aqui ficam só o mapa, os contratos e os fluxos. Fica: quem chama quem, por qual meio, com qual contrato,
  identificadores, filas, endpoints, sequência, componente que muda cada status, ambientes, guia de investigação e riscos
  de integração. Sai: condição de decisão (quando aprova, recusa, valida ou consolida), motivo de negócio, histórico de
  incidente com datas e protocolos e comportamento de tela; no lugar, uma linha neutra com o componente e o link para a
  regra no repositório.
- **Evidência:** os caminhos citados são relativos à raiz do repositório indicado (`Projeto: caminho`).
  `A CONFIRMAR` marca o que o código não comprova.
- **Git:** cada projeto é um repositório separado em `C:\Repositorio\<projeto>`. Antes de qualquer comando git, use
  como diretório de trabalho o path do repositório certo (ex.: `cd "C:\Repositorio\Toro.iMercado.Gateway"` ou o
  parâmetro de diretório do exec). `C:\Repositorio\STVM Fluxo` é um repositório git local (branch `main`, sem remoto)
  só com o mapa: commite nele cada alteração do mapa.
- **Nomes de banco:** SQL sempre com schema qualificado (`[dbo].[Tabela]` no Orquestrador,
  `[ToroSTVM].[Toro_Stvm].[Tabela]` no StvmIntegration).
- **Base da análise:** último commit mapeado de cada repositório em `fluxo/estado-mapeamento.json`.
- **Manutenção** (única fonte destas regras; o `AGENTS.md` desta pasta é o único apontador para cá, e os
  repositórios não citam o mapa):
  - Toda alteração de integração da STVM (contrato HTTP/fila/evento, status trocado com outro sistema, integração com a
    B3, tela do Extranet ligada a backend, procedure usada por outro sistema) atualiza, na mesma tarefa e antes de ela
    ser reportada como concluída, o **arquivo da seção** afetada (este `FLUXO.md` só para as seções 0 a 2).
  - Depois de remapear um repositório, rode `stvm-delta` com `-Update` para gravar o novo commit mapeado e commite no
    `STVM Fluxo`.
  - Arquivo de seção com mais de 20 KB é dividido, e o índice abaixo é atualizado.
  - Integração descrita aqui que se mostrar errada ou desatualizada (pelo código, logs, banco ou informação do usuário) é
    corrigida assim que for percebida, mesmo que a tarefa não seja sobre ela. O mesmo vale para `A CONFIRMAR` resolvido.
  - Regra de negócio nova ou corrigida vai para o `docs/ai` do repositório dono (índice no `AGENTS.md` dele), não
    para cá.
  - Ao final da tarefa, informe ao usuário o que mudou no FLUXO.md ou que ele não foi afetado.

Índice para leitura parcial (pergunta → seção → arquivo, relativo a esta pasta):

| Pergunta | Seção | Arquivo |
| --- | --- | --- |
| Que projeto faz o quê, stack, deploy, onde ficam as regras | 1 | `FLUXO.md` |
| Quem fala com quem (diagrama) | 2 | `FLUXO.md` |
| Tabela I01–I24 (meio, recurso, produtor, consumidor, variáveis) | 2 | `fluxo/02-integracoes.md` |
| Painel animado (simulado) e mapa estático | — | `visual/painel.html`, `visual/index.html` |
| Contrato de uma mensagem B3 (saída/entrada) | 3.1, 3.2 | `fluxo/03-contratos-b3.md` |
| Contrato com RV, Funds, StvmIntegration, Extranet e demais | 3.3–3.7 | `fluxo/03-contratos-modulos.md` |
| Onde está definido um enum/código; como correlacionar IDs | 3.8, 3.9 | `fluxo/03-codigos-e-ids.md` |
| Que tela do Extranet chama qual endpoint/use case | 4.1 | `fluxo/04-telas-extranet.md` |
| Sequência ponta a ponta (saída, entrada B3, entrada app, aprovação/recusa, RV, conciliação) | 4.2–4.7 | `fluxo/04-fluxos.md` |
| Rotinas agendadas; máquina de status e quem muda cada status | 4.8, 4.9 | `fluxo/04-rotinas-e-status.md` |
| Bancos e tabelas que guardam dado de outro sistema | 5 | `fluxo/05-dados.md` |
| Logs, sintoma → onde olhar, DLQs e reprocessamento | 6 | `fluxo/06-investigacao.md` |
| Ambientes e cuidados ao mudar contrato | 7 | `fluxo/07-ambientes.md` |
| Glossário | 8 | `fluxo/08-glossario.md` |
| `A CONFIRMAR`, riscos de integração e histórico de revisões | 9 | `fluxo/09-pendencias.md` |
| Último commit mapeado de cada repositório e caminhos de integração | — | `fluxo/estado-mapeamento.json` |

Referências do tipo "seção 4.2" em qualquer arquivo valem por esse índice.

## 1. Catálogo dos projetos

| Apelido | Projeto / path | Responsabilidade | Stack | Tipo | Deploy (service/stack) | Regras do projeto |
| --- | --- | --- | --- | --- | --- | --- |
| Orquestrador | `Toro.STVM.Orquestrador` / `C:\Repositorio\Toro.STVM.Orquestrador` | Orquestrar o fluxo de portabilidade (STVM): estado, regras, comunicação com B3, módulos e cliente | TypeScript 5.9, Node 18 (`nodejs18.x`, esbuild), Serverless 3 + `serverless-lift`, SQL Server (`mssql`, banco `ToroStvmOrquestrador`), SQS/SNS (AWS SDK v3), `axios`, `@middy/core`, Powertools Logger, `@toro/user.lib`, Jest | API REST (API Gateway) + workers SQS + schedules | `toro-stvm-orquestrador` (API em `/stvm/orquestrador`) e `toro-stvm-orquestrador-webhook` (`serverless-webhook.yml`, `/webhook/api`) | [AGENTS.md](C:\Repositorio\Toro.STVM.Orquestrador\AGENTS.md) e `.devin/rules` (índice) de `docs/ai/` (domínio por tema, diagnóstico, histórico) |
| Módulo Renda Variável | `Toro.STVM.RendaVariavel` / `C:\Repositorio\Toro.STVM.RendaVariavel` | Processar a validação das STVMs de renda variável (análise do backoffice) | TypeScript, Node 18, Serverless 3 + `serverless-lift`, SQL Server (`mssql`, banco `ToroStvmRendaVariavel`), Powertools, Jest | API REST + worker SQS | `toro-stvm-rendavariavel` (API em `/stvm/rendavariavel`) | [AGENTS.md](C:\Repositorio\Toro.STVM.RendaVariavel\AGENTS.md) e `.devin/rules` (índice) de `docs/ai/` (regras, arquitetura, banco, diagnóstico, histórico) |
| Extranet | `ExtranetClient` / `C:\Repositorio\ExtranetClient` | Front-end do backoffice para listar e operar as STVMs (módulo `src/app/stvm`) | Angular 18.2, Native Federation, RxJS, Jest (`jest-preset-angular`), ESLint | Front (SPA) | `A CONFIRMAR` (não há pipeline versionada na raiz) | [AGENTS.md](C:\Repositorio\ExtranetClient\AGENTS.md) e `.devin/rules` (índice) de `docs/ai/` (Painel Geral, outras telas, arquitetura, padrões do front, diagnóstico) |
| GiM | `Toro.iMercado.Gateway` / `C:\Repositorio\Toro.iMercado.Gateway` | Ponte com o GWFix para falar com a B3 pela mensageria iMercado (JSON ↔ XML ISO 20022 ↔ FIX) | C# / .NET 8, ASP.NET Core Web API como Windows Service, QuickFIXn 1.13 (FIX 4.4), AWS SDK SQS, AutoMapper, Polly, Serilog, xUnit | Gateway (HTTP de entrada + FIX + publicação SQS) | App: serviço Windows `Toro.iMercado.Gateway` (`build/build-windows.yml`). Fila: `toro-imercado-integration` (`serverless-iac.yml`) | [AGENTS.md](C:\Repositorio\Toro.iMercado.Gateway\AGENTS.md) e `.devin/rules` (índice) de `docs/ai/` (arquitetura, diagnóstico; sem regra de negócio da STVM) |
| StvmIntegration | `Toro.StvmIntegration` / `C:\Repositorio\Toro.StvmIntegration` | Comunicação com o NoMe/B3 (B3 Transfer, Investors, e-Watcher) e objetos de Renda Fixa | TypeScript 5.8, Node 22 (`nodejs22.x`), NestJS 11 em Lambda (`@codegenie/serverless-express`), TypeORM 0.3 + SQL Server, Redis, S3, DynamoDB, SNS/SQS, `kafkajs`, `oci-streaming`, Jest | API REST (HTTP API v2) + workers SQS/SNS + schedules | `toro-stvm-integration` (domínio `stvm-fixed-income-<stage>` / `toro-stvm-fixed-income-<stage>`) | [AGENTS.md](C:\Repositorio\Toro.StvmIntegration\AGENTS.md) e `.devin/rules` (índice) de `docs/ai/` (regras, arquitetura, diagnóstico) |

O que cada projeto **não** faz (para não procurar no lugar errado):

- **GiM:** não aplica regra de negócio da STVM nem grava em banco. Não decide status: só traduz e roteia. O filtro de
  CBLC (`B3_CBLCS_ALLOWED`) fica no Orquestrador, antes do envio.
- **Orquestrador:** não fala FIX nem monta o XML da B3 (isso é do GiM). Para a B3 Transfer (RF de balcão), ele
  chama a B3 **direto** (`B3Proxy`, `B3_TRANSFER_API_URL`), sem passar pelo StvmIntegration.
- **StvmIntegration:** não decide o status da STVM. Hoje não recebe pré-operações do Orquestrador, porque o envio
  está desligado lá (ver I14).
- **RendaVariavel:** não fala com a B3. Só guarda a análise do backoffice e devolve o resultado por ativo.
- **Extranet:** não tem regra de negócio de status: a regra de "Aguardando contraparte" e as travas ficam no Orquestrador.

## 2. Mapa de comunicação

```mermaid
flowchart LR
  subgraph Toro
    EXT[Extranet<br/>ExtranetClient]
    ORQ[Orquestrador<br/>Toro.STVM.Orquestrador]
    RV[Renda Variável<br/>Toro.STVM.RendaVariavel]
    GIM[GiM<br/>Toro.iMercado.Gateway]
    SI[StvmIntegration<br/>Toro.StvmIntegration]
    FUN[Funds Core]
  end
  subgraph Externos_Toro[Toro, fora do workspace]
    APP[App/Hub do cliente]
    PR[PosRisk]
    VF[Virtual Finance]
    CAT[Catálogo RF<br/>BUS Fixed Income / RF Bonds]
    COM[Communication]
    CORP[Corp]
  end
  subgraph B3
    GWF[GWFix / iMercado]
    B3T[B3 Transfer / NoMe]
    B3I[B3i Investidor<br/>assets-transactions]
    EW[e-Watcher]
  end

  EXT -- HTTP --> ORQ
  EXT -- HTTP --> SI
  EXT -- HTTP --> RV
  EXT -- HTTP --> FUN
  APP -- HTTP --> ORQ
  ORQ -- SQS gateway-imercado.fifo --> ORQ
  ORQ -- HTTP /api/sese0xx --> GIM
  GIM -- FIX 4.4 --> GWF
  GWF -- FIX 4.4 --> GIM
  GIM -- SQS toro-imercado-delivery.fifo --> ORQ
  ORQ -- SQS stvmReceiver --> RV
  RV -- HTTP portability/result --> ORQ
  ORQ -- HTTP stvm-out/stvm-in --> FUN
  FUN -. HTTP portability/result/funds conforme versão - ver 3.4 .-> ORQ
  ORQ -- HTTPS --> B3T
  ORQ -- HTTPS --> B3I
  B3I -- webhooks --> ORQ
  ORQ -- HTTP + SQS stvm-user-block.fifo --> PR
  ORQ -- HTTP --> VF
  ORQ -- HTTP --> CAT
  ORQ -- HTTP --> COM
  ORQ -- HTTP --> CORP
  ORQ -. SNS/SQS pré-operações desligado .-> SI
  SI -. HTTP portability/result/fixed-income .-> ORQ
  SI -- SQS b3-ewatcher-characteristics.fifo --> ORQ
  SI -- HTTPS --> B3T
  SI -- OCI Streaming --> EW
```
