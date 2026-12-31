# Atlas STVM - Problemas conhecidos em produção

**Approved**: 2026-12-30 - user: "Aprovado"
**Settled mid-build:** none
**Review:** sent at 2efb4e6
**Fix pass:** done - os filtros e marcadores de FIX04 respeitam as combinações observadas por jornada, produto e aplicação; a aba Produção distingue uma evidência agregada da ausência de linha do tempo individual. As duas sondas viraram regressões e passaram no Chrome em 1440, 1024 e 390 px.
**Break the plan:** not owed - catálogo editorial local reversível, sem migração, escrita externa ou contrato consumido por terceiros.

## Problem

O relatório de 30/12/2026 registra 161 entradas de RV sem revisão comunicada observada e 247 saídas com retorno. O Atlas descreve a revisão, mas não permite encontrar esse contraste a partir da comunicação nem distinguir uma ocorrência comprovada de uma hipótese de investigação. O time precisa refazer o cruzamento entre relatório e jornada.

Quem investiga deve conseguir ir do sintoma à comunicação exata e voltar, sem perder o contexto do projeto nem alterar a leitura habitual das jornadas.

## Must never

| Must never | Mechanism | Criterion |
| --- | --- | --- |
| Perder ou substituir textos, diagnósticos, IDs, relações, fontes, casos, links ou funcionalidades | Comparação de conteúdo e inventário com cd04df5, além de regressão funcional nas duas jornadas | S1.1, S4.3 |
| Poluir o diagrama ou confundir incidente com conformidade B3 | Camada desligada ao abrir normalmente, indicador separado, sem novas caixas ou setas | S1.3, S2.2 |
| Atribuir ocorrência à jornada errada ou inventar causalidade, perda, recuperação ou travamento | Vínculos tipados e validados por jornada e elo; fatos, hipóteses e lacunas separados | S2.1, S3.2 |
| Apagar histórico ou contar um problema várias vezes | Identificador estável, histórico cumulativo, contagem distinta por problema | S2.2, S4.1 |
| Expor dados pessoais, credenciais, contas ou protocolos reais; alterar aplicações ou ambientes | Apenas dados agregados ou anonimizados, verificação DLP, acesso de leitura fora do navegador, commits restritos ao Atlas | S3.3, S4.3 |

## External behavior

| Behavior relied on | Verified by | Evidence |
| --- | --- | --- |
| O Atlas abre sem serviço externo | doc | README.md e validadores de cd04df5: scripts clássicos, file:// e links por elo |
| A janela do relatório não mede estoque, saldo ou SLA | doc | Relatório de 30/12, linhas 3–6 e 44–79: períodos, limites, contagem de bases e métricas de filas |
| Publicação, envio FIX e resultado de negócio são sinais distintos | production | Casos locais de entrada e saída em cd04df5; saída A, B e C distinguem horários de fila, FIX e retorno |

Não há dependência de disponibilidade da AWS ou do Kibana para usar o Atlas. Quando o relatório e o material existente não bastarem, usar aws-sso-login, aws-log e kibana-logs em leitura; stvm-seguir para casos individuais. Se o acesso falhar ou a correlação for inconclusiva, manter a lacuna explícita. Não chamar APIs transacionais.

## Shape

Reutilizar cabeçalho, navegação por elo, diagrama, aba Produção e estilos. Um catálogo independente em `visual/atlas/problemas/dados/` reúne problemas, evidências, vínculos e histórico. Funções sem DOM, exercitadas pelo Node, resolvem filtros, contagens, seleção, histórico e vínculos; a tela só apresenta o resultado.

1. Cabeçalho existente → catálogo compartilhado: busca e filtros selecionam fichas por ID.
2. Ficha → vínculo validado por jornada e ID de comunicação: abrir o capítulo correto, centralizar o elo e mostrar Produção, sem depender de filtros anteriores.
3. Diagrama → camada opcional: mostrar somente indicadores pertinentes. Na visão macro, não sugerir que uma fase inteira falhou.
4. Aba Produção → ficha e histórico: manter as evidências atuais e permitir retornar ao mesmo problema. Consultas sem vínculo comprovado ficam acessíveis pelo catálogo.

