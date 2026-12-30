# FLUXO STVM: contratos com a B3 via GiM (seções 3.1 e 3.2)

Parte do mapa de integração da STVM. Índice, regras de uso e de manutenção: [FLUXO.md](../FLUXO.md), seção 0.

## 3. Contratos entre as aplicações

### 3.1 Orquestrador → GiM → B3 (mensagens de saída)

Envelope comum, enviado por HTTP ao GiM (após passar pela fila I05):

| Lado | Tipo | Arquivo |
| --- | --- | --- |
| Orquestrador | `Sese037OutboundMessageDTO` / `TransferCommand023Request` / `TransferStatusAdvice024Request` / `CancellationRequest020Request` / `CancellationStatusAdviceRequest` / `Bvmf800ApprovalRequest` | `Toro.STVM.Orquestrador: src/business/dto/imercado/sese037-outbound.dto.ts`, `src/business/entities/imercado/*.entity.ts`, `src/business/contracts/proxies/b3` |
| GiM | `MessageRequestDto<T>` (`Id`, `OriginOrganizations`, `DestinationOrganizations`, `RelatedTo?`, `CorrelationId?`, `Body`) | `Toro.iMercado.Gateway: src/Toro.iMercado.Gateway.Fix/Dto/MessageRequestDto.cs` |

| Endpoint GiM | `T` no GiM (tipo ISO) | Tipo no Orquestrador (`B3_MESSAGE_TYPES`) |
| --- | --- | --- |
| `/api/sese037` | `TransferNotification` (`sese.037.001.06`) | `Sese037` = `sese.037.001.06` |
| `/api/sese023` | `TransactionInstruction` (`sese.023.001.09`) | `Sese023` = `sese.023.001.06` (alias `sese.023.001.09`) |
| `/api/sese024` | `TransactionStatusAdvice` (`sese.024.001.10`) | `Sese024` = `sese.024.001.09` (alias `sese.024.001.10`) |
| `/api/sese025` | `TransactionConfirmation` (`sese.025.001.09`) | `Sese025` = `sese.025.001.06` (alias `sese.025.001.09`); o Orquestrador não envia |
| `/api/sese020` | `CancellationNotification` (`sese.020.001.06`) | `Sese020`; o Orquestrador bloqueia o envio (`SESE020_OUTBOUND_NOT_ALLOWED_MESSAGE`) |
| `/api/sese027` | `CancellationStatusNotification` (`sese.027.001.05`) | `Sese027` |
| (não existe) | — | `Bvmf800` = `BVMF.800` → `POST /api/bvmf800` |

As versões são reconciliadas por `B3_MESSAGE_TYPE_ALIASES`/`normalizeB3MessageType`
(`Toro.STVM.Orquestrador: src/business/contracts/protocols/b3.constants.ts`).

Campos que mudam entre os lados:

- **Casing:** o Orquestrador manda camelCase, e o ASP.NET Core desserializa sem diferenciar maiúsculas.
- **Campos extras:** o `body.assets[]` (lista com `commonId`, `assetGroup`, `quantityToTransfer`...) e o `body.action` (`MATCH`/`REJT`)
  do `Sese037OutboundDTO` não existem no `TransferNotification` do GiM, que os ignora. O que vai para a B3 é o formato
  "legado" (`asset`, `quantity`, `page`, `originParty`...).
- **Campos obrigatórios:** as propriedades do `TransferNotification` são `required` em C#. Faltar `asset`, `page`, `originParty`,
  `destinationParty`, `otherParty` ou `declineReasons` faz a desserialização falhar (HTTP 400). Os mesmos campos são
  opcionais no DTO TS.
- **`status.id`:** `ProprietaryStatus.Id` (`string`) = código `ExternalPortfolioTransferStatusCode` (`0001`, `0004`, `0006`, `0008`, `0017`...).
- **`type`:** enum `TransferType` (`0` = saída/`Outgoing`, `1` = entrada/`Incoming`), igual nos dois lados.

Exemplo de sese.037 de saída (dados fictícios):

```json
{
  "id": "TORO2026111100000000000000000000001",
  "type": "sese.037.001.06",
  "date": "2026-11-11T13:00:00.000Z",
  "correlationId": "c0ffee00-0000-4000-8000-000000000001",
  "originOrganizations": [{ "id": "1-99", "scheme": "47", "issuer": "56" }],
  "destinationOrganizations": [{ "id": "B3", "scheme": "47", "issuer": "56" }],
  "relatedTo": "20261111120000000001",
  "body": {
    "protocolNumber": "20261111120000000001-070080108-6000",
    "type": 1,
    "status": { "id": "0001", "issuer": "B3" },
    "totalPortability": false,
    "asset": { "type": 28, "isin": null, "ticker": "CRA0000000X", "distributionId": 0 },
    "quantity": 10,
    "unitPrice": 0,
    "earningValue": 0,
    "dealPrice": 0,
    "page": { "number": 1, "last": true },
    "originParty": { "id": "...", "issuer": "...", "scheme": "...", "document": null, "name": null, "number": "70080.10-8", "subAccount": 0 },
    "destinationParty": { "id": "...", "issuer": "...", "scheme": "...", "document": null, "name": null, "number": "26886.10-5", "subAccount": 0 },
    "otherParty": { "id": "00000000000", "name": "CLIENTE TESTE", "issuer": "...", "scheme": "...", "birthDate": null, "countryOfBirth": null, "maritalStatus": null, "email": null },
    "declineReasons": [],
    "assets": [{ "commonId": "20261111120000000001-070080108-6000", "assetCode": "CRA0000000X", "assetGroup": "RENDA_FIXA", "quantityToTransfer": 10 }]
  }
}
```

