# Manual tecnico

> **Fonte**: `Manual tecnico.pdf`
> **Convertido em**: 2026-06-29 20:21
> **Páginas**: 44

---

## Página 1

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
1 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
 
 
 
MANUAL TÉCNICO DE 
MENSAGEM

---

## Página 2

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
2 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Histórico de Versões  
Data  Versão  Descrição  Responsável  
30/05/2014  2.0   Alteração do texto da sessão 2.5. Limite de Tamanho de Mensagem.    
29/05/2015  2.1  Inclusão das mensagens de Conectividade nos itens 2.3 (Cenários) e 4 (Definições)    
15/07/2015 2.2 1. Inclusão dos arquivos de Conectividade nos itens 2.3 (Cenários)  
2. Inclusão das definições de arquivos hash (item 5)   
31/07/2015 2.3 1. O item 2.3 (Cenários) passou para 2.5.  
2. Alteração do limite de mensagem (item 2.4).   
15/09/2015 2.4 1. Inclusão das informações sobre particionamento de mensagens (item 2.4).  
2. Revisão sobre o hash  
3. Informações sobre Distribuição de mensagens nas sessões FIX   
29/09/2015 2.5 1. Revisão sobre o hash . 
2. Transferência das definições das Mensagens Técnicas  para o Catálogo de Mensagens 
Técnicas   
23/10/2015 2.6 1. Inclusão do arquivo BVBG.999.01 no Cenário  de Envio de Arquivo pelo Participante 
(2.5.3)  
30/11/2015 2.7 1. Alteração da descrição do campo BusinessMessageIdentifier retirando a necessidade de 
ser incremental por sessão.  
  
15/02/2016 2.8 1. Alteração da descrição do campo BusinessMessageIdentifier incluindo a unicidade por 
 
2. Alteração no BusinessGroupIdentifier referente a especificação do CreationDate. 
3. Alteração para deixar mais claro o Cenário de erro de Envio de Arquivo pelo Participante 
(2.5.3). 
4. Alteração na descrição do item referente a Padrão de nome de arquivo (2.3)  
5. Alteração na descrição do item referente a Forma de Preenchimento da identificação do 
Participante (3.1)  
15/04/2016 2.9 1. Inclusão de Cenário 6  troca de mensagens entre participantes no item 2.2.1.1 
2. Alteração do Exemplo do Fluxo de Conciliação com o uso de Hash  item 5.3  
18/07/2016 2.10 1. Inclusão do item 2.6  Tratamento para Tráfego de Arquivo   
31/03/2020 2.11 Inclusão da sessão  FIX Depositária  
1. Inclusão do item 2.5.6 - Cenário de Controle de Volume de Recepção  de Mensagem 
(Throttle)  
29/09/2020 2.12 1. 
do header de mensagem e composição  do dado do BusinessMessageIdentifier 
(BMI)  
05/10/2020 2.13 1. Inclusão do item 2.5.7 - Cenário de Solicitação para Sistema Fechado .

---

## Página 3

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
3 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION SUMÁRIO  
1. CATÁLOGO DE MENSAGEM  ..................................................................................................................... 5  
1.1. INTRODUÇÃO  ................................................................................................................................................. 5  
1.1.1. Propósito e escopo do Catálogo de Mensagem  .............................................................. 5 
1.1.2. E strutura do Catálogo de Mensagem  .............................................................................. 5 
1.1.3. Estrutura das descrições de mensagens  ......................................................................... 5 
1.1.3.1. Escopo da mensagem .............................................................................................. 5 
1.1.3.2. Uso da Mensagem ................................................................................................... 5 
1.1.3.3. Regras de Negócios  ................................................................................................. 5 
1.1.3.4. Estrutura da Mensagem .......................................................................................... 5 
2. INFORMAÇÕES GERAIS  ............................................................................................................................ 5  
2.1. VALIDAÇÃO DA MENSAGEM  .............................................................................................................................. 5  
2.1.1. Estrutura das mensagens ISO 20022 ............................................................................... 5 
2.1.2. Schema de Customização B3  ........................................................................................... 7 
2.1.3. Supplementary Data ........................................................................................................ 8 
2.1.4. Formato de campos ....................................................................................................... 10 
2.1.5. Versionamento .............................................................................................................. 11 
2.1.5.1.1. Versionamento de Catálogo  .................................................................................. 11 
2.1.5.1.2. Versionamento de Schema XSD ............................................................................ 11 
2.1.5.1.3. Versionamento do ExternalCodeList ..................................................................... 12 
2.1.6. Grupos de caracteres XML ............................................................................................ 13 
2.1.7. Validação do Schema ..................................................................................................... 13 
2.1.8. Validação de Erro Técnico  ............................................................................................. 14 
2.1.9. Validação de Negócio  .................................................................................................... 14 
2.2. INFRAESTRUTURA DE COMUNICAÇÃO ................................................................................................................ 15  
2.2.1. Cabeçalho da Mensagem  .............................................................................................. 15 
2.2.1.1. Preenchimentos dos campos do Cabeçalho da Mensagem  .................................. 17 
2.2.2. Cabeçalho do Arquivo  ................................................................................................... 25 
2.2.2.1. Preenchimentos dos campos do Cabeçalho do Arquivo  ....................................... 26 
2.3. PADRÃO DE NOME DE ARQUIVO ...................................................................................................................... 31  
2.4. LIMITE DE TAMANHO DE MENSAGEM ............................................................................................................... 31  
2.4.1. Estrutura de Particionamento ....................................................................................... 31 
2.4.2. Exemplo de mensagem sem particionamento .............................................................. 33

---

## Página 4

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
4 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION 2.4.3. Exemplo de mensagem com particionamento ............................................................. 33 
2.5. CENÁRIO DE MENSAGENS E ARQUIVOS ............................................................................................................. 35  
2.5.1. Cenário de Mensagem de Erro Técnico ......................................................................... 35 
2.5.2. Cenário de Solicitação de Arquivos  ............................................................................... 35 
2.5.3. Cenário d e Envio de Arquivo pelo Participante ............................................................. 36 
2.5.4. Cenário de Teste de Conectividade por Mensagem  ..................................................... 37 
2.5.5. Cenário de Teste de Conectividade por Arquivo  ........................................................... 38 
2.5.6. Cenário de Controle de Volume de Recepção de Mensagem (Throttle)  ...................... 39 
2.5.7. Cenário de Controle de Volume de Recepção de Mensagem (Throttle)  sistema 
fechado 39 
2.6. TRATAMENTO PARA TRÁFEGO DE ARQUIVOS ...................................................................................................... 40  
3. FORMA DE IDENTIFICAÇÃO DO PARTICIPANTE  ...................................................................................... 40  
3.1. FORMA DE PREENCHIMENTO DA IDENTIFICAÇÃO DO PARTICIPANTE  ........................................................................ 40  
4. DEFINIÇÃO DE MENSAGENS TÉCNICAS  ................................................................................................... 41  
5. ARQUIVOS DE CONCILIAÇÃO COM USO HASH  ....................................................................................... 41  
5.1. CONCEITO ................................................................................................................................................... 41  
5.2. REGRAS PARA O CÁLCULO DO HASH .................................................................................................................. 41  
5.3. EXEMPLO DO FLUXO DE CONCILIAÇÃO COM O USO DE HASH ................................................................................. 42  
5.4. EXEMPLO DO CÁLCULO DO HASH PARA UM FLUXO DE NEGÓCIO ............................................................................. 42  
6. DISTRIBUIÇÃO DE MENSAGENS NAS SESSÕES FIX DO SMPISO  ............................................................... 43

---

## Página 5

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
5 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION 1. Catálogo de Mensagem  
1.1. Introdução  
1.1.1. Propósito e escopo do Catálogo de Mensagem  
O Catálogo de Mensagem  descreve de forma detalhada todo o conjunto de mensagens baseadas na ISO, 
customizadas para atender às necessidades da B3 disponíveis aos  participantes. O objetivo do Manual Técnico  é 
habilitar o leitor a encontrar as informações necessárias , relacionadas à mensageria , para estabelecer o 
funcionamento dos sistemas dos participantes que se comunicam com os sistemas da B3. 
1.1.2. Estrutura do Catálogo de Mensagem  
O início do Catálogo de Mensagens é dividido em algumas seções. São elas:  
 Escopo:  Fornece o escopo geral do documento.  
 Lista de Mensagens:  Contém a lista das mensagens baseadas na ISO necessárias para suportar os 