```mermaid
sequenceDiagram
    participant L as Leitor
    participant P as Problemas conhecidos
    participant C as Catálogo local
    participant D as Diagrama da jornada
    L->>P: 1. Filtrar por sintoma
    P->>C: 2. Consultar ficha e vínculos
    C-->>P: 3. Evidências datadas e limites
    P->>D: 4. Abrir elo e aba Produção
    D->>C: 5. Consultar problemas desse elo
    D-->>P: 6. Voltar à ficha
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Criticidade operacional, situação da investigação e conformidade B3 são dimensões independentes |
| stored data | AD-002: primeira ficha e revisões datadas em `problemas/dados/catalogo.js`, com evidências e vínculos por ID. Sem migração nem alteração do JSON de comparação |
| readers | Início, páginas das duas jornadas e nova página compartilhada; preservar navegação atual |
| shared code | `js/navegacao.js` atende a todas as páginas; `js/mapa.js` e controles dos dois `index.html` de jornada reutilizam seleção, foco e painel; manter AD-001 |

```mermaid
erDiagram
    Problema ||--o{ Vinculo : contextualiza
    Comunicacao ||--o{ Vinculo : recebe
    Problema ||--|{ Evidencia : fundamenta
    Problema ||--|{ RegistroHistorico : acompanha
```

New: fichas locais com identificadores internos estáveis. Sem dependência externa nem restrição irreversível.

```mermaid
stateDiagram-v2
    [*] --> VisaoNormal
    VisaoNormal --> CamadaAtiva : ativar problemas
    CamadaAtiva --> VisaoNormal : desligar
    VisaoNormal --> Catalogo : abrir catálogo
    Catalogo --> ProducaoDoElo : escolher vínculo
    CamadaAtiva --> ProducaoDoElo : selecionar comunicação
    ProducaoDoElo --> Catalogo : consultar ficha
```

## Surface

None - nothing consumed outside. Página local `problemas/index.html`, atalhos internos para ficha e elo, sem serviço, instalação ou contrato HTTP novo. Preservar endereços e parâmetros existentes.

## Landing

None - arquivos locais versionados, mudanças aditivas reversíveis e nenhuma atualização automática de dados publicados.

## Criteria

### S1: Investigar a revisão de RV sem alterar a visão normal (P1)

**Acceptance Criteria**

1. WHEN comparamos o Atlas com cd04df5 THEN a validação SHALL confirmar os mesmos IDs, conteúdos, fontes, casos e relações: entrada 172 elos, 27 fases, 170 relações, 24 tópicos; saída 158 elos, 21 fases, 181 relações, 24 tópicos.
2. WHEN abrimos A21 pelo novo acesso no cabeçalho THEN a ficha SHALL distinguir as 161 entradas sem os dois sinais de revisão e retorno das 247 saídas com ambos, a janela iniciada em 21/12 às 00h, as exceções e a necessidade de validação com RV e Backoffice, sem afirmar 161 travamentos ou atribuir o cenário ao deploy de 30/12.
3. WHEN abrimos normalmente qualquer jornada THEN o Atlas SHALL manter a camada desativada e os diagramas sem marcadores operacionais; ao ativá-la, indicar apenas os elos relacionados, sem mudar status, cor de conformidade, caixas, setas ou posição dos elementos existentes.
4. WHEN seguimos um vínculo de A21 THEN o Atlas SHALL abrir a jornada, capítulo e elo corretos, centralizar a caixa e mostrar a aba Produção com acesso de volta à ficha, preservando o conteúdo anterior; a saída de comparação não recebe alerta de falha de entrada.

### S2: Localizar e distinguir problemas por contexto (P1)

**Acceptance Criteria**

1. WHEN pesquisamos ou combinamos filtros THEN o catálogo SHALL filtrar por criticidade, jornada, produto, aplicação, situação e recuperação automática ou intervenção humana, distinguindo abrangência compartilhada de sentido não identificado e permitindo limpar filtros e visualizar resultado vazio.
2. WHEN um problema tem várias evidências ou afeta vários elos THEN a lista e os indicadores SHALL contar IDs distintos por contexto, com no máximo um indicador compacto por caixa; diferenciar evidência direta de ponto de investigação e nunca criar ligação causal pela proximidade dos eventos.
3. WHEN abrimos uma ficha THEN ela SHALL exibir identificação, criticidade, situação, datas, sistemas, produto, sintoma, impacto, fatos, hipótese ou causa comprovada, próximo responsável, recuperação, risco de reenvio, fonte, vínculos e teste sugerido; quando um dado faltar, sinalizar a lacuna.

### S3: Cruzar o relatório e os achados anteriores (P1)

**Acceptance Criteria**

1. WHEN consultamos o levantamento de 30/12 THEN o catálogo SHALL cobrir C1, C2, A21, A13, A10, A15, A5, M19, M10, M26 e M15, além dos sinais de timeout na abertura e na autorização/rejeição, redirecionamentos, OAuth e falhas de banco. Incorporar também a 0004 antecipada nas duas jornadas, contingência de RV, ISIN, resultados dos módulos, falhas de fundos, RF e risco entre gravação e efeito financeiro, sem transformar risco em incidente.
2. WHEN confrontamos os casos THEN o Atlas SHALL distinguir 0004 enviada de recebida, 11 entradas e 3 saídas de A13 no período do relatório, 39 mensagens sem vínculo de M19 de 39 pedidos, 232 mensagens visíveis de C2 de 366 envios e os 146 itens de C1 por fila. Não somar janelas sobrepostas nem atribuir DLQ ou falta de revisão a um mesmo incidente sem prova.
3. IF o sentido, elo, efeito ou causa não estiver comprovado THEN a ficha SHALL indicar o limite, sem marcar a jornada como afetada por inferência; manter apenas dados anonimizados, fonte, horário BRT, janela e unidade de medida, sem carga bruta ou acesso direto do HTML aos ambientes.

### S4: Preservar histórico e validar regressões (P1)

**Acceptance Criteria**

1. WHEN acrescentamos um levantamento ao mesmo problema THEN o histórico SHALL conservar registros anteriores, causa, correção, TOW e regressão quando disponíveis. Situações: Em investigação, Divergência comprovada, Aguardando validação operacional, Correção implementada, Em monitoramento, Resolvido e Comportamento legítimo confirmado. Resolvidos permanecem consultáveis e não aparecem por padrão na camada.
2. WHEN validamos o catálogo THEN os testes SHALL rejeitar ID duplicado, elo inexistente, jornada trocada e referências quebradas, e provar filtros, contagens, histórico e navegação nos dois sentidos com casos positivos e negativos.
3. WHEN encerramos a implementação THEN a entrega SHALL passar nos validadores do Atlas e no Chrome por file:// em 1440, 1024 e 390 px, incluindo as jornadas antigas, camada ligada e desligada, foco, teclado, zoom, tela cheia, pesquisa, comparação e importação JSON, sem erros de console nem acesso remoto. Executar bug-analyser, revisão independente e uma rodada de correção, com commits locais por fatia e sem incluir trabalhos preexistentes.

## Out of scope

| Excluded | Why |
| --- | --- |
| Painel em tempo real, ingestão automática e publicação sem revisão | O Atlas é local, histórico e editorial |
| Alterar aplicações, banco, filas, deploy, push, reprocessamento ou Jira | Documentação e diagnóstico de leitura apenas |
| Reclassificar a conformidade B3 a partir da criticidade de produção | Dimensões independentes |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Apresentação e navegação | Camada opcional, página compartilhada e aba Produção existente | Q1 e Q2 | y |
| Cobertura e manutenção | Relatório completo, achados anteriores, histórico e catálogo local | Q3 a Q5 | y |
| Preservação | Comparação com cd04df5 e restrições de segurança | Q6 | y |

**Open questions:** none - all resolved or logged above.

## Answers

- Q1–Q6, resposta conjunta às seis recomendações: "Sim, todas." - criteria S1.1–4, S2.1–3, S3.1–3, S4.1–3.

## Differences from the source

None - sem remoções ou substituições nas jornadas. Os novos controles e a página compartilhada são aditivos.

## Sources

- Pedido do usuário e seis recomendações confirmadas - vinculantes.
- Atlas em `cd04df5` e AD-001 em `.specs/STATE.md` - referência de conteúdo, identidade e funcionamento.
- `Toro.STVM.Orquestrador/docs/planos/relatorio-problemas-producao-2026-12-30.md` - seções 1 a 7, com limites e cortes próprios.
- Recortes e referências das duas jornadas - fontes históricas independentes, não atualizações em tempo real.
