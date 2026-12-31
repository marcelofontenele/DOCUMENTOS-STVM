verified_sha: dc6425432b440ea8cc236704869885602306eee0
fix_pass_sha: 22c410cbc2684042ae5dc77fb7013d5054ad1a20

**Veredito: corrigir antes de aprovar.** A5 ficou compreensível e o sino chega à recusa por prazo. Outros textos apresentam como fato o que não foi demonstrado. Há também regressões na busca e no foco.

## Findings

1. **Um cenário de teste virou uma resposta real da B3** (S4.1, preservação do sentido). `visual/atlas/js/capitulos.js:19` usa o passado no título compartilhado pelo fluxo e pelo diagrama. Prova (`fatos.cjs`): em `entrada/fluxo.html?parte=inicio&origem=destino`, abri “Analisar etapa” no elo `abrir-invalido`. A tela mostrou **“A B3 respondeu com outro código”** e, no mesmo elo, “Em um teste sem conexão com a B3, nós podemos simular o mesmo protocolo com HTTP 200 e depois 202. […] No caso observado em produção, a resposta foi 200.” A divergência é aceitar outros códigos, não ter recebido um deles (`entrada/dados/inicio.js:46–51`).

2. **Produção confunde envio com chegada** (S3.2). Prova (`fatos.cjs`): abri `entrada/producao.html` e `saida/producao.html` e comparei “O que aconteceu” com a ressalva de cada página. Ambas retornaram **“O aviso chegou antes da confirmação”** (`visual/atlas/js/navegacao.js:34–38`). Na entrada, “O aceite da sessão FIX local não comprova aceite da B3”; na saída, “O GiM registrou o envio. Não comprovamos aceite final da B3”. Há horários de envio, não de chegada à B3 antes da validação ou decisão do produto (`entrada/producao.html:18–27`, `saida/producao.html:14–16`). A sequência demonstrada é “A Toro enviou o aviso de sucesso antes de conhecer o resultado”.

3. **O filtro dá resultados cujo conteúdo não existe na página** (S3.2, S4.3). Prova (`check.cjs`): em `entrada/b3.html`, pesquisei `webhookStatusDestination`; em `entrada/diagnostico.html`, `duplo comando`. Abri todos os detalhes e procurei o termo no texto inteiro dos resultados. Retornos `[contagem, tópico, contém termo]`: `["1 tópicos","topic-destino",false]` e `["1 tópicos","topic-origem",false]`. `visual/atlas/js/lista.js:5–16` agora pesquisa `check` e `expected` juntos, mas `js/cartoes.js:61–64` omite o primeiro na comparação de entrada e o segundo no diagnóstico. Em `6be9024` a busca distinguia essas páginas.

4. **O teclado perde o foco ao abrir uma ficha excluída pelo filtro** (S2.2–3, S4.3). Prova (`check.cjs`): em `problemas/index.html` filtrei por `PortabilityAccountResolver`, abri o sino, foquei M19 e pressionei Enter. Antes: `["M19",false]` (foco no aviso, ficha fora do DOM). Depois: `["#M19",true,"BODY",null]` (ficha aberta, foco no corpo, fora da ficha). `visual/atlas/js/notificacoes.js:46–53` tenta focar antes de a troca de fragmento recriar a ficha; `problemas/lista.js:54–65` limpa o filtro, abre e rola, mas não transfere o foco para o título.

## Notes

- Não há `captures/` nem imagens na pasta da feature, apenas `plan.md` antes da revisão; o plano chama os exemplos do sino de ilustrativos (linha 151). Não há capturas para inventariar ou classificar como `same`/`differs`; equivalência visual não verificada.
- Pedido, exemplo e Q1–Q2: A5 explica quando, por que a comunicação parou e o que falta investigar, separa 570 registros de cinco pedidos até 30/12 às 16h e conserva `PortabilityAccountResolver` (`js/problemas.js:50–53`, `problemas/dados/catalogo.js:100–109`).
- Pedido de revisão geral: há leitura simples por elo, ficha e diagnóstico e introduções nos guias, início e Produção; detalhes técnicos e referências continuam disponíveis, com as ressalvas acima.
- Pedido da barra e Q3–Q5: o cabeçalho existente oferece sino, total de 20 fichas, prioridades, títulos breves, data, indicação de levantamento estático e links; não cria monitoramento nem estado de leitura (`js/notificacoes.js:3–45`).
- A única resposta transcrita é “Confirmo” (`plan.md:145–147`); apliquei-a a todas as decisões e restrições de S1–S4, não apenas ao exemplo A5.
- Revisões mantêm o último estado; IDs encerrados saem, monitoramento permanece e há mensagem de lista vazia; comparação e investigação não são destinos do sino, M19 abre ficha, A21 não aponta a saída e FIX04 distingue os produtos por jornada (`js/problemas.js:5–20,109–138`).
- A data do sino é a última revisão (31/12/2026); o catálogo distingue corte de 30/12 e conferência de 31/12. “Última conferência” seria mais preciso (`js/notificacoes.js:4,34`, `problemas/index.html:24`).
- Em detalhes técnicos fechados, o sinal “−” pode ser herdado do contêiner aberto (`css/problemas.css:5–6`, `css/base.css:134–135`).
- Não há nova operação de saldo, estoque, arredondamento, estorno ou persistência; os limites, exceções de cancelamento e alertas sobre repetição continuam nos originais, sem alteração de dados ou do importador JSON.
- `git rev-parse HEAD`, `git status --short`, `git log` e `git diff 6be9024` cobriram os quatro commits e a árvore local; alterações preexistentes indicadas no pedido excluídas. Nenhum código editado ou commit criado.
- Passaram `validar.cjs`, `validar-saida.cjs`, `validar-problemas.cjs`, `validar-linguagem.cjs` e `validar-navegador.cjs`: 172 + 158 elos, 48 fases, 351 relações, 48 tópicos, 20 fichas, 59 vínculos e 26 registros históricos.
- Chrome por `file://` a partir de `visual/atlas/index.html`, 14 páginas em 1440×900, 1024×900 e 390×900, via pipe, sem servidor, porta, erro de console ou requisição HTTP(S) da aplicação; provas e perfis em `%TEMP%\review-atlas-inuztP`, sem simulação de respostas ou uso de banco.
- Não executei `validar-fontes.cjs:6–16,32–34` porque acessa seis repositórios vizinhos; não confirmei execução anterior de `bug-analyser` e a rodada de correção consta pendente no plano.
