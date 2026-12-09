# OWASP API Security Top 10 (2023)

| # | Risco | Como testar | Correção |
|---|---|---|---|
| API1 | **BOLA** (autorização por objeto) | Trocar IDs de recursos entre usuários de teste A e B em todos os endpoints | Checar dono em toda consulta; RLS |
| API2 | Autenticação quebrada | Endpoints sem token; tokens expirados/aceitos; JWT `alg:none`; segredo fraco | Middleware de auth padrão-negado; validar assinatura, `exp`, `aud`, `iss` |
| API3 | **Autorização por propriedade** (mass assignment / exposição excessiva) | Enviar campos extras (`role`, `is_admin`, `balance`, `price`); ver se a resposta traz campos sensíveis | Schemas Zod estritos (`.strict()`), DTO de saída explícito |
| API4 | Consumo irrestrito de recursos | `limit=100000`, payloads enormes, uploads grandes, operações caras sem limite (sem DoS real!) | Paginação máxima, limites de tamanho, rate limit, timeouts |
| API5 | Autorização por função | Usuário comum chamando endpoints de admin/`PUT`/`DELETE` | Checagem de papel no servidor em cada rota |
| API6 | Acesso irrestrito a fluxos sensíveis | Automação de compra/cupom/cadastro em massa | Rate limit por usuário/IP/dispositivo, CAPTCHA (Turnstile), detecção de abuso |
| API7 | SSRF | Parâmetros que recebem URL | Allowlist, bloqueio de IP interno |
| API8 | Configuração incorreta | CORS, verbos HTTP, erros verbosos, TLS, headers | Hardening |
| API9 | Inventário ruim | Versões antigas (`/v1`), endpoints de debug, staging público, documentação exposta | Inventário, desativar o que não é usado |
| API10 | Consumo inseguro de APIs de terceiros | Confiar cegamente em resposta/webhook externo | Validar resposta, verificar assinatura, timeouts |

## Roteiro prático
1. Mapear endpoints: rotas do código (`app/**/route.ts`, Server Actions), OpenAPI, tráfego do navegador (HAR).
2. Criar 2 usuários de teste + 1 admin de teste.
3. Para cada endpoint: sem auth → com A → com B nos recursos de A → com papel errado → campos extras → limites.
4. Server Actions do Next.js são endpoints públicos POST: cada uma precisa validar sessão, papel e entrada.
5. GraphQL: introspecção desativada em produção, limite de profundidade/complexidade, autorização por resolver.
