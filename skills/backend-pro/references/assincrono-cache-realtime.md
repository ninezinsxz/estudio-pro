# Assíncrono, cache, realtime e rate limiting

## Filas e jobs
- Use fila para trabalho que não precisa ser síncrono: e-mail, geração de PDF, processamento de webhook pesado, relatórios.
- Opções: pgmq/pg-boss (Postgres), BullMQ (Redis), QStash/Inngest (serverless), Supabase Edge Functions agendadas.
- Jobs **idempotentes** (podem reexecutar), com retry exponencial, dead-letter queue e limite de tentativas.
- Agendados (cron) com trava para não rodar em paralelo em múltiplas instâncias.

## Cache
- Camadas: CDN/edge (resposta HTTP), cache de aplicação (Redis), memo em processo (cuidado em serverless).
- `Cache-Control` correto; `stale-while-revalidate` para dados que toleram leve defasagem.
- **Invalidação** explícita por chave/tag ao escrever; nunca cacheie dados privados em cache compartilhado sem a chave do usuário.
- Em Next.js, confira a estratégia de cache da versão instalada (revalidate/tags) antes de usar.

## Realtime
- WebSocket, Server-Sent Events, ou Supabase Realtime/Pusher/Ably conforme a stack.
- Autorize a inscrição (o cliente só recebe o que pode ver — reforce com RLS no caso do Supabase).
- Reconexão com backoff; heartbeat; limite de conexões por usuário.

## Rate limiting
- Aplique em login, cadastro, recuperação de senha, OTP, checkout, webhooks e endpoints caros.
- Por IP **e** por conta; janela deslizante ou token bucket; resposta `429` com `Retry-After`.
- Implementação: Redis/Upstash, ou tabela no Postgres com função (ex.: cliente admin do Supabase só para isso).
- Combine com CAPTCHA (Turnstile) após falhas e com WAF/bot protection na borda (Cloudflare).

## Idempotência (transversal)
Toda operação repetível guarda a chave e o resultado: webhook (`external_id`), pedido (`idempotency_key`),
job (id do trabalho). Reexecução retorna o mesmo resultado sem efeito colateral duplicado.
