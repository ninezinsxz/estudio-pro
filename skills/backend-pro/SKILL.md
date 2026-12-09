---
name: backend-pro
description: Base de conhecimento de back-end de nível sênior para sites e apps — arquitetura (monólito modular, DDD leve, camadas), design de APIs (REST, GraphQL, tRPC, RPC, versionamento, contratos, Zod), banco de dados (PostgreSQL, modelagem, índices, transações, RLS, migrations zero-downtime, dinheiro em centavos e ledger append-only), pagamentos e webhooks idempotentes, filas/jobs, cache, realtime, storage, rate limiting, observabilidade, testes de back-end, escalabilidade e infra/DevOps (CI/CD, IaC, secrets, backup/DR). Use ao projetar, implementar, revisar ou escalar qualquer servidor, API ou banco.
---

# Back-end Pro — base de conhecimento

Biblioteca do back-end do estúdio. **Leia só a referência que a tarefa pede.**

| Preciso de… | Leia |
|---|---|
| Arquitetura, camadas, estrutura de pastas, DDD leve | `references/arquitetura.md` |
| Projetar APIs (REST/GraphQL/tRPC), contratos, erros, paginação | `references/apis.md` |
| Modelagem, índices, transações, RLS, migrations, dinheiro/ledger | `references/banco-de-dados.md` |
| Pagamentos, pedidos, webhooks, idempotência, estados financeiros | `references/pagamentos-e-webhooks.md` |
| Filas/jobs, cache, realtime, rate limiting | `references/assincrono-cache-realtime.md` |
| Logs/auditoria, métricas, tracing, testes, resiliência | `references/observabilidade-e-testes.md` |
| Escala, CDN/edge, CI/CD, IaC, secrets, backup/DR, feature flags | `references/escala-e-infra.md` |

## Princípios
- **Servidor é a fonte da verdade.** O cliente nunca é confiável: toda autorização, preço, status e cálculo acontece no servidor.
- **Validação na borda.** Toda entrada (rota, Server Action, webhook, job, query param) passa por schema (Zod) antes de ser usada.
- **Monólito modular**, não microserviços (a menos que haja necessidade comprovada). Domínios separados, acoplamento baixo.
- **Dinheiro em centavos** (inteiro), nunca float; saldos derivam de um razão append-only, não são colunas editáveis.
- **Idempotência** em tudo que pode repetir (pagamentos, webhooks, jobs, retries).
- **Segurança por padrão**: menor privilégio, segredos fora do cliente, RLS no banco, rate limit no que é sensível, auditoria.
- **Observável**: logs estruturados, métricas, tracing e alertas desde o começo.
- **Testável**: lógica de domínio pura e coberta; integrações com contratos e sandboxes.
- Respeite o `CLAUDE.md`, a stack e as convenções do projeto. Não troque a stack nem adicione dependência sem justificar.