processos entre a B3 e os participantes. Essa seção contempla  informações do emissor e rece ptor da 
mensagem , além da ação da mensagem.  
 Fluxo da Mensagem:  Descreve o uso da mensagem em uma forma de sequenciamento de cenários. 
Esta seção é dividida em cenário de sucesso e cenário de erro. Nestes cenários é possível identificar qual 
a mensagem de resposta correspondente à mensagem que iniciou o fluxo.  
1.1.3. Estrutura das descrições de mensagens  
1.1.3.1. Escopo da mensagem 
Esta seção provê informações gerais sobre o escopo da mensagem dentro do contexto da B3. Além de ilustrar o 
propósito da mesma, a B3 também informa sobre o emissor/receptor da mensagem. 
1.1.3.2. Uso da Mensagem 
Esta seção contém informações complementares da mensagem, que pode ser (se existir), que tipo de resposta 
quem envia a mensagem deve receber. 
1.1.3.3. Regras de Negócios   
Esta seção descreve as regras de negócio associadas à mensagem . 
1.1.3.4. Estrutura da Mensagem 
O leitor pode encontrar orientações sobre se o bloco e/ou o item é opcional ou obrigatório, que tipo de informação 
ele contém, além do nome da tag utilizada no arquivo XML.  Esses arquivos de schema foram customizados para 
as necessidades da utilização específica das mensagens na B 3 e, portanto , podem conter anotações explicativas 
e definições, esclarecendo essas especificidades possíveis.  
2. Informações Gerais  
2.1. Validação da mensagem  
2.1.1. Estrutura das mensagens ISO 20022 
Os arquivos de schema XML em conformidade com a estrutura obrigatória  prevista pela ISO 20022 deverão seguir 
as seguintes regras: 
 Cada arquivo de schema requer uma declaração XML. Esta declaração fornece informações sobre a 
versão do XML usada e o conjunto de caracteres aplicáve is na mensagem;  
 Declarações XML não possuem um a tag final, pois não fazem parte documento XML em si e, portanto, 
não constituem um elemento XML.  
Abaixo d a declaração XML, todos os arquivos d e schema possuem um elemento raiz. Este elemento raiz fornece 
o nome do arquivo de schema , incluindo informaçõe s sobre a variação  e versão do arquivo de schema. Uma

---

## Página 6

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
6 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION "variação" é uma versão restrita de uma mensagem global , que atenda às necessidades de uma determinada 
comunidade, permanecendo em estrita conformidade com a mensagem original ISO 20022. Por exemplo, os itens 
opcionais podem ser removidos ou trans formados em obrigatórios, as escolhas  (choices) podem ser removidas 
para manter nenhuma ou menos opções, as listas de código interno pode m ser reduzidas para o subconjunto de 
códigos que serão efetivamente utilizados, o tamanho dos campos de texto pode ser reduzido, etc. A "versão" 
refere-se à evolução das necessidades das mensagens e à correção de possíveis problemas e erros de uma 
mensagem. Após a publicação de uma nova versão de mensagem , a forma de utilizar esta mensagem muda para 
a nova maneira. Cada variante possui uma versão atual, que geralmente é a mais recente.   
Exemplo:  Dentro da mensagem Error Report tsmt.016.001.03  o número 001 reflete a variação da mensagem em 
uso, enquanto o número 0 3 reflete a versão atual da variação da mensagem utilizada.  
O conteúdo do arquivo de schema é, portanto, um subelemento do elemento raiz. Semelhante a todos os outros 
elementos dentro do arquivo de schema, o elemento raiz também tem uma tag de fim no final do arquivo de 
schema. 
O exemplo a seguir ilustra uma estrutura de mensagem ISO 20022. 
<?xml version="1.0" encoding="UTF-8"?> 
<p:Document xmlns:p="urn:bvmf.001.01 AccountOpeningInstructionV02.xsd" xmlns:xsi="http://www.w3.org/2001/XMLSchema-
instance" xsi:schemaLocation="urn:bvmf.001.01 AccountOpeningInstructionV02.xsd bvmf.001.01.xsd "> 
  <AcctOpngInstrV02> 
     <InstrDtls> 
        <OpngTp> NEWA</OpngTp> 
     </InstrDtls> 
     <InvstmtAcct> 
        <XtndedOwnrshTp> X</XtndedOwnrshTp> 
        <AcctSvcr> 
           <PrtryId> 
              <Id> Id</Id> 
           </PrtryId> 
        </AcctSvcr> 
        <Id> 
           <Prtry> 
              <Id> Id</Id> 
           </p:Prtry> 
        </Id> 
     </InvstmtAcct> 
  </AcctOpngInstrV02> 
</Document>  
 
Quando uma mensagem ISO 20022 é enviada, o documento XML faz referência a um arquivo de definição de 
mensagens. Este arquivo contém o schema que valida à  estrutura da mensagem (dentro dele existem as regras e 
definições a serem utilizadas).  
 message components choice components message 
