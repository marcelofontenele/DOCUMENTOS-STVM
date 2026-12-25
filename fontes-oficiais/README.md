# Fontes oficiais da B3 para STVM

Acervo canônico dos originais da B3 preservados no repositório. Para leitura cotidiana use
[a documentação curada](../b3-imercado/README.md); para decisões da Toro, incidentes e particularidades
do Orquestrador, consulte [o conhecimento interno](../ai/). Nenhum dos dois substitui a fonte oficial.
Conferência local em 24/12/2026. **Uso local:** há originais com classificação interna e exemplos
sujeitos ao [DLP](../ai/diagnostico-git.md). Não versionar arquivos com padrões proibidos, mesmo fictícios.
Conferir a autorização de distribuição antes de compartilhar. O catálogo não implica liberação para o Git.

## Por onde começar

| Dúvida | Abrir primeiro | Conferir também |
| --- | --- | --- |
| RCVM 210, certificação e participantes | [Ofício, roteiro e listas](#operacao) | O ofício não contém a resolução integral. |
| Autenticação e habilitação | [Roteiro 1.6](<certificacao/Roteiro de certificação v.1.6.pdf>) | [Manuais antigos](#legado) apenas para rastreabilidade. |
| Solicitação, autorização e cancelamento REST | [Contratos e exemplos B3i](#b3i) | Roteiro da versão correspondente. |
| Consulta e status | Roteiro 1.6, seção 7 | [Exemplos e planilha de status](#b3i); não há Swagger de `/portabilities` aqui. |
| Transferência, cancelamento XML e retorno | [Catálogos e XSDs](#imercado) | `sese.037`, `sese.020` e `sese.027`, respectivamente. |
| CommonID, origem da solicitação, R7, R11, R15, R16 | [Divergências](#divergencias) | Ler as duas variantes 1.7. |
| Taxas, tipo de ativo, recusas e status iMercado | [SUPL e lista externa](#imercado) | Não confundir status da transferência com status da API B3i. |
| Balcão, B3 Transfer e NoMe | Roteiro 1.6, pp. 13–15, e [variante Balcão](#imercado) | [Jornada IMBW](<imbw/STVM - Jornada operacional IMBW.pdf>). Não há contrato B3 Transfer ou manual autônomo do NoMe aqui. |
| FIX, ISO 20022 e Depositária | [Transporte e Depositária](#transporte) | Usar o schema do produto; nomes iguais não garantem cardinalidades iguais. |

**Critério de consulta.** Para obrigações, verificar normativo, ofício e vigência; para estrutura, XSD ou
Swagger do produto e versão; para domínios, lista específica; para regras, catálogo e manual; para certificação,
roteiro. Exemplos e telas ilustram cenários, não alteram contratos. Em conflito, conferir contexto, histórico
e ambiente, citar as variantes e marcar **A CONFIRMAR** até obter evidência aplicável da B3.

**Catálogo.** Principal = primeira referência disponível naquele contexto, não garantia de vigência.
Complementar = consultar em conjunto. Histórico = somente para reconstruir versões e decisões anteriores.
Datas de geração, nomes de arquivos e downloads não comprovam publicação ou entrada em vigor.
Para a documentação de apoio, consulte [mensageria, listas específicas e IMBW](#apoio).

<a id="operacao"></a>
## Regulação, certificação e participantes

| Original | Versão e data | Classe | Quando consultar |
| --- | --- | --- | --- |
| [Ofício 180/2024-PRE](<regulatorio/comunicados/OC 180-2024 PRE - Adaptacoes a RCVM 210.pdf>) | 19/12/2024 | Principal | Adaptações à RCVM 210; referência a 01/07/2025 para solicitações na Central Depositária. |
| [Portabilidade digital](<certificacao/Roteiro de certificação v.1.6.pdf>) | 1.6, revisão 31/08/2026 | Principal | Certificação, habilitação, APIs e efetivação por categoria. [Leitura por fluxo](../b3-imercado/roteiro-certificacao-v1.6/README.md). |
| [Participantes do fluxo externo](<participantes/Participantes habilitados no fluxo externo — RCVM 210 — 27112026.xlsx>) | 27/11/2026 no nome | Principal | Habilitação por fluxo na data da lista, não situação em tempo real. |

## B3i

Contratos Swagger 2.0 em JSON e YAML. Publicação não identificada; preservar o sufixo `rc`.
As representações têm as mesmas operações e restrições; diferem em espaços de descrições e na
precisão de um exemplo de `transactionDateTime`. A versão de uma API não determina a das demais.

| Original | Versão ou data | Classe | Quando consultar |
| --- | --- | --- | --- |
| `assets-transactions` [JSON](<b3i/assets-transactions/contratos/1.1.0-rc5_assets-transactions.json>) · [YAML](<b3i/assets-transactions/contratos/1.1.0-rc5_assets-transactions.yaml>) | 1.1.0-rc5 | Principal | POST `/transactions`, `/transactions/status` e `/cancel`. |
| `request-authorizations` [JSON](<b3i/autorizacao/contratos/2.0.0-rc2_request-authorizations.json>) · [YAML](<b3i/autorizacao/contratos/2.0.0-rc2_request-authorizations.yaml>) | 2.0.0-rc2 | Principal | POST `/investors`, origem da solicitação e contas. |
| `response-authorizations` [JSON](<b3i/autorizacao/contratos/2.0.0-rc2_response-authorizations.json>) · [YAML](<b3i/autorizacao/contratos/2.0.0-rc2_response-authorizations.yaml>) | 2.0.0-rc2 | Principal | POST `/tokens`, confirmação ou rejeição. |
| [Exemplos de autorização](b3i/autorizacao/exemplos/) | v2 | Complementar | Sete exemplos de solicitação, confirmação e rejeição por canal. |
| [Solicitação](b3i/assets-transactions/solicitacao/), [status](b3i/assets-transactions/status/) e [cancelamento](b3i/assets-transactions/cancelamento/) | v1 | Complementar | Dois pedidos por origem/destino, dois retornos de status e sete exemplos de cancelamento por produto ou protocolo. |
| [Consulta de portabilidades](<b3i/assets-transactions/consulta/>) | v1; pacote obtido em 14/12/2026 | Complementar | Cinco `Request` são URLs com parâmetros, não objetos JSON apesar da extensão. Uma resposta de sucesso e quatro exemplos de erro. |
| [Erros dos endpoints](<b3i/codigos-e-erros/Erros Endpoints STVM.xlsx>) | 2.0, revisão 02/04/2026 | Principal | Código, descrição e ação esperada por operação: Transactions, Response Autorizations e Cancel. |
| [Status da consulta](<b3i/codigos-e-erros/Status B3I_STVM_API_CONSULTA_STATUS_31.08.2026.xlsx>) | 31/08/2026 no nome | Principal | Relação entre status B3i, código iMercado, ações e apresentação. |

<a id="imercado"></a>
## iMercado STVM e OTA

Os sufixos **RCVM 210** e **STVM Balcão** identificam as áreas de obtenção, não revisões oficiais.
O catálogo e os quatro XSDs de RCVM 210 também vieram idênticos na área geral iMercado.
Os hashes abreviados são prefixos SHA-256 dos originais locais.

| Original | Versão e data | Classe | Quando consultar |
| --- | --- | --- | --- |
| [Catálogo RCVM 210](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - RCVM 210.pdf>) | 1.7, capa 24/01/2025 | Principal | Estrutura e regras, inclusive tipo de ativo e taxas; `070783d25524`. |
| [Catálogo STVM Balcão](<imercado/catalogos/CatalogoiMercadoSTVM e OTA_v1.7 - STVM Balcao.pdf>) | 1.7, data a definir; gerado em 23/04/2025 | A CONFIRMAR | R7, R11 e R16, pp. 31–32 e 39–40; `d9dc4c0ce10e`. Não substitui a variante RCVM 210. |
| [Histórico RCVM 210](<imercado/historico-alteracoes/HistoricodeAlteracoes_iMercado - RCVM 210.pdf>) | Seção 1.7, gerado em 08/01/2025 | Complementar | Pp. 40–42: alterações da `sese.037` e do SUPL, inclusive `AssetType`. Release a definir. |
| [Lista externa RCVM 210](<imercado/listas-externas/ExternalCodeLists_iMERCADO - RCVM 210.xlsx>) | 1.39 a definir | Principal | Abas 65 (status, inclusive 0016/0017), 76 (recusas), 20 e 75 (papel e subconta). Ver ressalva sobre domínio `0`. |
| [Cancelamento](imercado/xsd/stvm-ota-v1.7/sese.020.001.06.xsd) e [retorno](imercado/xsd/stvm-ota-v1.7/sese.027.001.05.xsd) | XSD 1.0, pacote 1.7 | Principal | Schemas comuns aos três downloads e ao legado. |
| [Notificação de transferência](imercado/xsd/stvm-ota-v1.7/sese.037.001.06.xsd) | XSD 1.2, pacote 1.7 | Principal | Estrutura base comum aos três downloads. Associar ao SUPL aplicável. |
| [SUPL RCVM 210](imercado/xsd/stvm-ota-v1.7/SUPL.sese.037.001.06.xsd) | XSD 1.5, pacote 1.7 | Principal | Contém `AsstTp`, `DealRateFltgPctg` e `IntrstRateSprdPctg`; `e07f3803d5dd`. |
| [SUPL STVM Balcão](imercado/xsd/stvm-balcao/SUPL.sese.037.001.06.xsd) | XSD 1.5, pacote 1.7 | A CONFIRMAR | `457af4d01f1b`. Usar os três XSDs base acima; substituir somente o SUPL para reproduzir o pacote Balcão. |

<a id="transporte"></a>
## Transporte e Depositária

| Original | Versão e data | Classe | Quando consultar |
| --- | --- | --- | --- |
| [Especificação pós-negociação](<imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf>) e [dicionário iMercado](imercado/fix/FIX44iMercado.xml) | Manual 2.0, set/2020; FIX 4.4 | Complementar | Transporte ISO 20022, sessão FIX e `PostTradingMessage`. Ver dependência abaixo. |
| [Catálogo Central Depositária](depositaria/catalogos/Catalogo-Central-Depositaria-v.1.11.pdf) e [enumerações](<depositaria/catalogos/Enumeration 16 06 21.pdf>) | 1.11, capa 22/05/2023; enumerações geradas em 16/06/2021 | Complementar | Mensageria da Depositária de renda variável. |
| [Lista externa da Depositária](depositaria/listas-externas/ExternalCodeLists.xls) | 2.83 a definir | Complementar | Domínios gerais; não substituir a planilha específica STVM. |
| [26 XSDs da Depositária](depositaria/xsd/) | Versões por schema | Complementar | Famílias `b3`, `bvmf`, `seev`, `semt`, `sese` e suplementares. `sese.037` 1.1 e SUPL 1.2 são próprios deste conjunto. |

<a id="legado"></a>
## Histórico

| Original | Versão ou data | Consultar apenas para |
| --- | --- | --- |
| [Roteiro anterior](<historico/certificacao/Roteiro de certificação v.1.5.pdf>) | 1.5, revisão 22/06/2026 | Decisões que citam páginas antigas. A consulta já existia; `statusDate` passou a `statusDateTime` na 1.6. |
| [Participantes anteriores](<historico/participantes/Participantes habilitados no fluxo externo - RCVM 210 03082026.xlsx>) | 03/08/2026 no nome | Comparar habilitações anteriores, duas abas. |
| [Configuração do custodiante](<historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf>) | Gerado em 26/10/2021, `6da878df0e6f` | Autenticação na documentação de Modernização STVM Balcão. Exemplos sujeitos ao DLP. |
| [Certificação](<historico/b3i/Ambiente certificacao - Informacoes de APIs v4 20221221.pdf>), [produção](<historico/b3i/Ambiente producao - Informacoes de APIs v4 20221221.pdf>) e [manual da Área do Investidor](<historico/b3i/Configuracao da API _Portabilidade digital na Area do investidor da B3.pdf>) | Ambientes v4, 2022; manual gerado em 26/12/2023 | Reconstruir autenticação e ambientes antigos. Para habilitação atual, começar pelo roteiro 1.6. |
| [Lista de mensageria do pacote Balcão](<historico/imercado/iMercado – Mensageria (Obrigatório) - External Code Lists.xlsx>) | 1.22, revisão 05/05/2022, `9fc1e660db26` | Comparar domínios anteriores aos status 0016/0017. |
| [Jornada do investidor](<historico/jornada-investidor/Jornada do Investidor na Portabilidade Digital.pdf>) | Gerado em 20/04/2023, `a41de8c2a5f5` | Telas da solicitação, consulta e cancelamento anteriores à RCVM 210; não usar como fluxo vigente. |
| [Três exemplos de autorização](<historico/b3i/autorizacao-v1/>) | v1 | Pedido, confirmação e rejeição anteriores à autorização v2. |
| [Catálogo STVM](historico/imercado/CatalogoiMercadoSTVM_v1.3.pdf), [histórico](historico/imercado/HistoricodeAlteracoes_iMercado_20210616.pdf) e [SUPL legado](historico/imercado/xsd/SUPL.sese.037.001.06.xsd) | 1.3, 23/09/2021; histórico 16/06/2021; XSD 1.2 | Evolução da mensageria anterior à RCVM 210. Para `sese.020/027`, ver os schemas comuns. |
| [Lista iMercado](historico/imercado/ExternalCodeLists_iMERCADO.xlsx) e [lista geral legada](historico/imercado/ExternalCodeLists.xls) | 1.16, 31/05/2021; 2.83 a definir | Comparar domínios antigos. Os dois XLS 2.83 têm os mesmos valores em 292 abas, mas bytes diferentes; equivalência visual integral não confirmada. |

<a id="divergencias"></a>
## Divergências conhecidas

| Assunto | Fontes e diferença | Orientação | Situação |
| --- | --- | --- | --- |
| R7 e R16 | Só o catálogo Balcão detalha subconta por `TxTpCd` e traz R16 para `OUTROS` e `FUNDOS_NAO_REGISTRADOS`. Histórico Balcão p. 41 confirma a inclusão. | Para esses cenários, consultar Balcão e a lista específica; confirmar implantação. | A CONFIRMAR |
| Domínio `0` | A lista STVM 1.39 inclui `0` em `ExternaliMercadoRole` e `ExternalSubAccountTypeCode`. RCVM 210 1.39 e geral 1.41 não. | Preferir a específica para investigar solicitações fora da B3. Não inferir vigência pelo número maior. | A CONFIRMAR |
| CommonID e R11 | Os catálogos mostram formato contínuo e categorias 1–4. Balcão inclui canais de origem/destino. `Mensageria STVM`, p. 15, mostra hífens e séries 1–3 na B3, 4–7 nos custodiantes; `4` muda de significado. | Distinguir categoria do item de `transactionTypeCode` (1/2 B3, 3 destino, 4 origem). Confirmar formato por canal; o roteiro atribui a geração à B3. | A CONFIRMAR |
| R15 | Ambos associam `TradeDate` e `UnitPrice` ao cenário OTC, `0004`, `DELI`; só RCVM 210 marca também `OrgNm` e `OrgId` nas tabelas, pp. 48–49. | Não deduzir dispensa pela ausência da marcação. | A CONFIRMAR |
| SUPL 1.5 | Mesmo namespace; os três campos opcionais destacados acima e os dois tipos decimais não constam em Balcão. | Para esses campos consultar RCVM 210. Não carregar as duas variantes como um único schema. | Aplicabilidade por ambiente A CONFIRMAR |
| `SfkpgAcct` | Em `PartyIdentificationAndAccount168`, opcional no iMercado 1.2 e obrigatório na Depositária 1.1. | Validar contra o produto correspondente. | Distinção estrutural confirmada |
| Contas REST | Exemplos de `/investors` (Balcão B3 e destino) e `/transactions` (destino e origem) trazem `null` onde o Swagger pede `string` para conta de origem ou destino. | Priorizar o contrato; confirmar se o cenário admite nulo. | A CONFIRMAR |
| FIX | `NoPartySubIDs`, `PartySubID` e `PartySubIDType` são usados sem definição local em `fields`. | Confirmar necessidade de dicionário base antes de usar isoladamente. | A CONFIRMAR |

<a id="apoio"></a>
## Listas específicas, mensageria e IMBW

Materiais com marcação interna. As apresentações ilustram a operação e não substituem o contrato.

| Original e origem | Versão ou data | Classe | Quando consultar |
| --- | --- | --- | --- |
| [Lista STVM do pacote Balcão](imercado/listas-externas/ExternalCodeList_iMERCADO_STVM.xlsx) | 1.39 a definir, `0701e3d926e2` | Principal para o domínio `0` | Abas 20 e 75: solicitações originadas fora da B3. Conferir R7 e R16 e a aplicabilidade por ambiente. |
| [Histórico do pacote Balcão](imercado/historico-alteracoes/HistoricodeAlteracoes_iMercado_STVM.pdf) | Seção 1.7, gerado em 27/02/2025, `8d8b2d5467df` | Complementar | P. 41: criação da R16; comparar com o histórico RCVM 210 para `AssetType`. |
| [Lista geral iMercado](imercado/listas-externas/ExternalCodeLists_iMERCADO_v1.41.xlsx) | 1.41, revisão 26/12/2025 e alterações a definir, `74e6ee172d51` | Complementar | Domínios gerais; não substitui a lista específica STVM. |
| [Mensageria STVM](<imercado/mensageria/Mensageria STVM.pdf>) | Gerado em 19/12/2025, `ec173a6ea640` | Complementar | CommonID por canal (p. 15), FIX, status e cancelamento. Exemplos sujeitos ao DLP. |
| [Jornada IMBW](<imbw/STVM - Jornada operacional IMBW.pdf>) | Gerado em 12/12/2025, `947be716665e` | Complementar | Original `STVM.pdf`: acesso ao portal, acompanhamento, balcão e NoMe. |
| [Mensagens e arquivos](imercado/mensageria/MensagenseArquivosiMercado_08.03.2023.xlsx) | 1.8, revisão 08/03/2023, `6ee8c42cf0df` | Complementar | Participantes e sentidos de `sese.020`, `sese.027` e `sese.037`. |
| [Enumerações iMercado](imercado/mensageria/EnumerationiMercado_21072021.pdf) | Gerado em 22/07/2021, `50decdc6bd6f` | Complementar | Domínios das mensagens; distinguir das enumerações da Depositária. |
| [Erros de mensageria](<imercado/codigos-e-erros/Codigos Erros - Mensageria Imercado 05_07_23.xls>) | Revisão 05/07/2023, `c0493f0816c5` | Complementar | RTC e Ficha Cadastral, não recusas STVM. |

## Manutenção

1. Registrar área de obtenção, nome original, versão interna e tipo de data. Verificar classificação,
   [DLP](../ai/diagnostico-git.md), tamanho e dependências antes de incorporar ou mover.
2. Comparar SHA-256 dos bytes originais, atento a LF/CRLF. Se idêntico, apontar para o exemplar canônico.
   Se diferente, comparar tabelas, imagens, regras e schemas. Não substituir por data de download.
3. Preservar variantes com informação exclusiva, identificar o contexto no nome ou diretório e documentar
   o conflito. Separar históricos com valor de rastreabilidade. Não editar os documentos da B3.
4. Atualizar índice, catálogo e pendências. Validar links, hashes e dependências. Localizar em
   [b3-imercado](../b3-imercado/README.md) as referências ao documento, mensagens, campos e regras afetados
   para revisão posterior, separada da incorporação.
