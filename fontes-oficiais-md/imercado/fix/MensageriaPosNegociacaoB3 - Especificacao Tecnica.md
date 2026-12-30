# Mensageria Pós Negociação B3 para mensagens ISO 20022

> Fonte: [MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf](<../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf>)  
> INFORMAÇÃO PÚBLICA – PUBLIC INFORMATION · Classificação Pública · Mensageria Pós Negociação B3 – Especificações técnicas e Catálogo

> Navegação editorial: PDF indica a página física de cada registro.

## Índice de navegação

- [Especificação técnica e Catálogo FIX](#sec-1)
- [Sumário](#sec-2)
- [Prefácio](#sec-3)
  - [2.1 Introdução](#sec-4)
  - [2.2 Sistemas de Mensageria Pós Negociação B3](#sec-5)
  - [2.3 Abreviações](#sec-6)
- [Conectividade a mensageria Pós Negociação B3](#sec-7)
  - [3.1 Opções de conexão física/conexão via link](#sec-8)
  - [3.2 Mecanismo de throttle](#sec-9)
- [Identificação de contraparte](#sec-10)
  - [4.1 Diferenças entre as interfaces de mensageria](#sec-11)
  - [4.2 Identificadores FIX “CompID”](#sec-12)
  - [4.3 Atribuição do CompID FIX](#sec-13)
- [Certificação](#sec-14)
  - [5.1 Certificação de configuração de rede](#sec-15)
- [Tolerância a falhas](#sec-16)
  - [6.1 Centros de dados distribuídos](#sec-17)
  - [6.2 Serviços compartimentados](#sec-18)
- [Diferenças SMP / SMP ISO](#sec-19)
- [Padrões de header e trailer](#sec-20)
  - [8.1 Header padrão](#sec-21)
  - [8.2 Trailer padrão](#sec-22)
- [Resumo de mensagens](#sec-23)
  - [9.1 Resumo de mensagens de sessão](#sec-24)
  - [9.2 Resumo de mensagens de aplicação](#sec-25)
- [Mensagens de sessão](#sec-26)
  - [10.1 Conexão (tipo de mensagem = A)](#sec-27)
  - [10.2 Sinalizador (tipo de mensagem = 0)](#sec-28)
  - [10.3 Solicitação de teste (tipo de mensagem = 1)](#sec-29)
  - [10.4 Solicitação de reenvio (tipo de mensagem = 2)](#sec-30)
  - [10.5 Rejeição (tipo de mensagem = 3)](#sec-31)
  - [10.6 Reinicialização de sequencia (tipo de mensagem = 4)](#sec-32)
  - [10.7 Desconexão (tipo de mensagem = 5)](#sec-33)
- [Mensageria](#sec-34)
  - [11.1 Horários de sessões e reinicialização e sequência](#sec-35)
  - [11.2 Mensagens de Aplicação (tipo de mensagem = n)](#sec-36)
  - [11.3 Mensagem de Requisição](#sec-37)
  - [11.4 Mensagem de Resposta](#sec-38)
  - [11.5 Mensagens de Resposta e de Notificação](#sec-39)
  - [11.6 Mensagens de Erro e Conectividade](#sec-40)
  - [11.7 Procuradora](#sec-41)
  - [11.8 Envelope ISO 20022](#sec-42)
- [Contatos](#sec-43)
- [Histórico de alterações do documento](#sec-44)

<a id="p-1"></a>

> PDF: [1][pdf-1]

<a id="sec-1"></a>

## Especificação técnica e Catálogo FIX

DI-GMAD &#124; SET-2020

Versão 2.0

<a id="p-2"></a>

> PDF: [2][pdf-2]

<a id="sec-2"></a>

## Sumário

- [Prefácio](#p-4) · 4

- [2.1 Introdução](#p-4) · 4

- [2.2 Sistemas de Mensageria Pós Negociação B3](#p-4) · 4

- [2.3 Abreviações](#p-5) · 5

- [Conectividade a mensageria Pós Negociação B3](#p-5) · 5

- [3.1 Opções de conexão física/conexão via link](#p-5) · 5

- [3.2 Mecanismo de throttle](#p-6) · 6

- [Identificação de contraparte](#p-7) · 7

- [4.1 Diferenças entre as interfaces de mensageria](#p-7) · 7

- [4.2 Identificadores FIX “CompID”](#p-7) · 7

- [4.3 Atribuição do CompID FIX](#p-8) · 8

- [Certificação](#p-8) · 8

- [5.1 Certificação de configuração de rede](#p-9) · 9

- [Tolerância a falhas](#p-9) · 9

- [6.1 Centros de dados distribuídos](#p-9) · 9

- [6.2 Serviços compartimentados](#p-9) · 9

- [Diferenças SMP / SMP ISO](#p-10) · 10

- [Padrões de header e trailer](#p-10) · 10

- [8.1 Header padrão](#p-10) · 10

- [8.2 Trailer padrão](#p-13) · 13

- [Resumo de mensagens](#p-13) · 13

- [9.1 Resumo de mensagens de sessão](#p-13) · 13

<a id="p-3"></a>

> PDF: [3][pdf-3]

- [9.2 Resumo de mensagens de aplicação](#p-13) · 13

- [Mensagens de sessão](#p-14) · 14

- [10.1 Conexão (tipo de mensagem = A)](#p-14) · 14

- [10.2 Sinalizador (tipo de mensagem = 0)](#p-15) · 15

- [10.3 Solicitação de teste (tipo de mensagem = 1)](#p-15) · 15

- [10.4 Solicitação de reenvio (tipo de mensagem = 2)](#p-15) · 15

- [10.5 Rejeição (tipo de mensagem = 3)](#p-16) · 16

- [10.6 Reinicialização de sequencia (tipo de mensagem = 4)](#p-17) · 17

- [10.7 Desconexão (tipo de mensagem = 5)](#p-18) · 18

- [Mensageria](#p-19) · 19

- [11.1 Horários de sessões e reinicialização e sequência](#p-19) · 19

- [11.2 Mensagens de Aplicação (tipo de mensagem = n)](#p-19) · 19

- [11.3 Mensagem de Requisição](#p-19) · 19

- [11.4 Mensagem de Resposta](#p-21) · 21

- [11.5 Mensagens de Resposta e de Notificação](#p-22) · 22

- [11.6 Mensagens de Erro e Conectividade](#p-22) · 22

- [11.7 Procuradora](#p-22) · 22

- [11.8 Envelope ISO 20022](#p-23) · 23

- [Contatos](#p-23) · 23

- [Histórico de alterações do documento](#p-23) · 23

<a id="p-4"></a>

> PDF: [4][pdf-4]

<a id="sec-3"></a>

## Prefácio

<a id="sec-4"></a>

### 2.1 Introdução

A B3 fornece uma interface de comunicação para sistemas da Pós Negociação no protocolo Financial Information eXchange (FIX). O protocolo FIX será utilizado como meio de comunicação, sendo que os dados de negócio continuam encapsulados no formato XML estabelecidos pelo catálogo de mensagens. FIX é uma especificação técnica para a comunicação eletrônica de mensagens relacionadas às operações. É um padrão aberto administrado por membros da FIX Protocol Ltd. (http://www.fixprotocol.org/).

Este documento descreve a implementação do FIX B3 para mensageria própria de post trading, sendo fornecido a terceiros que necessitem de conectividade de sistemas via a interface FIX. Assume-se que o leitor possui conhecimento sobre o funcionamento básico do protocolo FIX.

<a id="sec-5"></a>

### 2.2 Sistemas de Mensageria Pós Negociação B3

A B3 disponibiliza 5 interfaces de mensageria, referente a Pós Negociação, conforme abaixo:

- SMPISO - Clearing

- SMPISO – Simulador de Risco

- SMP – Depositária

- iMercado Mensageria

- Mensageria Renda Fixa

Cada mensageria mencionada acima possui o seu endereço e dados para conexão FIX específicos.

<a id="p-5"></a>

> PDF: [5][pdf-5]

<a id="sec-6"></a>

### 2.3 Abreviações

| PDF | Abreviação | Descrição |
| --- | --- | --- |
| [5][pdf-5] | FIX | Protocolo Financial Information Exchange |
| [5][pdf-5] | IP | Protocolo internet |
| [5][pdf-5] | SSL | Cadeado de conexão segura |
| [5][pdf-5] | TCP | Protocolo de controle de comunicação |
| [5][pdf-5] | SMPISO | Sistema de Mensageria da Rede Própria (ISO 20022) |
| [5][pdf-5] | RCCF | Rede de Comunicação da Comunidade Financeira (Rede Própria) |
| [5][pdf-5] | RCB | Rede de Comunicação B3 |
| [5][pdf-5] | VPN | Virtual Private Network |
| [5][pdf-5] | SMP | Sistema de Mensageria da Rede Própria |
| [5][pdf-5] | RF | Renda Fixa |

<a id="sec-7"></a>

## Conectividade a mensageria Pós Negociação B3

A B3 oferece conectividade de rede via:

- Rede de Comunicação da Comunidade Financeira (RCCF)

- Internet via VPN (rede virtual privativa)

Essas opções são explicadas nas próximas seções.

<a id="sec-8"></a>

### 3.1 Opções de conexão física/conexão via link

RCCF / RCB

A RCCF e a RCB são redes que conectam todas as corretoras à B3, bem com alguns distribuidores e outros clientes interessados. Estas redes viabilizam SLAs (acordos de nível de serviço) específicos e funcionalidades de contingência. É tipicamente usada para receber o sinal de dados e mensagens das operações.

Internet via VPN

Os clientes também podem conectar-se à B3 via internet, por meio da implementação de um túnel VPN, o qual reduz custos, mas não fornece contingência nem SLAs. A B3 suporta VPN tanto via software quanto via hardware. Esse tipo de conexão pode ser usado no processo de certificação, embora a conectividade no ambiente de produção seja realizada via RCCF ou RCB.

<a id="p-6"></a>

> PDF: [6][pdf-6]

Criptografia de dados

A B3 não suporta criptografia FIX embutida. A segurança da conexão é fornecida por meio de camadas inferiores e de isolamento físico para links dedicados.

<a id="sec-9"></a>

### 3.2 Mecanismo de throttle

O mecanismo de Throttle controla o fluxo de mensagens em nível de sessão e foi implementado para regular o número de mensagens enviadas à B3, buscando otimização do desempenho do sistema. O parâmetro limitador é especificado em mensagens por segundo e diferentes ações poderão ser executadas caso ele seja excedido (enfileirar ou rejeitar as mensagens excedidas). Desta forma, dois parâmetros devem ser definidos:

- Quantidade máxima de mensagens –define o número máximo de mensagens que são processadas pelo gateway por segundo;

- Rejeição / não rejeição das mensagens excedidas – define se as mensagens excedidas devem ser rejeitadas ou permanecer na fila para serem tratadas no próximo período.

Se uma mensagem excede a taxa máxima estabelecida, ela pode ser rejeitada ou permanecer na fila. No caso de rejeição, será enviada a mensagem de erro "Rejeição de mensagem por regra de negócio" com BusinessRejectReason = "Limite do throttle excedido". Sistemas cliente podem associar a mensagem de rejeição à mensagem original verificando o conteúdo do campo 45 (RefSeqNum). Este campo irá conter o número de sequência (campo 34) da mensagem que foi rejeitada. Se o parâmetro estiver configurado como não rejeição, o mecanismo de throttle irá reter as mensagens excedidas até o término do segundo, neste caso, uma maior latência poderá ser observada na resposta.

Assumindo um cenário em que o limite é definido com 50 mensagens por segundo. O primeiro período começa quando o FIX Gateway recebe a primeira mensagem e se mais de

<a id="p-7"></a>

> PDF: [7][pdf-7]

50 mensagens forem enviadas antes do próximo segundo, elas serão rejeitadas ou enfileiradas. Obs: Referente a controle relacionado a quantidade de mensagens por minuto e/ou segundo que a B3 poderá receber do participante tratada a nível da aplicação, verificar documento: “Manual Técnico de Mensagem”.

<a id="sec-10"></a>

## Identificação de contraparte

<a id="sec-11"></a>

### 4.1 Diferenças entre as interfaces de mensageria

As interfaces de mensageria abaixo só permitem a troca de mensagens entre a B3 e participante, ou seja, a B3 sempre será o remetente ou o destinatário das mensagens:

- SMPISO – Clearing

- SMPISO – Simulador de Risco

- SMP – Depositária

- Mensageria Renda Fixa

Já as interfaces de mensageria abaixo permitem a troca de mensagens entre a B3 e participante e permitem a troca de mensagens entre os participantes que fazem parte dessa mensageria, ou seja, tanto a B3 quanto outro participante poderá ser remetente ou destinatário das mensagens:

- iMercado Mensageria

<a id="sec-12"></a>

### 4.2 Identificadores FIX “CompID”

As conexões FIX são estabelecidas com base nos campos “CompID”, que identificam, no nível de sessão, a contraparte na conexão. Esse identificador não transmite informações do participante (operador ou da corretora/gestor/administrador/custodiante) e é usado somente no nível de sessão FIX, conforme a seguinte especificação abaixo. Para:

- SMPISO – Clearing

- SMPISO – Simulador de Risco

- SMP – Depositária

<a id="p-8"></a>

> PDF: [8][pdf-8]

- Mensageria Renda Fixa

| PDF |  | CompID da origem | Por conta e ordem do CompID | CompID do destino | Enviar para CompID |
| --- | --- | --- | --- | --- | --- |
| [8][pdf-8] | A envia diretamente a B | A |  | B |  |
| [8][pdf-8] | B envia diretamente a A | B |  | A |  |

Para:

- iMercado Mensageria

| PDF |  | CompID da origem | Por conta e ordem do CompID | CompID do destino | Enviar para CompID |
| --- | --- | --- | --- | --- | --- |
| [8][pdf-8] | A envia diretamente a B | A |  | B |  |
| [8][pdf-8] | B envia diretamente a A | B |  | A |  |
| [8][pdf-8] | A envia para B por meio de Z | A |  | Z | B |
| [8][pdf-8] | Z envia para B por ordem de A | Z | A | B | B |
| [8][pdf-8] | B envia para A por meio de Z | B |  | Z | A |
| [8][pdf-8] | Z envia para A por ordem de B | Z | B | A | A |

<a id="sec-13"></a>

### 4.3 Atribuição do CompID FIX

Os identificadores CompID FIX são atribuídos pela B3 às contrapartes da conexão. O processo é diferenciado de acordo com a categoria da Instituição.

<a id="sec-14"></a>

## Certificação

Antes de conectar-se à B3, a contraparte deve submeter-se ao processo de certificação, segundo a atividade a ser desempenhada. Se desejar iniciar um processo de certificação na B3, inicialmente entre em contato pelo e-mail bvmfsolution@bvmf.com.br.

<a id="p-9"></a>

> PDF: [9][pdf-9]

<a id="sec-15"></a>

### 5.1 Certificação de configuração de rede

A configuração de rede é fornecida por meio de uma porta de comunicação FIX de certificação. O link físico usado para certificação deve ser diferente daquele usado em produção, já que se trata de aplicativo sob certificação. Portanto, o aplicativo de um cliente que funcionar por meio da RCCF ou de um link dedicado em ambiente de produção pode ser certificado mediante conexão de internet via VPN.

<a id="sec-16"></a>

## Tolerância a falhas

Ao conectar-se ao sistema de comunicação de post trading da B3, esta oferece a seus clientes dispositivos de tolerância a falhas, na forma de centros de dados distribuídos e serviços compartimentados.

<a id="sec-17"></a>

### 6.1 Centros de dados distribuídos

A B3 mantém dois centros de dados geograficamente distantes, proporcionando tolerância total no caso de ocorrências físicas. Esses centros de dados são chamados de CT1 e CT2. Se ocorrer um problema no CT1 que impeça a realização de operações, os aplicativos apropriados serão redirecionados para o CT2

<a id="sec-18"></a>

### 6.2 Serviços compartimentados

Todos os componentes do sistema de comunicação de post trading da B3 são alocados em clusters que, em caso de falha de hardware, são redirecionados para o dispositivo de backup. Esses componentes estão contidos em grupos com configuração ativo-passiva – o componente principal fica ativo enquanto o componente de backup fica ocioso. Em caso de falha, o componente de backup assume o controle. Os redirecionamentos de componentes da B3 devem ser transparentes para os clientes da conexão. Contudo, se a porta de comunicação FIX for redirecionada, o cliente da conexão sofrerá algum impacto. Nesse caso, as portas de comunicação FIX funcionam em um grupo de clusters no CT1 e em outro no CT2 (no total de quatro instâncias). Quando o principal falha, a porta de comunicação FIX de backup assume a conexão. Os números da seqüência FIX são partilhados entre as portas de comunicação FIX no mesmo grupo. Dessa forma, se ocorrer redirecionamento para duas portas de comunicação FIX no mesmo centro de dados, o cliente receberá da B3 uma mensagem de desconexão seguida imediatamente de uma mensagem de conexão. Como os números de seqüência são os mesmos da conexão anterior, sua ressincronização será mínima. Em caso de falha mais grave que requeira redirecionamento para o CT2, os números de seqüência de entrada e de saída esperados da B3 serão fixados em um.

<a id="p-10"></a>

> PDF: [10][pdf-10]

<a id="sec-19"></a>

## Diferenças SMP / SMP ISO

| PDF | Funcionalidade | SMP | SMP ISO |
| --- | --- | --- | --- |
| [10][pdf-10] | Tipo de mensagem FIX (MsgType) | UPRQ UPRP | n |
| [10][pdf-10] | ClOrdID | Identificador da mensagem inserida pelo participante. Formato: XXXXXXXXAAAAMMDDSSSS Total de 23 posições, onde: XXXXXXXX – Código da Instituição na BVMF; AAAAMMDD – data corrente; SSSSSSS - sequencial. | Identificador único da mensagem atribuído pelo participante. Este campo tem o mesmo valor da tag BizMsgIdr (BusinessMessageIdentifier), vide Manual Técnico de Mensagens. |
| [10][pdf-10] | Mensagem de Erro | GEN0004 | tsmt.016.001.03 – ErrorReportV03 |
| [10][pdf-10] | XMLContent | Catálogo TGP | Manual Técnico de Mensagens |
| [10][pdf-10] | Mensagem de Conectividade | Não disponível | tsmt.038.001.03 – StatusReportRequest tsmt.001.001.03 - Acknowledgement |

Para mais informações sobre o SMP (SMP - Depositária) que utiliza mensagens do Catálogo TGP ver documento: “SMP - Especificação técnica e Catálogo”.

<a id="sec-20"></a>

## Padrões de header e trailer

<a id="sec-21"></a>

### 8.1 Header padrão

Todas as mensagens, em ambas as direções, devem ser iniciadas com o header-padrão do FIX.

| PDF | Campo | Nome | Obrigatório | Formato | Observação |
| --- | --- | --- | --- | --- | --- |
| [10][pdf-10] | `8` | BeginString | S | String | Identifica o início de nova mensagem e a versão do protocolo: FIX.4.4 |
| [10][pdf-10] | `9` | BodyLength | S | Int | Tamanho da mensagem. Não criptografado, deve ser sempre o segundo campo da mensagem |
| [10][pdf-10] | `35` | MsgType | S | String | Tipo de mensagem. Não criptografado, deve ser sempre o terceiro campo da mensagem |
| [10][pdf-10] | `34` | MsgSeqNum | S | Int | Número de seqüência da mensagem |
| [10][pdf-10] | `43` | PossDupFlag | N | Boolean | Indica possível retransmissão da mensagem com o mesmo número de seqüência |
| [10][pdf-10]<a id="p-11"></a>–[11][pdf-11] | `49` | SenderCompID | S | String | CompID da origem: entre em contato com a B3 para atribuição apropriada de compID (seção 3.2) Este campo conterá o nome da sessão FIX que o participante está conectado (quando a mensagem for oriunda de um participante). |
| [11][pdf-11] | `56` | TargetCompID | S | String | CompID do destino: entre em contato com a B3 para atribuição apropriada de compID (seção 3.2) Este campo conterá o nome do Fix Gateway da B3 que o participante se conectará (quando a mensagem for oriunda de um participante). |
| [11][pdf-11] | `115` | OnBehalfOfCompID | N | String | Por conta e ordem do CompID: &#42; para mensagens enviadas pela B3 = CompID (nome da sessão FIX) do participante que solicitou o envio da mensagem (Observação: A B3 sempre irá preencher esse campo para as mensagens do catálogo do iMERCADO e RendaFixa); &#42; para mensagens recebidas pela B3 = CompID (nome da sessão FIX) do parceiro de negociação/operação do cliente (se houver). |
| [11][pdf-11] | `116` | OnBehalfOfSubID | N | String | Por conta e ordem do participante com o ID: &#42; para mensagens enviadas pela B3 = identificador do participante (código do participante) que solicitou o envio da mensagem (Observação: A B3 sempre irá preencher esse campo para as mensagens do catálogo do iMERCADO e RendaFixa); &#42; para mensagens recebidas pela B3 = identificador do parceiro (código do participante) de negociação/operação do cliente (se houver). |
| [11][pdf-11] | `128` | DeliverToCompID | N | String | Enviar para CompID&#42;: Esse campo é usado em mensagens que são geradas, pela contraparte, em resposta a uma mensagem. O valor deste campo, que é o nome da sessão FIX, é obtido na mensagem anterior observando o campo OnBehalfOfCompID. &#42;CompID (nome da sessão FIX) que a mensagem deverá ser entregue. |
| <a id="p-12"></a>[12][pdf-12] | `129` | DeliverToSubID | N / S (Obrigatório somente para a mensageria iMERCADO e RendaFixa) | String | Entregar para o participante com o ID; &#42; para mensagens enviadas pela B3 = identificador (código do participante) de destino da mensagem; &#42; para mensagens recebidas pela B3 = identificador (código do participante) que a mensagem deverá ser entregue ou quando o destinatário for a B3 esse campo deverá conter a palavra “B3” (sem aspas). (Obs: Para mensagens do catálogo RendaFixa direcionadas a B3, esse campo sempre deve ser preenchido com a palavra B3) |
| [12][pdf-12] | `52` | SendingTime | S | UTCTimestamp | Expresso em UTC (Tempo Universal Coordenado). |
| [12][pdf-12] | `97` | PossResend | N | Boolean |  |

<a id="p-13"></a>

> PDF: [13][pdf-13]

<a id="sec-22"></a>

### 8.2 Trailer padrão

Todas as mensagens, em ambas as direções, devem terminar com o trailer-padrão do FIX.

| PDF | Campo | Nome | Obrigatório | Formato | Observação |
| --- | --- | --- | --- | --- | --- |
| [13][pdf-13] | `10` | CheckSum | S | Int | Soma de verificação. Não criptografada, é o último campo da mensagem |

<a id="sec-23"></a>

## Resumo de mensagens

<a id="sec-24"></a>

### 9.1 Resumo de mensagens de sessão

A tabela a seguir resume as mensagens de sessão suportadas pela B3:

| PDF | Mensagem | Tipo de mensagem FIX | Enviada pela B3 | Recebida pela B3 |
| --- | --- | --- | --- | --- |
| [13][pdf-13] | `Conexão (Logon)` | A | X | X |
| [13][pdf-13] | `Sinalizador (Heartbeat)` | 0 | X | X |
| [13][pdf-13] | `Solicitação de teste (Test Request)` | 1 | X | X |
| [13][pdf-13] | `Solicitação de reenvio (Resend Request)` | 2 | X | X |
| [13][pdf-13] | `Rejeição (Reject)` | 3 | X | X |
| [13][pdf-13] | `Reinicialização de seqüência (Sequence Reset)` | 4 | X | X |
| [13][pdf-13] | `Desconexão (Logout)` | 5 | X | X |

<a id="sec-25"></a>

### 9.2 Resumo de mensagens de aplicação

A tabela a seguir resume a mensagem de aplicação suportadas pela B3 para mensagens padrão ISO:

| PDF | Mensagem | Tipo de mensagem FIX | Enviada pela B3 | Recebida pela B3 |
| --- | --- | --- | --- | --- |
| [13][pdf-13] | `XML_MESSAGE` | n | X | X |

Somente para:

- SMPISO – Clearing

- SMPISO – Simulador de Risco

- Mensageria Renda Fixa

- iMercado Mensageria Para “SMP – Depositária” ver documento: “SMP - Especificação técnica e Catálogo”.

<a id="p-14"></a>

> PDF: [14][pdf-14]

Quaisquer mensagens não-suportadas que sejam recebidas pela B3 serão rejeitadas com uma mensagem de rejeição de mensagem por regra de negócio, com o campo BusinessRejectReason (motivo da rejeição de mensagem por regra de negócio) (380) = 3 (MsgType, ou tipo de mensagem, não-suportado).

<a id="sec-26"></a>

## Mensagens de sessão

Esta seção detalha as mensagens de gerenciamento de sessão usadas pela B3.

<a id="sec-27"></a>

### 10.1 Conexão (tipo de mensagem = A)

A mensagem de conexão FIX (A) autentica um usuário ao estabelecer conexão via sistema remoto. A mensagem de conexão FIX (A) deve ser obrigatoriamente a primeira enviada pela aplicação solicitando o início de uma sessão FIX.

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>98</td><td>EncryptedMethod</td><td>S</td><td>Int</td><td>Método de encriptação. Deve ser sempre 0</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>108</td><td>HeartBtInt</td><td>S</td><td>Int</td><td>Intervalo recomendado para o sinalizador: 30 segundos</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>141</td><td>ResetSeqNumFlag</td><td>N</td><td>Boolean</td><td>Reiniciar números de seqüência da mensagem</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>789</td><td>NextExpectedMsgSeqNum</td><td>N</td><td>Int</td><td>Próximo número esperado para a seqüência da mensagem a ser recebida</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>464</td><td>TestMessageIndicator</td><td>N</td><td>Boolean</td><td>Indicador de conexão de teste ou de produção</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>95</td><td>RawDataLength</td><td>N</td><td>Length</td><td>Tamanho dos dados brutos (bytes). Obrigatório quando o RawData for preenchido.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>96</td><td>RawData</td><td>N</td><td>Data</td><td>Dados brutos. Obrigatório quando a mensagem contém dados de autenticação (senha).</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td>553</td><td>UserName</td><td>N</td><td>String</td><td>Usuário de serviço do CAU. Obrigatório quando for mensagem de conexão.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=14">14</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

IMPORTANTE: A B3 fortemente recomenda a seus clientes que não reinicializem o número de seqüência no processo de logon (tag 141=Y). No caso de uma <a id="p-15"></a>desconexão, se o cliente reinicializar seu número de seqüência, provavelmente haverá perda de mensagens enviadas por aquela sessão enquanto esta estava desconectada.

> PDF: [14][pdf-14]–[15][pdf-15]

<a id="sec-28"></a>

### 10.2 Sinalizador (tipo de mensagem = 0)

O sinalizador (0) monitora o status do link de comunicação e identifica quando a última seqüência de mensagens deixou de ser recebida.

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=15">15</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=15">15</a></td><td>112</td><td>TestReqID</td><td>N</td><td>String</td><td>Identificador necessário para teste. Obrigatório quando o sinalizador resulta de mensagem de solicitação de teste</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=15">15</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="sec-29"></a>

### 10.3 Solicitação de teste (tipo de mensagem = 1)

A mensagem de solicitação de teste FIX (1) solicita um sinalizador da contraparte, verificando os números da seqüência ou o status da linha de comunicação. A aplicação oposta responde à solicitação de teste com uma mensagem de sinalizador (tipo de mensagem = 0), refletindo o campo TestReqID (112) contido na solicitação.

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=15">15</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=15">15</a></td><td>112</td><td>TestReqID</td><td>S</td><td>String</td><td>Identificador necessário para teste. Campo incluído na mensagem de solicitação de teste a ser devolvido no sinalizador resultante.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=15">15</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="sec-30"></a>

### 10.4 Solicitação de reenvio (tipo de mensagem = 2)

A solicitação de reenvio é encaminhada pelo destino para iniciar a retransmissão. Essa função é utilizada em três casos: caso seja detectada diferença na seqüência de números, caso o destino tenha perdido uma mensagem ou como parte do processo de iniciação.

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a id="p-16"></a><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td>7</td><td>BeginSeqNo</td><td>S</td><td>Int</td><td>Número de seqüência da primeira mensagem disponível para reenvio</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td>16</td><td>EndSeqNo</td><td>S</td><td>Int</td><td>Número de seqüência da última mensagem disponível para reenvio. Se a solicitação for para uma única mensagem: BeginSeqNo = EndSeqNo. Se a solicitação for para todas as mensagens subseqüentes a uma mensagem específica: EndSeqNo = 0 (representando o infinito).</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="sec-31"></a>

### 10.5 Rejeição (tipo de mensagem = 3)

A mensagem FIX de rejeição (3) é obrigatoriamente emitida quando uma mensagem recebida não pode ser processada adequadamente devido à violação de uma regra da sessão.

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td>45</td><td>RefSeqNum</td><td>S</td><td>Int</td><td>Número de seqüência da mensagem de referência rejeitada</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td>371</td><td>RefTagID</td><td>N</td><td>Int</td><td>Número do campo FIX de referência</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=16">16</a></td><td>372</td><td>RefMsgType</td><td>N</td><td>String</td><td>Tipo de mensagem FIX de referência</td></tr>
<tr><td><a id="p-17"></a><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=17">17</a></td><td>373</td><td>SessionRejectReason</td><td>S</td><td>Int</td><td>Código para identificar o motivo da mensagem de rejeição no nível de sessão. Valores aceitos: 0 = número de campo inválido 1 = falta campo obrigatório 2 = campo não-definido para esse tipo de mensagem 3 = campo não-definido 4 = campo especificado sem valor 5 = valor incorreto (fora da faixa) para campo 6 = formato incorreto de dados para valor 9 = problemas com CompID 10 = problema de precisão no horário de envio 11 = tipo de mensagem inválido 13 = campo aparece mais de uma vez 14 = campo especificado fora da ordem necessária 15 = campos de grupo de repetição fora de ordem 16 = contagem incorreta do número de registros (NumInGroup) para grupo de repetição 17 = valor de dados não-numéricos inclui delimitador de campo (delimitador SOH) 99 = outros</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=17">17</a></td><td>58</td><td>Text</td><td>N</td><td>String</td><td>Sempre que possível, mensagem para explicar o motivo da rejeição</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=17">17</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="sec-32"></a>

### 10.6 Reinicialização de sequencia (tipo de mensagem = 4)

A mensagem de reiniciação de sequencia (4) possui duas modalidades: preenchimento de intervalo (Gap Fill Mode) e reinicialização (Reset). A modalidade de preenchimento de intervalo é utilizada em resposta a uma solicitação de reenvio FIX (2), quando uma ou mais mensagens tiverem de ser ignoradas. A modalidade de reinicialização envolve a especificação de número de seqüência arbitrariamente maior, a ser esperado pelo destino da mensagem de reinicialização de sequencia FIX (4), sendo utilizada para restabelecer uma sessão FIX após falha irrecuperável de aplicação.

<a id="p-18"></a>

> PDF: [18][pdf-18]

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td>123</td><td>GapFillFlag</td><td>N</td><td>Boolean</td><td>Indica que a mensagem de reinicialização de sequencia substitui mensagens administrativas ou de aplicação que não serão reenviadas. Valores aceitos: Y = mensagem de preenchimento de intervalo, MsgSeqNum válido N = reinicialização de sequencia, ignore MsgSeqNum</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td>36</td><td>NewSeqNo</td><td>S</td><td>Int</td><td>Novo número de sequencia</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="sec-33"></a>

### 10.7 Desconexão (tipo de mensagem = 5)

A mensagem de desconexão FIX (5) inicia ou confirma o encerramento de uma sessão FIX. Desconexões sem troca de mensagens de desconexão devem ser interpretadas como condição anormal.

<table>
<tr><th>PDF</th><th>Campo</th><th>Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td colspan="5">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td>58</td><td>Text</td><td>N</td><td>String</td><td>Explica o motivo da desconexão (se houver)</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=18">18</a></td><td colspan="5">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="p-19"></a>

> PDF: [19][pdf-19]

<a id="sec-34"></a>

## Mensageria

<a id="sec-35"></a>

### 11.1 Horários de sessões e reinicialização e sequência

As sessões FIX estarão disponíveis:

- De segunda a sexta das 05:00 às 23:59hrs e da 00:00 à 01:00 (horário local, em formato 24h)

- De sábado da 00:00 à 01:00 (horário local, em formato 24h).

A reinicialização do número de sequência FIX das sessões deverá ocorrer todos os dias às 05:55am UTC, no qual o número de sequência para entrada e saída (NextInboundSeq e NextOutboundSeq), de mensagens FIX, deverá ser definido para o valor 1.

ATENÇÃO: Caso o número de sequência não seja reiniciado no horário citado acima, poderá haver retransmissão de mensagens.

<a id="sec-36"></a>

### 11.2 Mensagens de Aplicação (tipo de mensagem = n)

Mensagens para troca de dados entre as aplicações, FIX 35=n.

<a id="sec-37"></a>

### 11.3 Mensagem de Requisição

Utilizada para uma instituição realizar uma requisição de processamento para a B3

<table>
<tr><th>PDF</th><th>Campo</th><th colspan="2">Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=19">19</a></td><td colspan="6">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=19">19</a></td><td>11</td><td colspan="2">ClOrdID</td><td>S</td><td>String</td><td>Identificador único da mensagem atribuído pelo participante. Este campo tem o mesmo valor da tag BizMsgIdr (BusinessMessageIdentifier), vide Manual Técnico de Mensagens.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=19">19</a></td><td>60</td><td colspan="2">TransactTime</td><td>S</td><td>UTCTimestamp</td><td>Horário de geração da mensagem, expresso em UTC</td></tr>
<tr><td><a id="p-20"></a><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>453</td><td>NoPartyIDs</td><td></td><td>S</td><td>NumInGroup</td><td>Grupo de repetição a seguir deve sempre conter combinações únicas dos campos PartyID, PartyIDSource e PartyRole. Valor aceito: 1</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>447</td><td>&gt;&gt;</td><td>PartyIDSource</td><td>S</td><td>Char</td><td>Identifica a classe ou a fonte do valor de PartyID (448). Valor aceito: D = código proprietário/individual</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>448</td><td>&gt;&gt;</td><td>PartyID</td><td>S</td><td>String</td><td>Identificador do participante (número do participante)</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>452</td><td>&gt;&gt;</td><td>PartyRole</td><td>S</td><td>Int</td><td>Identifica o tipo ou a função do PartyID (448) especificado. Ex: 7 = corretora</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>20002</td><td>XMLContentLen</td><td></td><td>S</td><td>Int</td><td>Tamanho da mensagem XML contida no campo XmlContent</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>20001</td><td>XMLContent</td><td></td><td>S</td><td>String</td><td>Mensagem XML do catálogo ISO 20022 para o sistema de destino. A mensagem XML deverá usar a codificação (encoding) UTF-8.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>9225</td><td>MessageID</td><td></td><td>S</td><td>String</td><td>Identificação da mensagem para o sistema de destino. Exemplo: bvmf.001.01</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>30003</td><td>CorrelationClOrdID</td><td></td><td>N</td><td>String</td><td>&#42;Campo disponível somente para iMERCADO e Mensageria RendaFixa&#42; Identificação (ClOrdID) da mensagem correlacionada. Obs: Este campo deverá ter o mesmo formato que o campo ClOrdID(11). Esse campo é usado em mensagens que são geradas, pela contraparte, em resposta a uma mensagem. O valor deste campo é obtido na mensagem anterior observando o campo ClOrdID.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=20">20</a></td><td>[Trailer-padrão da mensagem]</td><td></td><td></td><td></td><td></td><td></td></tr>
</table>

<a id="p-21"></a>

> PDF: [21][pdf-21]

<a id="sec-38"></a>

### 11.4 Mensagem de Resposta

Utilizada para a B3 enviar uma mensagem de notificação para o participante

<table>
<tr><th>PDF</th><th>Campo</th><th colspan="2">Nome</th><th>Obrigatório</th><th>Formato</th><th>Observação</th></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td colspan="6">[Header-padrão da mensagem]</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>11</td><td colspan="2">ClOrdID</td><td>S</td><td>String</td><td>Identificador único da mensagem atribuído pela B3. Este campo tem o mesmo valor da tag BizMsgIdr (BusinessMessageIdentifier), vide Manual Técnico de Mensagens.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>60</td><td colspan="2">TransactTime</td><td>S</td><td>UTCTimestamp</td><td>Horário de geração da mensagem, expresso em UTC</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>453</td><td colspan="2">NoPartyIDs</td><td>S</td><td>NumInGroup</td><td>Grupo de repetição a seguir deve sempre conter combinações únicas dos campos PartyID, PartyIDSource e PartyRole. Valor aceito: 1</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>447</td><td>&gt;&gt;</td><td>PartyIDSource</td><td>S</td><td>Char</td><td>Identifica a classe ou a fonte do valor de PartyID (448). Valor aceito: D = código proprietário/individual</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>448</td><td>&gt;&gt;</td><td>PartyID</td><td>S</td><td>String</td><td>Identificador do participante (código do participante)</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>452</td><td>&gt;&gt;</td><td>PartyRole</td><td>S</td><td>Int</td><td>Identifica o tipo ou a função do PartyID (448) especificado. Ex: 7 = corretora</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>20002</td><td colspan="2">XMLContentLen</td><td>S</td><td>Int</td><td>Tamanho da mensagem XML contida no campo XmlContent</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>20001</td><td colspan="2">XMLContent</td><td>S</td><td>String</td><td>Mensagem XML do catálogo ISO para o sistema de destino. A mensagem XML deverá usar a codificação (encoding) UTF-8.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a></td><td>9225</td><td colspan="2">MessageID</td><td>S</td><td>String</td><td>Identificação da mensagem para o sistema de destino. Exemplo: bvmf.002.01</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=21">21</a><a id="p-22"></a>–<a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=22">22</a></td><td>30003</td><td colspan="2">CorrelationClOrdID</td><td>N</td><td>String</td><td>&#42;Campo disponível somente para iMERCADO e Mensageria RendaFixa&#42; Identificação (ClOrdID) da mensagem correlacionada. Obs: Este campo deverá ter o mesmo formato que o campo ClOrdID(11). Esse campo é usado em mensagens que são geradas, pela contraparte, em resposta a uma mensagem. O valor deste campo é obtido na mensagem anterior observando o campo ClOrdID.</td></tr>
<tr><td><a href="../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3%20-%20Especificacao%20Tecnica.pdf#page=22">22</a></td><td colspan="6">[Trailer-padrão da mensagem]</td></tr>
</table>

<a id="sec-39"></a>

### 11.5 Mensagens de Resposta e de Notificação

A mensagem de resposta será disponibilizada na mesma sessão FIX por onde a mensagem de requisição foi enviada. Já as mensagens de notificação, enviadas pela B3, serão disponibilizadas na sessão FIX primária da instituição. A sessão FIX primária da instituição é a sessão com final 0 em seu nome.

<a id="sec-40"></a>

### 11.6 Mensagens de Erro e Conectividade

A mensagem de erro (tsmt.016.001.03 – ErrorReportV03) será disponibilizada na mesma sessão FIX por onde a mensagem original com erro foi enviada. A resposta da mensagem de conectividade (tsmt.001.001.03 – Acknowledgement) será disponibilizada na mesma sessão FIX por onde a mensagem de solicitação do teste de conectividade (tsmt.038.001.03 – StatusReportRequest) foi enviada.

<a id="sec-41"></a>

### 11.7 Procuradora

Na comunicação de mensagens de post trading pelo protocolo FIX não será permitido o uso de procuradora. No lugar deste recurso deverá ser utilizada uma ou mais sessões FIX para cada instituição. Desta forma, cada instituição terá suas sessões FIX e poderá trafegar somente suas mensagens nestas sessões.

<a id="p-23"></a>

> PDF: [23][pdf-23]

<a id="sec-42"></a>

### 11.8 Envelope ISO 20022

Todas as mensagens trafegadas através do protocolo FIX (XMLContent) devem estar “envelopadas” dentro da tag PayloadBVMF. A mensagem trafegada será:

```xml
<PayloadBVMF>
<AppHdr>
↕
</AppHdr>
<Document>
↕
</Document>
</PayloadBVMF>
```

<a id="sec-43"></a>

## Contatos

Dúvidas, críticas e sugestões devem ser encaminhadas à SSP – Suporte à Pós- Negociação, através dos contatos +55 (11) 2565.5000, opção 3 ou ssp@bvmf.com.br.

<a id="sec-44"></a>

## Histórico de alterações do documento

| PDF | Data | Versão | Descrição | Autor |
| --- | --- | --- | --- | --- |
| [23][pdf-23] | 22/08/12 | 1.0 | Criação do documento | MK |
| [23][pdf-23] | 27/08/12 | 1.1 | Revisão do documento | MK |
| [23][pdf-23] | 28/02/13 | 1.2 | Alteração no formato do campo ClOrdID | MK |
| [23][pdf-23] | 29/11/13 | 1.3 | Informações complementares do campo ClOrdID | MK |
| [23][pdf-23] | 18/10/16 | 1.4 | Troca do usuário CAS para CAU. Correção dos contatos. | MK |
| [23][pdf-23] | 21/11/16 | 1.5 | Removido o campo 20003 (ResponseID) da mensagem FIX de resposta. Ajuste no texto de observação no item 9.1 Conexão. Modificação do item: 10.1 Horários de sessões. Alterado o item 10.2.3. Mensagens de Resposta e de Notificação. Inclusão da mensagem de conectividade. | RB |
| [23][pdf-23] | 19/06/17 | 1.6 | Alterada página 13 item 10.1 - horário de reset de sessão. Anterior: 05:50am UTC Novo : 05:55am UTC | LFC |
| [23][pdf-23] | 05/10/2020 | 2.0 | Unificação da especificação técnica FIX entre as mensagerias ISO. | RB |

[pdf-1]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=5>
[pdf-6]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=6>
[pdf-7]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=7>
[pdf-8]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=8>
[pdf-9]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=9>
[pdf-10]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=10>
[pdf-11]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=11>
[pdf-12]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=12>
[pdf-13]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=13>
[pdf-14]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=14>
[pdf-15]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=15>
[pdf-16]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=16>
[pdf-17]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=17>
[pdf-18]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=18>
[pdf-19]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=19>
[pdf-20]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=20>
[pdf-21]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=21>
[pdf-22]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=22>
[pdf-23]: <../../../fontes-oficiais/imercado/fix/MensageriaPosNegociacaoB3 - Especificacao Tecnica.pdf#page=23>
