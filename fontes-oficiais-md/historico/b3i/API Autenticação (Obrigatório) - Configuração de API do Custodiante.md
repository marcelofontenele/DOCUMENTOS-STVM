# CONFIGURAÇÃO DE API DO CUSTODIANTE – ÁREA LOGADA DO INVESTIDOR NA B3

> Fonte: [API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf](<../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf>)  
> INFORMAÇÃO PÚBLICA – PUBLIC INFORMATION

> Navegação editorial: PDF indica a página física de cada registro.

## Índice de navegação

- [Passo 1 - Obter o pacote de acesso](#sec-1)
- [Passo 2 - Obter token de autorização](#sec-2)
- [Passo 3 - Chamar API para validar a autenticação e autorização.](#sec-3)
- [Passo 4 – Receber Autenticação de Portabilidade do Investidor.](#sec-4)
- [Passo 5 – Confirmar/Negar Autenticação de Portabilidade do Investidor.](#sec-5)
- [Passo 6 – Configurações e Credenciais do Custodiante.](#sec-6)

<a id="p-1"></a>

> PDF: [1][pdf-1]

**CONFIGURAÇÃO DE API DO CUSTODIANTE – ÁREA LOGADA DO INVESTIDOR NA B3**

<a id="sec-1"></a>

## Passo 1 - Obter o pacote de acesso

O endpoint da API de negócio implementa Mutual SSL Authentication (também conhecido como Two-Way SSL Authentication) para autenticar e OAuth 2.0 para autorizar sua aplicação. Seguindo os passos a seguir é possível validar a comunicação entre a sua ponta e a B3.

Para implementar o padrão de segurança você irá precisar dos certificados digitais e senha, necessários na implementação do Mutual SSL Authentication e do client_id e client_secret (duas strings que funcionam como usuário e senha) para obtenção do token de autorização. Esse conjunto de arquivos será chamado nesse tutorial de "pacote de acesso". O pacote de acesso te identifica unicamente na B3, ele é seu passaporte e deve ser armazenado com segurança. Alguém com acesso a esses arquivos pode se passar por você. No ambiente de CERTIFICAÇÃO você poderá obter o pacote de acessos através da API abaixo:

```http
POST /api/acesso/autosservico/stvm HTTP/1.1
Host: apib3i-cert.b3.com.br
Content-Type: application/json
{
"nome" : "Nome da Empresa",
"documento": "42451170000132",
"email": "email@emailcom.br"
}
```

**Onde:**

| PDF | Atributo | Tipo | Obrigatório | Pode ser vazio/nulo? | Restrições |
| --- | --- | --- | --- | --- | --- |
| [1][pdf-1] | `"nome"` | String | Sim | Não | Máximo 120 caracteres |
| [1][pdf-1] | `"documento"` | String | Sim | Não | CNPJ válido, apenas números |
| [1][pdf-1] | `"email"` | String | Sim | Não | Email válido (&#42;@&#42;.&#42;&#42;) |

Ao consumir essa API com sucesso, você receberá o retorno:

[1][pdf-1] **HTTP Status**

200 OK

[1][pdf-1] **Corpo**

```json
{
     "status": "Sucesso",
     "mensagem": "O pacote de acesso foi enviado para o email informado."
}
```

<a id="p-2"></a>

> PDF: [2][pdf-2]

E será enviado para o email informado no corpo da requisição, o seguinte email:

![Figura 1 do PDF, página 2](<API Autenticação (Obrigatório) - Configuração de API do Custodiante - figura 2.png>)

O anexo é um arquivo compactado (.zip) chamado "Pacote de acesso &#42;" . Ele contém os arquivos:

- #.cer, #.key, #.p12 e #_senha_p12.txt (certificados digitais e senha)

- #_client_id_secret.txt (client_id e client_secret)

(# se refere ao atributo "documento" informado na requisição e &#42; se refere ao atributo "nome" informado na requisição).

<a id="sec-2"></a>

## Passo 2 - Obter token de autorização

Para obter o token de autorização à API, precisamos do client_id e client_secret que foram obtidos no passo anterior e consumir a seguinte API:

```http
POST /4bee639f-5388-44c7-bbac-cb92a93911e6/oauth2/v2.0/token HTTP/1.1
Host: login.microsoftonline.com
Content-Type: application/x-www-form-urlencoded
grant_type=client_credentials&client_id=0c991613-4d90-454d-8685-
d466a47669cb&client_secret=3OPOIdg6KDMeWUE-hLf0_b5T6__VFe82-u&scope=98ddf4b0-f66d-
4c96-97ea-9e30306599e7%2F.default
```

**Onde:**

| PDF | Atributo | Tipo | Obrigatório | Pode ser vazio/nulo? | Restrições |
| --- | --- | --- | --- | --- | --- |
| [2][pdf-2] | `"grant_type"` | String | Sim | Não | Valor fixo "client_credentials" |
| <a id="p-3"></a>[3][pdf-3] | `"client_id"` | String | Sim | Não | String "Client_ID" recebida no arquivo #_client_id_secret.txt |
| [3][pdf-3] | `"client_secret"` | String | Sim | Não | String "Secret" recebida no arquivo #_client_id_secret.txt |
| [3][pdf-3] | `"scope"` | String | Sim | Não | Valor fixo "98ddf4b0-f66d-4c96-97ea- 9e30306599e7/.default" necessário ser URL encoded, então o / fica "%2F". |

Ao consumir essa API com sucesso, você receberá o retorno:

[3][pdf-3] **HTTP Status**

200 OK

[3][pdf-3] **Corpo**

```json
{
   "token_type": "Bearer",
   "expires_in": 3599,
   "ext_expires_in": 3599,
   "access_token":    "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1 doWHNsSFJfS1hFZyJ9.eyJhdWQiOiI5OGRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTc iLCJpc3MiOiJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vNGJlZTYzOWYtNTM4OC00N GM3LWJiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4MTcsIm5iZiI6MTYyNzY1 NzgxNywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4TmwxWFIrQV FBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEiLCJv aWQiOiI0NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJVQW4y UHVTNGhUeDBTN3JNdVNxVGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiIsInN1YiI6IjQ 1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ0ODJjMzg5NzFjOSIsInRpZCI6IjRiZWU2MzlmLTUzO DgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbEZtc2tlTEF5a1pjcXcwQUEiLCJ2ZXIi OiIyLjAifQ.B-5n4jm3WaEdxoPt- iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5FMxj Hj035N4SjgjBVQTkiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjSRhy0ZC BTh-Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4- twQQi2KcWJNkpdRsXkUnkC- M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g"
}
```

**Onde:**

| PDF | Atributo | Restrição |
| --- | --- | --- |
| [3][pdf-3] | `"token_type"` | Exibe o tipo de token de segurança que foi emitido. Sempre será "Bearer". |
| <a id="p-4"></a>[4][pdf-4] | `"expires_in"` | "ext_expires_in": Tempo de validade do token em segundos. Depois desse tempo NÃO será mais válido, sendo necessária a geração de um novo token. Sempre será "3599" segundos (1 hora). |
| [4][pdf-4] | `"accesss_token"` | Token de autorização. Será necessário informá-lo no cabeçalho da requisição da API que deseja consumir. |

<a id="sec-3"></a>

## Passo 3 - Chamar API para validar a autenticação e autorização.

Para consumir a API de validação vamos precisar apresentar do conjunto de certificados e senha obtidos no passo 1 e o token de acesso, obtido no passo anterior (atributo "access_token"). O token deverá ser apresentado num cabeçalho "Authorization", com conteúdo "Bearer + espaço + access_token".

```http
GET /api/acesso/healthcheck HTTP/1.1
Host: apib3i-cert.b3.com.br:2443
Authorization: Bearer
eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1hFZyJ9.eyJhdWQiOiI5O
GRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTciLCJpc3MiOiJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ub
GluZS5jb20vNGJlZTYzOWYtNTM4OC00NGM3LWJiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4
MTcsIm5iZiI6MTYyNzY1NzgxNywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4Tmwx
WFIrQVFBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEiLCJvaWQiOiI0
NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJVQW4yUHVTNGhUeDBTN3JNdVNx
VGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiIsInN1YiI6IjQ1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ
0ODJjMzg5NzFjOSIsInRpZCI6IjRiZWU2MzlmLTUzODgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbE
Ztc2tlTEF5a1pjcXcwQUEiLCJ2ZXIiOiIyLjAifQ.B-5n4jm3WaEdxoPt-
iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5FMxjHj035N4SjgjBVQT
kiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjSRhy0ZCBTh-
Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4-
twQQi2KcWJNkpdRsXkUnkC-M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g
```

A apresentação de certificado de cliente (Mutual SSL Authentication) pode ser implementada de várias formas, de acordo com a linguagem de sua aplicação (JAVA, C#, Python etc) ou software de requisição HTTP (Postman, JMETER, cURL etc) que esteja usando. Para fins didáticos, mostraremos como executar essa requisição apresentando certificado de cliente utilizando cURL de uma máquina Linux:

<a id="p-5"></a>

> PDF: [4][pdf-4], [5][pdf-5]

```bash
curl \
--cert #.cer:SENHA \
--key #.key \
--k --request GET 'https://apib3i-cert.b3.com.br:2443/api/acesso/healthcheck' \
--header 'Authorization: Bearer
eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1hFZyJ9.eyJhdWQiOiI5O
GRkZjRiMC1mNjZkLTRjOTYtOTdlYS05ZTMwMzA2NTk5ZTciLCJpc3MiOiJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ub
GluZS5jb20vNGJlZTYzOWYtNTM4OC00NGM3LWJiYWMtY2I5MmE5MzkxMWU2L3YyLjAiLCJpYXQiOjE2Mjc2NTc4
MTcsIm5iZiI6MTYyNzY1NzgxNywiZXhwIjoxNjI3NjYxNzE3LCJhaW8iOiJFMlpnWUVoL3FybGpvZkZ6NnczTEV4Tmwx
WFIrQVFBPSIsImF6cCI6IjBjOTkxNjEzLTRjOTAtNDU0ZC04Njg1LWQ0NjZhNDc2NjljYiIsImF6cGFjciI6IjEiLCJvaWQiOiI0
NTg5NDEzOC1jMmE2LTQ2MjEtYWUxNi1kNDgyYzM4OTcxYzkiLCJyaCI6IjAuQVJVQW4yUHVTNGhUeDBTN3JNdVNx
VGtSNWhNV21ReVFURTFGaG9YVVpxUjJhY3NWQUFBLiIsInN1YiI6IjQ1ODk0MTM4LWMyYTYtNDYyMS1hZTE2LWQ
0ODJjMzg5NzFjOSIsInRpZCI6IjRiZWU2MzlmLTUzODgtNDRjNy1iYmFjLWNiOTJhOTM5MTFlNiIsInV0aSI6Ikhtb2xvbE
Ztc2tlTEF5a1pjcXcwQUEiLCJ2ZXIiOiIyLjAifQ.B-5n4jm3WaEdxoPt-
iZ5A4FCWH5IyNaKDn8rTDgOlLJqr7PAxTevxmOSy4lEpfL3bEpGY78C2TBt1qWAMoJmUfHp5FMxjHj035N4SjgjBVQT
kiA1cFSeirlb1w7SKtJLyIC8ivT0sjridja4PVLdqDkQhd4qAtLtCnNEI7d7XjSRhy0ZCBTh-
Ioa8GSvWFJqz5c_bTnK80lL_4LxGWNLiXfN6eIgm2ISJsHP0Pti7JTty4HD3TrCbO6o6BpG4-
twQQi2KcWJNkpdRsXkUnkC-M892Ml42KGz0f_pV0hmgisrx9FPf5Q9QKfIqt9LrLABc8lQLhy5wZPYB3ZO5PGg1g'
```

**Onde:**

```text
#.cer = Arquivo obtido no passo 1, dentro "Pacote de acesso *.zip".
#.key = Arquivo obtido no passo 1, dentro "Pacote de acesso *.zip".
SENHA = String obtida no passo 1, dentro do arquivo #_senha_p12.txt que está no "Pacote de acesso *.zip"
```

O retorno da API será:

[5][pdf-5] **HTTP Status**

200 OK

[5][pdf-5] **Corpo**

```json
{
   "status": "Sucesso",
   "mensagem": "Autenticação e autorização do usuário # validado com sucesso"
}
```

&#42; atributo "nome" apresentado na requisição do passo 1. # atributo "documento" apresentado na requisição do passo 1.

<a id="sec-4"></a>

## Passo 4 – Receber Autenticação de Portabilidade do Investidor.

Para receber a autenticação de portabilidade do investidor (serviço fornecido pelo custodiante de origem a ser consumido pelo B3 Investidor), a rota deve estar no seguinte formato: url_custodiante/api/request- authorizations/v1/investors.

A seguir, os dados transmitidos (payload) que o B3 Investidor envia para o custodiante.

<a id="p-6"></a>

> PDF: [5][pdf-5], [6][pdf-6]

```json
{
  "data": {
    "requestTransactionId": "B3i-202103010001",
    "transactionTypeCode": 1,
    "investorName": "André",
    "accountNumber": 12345,
    "document": {
      "documentNumber": "99999999999",
      "documentTypeName": "CPF"
    },
    "transactionDateTime": "2021-10-21T14:00:00.001Z",
    "transactionExpirationDateTime": "2021-10-23T14:00:00.001Z",
    "custodianCode": "9999",
    "custodianCodeDestination": "0000",
    "assets": [
      {
        "assetCode": "PETR4",
        "assetQuantity": 5000,
        "eventValue": 150.5
      }
    ]
  }
}
```

**Onde:**

| PDF | Atributo | Tipo | Descrição |
| --- | --- | --- | --- |
| [6][pdf-6] | `"requestTransactionId"` | String | Código de transação gerado pelo B3 Investidor. |
| [6][pdf-6] | `"transactionTypeCode"` | Integer | Código do tipo de transação. Para STVM será sempre 1. |
| [6][pdf-6] | `"investorName"` | String | Nome do investidor. |
| [6][pdf-6] | `“accountNumber”` | String | Conta de origem escolhida para a transferência. |
| [6][pdf-6] | `“documentNumber”` | String | Documento do investidor. |
| [6][pdf-6] | `“documentTypeName”` | String | Documento de identificação do investidor: |
| [6][pdf-6] | `“transactionDateTime”` | String | Data e hora em que a transação ocorreu. String com data e hora de acordo com a especificação RFC-3339, sempre utilizando o fuso horário UTC (formato de hora UTC). |
| [6][pdf-6] | `“transactionExpirationDateTime”` | String | Data e hora de expiração da transação. |
| [6][pdf-6] | `“custodianCode”` | String | Código de identificação do custodiante de origem. |
| <a id="p-7"></a>[7][pdf-7] | `“custodianCodeDestination”` | String | Código de identificação do custodiante de destino. |
| [7][pdf-7] | `“assetCode”` | String | Código do ativo. |
| [7][pdf-7] | `“assetQuantity”` | Decimal | Quantidade do ativo a transferir. |
| [7][pdf-7] | `“eventValue”` | Decimal | Valor do evento provisionado a transferir. Observação: Se o ativo for um evento provisionado, enviamos o atributo eventValue. Caso contrário, enviamos o atributo assetQuantity. |

<a id="sec-5"></a>

## Passo 5 – Confirmar/Negar Autenticação de Portabilidade do Investidor.

Para confirmar ou negar a autenticação de portabilidade do investidor (serviço fornecido pela B3 a ser consumido pelo custodiante de origem) utilizar o serviço: https://apib3i-cert.b3.com.br:2443/api/response- authorizations/v1/tokens

Importante: para esta requisição é necessário enviar o token de autorização obtido no passo 3.

A seguir, os dados transmitidos (payload) que o B3 Investidor espera receber do custodiante.

```json
{
  "data": {
    "requesterTransactionId": "B3i-202103010001",
    "requestedTransactionId": "BTG-909103090009",
    "documentNumber": "99999999999",
    "authorizationToken": "155082098e134fa14279e7baa4cf8270",
    "transactionDateTime": "2021-03-30T14:00:00.001Z"
  },
  "errors": [
    {
      "code": null,
      "title": null,
      "detail": null
    }
  ]
}
```

<a id="p-8"></a>

> PDF: [8][pdf-8]

**Onde:**

| PDF | Atributo | Tipo | Descrição |
| --- | --- | --- | --- |
| [8][pdf-8] | `"requesterTransactionId"` | String | Código de transação enviado pelo B3 Investidor. |
| [8][pdf-8] | `"requestedTransactionId"` | String | Código de transação gerado pelo custodiante. |
| [8][pdf-8] | `"documentNumber"` | String | Documento do investidor enviado pelo B3 Investidor. |
| [8][pdf-8] | `“authorizationToken”` | String | Token de autorização da portabilidade de ativos. |
| [8][pdf-8] | `“transactionDateTime”` | String | Data e hora da resposta. |
| [8][pdf-8] | `“code”` | String | Código do erro. |
| [8][pdf-8] | `“title”` | String | Breve mensagem do erro. |
| [8][pdf-8] | `“detail”` | String | Informações complementares sobre erro. |

**Observações:**

- O atributo “erros” deve ser preenchido somente se o investidor negar a portabilidade. Caso contrário, enviá-lo vazio, exemplo: “error”: [].

- Considerar o sucesso da confirmação somente se o B3 Investidor retornar o status 200. Caso contrário, apresentar uma mensagem para o usuário e reenviar a confirmação.

<a id="sec-6"></a>

## Passo 6 – Configurações e Credenciais do Custodiante.

Para o funcionamento da integração é necessário que o custodiante configure o Mutual SSL e disponibilize um serviço que retorne um token JWT válido para a requisição da chamada descrita no passo 4.

Sendo assim, se faz necessário que nos informem os dados abaixo, assim que disponíveis:

- URL para o B3 Investidor obter o token;

- Client Id e Client Secret para obter o token&#42;;

- URL do serviço para que o B3 Investidor envie a autorização (formato url_custodiante/api/request- authorizations/v1/investors);

- Certificado para configuração do mutual SSL (padrão .pfx + senha, no formato PKCS #12);

&#42;sem utilização de qualquer tipo de encoding para mascaramento das informações de client id e secret id a serem enviadas na obtenção do token.

[pdf-1]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=1>
[pdf-2]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=2>
[pdf-3]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=3>
[pdf-4]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=4>
[pdf-5]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=5>
[pdf-6]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=6>
[pdf-7]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=7>
[pdf-8]: <../../../fontes-oficiais/historico/b3i/API Autenticação (Obrigatório) - Configuração de API do Custodiante.pdf#page=8>
