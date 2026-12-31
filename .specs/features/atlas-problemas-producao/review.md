verified_sha: 2efb4e652a5d58d09814cb3912b5f2951a1c8e66
fix_pass_sha: 6be90248f8ede32d37801bd6867677691fa3c069

**Veredito: corrigir antes de aprovar.** O acervo anterior foi preservado, mas a consulta pode sugerir uma divergência não demonstrada no recorte escolhido e a aba Produção contradiz uma evidência de A21.

## Findings

1. **FIX04 aparece como divergência comprovada de RV de entrada (S2.1, S3.3).** Em `visual/atlas/js/problemas.js:28–37`, cada filtro aceita qualquer valor da ficha, independentemente dos demais. Em `visual/atlas/problemas/dados/catalogo.js:148–158`, os dois envios de entrada documentados são de Fundos; o exemplo de listados é de saída. A possibilidade no código (`entrada/dados/analise.js:92–95`) não comprova ocorrência em RV de entrada (`entrada/producao.html:13–27`). **Sonda:** no catálogo local, Jornada = Entrada, Produto = RV, Aplicação = Renda Variável, Situação = Divergência comprovada. Único resultado: `FIX04 / Sucesso enviado antes do resultado dos módulos / AMBAS · RV E FUNDOS · DIVERGÊNCIA COMPROVADA / Alta`. A combinação deveria ficar vazia como ocorrência comprovada. Filtrar as dimensões na mesma evidência e só depois agrupar por ID preservaria a ficha única.

2. **Produção informa ausência de registro logo após mostrar a criação confirmada de A21 (S1.4, S3.3).** `visual/atlas/js/mapa.js:353–359` insere os problemas e calcula a mensagem de ausência só pelos casos antigos. **Sonda:** abrir `entrada/index.html?elo=rv-receber&problema=A21`, vínculo “Criação confirmada” de `problemas/dados/catalogo.js:57`. A aba mostrou `A21 · EVIDÊNCIA · ALTA`, “as 161 entradas e 247 saídas chegaram à RV e nasceram no estado 1” e, após “Ver ficha A21”, “Não há registro vinculado a esta comunicação nos recortes disponíveis. Isso não comprova falha.” O que falta é um caso individual nos recortes antigos, não evidência vinculada. Distinguir explicitamente essas duas fontes no painel.

## Notes

- Pedido e resposta conjunta “Sim, todas.” (`plan.md`, Answers): apliquei os seis pontos via S1–S4; o plano não transcreve outras respostas nem as seis perguntas originais.
- S1 e preservação: comparei os quatro commits após `cd04df5` e a árvore de trabalho; sem mudança pendente no Atlas. Entrada: 172 elos, 27 fases, 170 relações e 24 tópicos; saída: 158, 21, 181 e 24. Conteúdo anterior preservado.
- S1–S2 e visão ampla: a abertura normal não marca o mapa; ativar na Jornada abre Arquitetura, não marca a fase inteira; desligar remove os indicadores, sem restaurar automaticamente a visão macro (`mapa.js:11–18`).
- S2–S4: 20 fichas, 59 vínculos e 26 registros históricos; investigação, comparação e encerrados não geram alertas; a contagem usa problemas distintos e a revisão preserva o registro inicial (`problemas.js:5–25`).
- S3: conferi no catálogo as ressalvas de A21, A13, C1, C2 e M19, os sentidos da 0004 e a distinção entre risco e efeito financeiro; não há operação de saldo, arredondamento, estoque, estorno ou reenvio executada pelo Atlas.
- Segurança e fontes: não identifiquei dados pessoais ou protocolos reais nas adições; sem rede, Lean, AWS ou Kibana. Não consultei o relatório nem os seis repositórios vizinhos; não executei `validar-fontes.cjs` por exigir sair deste repositório.
- S4: `git diff --check cd04df5 HEAD`, `node visual/atlas/validar.cjs`, `node visual/atlas/validar-problemas.cjs` e `node visual/atlas/validar-navegador.cjs` passaram; Chrome local por `file://` em 1440×900, 1024×900 e 390×900, incluindo navegação, teclado, zoom, tela cheia, busca, comparação e importação JSON, sem erro de console ou solicitação HTTP observada pelo validador.
- Não existe `captures/` nesta entrega nem referência a uma captura específica em `plan.md`; não há inventário comparativo, linhas `same`/`differs` ou conclusão de equivalência visual.
- Sondas independentes no mesmo script descartável `%TEMP%/atlasrev.ctU8DNQh/probe.cjs`, Chrome 1440×900 por pipe, dados locais sem simulação ou cópia de banco; nenhuma alteração de código ou dados, commit ou push.
- O plano registra a rodada de correção como pendente; não confirmei execução de `bug-analyser`.