elements  
Message Components  são itens usados para a criação de uma  mensagem, e contém um conjunto de Message 
Elements . Na ISO 20022 estes Message Components  são geralmente ligados a um componente de negócio 
particular. Uma visão abrangente d os componentes padronizados de mensagens ISO 20022 está disponível no 
Dicionário de Dados da ISO 20022. 
Message Elements  compõem os Message Components  e são identificados exclusivamente em cada Message 
Component . Na ISO 20022 estes elementos da mensagem são geralmente relacionados a um elemento de negócio 
particular. Message Elements  são compostos de tipos de dados simples e complexos. Todos os Message Elements  
possuem estes tipos de dados para especificar o form ato dos valores possíveis. Tipos de dados simples servem 
para definir o formato do preenchimento do campo. O tipo simples abaixo demonstra como o código da moeda 
deve ser preenchido: 
 
  
  <xs:pattern value=[A-  
 </xs:restriction> 
</xs:simpleType>

---

## Página 7

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
7 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
Os tipos de dados Complexos  Choice Sequence
Choice
opção de como obter a identificação de um Participante de Negociação  Pleno: 
 
 <xs:sequence> 
  <xs:choice> 
    
    
  </xs:choice> 
 </xs:sequence> 
</xs:complexType> 
 
Os grupos de tipos dados ISO 20022 estão padronizados através de representação de classes. Estas classes 
fornecem um c onjunto de dados possíveis que podem ser inseridos no Message Element . 
Por exemplo, o message element  "Bank Identifier " pode ser atribuído à classe " BICIdentifier " ou message element  
"Text", pode ser atribuído à representação de classe "Max35Text".  
Choice components  permitem ao usuário a escolha entre várias possibilidades. O usuário pode escolher apenas 
uma opção possível na instância.  
Message Item
item pode ser ta Message Element Message Items
ocorrem como tags XML dentro da definição da mensagem podem aparecer em qualquer nível de alinhamento. 
Um bloco de construção da mensagem é um Message Item  específico para a mensagem em questão (ou seja, o 
usuário não pode encontrá -lo no Dicionário de Dados ISO 20022). Dentro do esquema correspondente da 
mensagem, o bloco de construção deve ser definido no primeiro nível da mensagem. Isto não é para ser confundido 
com agrupamentos reutilizáveis de um ou mais elementos de mensagem, conhecidos como Message Components  
(ou seja, os quais o usuário pode encontrar no dicionário de dados ISO 20022).  
2.1.2. Schema de Cus tomização B3  
Baseado no schema ISO20022, o schema B3 foi desenhado para atender às necessidades locais de negócio. A 
personalização dos arquivos de schema usados na B3 segue uma abordagem particular, que combina as 
necessidades dos participantes terem u ma lógica coerente em todas as mensagens e a necessidade da B 3 ter um 
schema de definição útil e eficiente, seguindo os princípios:  
 Apesar da personalização, os arquivos de schema B 3 são compatíveis com os arquivos de schema 
ISO20022; 
 Quando pertinente, todos os elementos da mensagem ISO20022, sem conexão direta com as 
necessidades dos usuários, serão retirados da mensagem B 3; 
 Quando pertinente, a personalização B 3 restringe tipos de elementos para uma utilização específica;  
 Define o conteúdo necessário de campos obrigatórios que não podem ser retirados a partir dos arquivos 
de schema ISO;  
 Restringe a lista de valores de código possíveis para os códigos únicos permitidos nas transações B 3; 
 ções B3; 
 Define a quantidade de ocorrências dos elementos de mensagem permitidos nas transações B 3; 
 Define elementos que originalmente são opcionais na ISO como obrigatórios, de acordo com a 
necessidade; 
 Restringe os caracteres permitidos para os utilizados na B3 , seguindo o padrão;  
 Define os campos numéricos aplicáveis a B3 (ex: valores financeiros). 
Com base na abordagem acima, foram escolhidos 3 cenários para exemplificar:  
Cenário 1  uma parte da mensagem contém somente elementos suportados pela B3 e não há necessidade de 
retirada de elementos; 
Cenário 2  Tanto B3 quanto os participantes não precisam de certo elemento, portanto, ele será removido;  
Cenário 3  Tanto B3 quanto os participantes não precisam de certo elemento, mas o mesmo é obrigatório no

---

## Página 8

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
8 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Para os cenários 1, 2 e 3, a B 3 somente permite elementos de mensagem de acordo com o schema B3 
customizado, rejeitando qualquer mensagem contendo elementos que não fazem parte do schema. Elementos de 
mensagem dentro do contexto do cenário 3 deverão ser preenchidos, tanto com um valor real, quanto com um 
valor fictício, mas estes não serão processados.  
A B3 rejeita mensagens durante a validação de schema nos casos em que os atores:  
 Usam elementos na mensagem que não estão presentes no arquivo de schema B3; 
 Utilizam elementos permitidos, mas não respeitam os limites de valores definidos.  
 
2.1.3.  Supplementary Data 
 
O componente SupplementaryData é uma solução técnica que permite adicionar informações a uma mensagem 
(Message Definition) de maneira controlada. Este é composto de 2 partes:  
 Uma parte opcional que refere-se ao MessageElement que está sendo estendido. 
 Uma parte que contém os dados estendidos. 
Podemos encontrar o componente SupplementaryData no final da mensagem (MessageDefinition). Isso significa 
que é permitida a extensão de qualquer parte da mensagem.  
 
 
 
A estrutura da mensagem estendida faz uso de outro schema XML (o schema MessageDefinition Extensão) para 
especificar a extensão.

---

## Página 9

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
9 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION              
Figura do componente de SupplementaryData 
<Document> 
    <CorpActnNtfctn> 
        <CorpActnOptnDtls> 
            <CshMvmntDtls> 
                Information that is extended 
            </CshMvmntDtls> 
        </CorpActnOptnDtls> 
    </CorpActnNtfctn> 
 
<SplmtryData> 
    <PlcAndNm>/ Document/CorpActnNtfctn/CorpActnOptnDtls/CshMvmntDtls </PlcAndNm> 
    <Envlp>  
       <ext:Document xmlns ext="urn:iso:std:iso:iso20022:tech:xsd:ExtensionMessageV01.xsd"> 
       <ext:MyNewElement>abc</ext:MyNewElement> 
       <ext:MyNewElement2>def</ext:MyNewElement2> 
       </ext:Document> 
    </Envlp>  
</SplmtryData> 
</Document> 
 
Observações  
 A extensão está dentro SplmtryData  
 O elemento PlcAndNm  aponta para o elemento da mensagem que é estendida , usando uma convenção 
XML padrão chamado XPath . Ou seja, todo elemento PlcAndNm  terá como conteúdo o Xpath do(s) 
elemento(s) da mensagem original que está sendo estendido no Supplementary Data.  
 O schema XML que permite saber como "ler" as informações que estão sendo estendidas , estão 
localizados após o elemento Document (urn: iso: std: iso: iso20022: tech: xsd: 
ExtensionMessageV01.xsd). 
 
Exemplo : 
 
<SplmtryData> 
   <Envlp> 
      <Document  xmlns ext="urn:iso:std:iso:iso20022:tech:xsd:ExtensionMessageV01.xsd"> 
         <ext:ExtensionComponent1> 
             <ext:PlcAndNm> /Document/MessageElement2 </PlcAndNm> 
             <ext:MyExtensionData> This extends MessageElement4 </MyExtensionData> 
         </ext:ExtensionComponent1> 
 
         <ext:ExtensionComponent1> 
            <ext:PlcAndNm> /Document/MessageElement6 </PlcAndNm> 
            <ext:MyExtensionData> This extends MessageElement9 </MyExtensionData> 
         </ext:ExtensionComponent1> 
  </Envlp> 
</SplmtryData> 
Contém as 
informações que 
estão sendo 
estendidas.Contém a localização 
do elemento da 
mensagem que está 
sendo estendido. Este 
campo é opcional.  
Localização 
da primeira 
extensão  
Localização 
da segunda 
extensão

---

## Página 10

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
10 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION 2.1.4.  Formato de campos 
 
Indicador Booleano 
 Tipo de campo que indica Sim ou Não para um elemento  
 É informado no padrão ISO 20022, formato YesNoIndicator  
 Preenchimento:  
 true - Sim ou 
 false - Não 
 Exemplo: <WrngInd> true</WrngInd> 
 
Formato Data 
 Os campos Data são informados no padrão ISO 20022, no formato ISODate : 
YYYY-MM-DD  
 Exemplo: <Date> 2012-07-18 </Date> 
 
Formato Data e Hora 
 Os campos Data e Hora são informados no padrão ISO 20022, no formato ISODateTime : 
YYYY-MM-DDThh:mm:ss  
Exemplo: <Date> 2012-07-18T13:40:23 </Date> 
 Os campos Data e Hora são informados no padrão ISO 20022, no formato ISONormalisedDateTime : 
YYYY-MM-DDThh:mm:ss.0Z  
Exemplo: <Date> 2012-07-18T13:40:23.0Z </Date> 
Formato Numérico  
  
 Não deve ser usado separador de milhar nos campos numéricos  
 Para valores negativos, os campos numéricos devem  -
 
 
Formato Texto 
 O campo texto não deve ser preenchido com caracteres especiais.  
 
Indicador de Sinal 
 Tipo de campo que indica Positivo ou Negativo para um valor 
 É informado no padrão ISO 20022, formato PlusOrMinusIndicator   
 Preenchimento:  
 True  Positivo ou 
 False  Negativo 
 Exemplo: <Sign> true</Sign> 
 
Formato Número de Telefone  
 É informado no padrão ISO 2002, formato PhoneNumber  
 Campo alfanumérico, 30 posições.  
 Inicia com um caractere caráter -
seguindo do número do telefone, seguido de um caráter  -
seguindo do número do ramal  
 Exemplo: <PhneNb> +55-(11)  9999999999-9999 </PhneNb>

---

## Página 11

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
11 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Formato Moeda e Valor 
  
 Não deve ser usado separador de milhar nos campos numéricos  
 Para valores -
. 
 É informado no formato abaixo:  
ActiveCurrencyAndAmount 
ActiveOrHistoricCurrencyAnd13DecimalAmount 
ActiveOrHistoricCurrencyAndAmount 
RestrictedBVMF2ActiveOrHistoricCurrencyAnd2DecimalAmount 
RestrictedBVMF2ActiveOrHistoricCurrencyAnd4DecimalAmount 
RestrictedBVMF2ActiveOrHistoricCurrencyAnd7DecimalAmount 
RestrictedBVMF3ActiveOrHistoricCurrencyAnd2DecimalAmount 
RestrictedBVMF5ActiveOrHistoricCurrencyAnd2DecimalAmount 
RestrictedBVMFActiveOrHistoricCurrencyAnd2DecimalAmount 
RestrictedBVMFActiveOrHistoricCurrencyAnd3DecimalAmount 
RestrictedBVMFActiveOrHistoricCurrencyAnd7DecimalAmount 
RestrictedBVMFActiveOrHistoricCurrencyAnd8DecimalAmount 
RestrictedFINActiveOrHistoricCurrencyAnd10DecimalAmount 
RestrictedFINImpliedCurrencyAndAmount 
 
 Para campos no padrão ISO 20022 é informado o atributo Ccy (moeda) qu e deve ser preenchido conforme o 
ExternalActiveOrHistoricCurrencyCode  
 
Exemplo: <Valor >10000.00 </Valor> 
 
2.1.5. Versionamento 
2.1.5.1.1. Versionamento de Catálogo  
 
O versionamento de catálogo é um número composto de duas posições ( Major.Minor ): 
Major: Representa a versão do catálogo dentro da sua evolução. Esse número somente é alterado quando o 
catálogo passa por grandes mudanças. Por exemplo, mudança da fase do projeto (Fase 2 IPN).  
Minor: Representa a versão do catálogo dentro da sua evolução. Esse número é alterado quando:  
 Criação / Alteração de mensagens.  
 Criação / Alteração de fluxo de negócio.  
 Correção de erros.  
 
2.1.5.1.2. Versionamento de Schema XSD 
 
O Versionamento do schema não está atrelado ao versionamento do catálogo, ou seja, são independentes. Poré m, 
toda vez que um schema é alterado a versão do catálogo também é alterada. Ex:  
 Catálogo TM  (Versão 1.7)  
 Schema XSD TM 
 bvmf.012.01 versão 1.5  
 bvmf.013.01 versão 1.6  
 bvmf.014.01 versão 1.4

---

## Página 12

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
12 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
 
 
Obs: Publicação de arquivo XML não impacta na versão do catálogo nem schema XSD  
Todo schema XSD possui como comentário a versão a qual o mesmo pertence. Esta medida auxilia os 
participantes a saberem de forma rápida se estão trabalhando com a última versão divulgada do schema.  
Exemplo arquivo XSD: 
 
Todo catálogo terá uma tabela informando qual a versão dos schemas que aquela versão de catálogo 
contempla.  
Exemplo: 
 
2.1.5.1.3. Versionamento do ExternalCodeList 
 
O versionamento do documento ExternalCodeList_BVMF não está associado a versão do catálogo nem a versão 
dos schemas, ou seja, sua publicação é independente, pois não impacta catálogo nem schema.

---

## Página 13

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
13 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION 2.1.6. Grupos de caracteres XML 
UTF-8 é o padrão de formato de dados para o schema XML utilizado nas mensagens B3. 
O conjunto de caracteres usado em um documento XML é definido através do parâmetro de codificação na 
declaração XML. Para as mensagens B3, a declaração é a seguinte:  
<?xml version="1.0" encoding="UTF-8" ?> 
UTF-8 é uma codificação de caracteres  Unicode de comprimento variável . Tem a capacidade para representar 
cada caracter do conjunto de caracteres Unicode e também é compatível com a  ASCII (em contraste ao UTF-16 
ou UTF-32). Em sua grande maioria,  as representações  de caracteres em UTF-8 utilizam apenas um byte de 
codificação.  
UTF-8 é parte do schema ISO 10646 que foi publicado em 1990. A ideia é atribuir um código único para cada 
caractere (ou seja, letras, números, símbolos, ideogramas, etc .) cobertos por este padrão. A norma prevê um 
montante máximo de 1,1 milhão de tal código e no momento, cerca de 100,000 estão atribuídos a caracteres. 
Porém, este valor aumenta constantemente, dada a inclusão de caracteres não previstos anteriormente.  
2.1.7. Validação do Schema  
 
Todas as mensagens baseadas na ISO 20022 que chegam à interface B3 para posterior processamento estão 
sujeitas às regras de validação relacionadas com a sintaxe e à estrutura da própria mensagem. Neste contexto 
pode-se distinguir entre a consistência e validade de uma mensagem enviada para B3. 
Uma mensagem ISO 20022 bem formada satisfaz as regras sintáticas gerais previstas para documentos XML, 
conforme descrito na seção acima. Os principais aspectos que devem ser respeitados são:  
 A mensagem deverá conter somente caracteres Unicode; 
 Os caracteres de sintaxe específica (por exemplo, "<" e "&") não são utilizados na mensagem, exceto em 
sua função como elemento de delimitação;  
 As tags de delimitação (ou seja, de início, fim e de elementos vazios) devem estar corretamente aninhad as 
e emparelhadas, e nenhuma delas deverá faltar ou estar sobreposta;  
 As tags de início e fim possuem identificação correspondente  exatamente uma à outra e são case 
sensitives ; 
 A mensagem tem um elemento de raiz, que contém todos os outros elementos.  
Em contraste com outras formas de representação, a definição de documentos XML é bastante rigorosa. Os 
processadores XML não podem produzir resultados razoáveis se encontrarem erros de sintaxe. Qualquer violação 
de sintaxe implica automaticamente na interrupção do processamento de mensagem e no envio de uma notificação 
de erro para o remetente. 
Toda mensagem ISO 20022 bem formada que chega à interface B3 passa por uma verificação da validade de 
acordo com as regras contidas nos arquivos de schema B3. Esses schemas B3 tornam a estrutura da mensagem 
visível para o usuário e fornecem todas as explicações necessárias sobre as validações que a mensagem sofre.  
Os arquivos de schema B3 definem: 
 Todos os elementos e atributos na mensagem; 
 Quais elementos são elementos filhos e sobre a sua ordem específica e número;  
 Tipos de dados aplicáveis a um elemento específico ou atributo;  
Possíveis valores aplicáveis a um elemento específico ou atributo.  
Exemplo: 
<?xml version="1.0" encoding="UTF-8"?> 
<!--Data de Geração: 4/23/2012 4:06:21 PM --> 
<xs:schema elementFormDefault="qualified" targetNamespace="urn:bvmf.001.01 AccountOpeningInstructionV02.xsd" 
xmlns="urn:bvmf.001.01 AccountOpeningInstructionV02.xsd" xmlns:xs="http://www.w3.org/2001/XMLSchema"> 
<xs:element name="Document" type="Document"/> 
<xs:complexType name="Document"> 
  <xs:sequence> 
   <xs:element name="AcctOpngInstrV02" type="AccountOpeningInstructionV02"/> 
  </xs:sequence>

---

## Página 14

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
14 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  </xs:complexType> 
 <xs:complexType name="AccountIdentification1"> 
  <xs:sequence> 
<xs:element  name="Prtry"  minOccurs="1"  maxOccurs="1"  type="SimpleIdentificationInformation" /> 
  </xs:sequence> 
 </xs:complexType> 
 <xs:complexType name="AccountParties5"> 
  <xs:sequence> 
<xs:element  name="PmryOwnr"  minOccurs="1"  maxOccurs="1"  
type="InvestmentAccountOwnershipInformation5" /> 
  </xs:sequence> 
 </xs:complexType> 
 <xs:simpleType name="CountryCode"> 
  <xs:restriction base="xs:string"> 
   <xs:pattern value="[A-Z]{2,2}"/> 
  </xs:restriction> 
 </xs:simpleType> 
 
2.1.8. Validação de Erro Técnico  
 
Com base no schema B3, a interface B3 realiza as seguintes validações técnicas para cada instância 
mensagem/arquivo recebido: 
 Estrutura XML (a partir do elemento de raiz); 
 Sequenciamento elemento (ou seja, sua ordem prescrita); 
 Index e relações entre os diversos elementos;  
 Cardinalidade dos elementos de mensagens (por exemplo, se todos os elementos obrigatórios estão 
presentes ou se o número total de ocorrências é per mitido); 
 Opções de escolha entre os elementos da mensagem;  
 Conjunto de caracteres utilizados; 
 Valores da lista de código e seu formato.  
 Existência do B AH (Business Application Header) 
 Existência do root da mensagem.  
Quanto ao uso de prefixos de namespace, as mensagens usadas na B3 não suportam prefixos aos quais não 
estão homologados pela instituição.  
A mensagem de erro técnico é uma mensagem padrão ISO20022. Tem como principais informações:  
 Identificação da mensagem;  
 Identificação da mensagem origem;  
 Quantidade de erros encontrados; 
 Lista com detalhes dos erros encontrados. 
Mensagem de erro técnico:  ErrorReport (tsmt.016.001.03).  Consultar o arquivo XSD no site da B3. 
2.1.9. Validação de Negócio  
 
Além de validações que verificam a sintaxe XML da mensagem baseada na ISO 20022, a B3 também realiza 
validações que são baseadas no contexto de negócio. Esta validação de negócio da B3 ocorre com base em um 
conjunto regras de pré -definidas. 
Em caso de violações de regras de negócio, a B3 informa aos atores diretamente, através de uma mensagem de 
resposta/saída. Esta mensagem contém todas as informações que o ator precisa para compreender por que razão, 
uma determinada transação não foi comple tada. 
Neste caso a mensagem enviada pela B3 ao ator possui como informação a regra de negócio que foi violada.

---

## Página 15

MANUAL TÉCNICO DE MENSAGEM05/10/2020
15
INFORMAÇÃO PÚBLICA PUBLIC INFORMATION2.2.Infraestrutura de Comunicação
2.2.1.Cabeçalho da Mensagem
A despeito de qualquer discussão (em progresso) sobre padronização na ISO, um Cabeçalho de Aplicação é, de 
forma geral, definido para todas as mensagens que são utilizadas na B3.
O cabeçalho de aplicação (BAH Business Application Header) e a mensagem devem estar contidos em um 
envelope, de acordo com o item 1.7 do documento ISO 20022 Business Application Header Message Usage 
Guide Version 1.4.
Em termos técnicos, o Cabeçalho de Aplicação é um documento XML separado do documento XML que representa 
a própria mensagem.
Ex:
                  
O cabeçalho de aplicação facilita o processamento da mensagem, já que ele contém a informação ne cessária para 
o processamento centralizado. Sem o Cabeçalho de Aplicação, esta informação estaria de ntro da mensagem em 
si ou no Cabeçalho de Requisição da mensagem ISO20022. Uma visão uniforme (estrutural) das informações 
relevantes no Cabeçalho de Aplicação melhora o roteamento da mensagem quando de sua chegada à interface 
do endereçado.
Exemplo:
<AppHdrxsi:schemaLocation ="urn:iso:std:iso:20022:tech:xsd:head.001.001.01 head.001.001.01.xsd "
xmlns="urn:iso:std:iso:20022:tech:xsd:head.001.001.01 "xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance ">
<BizMsgIdr >00000199201112280000000000007122455 </BizMsgIdr >
<MsgDefIdr >bvmf.001.01 </MsgDefIdr >
<CreDt>2001-12-17T09:30:47.0Z </CreDt>
<Fr>
<OrgId>
<Id>

---

## Página 16

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
16 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION     <OrgId> 
     <Othr> 
      <Id> 3-199</Id> 
      <SchmeNm > 
       <Prtry>39</Prtry> 
      </SchmeNm > 
      <Issr>40</Issr> 
     </Othr> 
    </OrgId> 
   </Id> 
  </OrgId> 
 </Fr> 
 <To> 
  <OrgId> 
   <Id> 
    <OrgId> 
     <Othr> 
      <Id> BVMF</Id>1 
      <SchmeNm > 
       <Prtry>39</Prtry> 
      </SchmeNm > 
      <Issr>40</Issr> 
     </Othr> 
    </OrgId> 
   </Id> 
  </OrgId> 
 </To> 
</AppHdr>   
<Document  xmlns="urn:bvmf.001.01 AccountOpeningInstructionV02.xsd "> 
<AcctOpngInstrV02 > 
  <InstrDtls> 
   <AcctApplId >AcctApplId1 </AcctApplId > 
   <OpngTp>NEWA</OpngTp> 
  </InstrDtls> 
  <InvstmtAcct > 
   <XtndedOwnrshTp >X</XtndedOwnrshTp > 
   <AcctSvcr> 
    <PrtryId> 
     <Id>3-199</Id> 
     <SchmeNm >39</SchmeNm > 
     <Issr>40</Issr> 
    </PrtryId>            
</AcctSvcr> 
   <Id> 
    <Prtry> 
     <Id>Id1</Id> 
    </Prtry> 
   </Id> 
  </InvstmtAcct > 
  <AcctPties> 
    
  </ AcctPties> 
  < PrvsRef> 
   ... 
  </ PrvsRef> 
  < SplmtryDt > 
   ... 
 
1 
Renda Fixa e do iMercado (quando as mensagens são destinadas a B3)

---

## Página 17

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
17 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION   < SplmtryDt > 
 </AcctOpngInstrV02 > 
</Document > 
2.2.1.1. Preenchimentos dos campos do Cabeçalho d a Mensagem 
Ex: 
1. Cenário 1 : Participante envia uma mensagem para a B3 para cadastrar uma conta.  
Atributos BAH Conteúdo  
From 3-123456 
To BVMF ou B3 * 
BusinessMessageIdentifier  0012345620111228000000000000007890 
MessageDefinitionIdentifier  bvmf.001.01 
CreationDate   2011-12-28T09:30:47.0Z 
 
Soluções de Renda Fixa e do iMercado (quando as mensagens 
são destinadas a B3)  
 
Onde:

---

## Página 18

MANUAL TÉCNICO DE MENSAGEM05/10/2020
18
INFORMAÇÃO PÚBLICA PUBLIC INFORMATIONFrom: Identificação de quem envia a mensagem. No exemplo acima 3 significa a categoria que o participante 
exerce, por exemplo Participante de Negociação Plenoe os números 123456 é o número de identificação do 
participante na B3. 
To:Identificação de quem receberá a mensagem. No exemplo acima BVMF2.
BusinessMessageIdentifier : Identificador único da mensagem atribuído pelo participante. Este identificador é 
composto por:
As 8 primeiras posições é o código do participante. Caso o número de identificação do participante seja 
menor que 8 dígitos, zeros a esquerda devem ser inserid os. Ex:00123456
Seguida do ano, mês e dia do envio da mensagem. Ex: 20111228
E mais um número único Clearing ou Simulador de Risco) na instituição , de 19 
posições independente do meio (arquivo ou mensageria). Caso o número seja menor que 19 dígitos, 
zeros à esquerda devem ser inseridos. Ex: 0000000000000007890
MessageDefinitionIdentifier: Identifica o tipo da mensagem. 
CreationDate: Data de envio da mensagem
Exemplo:
2.Cenário 2: B3responde ao participante a mensagem acima enviada através da mensagem
AccountDetailsConfirmation.
2e Soluções de 
Renda Fixa e do iMercado (quando as mensagens são destinadas a B3)

