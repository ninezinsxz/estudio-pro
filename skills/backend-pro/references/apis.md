# Design de APIs

## Escolha do estilo
| Estilo | Quando |
|---|---|
| **REST** (Route Handlers) | Recursos claros, cache HTTP, público/externo |
| **tRPC** | Monólito TypeScript full-stack, tipos ponta a ponta sem codegen |
| **GraphQL** | Muitos clientes com necessidades diferentes; cuidado com N+1, profundidade e autorização por resolver |
| **Server Actions (Next.js)** | Mutations do próprio app; lembre: são endpoints POST públicos — validar e autorizar em cada uma |
| **RPC/filas** | Comunicação interna/assíncrona |

## Regras boas para qualquer estilo
- **Validação**: todo input por Zod (`.strict()` para rejeitar campos extras — anti mass assignment).
- **Autorização**: padrão-negado; cheque sessão, papel e **dono do recurso** (anti-IDOR) no servidor.
- **DTO de saída**: allowlist explícita de campos; nunca vaze hash de senha, tokens, dados de terceiros, custo interno.
- **Erros**: formato consistente `{ error: { code, message, details? } }`; mensagem genérica ao cliente, detalhe no log.
  Use os códigos HTTP certos (400 validação, 401 sem auth, 403 sem permissão, 404, 409 conflito, 422, 429 rate limit, 5xx).
- **Idempotência**: aceite `Idempotency-Key` em mutations que podem repetir (pagamento, criação de pedido); guarde o resultado por chave.
- **Paginação**: cursor (preferível) ou offset; **limite máximo** de itens por página; nunca liste tudo.
- **Versionamento**: `/v1` ou header; mudanças incompatíveis = nova versão; depreciar com aviso e prazo.
- **Rate limiting**: em login, cadastro, reset, checkout, webhooks e qualquer fluxo caro/sensível.
- **Timeouts e limites de tamanho** em toda chamada externa e upload.
- **CORS**: só se necessário; allowlist explícita; nunca refletir Origin com credenciais.

## REST — convenções
Substantivos no plural (`/pedidos`), verbos HTTP corretos, `GET` sem efeito colateral e cacheável, `POST`/`PATCH`/`DELETE`
para mutações, filtros por query (`?status=pago&cursor=...`), datas em ISO-8601/UTC, dinheiro em centavos + campo de moeda.

## GraphQL — cuidados
Autorização em cada resolver (não só na raiz); DataLoader contra N+1; limite de profundidade e complexidade;
introspecção desligada em produção; persisted queries quando possível.

## Documentação
Documente cada endpoint (método, auth, entrada, saída, erros) — ex.: `docs/API.md`; cada webhook em `docs/WEBHOOKS.md`.
OpenAPI/Swagger só em ambiente interno (não exponha em produção).
