# Mapa de integração da STVM

Esta pasta é um repositório git local (`main`, sem remoto) só com o mapa: `FLUXO.md` (seções 0 a 2 e o índice) e
`fluxo/*.md` (demais seções). Ela só entra no contexto quando faz parte do workspace (multi-root
`STVM-PROJETOS.code-workspace`); os repositórios da STVM não citam o mapa e funcionam sozinhos.

- **Quando ler:** só quando a tarefa precisar saber de onde vem ou para onde vai uma requisição ou um processo: chamada
  HTTP entre aplicações, fila/tópico SQS/SNS, evento, mensagem da B3, rotina agendada ou tela do Extranet ligada a um
  backend. Em tarefa restrita ao código de um repositório (bug local, teste, refatoração, regra de domínio), não leia.
- **Como ler:** abra só o arquivo da seção necessária, pelo índice da seção 0 do `FLUXO.md`, e siga as regras de
  manutenção dessa mesma seção (fonte única). Skills: `stvm-delta` (o que mudou desde o último mapeamento; rode antes de
  remapear código) e `stvm-seguir` (linha do tempo de uma STVM).
- **Registro:** neste workspace, integração entre aplicações (contrato HTTP/fila/evento, status trocado com outro
  sistema) vai para o mapa, e isso prevalece sobre a linha "não registre integração" dos `AGENTS.md` dos repositórios.
  Atualize o mapa só quando a tarefa alterar ou desmentir uma integração. Regra de negócio não entra no mapa: fica no
  `docs/ai` do repositório dono (índice em `.devin/rules`). Commite aqui cada alteração do mapa.
- **Git:** os repositórios da STVM ficam em `C:\Repositorio\<projeto>`; rode git sempre com o path do repositório certo.