---

## Página 19

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
19 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
 
 
 
 
 
 
 
 
 
* (quando as mensagens 
são destinadas a B3) Atributos BAH Conteúdo  
From BVMF ou B3 * 
To 3-123456 
BusinessMessageIdentifier BV000336201112281308000000000007899 
OU 
B3000336201112281308000000000007899 * 
 
MessageDefinitionIdentifier bvmf.002.01 
CreationDate 2011-12-28T11:00:27.0Z 
Related  
From 3-123456 
To BVMF ou B3 * 
BusinessMessageIdentifier 00123456201301260000000000000007890 
MessageDefinitionIdentifier bvmf.001.01 
CreationDate 2011-12-28T09:30:47.0Z

---

## Página 20

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
20 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
Onde : 
BusinessMessageIdentifier :  Identificador único da mensagem  atribuído pela B3. Este identificador é composto 
por:

---

## Página 21

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
21 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  BV + a identificação do sistema de envio. Caso o número de identificação do sistema seja menor que 6 
dígitos, zeros a esquerda devem ser  inseridos. No exemplo acima 336 é o sistema SINCAD (Cadastro 
de Participantes e Contas). Ex: BV000336  3 
 Seguida do ano, mês  e dia do envio da mensagem. Ex: 20111228  
 Número da instância do sistema. Ex: 1308. Caso o número da instância seja menor que 4 dígitos, zeros 
