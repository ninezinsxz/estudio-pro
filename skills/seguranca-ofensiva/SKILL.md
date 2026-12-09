---
name: seguranca-ofensiva
description: Segurança de sites, web apps, APIs e apps mobile — testes de ataque autorizados no próprio projeto (pentest), revisão de código seguro (SAST), dependências e supply chain, autenticação/sessão, headers HTTP, CSP, CORS, TLS, configuração de nuvem e OWASP Top 10 Web/API/Mobile (MASVS). Inclui regras de engajamento, modelagem de ameaças, metodologia, modelo de relatório com CVSS e o script checar-headers.mjs. Use para auditar, testar ou proteger qualquer site ou app do usuário.
---

# Segurança ofensiva e defensiva

## 0. Regras de engajamento (sempre primeiro)
Leia `references/regras-de-engajamento.md`. Resumo:
- **Só** alvos do usuário ou com autorização escrita do dono. Na dúvida, pergunte e pare.
- Preferir **local/staging** com dados fictícios. Produção só com autorização expressa, janela combinada e testes não destrutivos.
- Proibido: DoS/carga abusiva, força bruta massiva, exfiltração ou alteração de dados reais, engenharia social
  com pessoas reais, persistência/backdoor, pivotar para sistemas de terceiros, burlar rate limit de provedores.
- Prova de conceito **mínima**: demonstre que é explorável sem causar dano (ex.: ler o próprio registro de teste de outro usuário de teste, não dados reais).
- Achou dado sensível real? Pare, não copie, registre só o necessário e avise.

## 1. Metodologia (baseada em OWASP WSTG / PTES)
1. **Escopo e autorização** → 2. **Reconhecimento** (rotas, tecnologias, endpoints, papéis de usuário) →
3. **Modelagem de ameaças** (STRIDE por fluxo/ativo) → 4. **Análise estática** (código, dependências, segredos, config) →
5. **Testes dinâmicos** (web, API, autenticação, lógica de negócio) → 6. **Validação** (reproduzir, eliminar falso positivo) →
7. **Relatório** com severidade CVSS 3.1/4.0, prova, impacto e correção → 8. **Reteste** após correções.

## 2. Referências
| Tema | Arquivo |
|---|---|
| Regras de engajamento e autorização | `references/regras-de-engajamento.md` |
| OWASP Top 10 Web — como testar e corrigir | `references/owasp-web.md` |
| OWASP API Security Top 10 | `references/owasp-api.md` |
| Autenticação, sessão, JWT, OAuth, senhas | `references/autenticacao-e-sessao.md` |
| Formas alternativas de login (bypass) e backdoors | `references/bypass-e-backdoor.md` |
| Vazamento e exposição de dados (clientes e do próprio site) | `references/vazamento-de-dados.md` |
| Headers, CSP, CORS, TLS, cookies, nuvem | `references/headers-e-infra.md` |
| Apps mobile — OWASP MASVS | `references/mobile-masvs.md` |
| Revisão de código e supply chain | `references/codigo-e-dependencias.md` |
| Modelo de relatório | `references/modelo-de-relatorio.md` |

## 3. Scripts passivos
- `scripts/checar-headers.mjs` — headers de segurança, cookies, redirecionamento HTTPS, CORS refletido,
  exposição de versão e arquivos sensíveis comuns (`/.env`, `/.git/config`…).
- `scripts/checar-exposicao.mjs` — segredos no bundle do cliente, source maps expostos, dados sensíveis no
  HTML inicial (SSR), documentação de API pública, GraphQL introspection e caminhos vazados em robots/sitemap.
  Nunca imprime segredos inteiros nem dados reais.
```bash
node <caminho-da-skill>/scripts/checar-headers.mjs https://staging.meusite.com.br [--json]
node <caminho-da-skill>/scripts/checar-exposicao.mjs https://staging.meusite.com.br [--json]
```
Não são intrusivos, mas ainda assim só rode em sites seus.

## 4. Ferramentas (use as instaladas/permitidas no ambiente)
- **Código/segredos**: Semgrep, CodeQL, ESLint security plugins, gitleaks/trufflehog, `npm audit`, OSV-Scanner, Trivy.
- **Dinâmico**: OWASP ZAP (baseline/full scan em staging), Burp Suite Community, nuclei (templates sem DoS), ffuf (wordlists pequenas, rate limit baixo), sqlmap (só em staging, `--risk=1 --level=1` primeiro), testssl.sh.
- **Mobile**: MobSF, Frida/objection (em dispositivo/emulador de teste), apktool/jadx.
- **Banco/Supabase**: testes de RLS com usuários diferentes; `get_advisors` de segurança do Supabase.
Sempre configure limite de taxa nas ferramentas dinâmicas e identifique o tráfego (User-Agent próprio).

## 5. Prioridade do que mais quebra em apps modernos (Next.js/Supabase/Firebase/APIs)
1. **Controle de acesso** (IDOR/BOLA, RLS ausente ou permissiva, rota de admin sem checagem no servidor).
2. **Segredos expostos** (`NEXT_PUBLIC_` com chave secreta, service_role no cliente, `.env` commitado).
3. **Lógica de negócio** (preço vindo do cliente, cupom reutilizável, status de pagamento alterável, webhooks sem verificação).
4. **Autenticação** (reset de senha previsível, enumeração de usuários, sessão que não expira, falta de rate limit).
5. **Injeção** (SQL em queries cruas, XSS via `dangerouslySetInnerHTML`/markdown, SSRF em “importar por URL”).
6. **Configuração** (CORS `*` com credenciais, headers ausentes, buckets públicos, mensagens de erro verbosas).
7. **Dependências vulneráveis** e pacotes maliciosos/typosquatting.
