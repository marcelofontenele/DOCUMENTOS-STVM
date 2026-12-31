# Atlas STVM - Linguagem clara e notificações

**Approved**: 2026-12-31 - user: "Aprovado"
**Settled mid-build:** none
**Review:** sent at dc64254
**Fix pass:** done - os quatro achados viraram testes. A resposta alternativa da B3 aparece como hipótese, Produção comprova envio sem presumir chegada, os termos pesquisados ficam visíveis no detalhe e o foco acompanha a ficha aberta pelo sino mesmo após filtro. Cinco validadores aprovados, incluindo Chrome nas três larguras.
**Break the plan:** not owed - alteração local e reversível de apresentação, sem escrita externa, migração ou novo contrato público.

## Problem

O leitor precisa conhecer o código para entender frases como “570 registros de PortabilityAccountResolver em cinco bases de saída”. Não fica claro o que deixou de acontecer, se a causa foi demonstrada e quem precisa agir. Para localizar o ponto afetado, ele precisa procurar a ficha fora da página em que está.

O leitor deve entender o efeito operacional antes dos detalhes técnicos e chegar do aviso à comunicação certa, sem confundir números históricos com incidentes em tempo real.

## Must never

| Must never | Mechanism | Criterion |
| --- | --- | --- |
| Perder informação ao simplificar ou mudar o sentido das regras B3 | Conservar originais técnicos acessíveis, referências e inventário de 6be9024; comparar com a fonte | S1.1, S3.2, S4.2 |
| Inventar causa, impacto, recuperação ou situação atual | Distinguir fato, hipótese, risco e data do levantamento, inclusive nas notificações | S1.1, S2.1 |
| Contar clientes, eventos ou vínculos como notificações ou duplicar IDs | Derivar o contador do catálogo por ID e situação mais recente; excluir encerrados | S1.2, S2.1 |
| Atribuir incidente a uma jornada sem evidência | Usar vínculos qualificados; investigação e comparação não geram destinos de erro | S2.2 |
| Interromper leitura, poluir o diagrama ou prejudicar navegação | Painel fechado por padrão, sem animação insistente, teste de foco, teclado e largura | S2.3, S4.3 |
| Expor dados ou depender de conexão | Dados editoriais locais, sem chamadas externas, credenciais ou identificação de clientes | S4.3 |

## External behavior

| Behavior relied on | Verified by | Evidence |
| --- | --- | --- |
| O catálogo estático conserva revisões e distingue encerrados | doc | js/problemas.js em 6be9024: buildProblems, isClosed, linkType e problemUrl |
| Navegação local por ficha e comunicação | doc | README.md e validar-navegador.cjs em 6be9024: file://, elo, problema e aba Produção |

Nenhuma nova premissa sobre terceiros. A revisão explica o que as fontes já demonstram, não reclassifica a conformidade nem presume alterações em produção.

## Shape

Reutilizar o cabeçalho das 14 páginas, os dados do catálogo e os destinos existentes. Manter contagem, agrupamento e seleção de destinos em funções testáveis no Node, sem depender da tela. Manter as explicações editoriais associadas aos IDs existentes e o material técnico acessível sem exigir Git.

1. Página local → cabeçalho compartilhado lê o catálogo, sem carregar os capítulos das duas jornadas.
2. Catálogo → seleção dos problemas não encerrados, agrupados por criticidade e contados por ID.
3. Sino → painel compacto com data do levantamento, contagens, títulos curtos e acesso ao catálogo.
4. Notificação → destino único, escolha entre comunicações ou ficha sem vínculo confirmado.
5. Ficha ou comunicação → explicação em linguagem comum e detalhes técnicos expansíveis.

