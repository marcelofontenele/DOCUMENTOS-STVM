# Atlas de custódia

Abra `index.html` no navegador. O atlas usa caminhos relativos e scripts clássicos para funcionar também por
`file://`, sem servidor, instalação ou build. O atalho `../entrada.html` abre a página de comunicações.

## Onde atualizar

| Conteúdo | Local |
| --- | --- |
| Escolha entre entrada e saída | `index.html` |
| Cabeçalho, navegação e rodapé | `js/navegacao.js` |
| Estilos dos componentes e páginas | `css/base.css` e `css/atlas.css` |
| Jornada e expansão das caixas | `entrada/index.html` e `js/diagrama.js` |
| Arquitetura, processamento, navegação e tela | `js/mapa.js`, `js/tela.js`, `css/mapa.css` |
| Relações e organização das caixas | `entrada/dados/relacoes.js` |
| Evidências, regras e condições por ID de elo | `entrada/dados/referencias.js` |
| Comunicações por capítulo | `entrada/fluxo.html`, `entrada/dados/contratos.js`, `entrada/dados/*.js` e `js/fluxo.js` |
| Evidências de produção, período, limites e histórico | `entrada/producao.html` |
| Diagnóstico e comparação com a B3 | `entrada/diagnostico.html` e `entrada/b3.html` |
| Dados comuns ao diagnóstico, à comparação e ao diagrama | `entrada/dados/topicos.js`, `js/cartoes.js` e `js/lista.js` |
| Glossário, mensagens, versões e fontes | `entrada/guia.html` e `js/guia.js` |

## Como expandir

- As chamadas `phase` e `hop` pertencem ao capítulo em `entrada/dados/`. Para adicionar um capítulo,
  registre o nome do arquivo, título e filtros em `catalog` de `entrada/dados/contratos.js`. A busca carrega os capítulos
  da jornada selecionada; na leitura normal, só o capítulo escolhido.
- Exemplo de link direto: `entrada/fluxo.html?parte=produtos&origem=both&produto=fundos`.
  Para ligar o mesmo assunto em duas páginas, use o ID do tópico, como `entrada/b3.html#cedo`
  e `entrada/diagnostico.html#cedo`.
- A saída usa as mesmas seis páginas, com `data-area="saida"` e catálogo próprio. Em `saida/dados/`,
  `contratos.js` registra capítulos e escopos; cada capítulo usa `stageOf` e `step`. Em `relacoes.js`, declare
  posições e dependências separadamente. Em `topicos.js` registre hipótese, sintoma, teste sugerido e fontes;
  em `referencias.js`, as regras por elo e os casos anonimizados. `producao.js` lê esses mesmos casos.
  Não reutilize IDs de elo da entrada: eles identificam a jornada no JSON local.
- Exemplos: `saida/index.html?caso=fundo`, `saida/index.html?elo=fecho-cedo`,
  `saida/diagnostico.html#tardio` e `saida/fluxo.html?parte=conciliacao`.
- Não publique identificadores de clientes. Os links da B3 pressupõem que o repositório do Orquestrador
  esteja ao lado de `STVM Fluxo`. O atlas não consulta produção.

## Diagrama

- `entrada/index.html?elo=fundos-validar` abre uma comunicação. `?caso=entrega` e `?caso=plano`
  selecionam recortes de produção. O parâmetro `?topico=cedo` abre o elo do diagnóstico correspondente.
- `phase` e `hop` recebem IDs estáveis. A chave do elo deve iniciar com o ID da fase seguido de hífen.
  Em `relacoes.js`, `groups` vincula fases aos capítulos e `layouts` só define posições. As setas
  dependem de `connect`, `chain`, `branch`, `asyncEdge` ou `retry`. A ordem de leitura não cria uma seta.
- O percurso principal seleciona caminhos entre capítulos. Todos os capítulos exibe as fases com atalhos
  entre elas. Inspecione os links anteriores e posteriores para seguir o caminho sem inferir uma ordem
  entre atividades agendadas e fluxos paralelos. Os filtros de modalidade retiram apenas os casos
  explicitamente exclusivos de total ou parcial; não simulam a máquina de estados.
- O modo B3 cobre os cenários digitais indicados no roteiro, não representa um desenho exigido da Toro.
  As interrupções são observações de guardas internas e não aumentam a contagem de comunicações.
- Para comparar duas execuções, selecione dois recortes ou importe até dois arquivos JSON locais.
  Formato por arquivo: `[{"elo":"abrir-pedido","hora":"08:30:00","estado":"registro"}]`.
  Uma ocorrência por ID, usando `registro`, `falha` ou `alerta`. Só são aceitos os três campos indicados.
  Não inclua protocolos reais nem dados pessoais. A importação fica na memória da aba. Não há consulta à AWS.
- Valide os vínculos com `node visual/atlas/validar.cjs` na raiz do mapa.
- `node visual/atlas/validar-fontes.cjs` confere arquivos e limites de linhas nas árvores Git dos seis
  repositórios citados, sem mudar os checkouts. Não substitui a conferência semântica das fontes.
- `node visual/atlas/validar-navegador.cjs` exercita as duas jornadas por `file://` em Chrome local
  a 1440, 1024 e 390 px. Defina `CHROME_PATH` se necessário. Estes testes não consultam produção.