a esquerda devem ser inseridos 
 e mais um número de 15 posições. Caso o número seja menor que 15 dígitos, zeros à esquerda devem 
ser inseridos. Ex: 000000000007899  
Related:  É um bloco que contém informações do BAH (Business Application Header) da mensagem que originou 
a mensagem de resposta.  
3. Cenário 3:  B3 envia mensagem pública  
 
Atributos BAH Conteúdo  
From BVMF ou B3 * 
To PUBLIC 
BusinessMessageIdentifier BV000252201301314444000000000007999  
OU 
B3000252201301314444000000000007999 * 
MessageDefinitionIdentifier bvmf.091.01 
CreationDate 2013-01-31T11:00:27.0Z 
 
mensagens dos catálogos de Soluções de Renda Fixa e do iMercado (quando as mensagens 
são destinadas a B3)  
Onde : 
To : Em caso de mensagem pública o conteúdo desse campo  sempre será  PUBLIC. 
BusinessMessageIdentifier :  Identificador único da mensagem. Este identificador é composto por:  
 BV + a identificação do sistema de envio. Caso o número de identificação do sistema seja menor que 6 
dígitos, zeros a esquerda devem ser inseridos; No exemplo acima 252 é o sistema TAR (Tarifação) . Ex: 
BV000252 4 
 Seguida do ano, mês e dia  do envio da mensagem. Ex: 20130131  
 Número da instância do sistema. Ex: 4444. Caso o número da instância seja menor que 4 dígitos, zeros 
