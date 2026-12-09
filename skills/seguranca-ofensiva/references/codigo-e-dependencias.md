# Revisão de código seguro e supply chain

## O que procurar no código (grep inicial)
```bash
# segredos e chaves
rg -n --hidden -g '!node_modules' -e 'sk_live|sk_test|service_role|SUPABASE_SECRET|PRIVATE KEY|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36}|xox[bp]-' .
# variáveis públicas com nome suspeito
rg -n 'NEXT_PUBLIC_.*(SECRET|SERVICE|PRIVATE|TOKEN|KEY)' .
# HTML perigoso / execução dinâmica
rg -n 'dangerouslySetInnerHTML|innerHTML\s*=|eval\(|new Function\(|child_process|exec\(' src
# SQL cru
rg -n 'sql\.raw|\$queryRawUnsafe|\.query\(`|rpc\(' src
# redirecionamentos abertos
rg -n 'redirect\((req|searchParams|params|body)' src
```
Depois leia o código com atenção nos pontos de entrada: Route Handlers, Server Actions, webhooks, uploads,
funções SQL `security definer`, políticas RLS, jobs.

## Perguntas para cada ponto de entrada
1. Quem pode chamar? (sem auth / usuário / papel X) — está verificado **aqui**, no servidor?
2. A entrada é validada com schema estrito (tipo, tamanho, formato, enum)?
3. O recurso acessado pertence a quem chama (anti-IDOR)?
4. Valores de dinheiro/preço/status vêm do servidor, não do cliente?
5. Erros vazam detalhes internos?
6. Tem rate limit se for sensível?
7. É idempotente se pode ser repetido (pagamento, webhook)?
8. Fica registrado em log de auditoria se for administrativo/financeiro?

## Ferramentas
- **Semgrep**: `semgrep scan --config p/owasp-top-ten --config p/nextjs --config p/react --config p/secrets` (offline com regras locais se a rede bloquear).
- **gitleaks**: `gitleaks detect --source . --redact` (inclui histórico do git — segredo apagado do código continua no histórico: **rotacione**).
- **npm audit** / **OSV-Scanner** / **Trivy fs .**
- **CodeQL** via GitHub Actions.

## Supply chain
- Lockfile commitado; `npm ci` na CI; versões fixas para ferramentas de build.
- Avaliar pacote novo: mantenedores, downloads, última versão, scripts `postinstall`, typosquatting (`reac-dom`), tamanho.
- `npm config set ignore-scripts true` em CI quando possível; revisar `postinstall`.
- Dependabot/Renovate com agrupamento; revisar changelogs de major.
- SBOM (`npm sbom` / `syft`) para produtos que exigem.
- GitHub: branch protection, revisão obrigatória, secret scanning e push protection ligados, Actions com permissões mínimas (`permissions: contents: read`) e actions de terceiros fixadas por SHA.
