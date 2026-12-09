# Observabilidade, testes e resiliência

## Logs
- **Estruturados** (JSON) com nível, timestamp, requestId/traceId, userId (quando houver) e domínio.
- **Nunca** logue senha, token, cartão, CVV, segredo ou PII desnecessária. Mascare.
- Correlacione logs com o trace (mesmo id) para seguir uma requisição ponta a ponta.

## Auditoria (ações administrativas e financeiras)
Tabela `audit_logs` append-only: quem, o quê, quando, de onde (IP/UA), valores antes/depois (sem dados sensíveis).
Login, falha de login, mudança de permissão, operações de dinheiro e ações de admin geram registro.

## Métricas e tracing
- Métricas RED (Rate, Errors, Duration) por endpoint; USE (Utilization, Saturation, Errors) por recurso.
- Tracing distribuído (OpenTelemetry) nas chamadas a banco e terceiros.
- Erros em runtime: Sentry (ou equivalente) com release e sourcemaps privados; alertas para taxa de erro e latência.
- Uptime/monitor sintético nos fluxos críticos (login, checkout).

## Testes de back-end (pirâmide)
- **Unitários**: regras de domínio puras (service), validação Zod, cálculos financeiros em centavos.
- **Integração**: repository contra um Postgres real (container/branch de teste), incluindo **testes de RLS** (usuários diferentes).
- **Contrato**: resposta de API bate com o schema; contratos com provedores externos (sandbox/mocks gravados).
- **E2E de back-end**: fluxo de pedido→webhook→liberação, com idempotência (reenvio não duplica).
- Rode numa base recriada por teste (`db:test`/`db:reset`); nada de serviço real de pagamento (use sandbox).

## Resiliência
- **Timeouts** em toda chamada externa; **retry** com backoff exponencial + jitter só em erros transitórios e operações idempotentes.
- **Circuit breaker** para dependência instável; **fallback** e degradação graciosa.
- **Transações**: tudo-ou-nada; evite efeitos colaterais fora da transação antes do commit (use outbox para eventos).
- **Concorrência**: locks/`SELECT ... FOR UPDATE`, constraints únicas e `ON CONFLICT` para corrida (cupom, saldo, reserva de estoque).
- Validação de limites (payload, página, upload) para evitar consumo irrestrito de recursos.
