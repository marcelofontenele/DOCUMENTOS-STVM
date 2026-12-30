# Atlas de custódia STVM - Jornada de saída

**Approved**: 2026-12-30 - user: "Sim, aprovado! Pode seguir."
**Settled mid-build:** none
**Review:** sent at 6c2df93
**Fix pass:** done - achados 1–6 corrigidos: horários SQS/FIX separados, diagnóstico conforme iniciador, estado explícito nos dois recortes, regra própria da consulta B3i, remoção do atalho por fila compartilhada e preservação do resumo com JSON inválido. Regressão em Chrome e validação de fontes aprovadas. Achado 7 fora do escopo: historico.py já estava no índice antes de b22e31a; não alterado.
**Break the plan:** not owed - documentação local reversível, sem escrita em terceiros.

## Problem

O time enfrenta "dificuldades na conclusão das portabilidades e regressões a cada tentativa de correção".
Hoje a saída tem apenas uma página reservada. Quem investiga não distingue, num mesmo percurso, obrigação,
implementação e execução real. O objetivo é identificar por ativo o último fato comprovado, quem age agora,
qual evidência comprova a transferência e quais caminhos uma mudança pode afetar.

## Must never

| Must never | Mechanism | Criterion |
| --- | --- | --- |
| Perder informações ou funcionalidades da entrada | Comparar inventário, IDs, conteúdo e navegação com b22e31a | S1.1, S8.3 |
| Atribuir evidência de entrada à saída | Dados separados, direção demonstrada por caso e validação dos vínculos | S7.1 |
| Apresentar hipótese como fato ou obrigação | Exigir fonte aplicável e localizador; sem prova, A CONFIRMAR | S1.3, S8.2 |
| Tomar publicação, HTTP ou ACK por transferência | Separar entrega técnica, resultado por item e conclusão do pedido | S6.1 |
| Expor dados ou alterar aplicações e ambientes | Consultas de leitura, dados anonimizados, inspeção DLP e escopo de cada commit | S7.3 |

## External behavior

| Behavior relied on | Verified by | Evidence |
| --- | --- | --- |
| Sem serviço externo em execução | doc | visual/atlas/README.md: scripts clássicos, caminhos relativos e JSON local |
| Identificação da referência de código, não de deploy | test | git fetch origin em 11 repositórios; stvm-delta sem pendências nos cinco mapeados |

O Atlas não depende de respostas futuras da B3. Cada afirmação externa é objeto da investigação,
não premissa. Conferir originais, inclusive tabelas e imagens, conforme §§5 e 18; não aplicar OTA.
Registrar indisponibilidade ou cobertura parcial sem inventar comportamento nem presumir ausência de eventos.

## Shape

Reutilizar navegação, filtros, pesquisa, diagrama, cartões e CSS. Manter seleção, classificação,
contagem, comparação e vínculos em funções exercitáveis pelo validador Node, não só no DOM.

1. Início -> navegação compartilhada seleciona a jornada e o catálogo local.
2. Catálogo -> capítulos sob demanda fornecem comunicações com IDs estáveis e referências.
3. Seleção -> relações explícitas alimentam diagrama, texto, diagnóstico e comparação.
4. Caso anonimizado ou JSON -> camada em memória destaca ocorrências sem alterar a fonte.