a esquerda devem ser inseridos 
 e mais um número de 15 posições. Caso o número seja menor que 15 dígitos, zeros à esquerda devem 
ser inseridos. Ex: 000000000007999  
4. Cenário 4: Participante envia uma mensagem para a B3 solicitando um arquivo.  
 
 
3 O campo BusinessMessageIdentifier para as mensagens dos catálogos de Soluções de Renda Fixa e do 
iMercado (quando as mensagens são enviadas a B3) inicia -se com B3. Ex: B3000249  
4 O campo BusinessMessageIdentifier para as mensagens dos catálogos de Soluções de Renda Fixa e do 
iMercado (quando as mensagens são enviadas a B3) inicia -se com B3. Ex: B3000249

---

## Página 22

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
22 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
 
5. Cenário 5: B3 responde ao Participante enviando o arquivo solicitado.

---

## Página 23

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
23 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION

---

## Página 24

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
24 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION

---

## Página 25

MANUAL TÉCNICO DE MENSAGEM05/10/2020
25
INFORMAÇÃO PÚBLICA PUBLIC INFORMATION6.Cenário iMercado: Participante (3-1515) envia uma mensagem para outro Participante (39-5790)  
informando o negócio realizado.
Atributos BAH Conteúdo
From 3-1515
To 39-5790
BusinessMessageIdentifier 00001515201406102014080711453945632
MessageDefinitionIdentifier imb.500.01
CreationDate 2014-06-10T15:34:20.0Z
2.2.2.Cabeçalho do Arquivo
Alémdo envio de mensagens, a B3 suporta a troca de lotes de mensagens. É possível, portanto que o ator B3
envie e receba um arquivo composto por diversas mensagens. Os arquivos recebidos pela B3 somente devem 
conter mensagens de um mesmo tipo, porém, os arquivos emitidos pela B3 podem conter mais de um tipo de 
mensagem. A B3 utiliza um Cabeçalho de Arquivo pa ra assegurar o adequado processamento da mensagem de <BizMsgIdr> 00001515 20140610 2014080711453945632 </BizMsgIdr>
<MsgDefIdr> imb.500.01 </MsgDefIdr>
<CreDt> 2014-06-10T15:34:20.0Z </CreDt>
<Fr>
<OrgId>
<Id>
<OrgId>
<Othr>
<Id>3-1515</Id>
<SchmeNm>
<Ptrry>47</Prtry>
</SchmeNm>
<Issr>56</Issr>
</Othr>
</OrgId>
</Id>
</OrgId>
</Fr>
<To> 
<OrgId>
<Id>
<OrgId>
<Othr>
<Id>39-5790</Id>
<SchmeNm>
<Ptrry>47</Prtry>
</SchmeNm>
<Issr>56</Issr> 
</Othr>
</OrgId>
</Id>
</OrgId>
</To>
</AppHdr>
Mensagem XML
</Document>

---

## Página 26

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
26 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION lote.  O cabeçalho de arquivo contém informações relativas ao identificador do lote , a data de criação do arquivo , 
quantidade total de mensagens, tipo de mensagens, etc. Ele difere, portanto, do Cabeçalho de Aplicação que é 
utilizado apenas para portar informações adicionais relativas a uma mensagem (isto é,  a mensagem que segue). 
2.2.2.1. Preenchimentos dos campos do Cabeçalho do Arquivo  
 
1. Cenário1:  Participante envia um lote para a B3 para cadastrar 5 contas.

---

## Página 27

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
27 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION

---

## Página 28

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
28 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Onde:  
From: Identificação de quem envia o arquivo. No exemplo acima 3 significa a categoria que o participante exerce, 
por exemplo Participante de Negociação  Pleno e os números 123456 é o número de identificação do participante 
na B3. 
To: Identificação de quem receberá o arquivo.  No exemplo acima BVMF.   
BusinessGroupIdentifier:  Identificador único d o arquivo atribuído pelo participante . Este identificador é composto 
por: 
 As 8 primeiras posições é o código do participante. Caso o número de identificação do participante seja 
menor que 8 dígitos, zeros  a esquerda devem ser inseridos. Ex: 00123456  
 Seguida do ano, mês  e dia do envio do arquivo. Ex: 20120131  
 E mais um número único na instituição de 19 posições. Caso o número seja menor que 19 dígitos, zeros 
à esquerda devem ser inseridos. Ex: 0000000000000067890  
TotalNumberOfMessage: Quantidade de mensagens existente no arquivo. 
BusinessGroupType: Nome do tipo do arquivo. 
CreationDate:  Data de envio do arquivo.  
MessageDefinitionIdentifier:   Identifica o tipo da mensagem que contém o arquivo.  
NumberOfMessage: Quantidade de mensagem do tipo MessageDefinitionIdentifier   
2. Cenário 2:  B3 responde ao participante o lote acima enviado.

---

## Página 29

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
29 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION

---

## Página 30

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
30 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Onde: 
BusinessGroupIdentifier:  Identificador único do arquivo atribuído pela B3. Este identificador é composto por:  
 BV + a identificação do sistema de envio. Caso o número de identificação do sistema seja menor que 6 
dígitos, zeros a esquerda devem ser inseridos; No exemplo acima 336 é o sistema SINCAD (Cadastro 
de Participantes e Contas). Ex: BV000336   
 Seguida do ano, mês e dia  do envio do arquivo. Ex: 20120131  
 Número da instância do sistema. Ex: 0333. Caso o número da instância seja menor que 4 dígitos, zeros 
a esquerda devem ser inseridos 
 e mais um número de 15 posições. Caso o número seja menor que 15 dígitos, zeros à esquerda devem 
ser inseridos. Ex: 000000000067898  
Related:  É um bloco que contém informações sobre o header do arquivo qu e originou esse arquivo de resposta.  
3. Cenário 3:  B3  
              
Onde : 
To : Em caso de arquivo público o conteúdo desse campo sempre será PUBLIC. 
Para se comunicar um usuário ou uma aplicação podem enviar mensagens únicas em diferentes intervalos de 
tempo ou um arquivo contendo múltiplas mensagens. Ambos, arquivos e mensagens, são enviados dentro de um 
envelope que pode ser comparado a uma página de rosto já este que contém informação sobre o conteú do. 
 
Estrutura de um Arquivo de Negócio.

---

## Página 31

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
31 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION 2.3. Padrão de Nome de Arquivo  
O padrão para nome de arquivos a ser postado pelo participante para a B3 e vice e versa é:  
 Nome do Tipo do Arquivo  +_ Identificador do campo BusinessGroupIdentifier .extensão do arquivo   