### 3.2 B3 → GiM → Orquestrador (mensagens de entrada, fila I08)

| Lado | Tipo | Arquivo |
| --- | --- | --- |
| GiM (publica) | `MessageDto<object>`: `Id` (= `ClOrdID` FIX), `CorrelationId` (= `CorrelationClOrdID` ou `Id`), `Type` (= `MessageID` FIX), `Party{Id,Source,Role}`, `OnBehalfOf{CompId,SubId}`, `DeliverTo{CompId,SubId}`, `Body` = `MessageEnvelope<object>{ Header: MessageHeader, Message }` | `Toro.iMercado.Gateway: src/Toro.iMercado.Gateway.Fix/Dto/MessageDto.cs`, `src/Toro.iMercado.Messaging/Models/MessageEnvelope.cs`, `MessageHeader.cs` |
| Orquestrador (consome) | `IMercadoDeliveryMessage<T>` (`id`, `correlationId`, `type`, `party`, `onBehalfOf`, `deliverTo`, `body{ header, message }`) | `Toro.STVM.Orquestrador: src/business/entities/imercado/imercado-delivery-message.entity.ts` |

Mensagens que o GiM converte (`XmlMessageSerializer.ToMessage`) e o use case que as trata no Orquestrador
(`process-imercado-delivery.handler.ts`):

| Tipo ISO | Modelo no GiM | DTO no Orquestrador | Use case |
| --- | --- | --- | --- |
| `sese.037.001.06` | `TransferNotification` (+ suplemento `PortfolioTransferNotificationV06SSupplementDocument`) | `Sese037InboundDTO` (`src/business/dto/imercado/sese037-inbound.dto.ts`) | `ProcessInboundSese037UseCase` |
| `sese.023.001.09` | `TransactionInstruction` | — | Sem handler no `imercado-delivery-worker` (o dispatcher só registra sese.017/020/024/025/027/037 e tsmt.016); a sese.023 é tratada como saída (`ProcessIMercadoSese023UseCase`, `src/business/use-cases/imercado/outbound/process-sese-023.use-case.ts`) |
| `sese.024.001.10` | `TransactionStatusAdvice` (`Id`, `Txid`, `ProtocolNumber`, `Status` string, `Reasons[{Description}]`) | `TransferStatusAdvice024` (aceita `status` como objeto `{code,id,issuer}` e `reasons`/`reason`) | `ProcessInboundSese024UseCase` |
| `sese.025.001.09` | `TransactionConfirmation` | (tipado no use case) | `ProcessInboundSese025UseCase` (liquidação, débito/crédito no Virtual Finance) |
| `sese.020.001.06` | `CancellationNotification` | `Sese020` DTO | `ProcessIMercadoSese020UseCase` |
| `sese.027.001.05` | `CancellationStatusNotification` | `Sese027CancellationStatusDto` | `ProcessInboundSese027UseCase` |
| `tsmt.016.001.03` | `ErrorReport` (`Id`, `Date`, `Errors[{Id,Description}]`) | — | `ProcessInboundTsmt016UseCase` (erro de infraestrutura/XML) |
| `sese.017.001.03` | não mapeado no GiM (vai só o header, com warning) | — | `ProcessInboundSese017UseCase` |
| `imercado.gateway.ack` | não gerado pelo GiM | — | `ProcessIMercadoGatewayAckUseCase` (`A CONFIRMAR` a origem) |

Campos da sese.037 de entrada (`TransferNotification` ↔ `Sese037InboundDTO`):

- Na fronteira GiM ↔ Orquestrador, COE conserva o ticker `COE+…` e sai com categoria `OUTROS`; o
  vínculo local é RF, com código CETIP sem o prefixo. Ver `coe-asset.util.ts`,
  `imercado-portability-mapper.service.ts` e `sese037-status-assets.builder.ts`. O tipo do documento do investidor
  usa o número normalizado e o `scheme` como reserva (`investor-document-type.util.ts`).
- A releitura para revalidar o CommonID e para resolver a conta adquirente usa `body.message` da notificação
  gravada (`sese037-stored-message.util.ts`). Não é nova chamada ao GiM.