```mermaid
sequenceDiagram
    participant U as Leitor
    participant A as Atlas
    participant D as Dados da jornada
    U->>A: 1. Escolhe saída
    A->>D: 2. Pede capítulo ou busca global
    D-->>A: 3. Elos, condições e fontes
    A-->>U: 4. Percurso e evidências selecionadas
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Saída significa Toro como origem da custódia, não necessariamente iniciadora |
| stored data | Arquivos locais próprios; sem migração; importação não persistida |
| readers | Início e seis páginas de cada jornada; preservar links existentes |
| shared code | AD-001: js/navegacao.js, diagrama.js, mapa.js, fluxo.js e auxiliares recebem contexto da jornada em vez de assumir entrada |

```mermaid
erDiagram
    Jornada ||--|{ Fase : agrupa
    Fase ||--|{ Elo : contem
    Elo ||--o{ Relacao : origina
    Elo ||--o{ Relacao : recebe
    Elo ||--o{ Evidencia : possui
    Caso ||--|{ Evidencia : agrupa
```

New: catálogo da saída e vínculos por ID. Sem chave externa irreversível.

```mermaid
stateDiagram-v2
    [*] --> Jornada
    Jornada --> Recorte : selecionar capítulo
    Recorte --> Detalhe : abrir elo
    Detalhe --> Recorte : fechar painel
    Recorte --> Comparacao : selecionar dois casos
    Comparacao --> Recorte : limpar
```

## Surface

None - nothing consumed outside. Sem rotas HTTP. Em `saida/`, `index.html` recebe elo, tópico ou caso;
`fluxo.html` recebe capítulo e filtros; `producao.html` apresenta casos; `diagnostico.html`, `b3.html`
e `guia.html` ligam tópicos às fontes. Preservar o formato JSON local.

## Landing

None - arquivos locais versionados, sem novos contratos externos, dependências ou migrações.

## Criteria

### S1: Seguir uma solicitação da Toro até a primeira resposta comprovada (P1)

**Acceptance Criteria**

1. WHEN abrimos o início por file:// THEN o Atlas SHALL oferecer as duas jornadas sem servidor ou CDN e preservar na entrada 172 elos, 27 fases, 170 relações e 24 tópicos, com os mesmos IDs e links do commit b22e31a.
2. WHEN seguimos a primeira solicitação de saída THEN o Atlas SHALL ligar origem, ação, resposta e próxima condição comprovadas no diagrama, comunicação, diagnóstico, B3 × código e guia, sem fabricar retorno de produção.
3. WHEN consultamos uma regra THEN o Atlas SHALL distinguir texto, símbolo e cor de conforme no trecho, risco, divergência e mecanismo interno, citando documento, versão, aplicabilidade, página/célula/campo, link e código por hash e localizador; conflito ou falta de prova fica A CONFIRMAR.
4. WHEN abrimos o guia THEN o Atlas SHALL distinguir HEAD, origin/master atualizado, alterações locais e deploy demonstrado, explicar atores, siglas, mensagens e limites em PT-BR conforme §§15.8 e 16.

### S2: Distinguir iniciador, autorização, risco e bloqueio (P1)

**Acceptance Criteria**

1. WHEN alternamos entre Toro, destino, Área do Investidor e demais canais investigados THEN o Atlas SHALL explicar os caminhos comprovados de §§6, 8 e 10, inclusive autorização, recusa, expiração, elegibilidade, custódia, atores, Extranet, mensagens por item e reentregas.
2. WHEN analisamos um elo THEN o Atlas SHALL exibir os campos aplicáveis de §§9 e 15.3, produtor, consumidor, contrato, condições, identificadores, efeito, falha, retentativa, DLQ e investigação específica com próximo responsável, sem inferir setas pela ordem dos capítulos.

### S3: Rastrear renda variável e listados (P1)

**Acceptance Criteria**

1. WHEN selecionamos RV THEN o Atlas SHALL distinguir módulo, Depositária, integrações legadas, liquidação e retorno por ativo conforme §7.1, explicitando onde termina a prova de cada caminho e como investigar falhas.

### S4: Rastrear renda fixa (P1)

**Acceptance Criteria**

1. WHEN selecionamos RF THEN o Atlas SHALL relacionar título, lote, CommonID, contas, PU, taxas, NoMe, B3 Transfer e conciliação conforme §7.2, distinguindo espera da contraparte, recusa, indisponibilidade e finalização por evidência.

### S5: Rastrear fundos e carteiras mistas (P1)

**Acceptance Criteria**

1. WHEN seguimos fundos THEN o Atlas SHALL separar categorias, Funds Core, RTM e retornos demonstrados conforme §7.3, sem atribuir ao envio a execução da contraparte.
2. WHEN produtos evoluem em paralelo THEN o Atlas SHALL mostrar dependências e impedimentos à conclusão da total e da parcial conforme §7.4, sem exigir sequência artificial.

### S6: Explicar o encerramento ou a falta de avanço (P1)

**Acceptance Criteria**

1. IF só há publicação, ACK ou HTTP bem-sucedido THEN o Atlas SHALL indicar o que falta para provar movimentação por ativo e conclusão global, separando os estados e responsáveis de §§10–11.
2. WHEN há atraso, recusa, cancelamento, duplicidade ou evento fora de ordem THEN o Atlas SHALL mostrar condição, prazo, rotina, recuperação automática, intervenção humana e impacto nos caminhos relacionados conforme §§12–13, distinguindo desabilitado de inexistente.

### S7: Confrontar casos reais anonimizados (P1)

**Acceptance Criteria**

1. WHEN abrimos Produção THEN o Atlas SHALL mostrar somente saídas comprovadas, período BRT, cobertura, sistemas, versões, contagens separadas de eventos e protocolos, resultados e lacunas conforme §§5.3 e 15.5, usando aws-sso-login e aws-log para STVM, kibana-logs para GiM e stvm-seguir quando aplicável.
2. WHEN comparamos dois casos ou importamos JSON THEN o Atlas SHALL sobrepor horário e estado no elo, distinguir ausência de evidência de falha e diferença de causa; arquivo inválido ou de outra jornada deve ser rejeitado sem substituir o recorte válido.
3. WHEN inspecionamos arquivos, commits e rede do navegador THEN a entrega SHALL conter apenas dados anonimizados, sem protocolos reais, documentos, contas, segredos ou consultas remotas da interface, sem escrita em aplicações ou ambientes.

### S8: Investigar e validar a jornada completa (P1)

**Acceptance Criteria**

1. WHEN navegamos pelas seis páginas THEN o Atlas SHALL atender aos controles de §§15–17 e 20, incluindo três níveis, três modos, painel, zoom, arraste, centralização, minimapa, tela cheia e retorno, setas, movimento reduzido, busca global, carregamento sob demanda, filtros combinados e links nos dois sentidos.
2. WHEN auditamos cada caixa, seta, condição, status e veredito THEN a entrega SHALL registrar a dupla verificação B3 → código → produção e produção → código → B3, contraexemplos e lacunas; validar IDs, órfãos, referências, arquivos, localizadores e diagnósticos únicos, separando conformidade de resultado operacional.
3. WHEN executamos a regressão THEN a entrega SHALL comparar ambas as jornadas em navegador real a 1440, 1024 e 390 px, sem corte, sobreposição indevida ou erros de console, executar validar.cjs, bug-analyser, revisão independente e uma rodada de correção, e informar resultados e limitações conforme §22.

## Out of scope

| Excluded | Why |
| --- | --- |
| Correções nas aplicações, deploy, push, reprocessamento, banco, filas e APIs transacionais | Investigação somente leitura |
| Remapear integrações sem mudança ou contradição | Regra do mapa; se desmentida, corrigir apenas a seção afetada em commit separado |
| Quantidade mínima de elos ou casos | A evidência define a cobertura |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Referência de entrada | Commit exclusivo dos 36 arquivos de visual/atlas | Q2 | y |

**Open questions:** none - all resolved or logged above.

## Answers

- Q1: "1. Atualização dos repositórios - sim. Puxe a versão mais recente dos repositórios envolvidos." - criteria S1.4
- Q2: "2. Versionamento do Atlas - sim, faça o commit inicial pra isolar a implementada da stvm de entrada." - criteria S1.1
- Q3: "3. O que nunca deve acontecer - confirmo as sugestões propostas." - criteria S1.1, S1.3, S6.1, S7.1, S7.3
- Q4: "Nas investigações, use a skill /aws-log para o contexto de STVM. E demais skills que forme necessárias para a análise." - criteria S7.1

## Differences from the source

None - preservar a entrada e substituir a reserva de saída conforme solicitado.

## Sources

- [Pedido integral](../../atlas%20stvm%20saida.md) - vinculante, §§1–23, inclusive os inventários por produto, testes e entrega.
- visual/atlas em b22e31a - referência funcional e visual vinculante; não é evidência de saída.
- Toro.STVM.Orquestrador/docs/fontes-oficiais-md/README.md - índice para localizar originais, não fonte normativa.