Ex: 
 BVBG.001.01_00123456201201310000000000000000001.xml 
 BVBG.001.01_00123456201201310000000000000000002.xml 
 BVBG.001.01_00123456201201310000000000000000003.xml 
 BVBG.002.01_BV000336201201311308000000000000009.xml 
 ARQBOLSA_BV0003362015072008000000000000009.txt 
 ARQPARTIC_00123456201201310000000000000000003.txt 
 RELATBOLSA_BV0003362015072008000000000000009.pdf 
 
Os arquivos ZIP devem ter exatamente os mesmos nomes dos arquivos que eles encapsulam, mas com a 
extensão ZIP. Ex:  
 ARQBOLSA_BV000336201507200800000000000000 9.ZIP contém o arquivo  
ARQBOLSA_BV0003362015072008000000000000009.txt 
 RELATBOLSA_BV0003362015072008000000000000009.ZIP contém o arquivo  
RELATBOLSA_BV0003362015072008000000000000009.pdf 
2.4. Limite de Tamanho de Mensagem 
O limite máximo para o tráfego de informações em mensagens (bvmf.xxx.xx) da B3 é de 32KB. Mensagens 
enviadas acima deste limite serão respondidas com Mensagem de Erro Técnico . 
Caso o tamanho da mensagem exceda 32 KB , haverá necessidade de utilização de mais de uma mensagem de 
forma seqüencial, nos termos colocados no item Estrutura de Particionamento. 
No caso de arquivos (BVBG.xxx.xx) não existe um limite máximo  para as mensagens. 
2.4.1. Estrutura de Particionamento 
Algumas operações, devido ao volume gerado, podem gerar múltiplas mensagens seqüenciadas.  
A mensagem será enviada de forma particionada sempre que seu tamanho for superior ao tamanho máximo 
definido pela B3, devendo observar as seguintes regras: 
 Na estrutura Document, haverá o bloco de paginação, devendo ser preenchidos os campos: 
 cando o conjunto de mensagens particionadas e que deverá ser 
repetido em todas as mensagens da sequência ; 
 PageNumber , identificando seqüencialmente cada mensagem enviada. O número de 
sequência da primeira mensagem deverá ser sempre 1;  
 LastPageIndicator , que true uência e 
false  demais mensagens particionadas; 
 O conteúdo de todos os campos não contidos em estrutura de repetição devem ser repetidos em todas 
as mensagens, variando- se somente o conteúdo dos campos contidos em estrutura de repetição;  
 Todas as mensagens particionadas deverão ser válidas, tanto em separado quanto reunidas, ante o 
respectivo arquivo XSD; 
 A resposta a uma mensagem de estímulo que esteja particionada só será enviada se (e somente se) 
todas as partes tenham sido recebidas sem erro de validação, dentro de um prazo máximo acordado 
entre os participantes envolvidos, e não houve descontinuidade de numeração entre a primeira 
mensagem recebida e a última . 
 Na mensagem de resposta, o bloco related deverá ser preenchido com as informações do header da 
primeira página da mensagem de requisição. Caso seja necessário particionar a mensagem de resposta,

---

## Página 32

MANUAL TÉCNICO DE MENSAGEM05/10/2020
32
INFORMAÇÃO PÚBLICA PUBLIC INFORMATIONo bloco related de todas as mensagens deverão conter as informações do header da primeira mensagem 
de requisição ;
Semelhante ao particionamento adotado na mensageria do SPB.
Representação do bloco de particionamento

---

## Página 33

MANUAL TÉCNICO DE MENSAGEM05/10/2020
33
INFORMAÇÃO PÚBLICA PUBLIC INFORMATION2.4.2.Exemplo de mensagem sem particionamento
2.4.3.Exemplo de mensagem com particionamento
Primeira parte da Mensagem

---

## Página 34

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
34 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
 
Segunda parte da Mensagem

---

## Página 35

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
35 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION 2.5. Cenário de Mensagens e Arquivos  
2.5.1. Cenário de Mensagem de Erro Técnico  
A mensagem de erro técnico (ErrorReportV03  tsmt.016.001.03) é enviada ao participante quando encontrado 
algum problema conforme descrito nos itens de validação listado no tópico 2.1.7 Validação de Erro Técnico  
deste documento. 
 
2.5.2. Cenário de Solicitação de Arquivos  
 
Os cenários abaixo ilustram o comportamento de arquivos nos casos de sucesso e erro.  
Cenário 1 - Erro: O participante solicita um arquivo para a B3 , e baseado nos parâmetros/filtros utilizados na 
mensagem enviada, não é possível gerar o arquivo solicitado. Neste caso é enviad o o arquivo de resposta 
contendo a mensagem (Message Reject  admi.002.001.01) ao participante informando o motivo da rejeição da 
solicitação.  
 
Cenário 2 - Sucesso:  Participante solicita um arquivo. De acordo com parâmetros utilizados na solicitação é 
possível gerar o arquivo com sucesso. Neste caso  o arquivo é disponibilizado para download.

---

## Página 36

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
36 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  
2.5.3. Cenário de Envio de Arquivo pelo Participante  
 
Os cenários abaixo ilustram o comportamen to de arquivos nos casos de sucesso e erro. 
Cenário 1: Erro  1 - Participante envia um arquivo para a B3 para cadastramento de conta em lote (exemplo). A 
B3 não consegue identificar o tipo / ou arquivo, ou até mesmo não é possível abrir o mesmo . Neste caso é enviado 
o arquivo BVBG.999.01 ErrorReportV03 contendo a mensagem tsmt.016.001.03. 
 
Cenário 1: Erro 2 - Caso o arquivo recebido tenha algum erro de schem a ou algum problema técnico, será enviado 
o respectivo arquivo de resposta contendo a mensagem tsmt.016.001.03.

---

## Página 37

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
37 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Cenário 2: Sucesso    Participante envia um arquivo para a B3 para cadastramento de conta em lote (exemplo). 
Em caso de nenhum e rro técnico encontrado é enviado o arquivo solicitado .  
  
2.5.4. Cenário de Teste de Conectividade  por Mensagem 
 
As mensagens de teste de conectividade são enviadas para testar a conectividade da mensageria entre a B3  e o 
Participante (IPN) e entre os participantes (iMercado). 
A mensagem de Solicitação do teste de conectividade é a StatusReportRequest - tsmt.038.001.03. 
 
 
 
 
 
 
A mensagem de Resposta do teste de conectividade é a  Acknowledgement - tsmt.001.001.03. 
 
 
 
 
 
 
 
 
 
 
 
Alfanumérico(35) 
ACTV = Active  
AMRQ = Amendment Requested

---

## Página 38

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
38 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION Cenário IPN:  O Solicitante (B3 ou Participante) envia a mensagem de Solicitação do Teste (Status Report 
Request) e recebe a mensagem de retorno (Acknowledgement) com o status ACTV (Active - Ativo).  
 
Cenário iMercado:  O Participante Y solicita o Teste de Conectividade com o Participante X.  
A B3 recebe a solicitação e retorna o com o status AMRQ (Amendment Requested  Recebido pela B3 e 
aguardando retorno do outro Participante). 
A B3 repassa a solicitação de Teste de Conectividade para o Participante X que retorna com o status ACTV (At ivo). 
A B3 repassa o status  ACTV para o Participante Y.  
 
 
2.5.5. Cenário de Teste de Conectividade por Arquivo  
 
Os arquivos de teste de conectividade são enviad os para testar a conectividade da infraestrutura de transferência 
de arquivos entre o Participante (IPN) e a B3. Eles encapsulam as mensagens utilizadas no teste de conectividade 
por mensagem. 
O arquivo de Solicitação do teste de conectividade é a StatusReportRequest  BVBG.997.01(tsmt.038.001.03).

---

## Página 39

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
39 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION O arquivo de Resposta do teste de conectividade é a  Acknowledgement  BVBG.998.01(tsmt.001.001.03). 
O Solicitante (Participante) envia o arquivo de Solicitação do Teste (Status Report Request) e recebe o arquivo de 
retorno (Acknowledgement) com o status ACTV (Active - Ativo). 
 
 
2.5.6. Cenário de Controle de Volume de Recepção  de Mensagem (Throttle) 
 