| Campo (JSON) | Tipo | Significado |
| --- | --- | --- |
| `protocolNumber` | string | Protocolo do item: `<protocolo 20 dígitos>-<conta CETIP 9 dígitos>-<item>` em RF de balcão; vira o `commonId` oficial |
| `type` | int | `TransferType` 0 = saída, 1 = entrada |
| `status` | `{ id, issuer }` | `ExternalPortfolioTransferStatusCode` (null/0008 entrada, 0001, 0004 liquidação, 0006/0005/0017 recusa, 0009 erro, 0016 aceite total...) |
| `asset` | `{ type, isin, ticker, distributionId }` | `type` = `ExternalSecurityClassificationCode` (numérico) |
| `quantity`, `unitPrice`, `earningValue`, `dealPrice`, `averagePrice` | decimal | Em RF de balcão o `unitPrice` costuma vir 0 |
| `totalPortability` | bool? | Portabilidade total |
| `category` | string? | Ex.: `BALCAO` |
| `page` | `{ number, last }` | Paginação dos itens; na última página `number` = total de itens |
| `originParty` / `destinationParty` | `Party{ id, issuer, scheme, document, name, number, subAccount }` | `number` = CBLC (listados) ou conta CETIP `NNNNN.NN-N` (balcão) |
| `otherParty` | `OtherParty` | Investidor (CPF/CNPJ em `id`) |
| `declineReasons[]` | `{ id, issuer, observation }` | `ExternalReasonRejectionCode` + texto |
| `txidOrigin`, `txidDestination` | string? | `txidOrigin` vira o `TxIdB3` do ativo |
| `statementDate`, `tradeDate`, `settlementDate` | DateTime (ISO, UTC) | — |
| `movementNumber`, `transferReason`, `corporateActionEventId`, `transactionType` | — | `transactionType` = tipo da transação B3 (gravado em `TransactionTypeCode`) |

Divergências entre os lados:

- `header.relatedTo`: o GiM publica um **objeto** (`RelatedTo{ Id, Type, Date, OriginOrganizations, DestinationOrganizations }`),
  e o Orquestrador tipa como `string | null`. O handler trata os dois formatos (`resolveRelatedToId`), mas o
  `resolveInboundRelatedTo` da sese.037 (`src/business/use-cases/imercado/inbound/sese-037/resolver/process-sese-037.resolver.ts`)
  chama `.trim()` direto (ver seção 9).
- Os enums do GiM são serializados como número (sem `JsonStringEnumConverter`).
- As datas saem em ISO 8601; o GiM usa `session.Now.ToUniversalTime()` no header.

Exemplo do que chega na `toro-imercado-delivery-<stage>.fifo` (fictício):

```json
{
  "id": "B3000470202611111649251111055747647",
  "correlationId": "B3000470202611111649251111055747647",
  "type": "sese.037.001.06",
  "party": { "id": "...", "source": "D", "role": 0 },
  "onBehalfOf": { "compId": "", "subId": "..." },
  "deliverTo": { "compId": "", "subId": "..." },
  "body": {
    "header": {
      "id": "B3000470202611111649251111055747647",
      "type": "sese.037.001.06",
      "date": "2026-11-11T17:57:47.6Z",
      "originOrganizations": [{ "id": "B3", "scheme": "47", "issuer": "56" }],
      "destinationOrganizations": [{ "id": "1-4015", "scheme": "47", "issuer": "56" }],
      "relatedTo": null
    },
    "message": {
      "protocolNumber": "20261111150426152907-070080108-6000",
      "type": 1,
      "status": { "id": "0008", "issuer": "B3" },
      "asset": { "type": 28, "isin": null, "ticker": "CRA0000000X", "distributionId": 0 },
      "quantity": 10, "unitPrice": 0, "earningValue": 0, "dealPrice": 0, "averagePrice": null,
      "totalPortability": false, "category": "BALCAO",
      "page": { "number": 1, "last": true },
      "originParty": { "id": "...", "issuer": "...", "scheme": "...", "document": null, "name": null, "number": "70080.10-8", "subAccount": 0 },
      "destinationParty": { "id": "...", "issuer": "...", "scheme": "...", "document": null, "name": null, "number": "26886.10-5", "subAccount": 0 },
      "otherParty": { "id": "00000000000", "name": "CLIENTE TESTE", "issuer": "...", "scheme": "...", "birthDate": null, "countryOfBirth": null, "maritalStatus": null, "email": null },
      "address": null, "declineReasons": [],
      "txidOrigin": "202611110000001", "txidDestination": null,
      "statementDate": "2026-11-11T00:00:00Z", "tradeDate": null, "settlementDate": "2026-11-11T00:00:00Z",
      "statement": null, "movementNumber": null, "transferReason": null, "corporateActionEventId": null, "transactionType": 4
    }
  }
}
```

O worker grava toda mensagem recebida em `[dbo].[IMercadoDeliveryMessages]` e descarta reentregas já
`PROCESSED`/`IGNORED` (por `messageId` e por `HeaderId` + tipo).