```mermaid
sequenceDiagram
    participant L as Leitor
    participant C as Cabeçalho
    participant A as Catálogo local
    participant F as Fluxo ou ficha
    C->>A: 1. Selecionar problemas não encerrados
    A-->>C: 2. IDs, criticidade, datas e destinos
    L->>C: 3. Abrir o sino e escolher aviso
    C->>F: 4. Abrir destino válido
    F-->>L: 5. Explicar o efeito e oferecer detalhes
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Uma notificação representa uma ficha não encerrada no levantamento, não uma ocorrência nova ou não lida |
| stored data | AD-003: explicações por ID em js/leitura-entrada.js, js/leitura-saida.js, js/problemas.js e js/cartoes.js; sem alteração de JSON importado, APIs ou histórico; sem estado de leitura persistido |
| readers | Início, catálogo e seis páginas por jornada; preservar AD-001 e AD-002 |
| shared code | js/navegacao.js nas 14 páginas, js/problemas.js no catálogo e diagramas, cartões, listas, fluxo e painel nas jornadas; carregar os dados compartilhados uma vez |

```mermaid
erDiagram
    Problema ||--|{ RegistroHistorico : fundamenta
    Problema ||--o| Notificacao : origina
    Problema ||--o{ Vinculo : possui
    Comunicacao ||--o{ Vinculo : recebe
```

New: apresentação derivada do catálogo, sem registros externos.

```mermaid
stateDiagram-v2
    [*] --> Fechado
    Fechado --> Aberto : acionar sino
    Aberto --> Fechado : Escape ou clique fora
    Aberto --> Escolha : vários destinos
    Escolha --> Fluxo : selecionar ponto
    Aberto --> Fluxo : destino único
    Aberto --> Ficha : sem destino confirmado
```

## Surface

None - nothing consumed outside. Apenas HTML local e links já aceitos pelo Atlas.

## Landing

None - sem implantação, dependência nova, gravação remota ou mudança irreversível.

## Criteria

### S1: Entender a falha de conta e chegar a ela pelo sino (P1)

**Acceptance Criteria**

1. WHEN abrimos A5 THEN a ficha SHALL explicar que, ao tentar comunicar a recusa por prazo, a Toro não encontrou conta de destino válida em cinco pedidos de saída; distinguir os 570 registros de cinco pedidos, preservar o corte e o nome técnico e não afirmar por que a conta estava inválida sem prova.
2. WHEN abrimos o início THEN o sino SHALL mostrar uma notificação por ID não encerrado no catálogo, sem número fixo no HTML, com indicação de que se trata do levantamento local, não de clientes ou alertas ao vivo.
3. WHEN escolhemos A5 THEN o atalho SHALL abrir a comunicação da recusa por prazo na saída, centralizada na aba Produção, preservando o retorno à ficha e a explicação técnica.

### S2: Navegar pelos avisos em qualquer página (P1)

**Acceptance Criteria**

1. WHEN o catálogo contém várias evidências, revisões ou vínculos THEN o painel SHALL contar cada ID uma vez no total e em sua criticidade, exibir data e distinguir criticidade não definida; excluir Resolvido e Comportamento legítimo confirmado, manter Em monitoramento e informar quando não houver avisos.
2. WHEN acionamos uma notificação THEN o Atlas SHALL abrir o único destino aplicável, oferecer escolha de jornada e elo se houver vários, ou abrir a ficha se não houver vínculo confirmado; M19 não ganha destino inventado, A21 não sinaliza a saída de comparação e FIX04 distingue os produtos por direção.
3. WHEN acessamos qualquer uma das 14 páginas THEN o cabeçalho SHALL oferecer sino com nome acessível, contador e painel compacto, fechado inicialmente, com títulos breves, acesso a todos os problemas, teclado, Escape, clique externo e retorno de foco, sem abertura automática nem animações insistentes.

### S3: Compreender problemas e evidências sem ler código (P1)

**Acceptance Criteria**

1. WHEN abrimos qualquer uma das 20 fichas ou seu trecho no diagrama THEN a apresentação SHALL explicar primeiro situação, momento, condições e consequência, depois causa conhecida ou lacuna, recuperação e quem deve investigar, sem preencher campos com conclusões artificiais.
2. WHEN consultamos Produção e Onde travou? nas duas jornadas THEN o Atlas SHALL traduzir siglas e eventos no contexto, preservar horários, quantidades, unidades, exceções e limites em detalhes acessíveis e distinguir envio, aceitação, liquidação e efeito financeiro. Busca por identificadores técnicos continua funcionando.

### S4: Revisar as jornadas e comprovar preservação (P1)

**Acceptance Criteria**

1. WHEN percorremos início, diagramas, comunicações, comparação B3 e guias THEN o Atlas SHALL priorizar linguagem cotidiana nas explicações dos 330 elos, títulos e instruções, indicando quem age e o que significa o resultado, mantendo termos técnicos pesquisáveis e referências oficiais sem mudar sua interpretação.
2. WHEN comparamos com 6be9024 THEN a validação SHALL preservar os 172 e 158 elos, 48 fases, 351 relações, 48 diagnósticos, 20 fichas, 59 vínculos, 26 registros históricos, casos e fontes. Não enfraquecer o teste de preservação anterior: manter o material original e validar separadamente as adições editoriais.
3. WHEN executamos a regressão THEN a entrega SHALL passar nos validadores locais e no Chrome por file:// em 1440, 1024 e 390 px, sem corte, requisição externa ou erro de console, preservando filtros, camadas, comparação, JSON, foco e navegação. Executar bug-analyser, commits locais por fatia, revisão independente e uma rodada de correção.

## Out of scope

| Excluded | Why |
| --- | --- |
| Monitoramento ao vivo, integração externa, atualização automática e estado de leitura | A versão solicitada é estática |
| Alterações nas aplicações de negócio e reclassificação de incidentes | A tarefa é editorial e de navegação |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Abrangência e profundidade | Todo o Atlas, explicação primeiro e detalhes técnicos preservados | Q1–Q2 | y |
| Sino, contagem e navegação | Cabeçalho global, uma ficha ativa por ID, destino conforme vínculos | Q3–Q5 | y |

**Open questions:** none - all resolved or logged above.

## Answers

- Q1–Q5 e restrições, resposta conjunta: "Confirmo" - criteria S1.1–3, S2.1–3, S3.1–2, S4.1–3.

## Differences from the source

None - os exemplos do sino são ilustrativos. Preservar identidade, informações e navegação do Atlas.

## Sources

- Pedido do usuário, exemplo A5 e cinco decisões confirmadas - vinculantes.
- Atlas em 6be9024, catálogo local e `.specs/STATE.md` - referência de preservação.