O participante envia mensagens de solicitação para a B3. O participante possui um limitador de recepção de 
mensagem configurado de n mensagens por minuto.  
Caso esse limite de n mensagens seja excedido, a B3 responde com a mensagem tsmt.016.001.03  com erro 
EBVMF0510 para informar que o participante excedeu o limite de n mensagens por minuto 
Este controle de recepção é configurado por participante e mensagem por minuto. A mensagem de erro virá como: 
A mensagem excede o limite de throttle! Motivo: O participante Y excedeu n mensagens em um minuto.  
 
2.5.7. Cenário de Controle de Volume de Recepção  de Mensagem (Throttle)  sistema fechado 
 
As mensagens de solicitação são enviadas pelos participantes para o sistema da B3 que está fechado.  
A B3 responde com a mensagem camt.019.007.01 para informar sistema fechado.

---

## Página 40

MANUAL TÉCNICO DE MENSAGEM05/10/2020
40
INFORMAÇÃO PÚBLICA PUBLIC INFORMATION          
2.6. Tratamento para Tráfego de Arquivos
A B3 definiu alguns trata mentos para tráfego de arquivos devido aos grandes volumes de informações . Esses 
tratamentos são:
A B3enviará os arquivos compactados aos participantes.
Os participantes deverão enviar os arquivos compactados para a B3.
Sem tabs
Sem espaços
Sem caracteres de quebra de linha.
3.Forma de Identificação do Participante
A identificação dos participantes nas mensagens baseadas na ISO da B3se dá através de três campos 
(Identification , Issuere SchemeName ). Em algumas mensagens somente os campos Identification e Issuer
são utilizados.
3.1.Forma de Preenchimento da Identificação do Participante
Os campos de identificação do participante devem ser preenchidos da seguinte forma:
Identification : Este campo é composto pela identificação da categoria (papel) que o participante exerce 
na mensagem que está enviando, seguido do traço e mais o número de identificação conhecido pelo 
próprio participante. A identificação da categoria encontra -se no item :
Participante IPN
ExternalRole no arquivo externo chamado ExternalCodeList, disponível no site da B3.
Participante iMercado
ExternaliMercadoRole no arquivo externo chamado ExternalCodeLists_iMERCADO, 
disponível no site da B3.
Categoria +-+Código Participante
Exemplos
3-123456
3-489
Onde:
3 é a categoria (Participante de Negociação Pleno) que o participante exerce. 
123456 é o número de identificação conhecido pelo participante.
489é o número de identificação conhecido pelo participante.

---

## Página 41

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
41 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION  Issuer: Neste campo deve ser informada a entidade que emitiu a identificação do participante. Este 
campo deve ser preenchido com o valor default = 40 para IPN e com o valor default = 56 para iMercado .  
 
 SchemeName:  Neste campo deve ser informado do tipo de documento de identificação do participante. 
Este campo deve ser preenchido com o valor default = 39 para IPN e com o valor default = 47 para 
iMercado. 
4. Definição de Mensage ns Técnicas 
 
As definições das Mensagens Técnicas foram retiradas deste manual e publicadas no Catálogo de Mensagens 
Técnicas.  
5. Arquivos de conciliação com uso Hash  
É esperado um aumento no volume de dados trafegados entre os participantes e a B3 no IPN. Com objetivo de 
reduzir o tamanho dos arquivos trafegados, a conciliação deverá ser realizada somente para os dados que 
estiverem desbatidos. A identificação de dados desbatidos será feita através do uso de Hash.  
5.1. Conceito 
Hash é um algoritmo que mapeia dados de comprimento variável para dados de comprimento fixo. Os valores 
retornados por uma função hash são chamados valores hash, códigos hash, somas hash (hash sums), checksums 
ou simplesmente hash. 
Para o fluxo de conciliação, a B3 utilizará o algoritmo SHA -256 5 para o cálculo do hash.  
5.2. Regras para o cálculo do Hash  
 Cada registro deve ser delimitada por colchetes ("[", "]") e cada campo devem ser separados por 
caracteres barra vertical ("|"); 
 Se alguma informação não existir, seu local deve estar vazio. Isso significa que o número de caracteres 
de barras verticais deve ser sempre o mesmo em cada registro; 
 Números não devem ser completados com zeros ou conter ponto ou vírgula;  
 Não deve existir quebras de linhas ou qualquer outro delimitador (espaço, tabulação, etc) entre os 
registros; 
 A seqüência  de registros devem ser ordenados usando o registro completo. 
Ver 5.4. Exemplo do cálculo do Hash para um fluxo de Negócio  para exemplo destas regras.  
 
5 Desenvolvido pelo NIST  National Institute of Standards and Technology 
(http://csrc.nist.gov/publications/fips/fips180-4/fips-180-4.pdf ); 
Algoritmo confiável  computacionalmente inviável encontrar dois conjuntos de dados diferentes que gerem o 
mesmo código hash.

---

## Página 42

MANUAL TÉCNICO DE MENSAGEM05/10/2020
42
INFORMAÇÃO PÚBLICA PUBLIC INFORMATION5.3.Exemplo do Fluxo de Conciliação com o uso de Hash
5.4.Exemplo do cálculo do Hash para um fluxo de Negócio
os campos: campohash1, campohash2 e campohash3.
Exemplo de com 2 registros:
[T-1-1431634581512-1||701259][T-1-1431634597635-1|4|701663]
Obs.As definições de quais campos compõe o hash dos arquivos de conciliação estão em seus 
respectivos catálogos.
Formatos incorretos:
Quebra de linha
[T-1-1431634581512-1||701259]
[T-1-1431634597635-1|4|701663]
Espaços em branco

---

## Página 43

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
43 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION [T-1-1431634581512-1| |701259] [T-1-1431634597635-1|4|701663] 
Falta de barras verticais 
 
[T-1-1431634581512-1||701259][T-1-1431634597635-1|701663] 
Zero à esquerda 
                                                     
[T-1-1431634581512-1||701259][T-1-1431634597635-1|4|0701663] 
Separadores de decimal ou milhar 
                                                    
[T-1-1431634581512-1||1,080][T-1-1431634597635-1|4|70.0]  
Ordenação  
Dado os registros a seguir, a ordem deverá ser:  
[T-1-1431634597635-10|4|701663] 
[T-1-1431634597635-2|4|432] 
[T-1-1431634597635-2|4|52] 
Pois "T-1-1431634597635-10" deve ser antes "T-1-1431634597635-2" e "432" deve ser antes de "52". 
 
Registros  [T-1-1431634581512-1||701259][T-1-1431634597635-1|4|701663] 
Hash 32183e6084eae8dff04855d6d7aa7df8287dabededf92d322eb5ed37da453dec 
 
Registros  [T-1-1431634597635-10|4|701663][T-1-1431634597635-2|4|432][T-1-1431634597635-
2|4|52] 
Hash D2D1C334B9A3FE04646FAC7A8F574AFCCD1FB9AF09A9F784EED44C5B12821726 
 
Atenção. se deve diferenciar maiúsculas das minúsculas, pois eles são 
representações  de valores hexadecimais. 
6. Distribuição de Mensagens nas Sessões FIX do SMPISO 
Visando a otimização e um melhor uso da infraestrutura da B3 as sessões FIX serão segregadas por fluxo:  
 Captura 
 Alocação  
 Outros 
 Empréstimo de Ativos 
 Simulação de Risco  
 Depositária  
 
No novo modelo haverá apenas uma sessão primária (para mensagens sem  estímulo) por tipo de sessão.  
A divisão dos fluxos entre as sessões FIX é obrigatória.  
Mensagens enviadas para sessões incorretas serão respondidas com uma mensagem de erro (tsmt.016.001.03).  
Sessões primárias aceitam mensagem sem estímulo e mensagens re quest/response. 
Sessões secundárias aceitam apenas mensagens request/response.

---

## Página 44

MANUAL TÉCNICO DE MENSAGEM  05/10/2020 
 
44 
 
INFORMAÇÃO PÚBLICA  PUBLIC INFORMATION A relação da distribuição das mensagens nestes fluxos estão no anexo  .

---
