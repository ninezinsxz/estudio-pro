# Escalabilidade e infraestrutura (DevOps)

## Escala
- Comece simples; meça antes de escalar. Gargalo quase sempre é o banco (queries, conexões).
- **Pool de conexões** (PgBouncer/Supabase pooler) — essencial em serverless, onde cada função abriria conexões demais.
- **Read replicas** para leitura pesada; escrita no primário. Cache para aliviar leitura repetida.
- Stateless na aplicação (sessão em cookie/Redis, não em memória do processo) para escalar horizontalmente.
- Trabalho pesado para fila/worker; não bloqueie a requisição do usuário.
- Teste de carga (k6/Artillery) com metas de p95/p99 **antes** de lançar algo crítico — sem DoS em terceiros.

## Edge e CDN
- Assets estáticos com hash e `immutable`; HTML/ISR na borda quando possível.
- Funções de edge para redirecionamento, auth leve e personalização de baixo custo.
- WAF/rate limit/bot protection na borda (Cloudflare).

## CI/CD
- Pipeline: lint → typecheck → testes (unit/integração/RLS) → build → E2E → deploy. Falhou, não sobe.
- `npm ci` (lockfile); cache de dependências; migrations aplicadas de forma controlada no deploy.
- **Proibido sem aprovação expressa**: deploy de produção, alterações destrutivas em produção, ativar pagamentos reais.
- Previews isolados (sem dados de produção), protegidos por senha.

## Infra como código e configuração
- IaC (Terraform/Pulumi/config do provedor) versionado; ambientes reproduzíveis.
- **Secrets** só em cofre/variáveis de ambiente do provedor, separados por ambiente; nunca no cliente, nunca commitados,
  nunca com prefixo público (`NEXT_PUBLIC_`/`EXPO_PUBLIC_`). Rotação definida. `.env.example` sem valores reais.
- Contêineres/serverless com menor privilégio; imagens escaneadas (Trivy).

## Confiabilidade
- **Backups** automáticos **testados** (faça um restore de verdade periodicamente) e point-in-time recovery no banco.
- **Disaster recovery**: RTO/RPO definidos; runbook de incidente.
- **Feature flags** para rollout gradual e kill switch; migrações expand/contract (ver `banco-de-dados.md`).
- Health checks e readiness; autoscaling com limites; orçamento de custo monitorado.
