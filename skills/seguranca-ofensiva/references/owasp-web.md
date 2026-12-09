# OWASP Top 10 (Web) — testar e corrigir

## A01 Quebra de controle de acesso (o mais comum)
**Testar:** com usuário A, capture requisições; troque IDs para os de B (`/api/pedidos/123` → `124`), em URL, corpo, headers e
query. Acesse rotas de admin com usuário comum. Teste métodos (GET permitido, PUT/DELETE também?). Navegação forçada para páginas
“escondidas”. Em Supabase: consulte tabelas direto pela API REST com a chave anon e o JWT do usuário A.
**Corrigir:** autorização no servidor em toda rota/ação; filtrar por dono (`where user_id = auth.uid()`); RLS em todas as tabelas;
negar por padrão; IDs não sequenciais ajudam mas **não** substituem autorização.

## A02 Falhas criptográficas
**Testar:** HTTP sem redirecionar, TLS fraco (testssl.sh), dados sensíveis em texto puro, senhas com hash fraco, tokens em URL.
**Corrigir:** HTTPS + HSTS; bcrypt/argon2id para senhas; segredos em cofre/env; criptografar dados sensíveis em repouso quando exigido.

## A03 Injeção (SQL, NoSQL, comando, XSS)
**Testar (staging):** entradas com `'`, `"`, `--`, `)`, `{"$ne":null}`, `;id`; XSS com payloads inofensivos
(`"><svg onload=alert(document.domain)>`, `javascript:alert(1)` em links, markdown com HTML). Observe reflexo em
HTML, atributos, JS, URLs. Teste XSS armazenado em perfil, comentários, nomes de produto.
**Corrigir:** queries parametrizadas/ORM; nunca concatenar SQL; escapar por contexto (React escapa por padrão);
sanitizar HTML com DOMPurify (ou `sanitize-html` no servidor); CSP restritiva; validar com Zod.

## A04 Design inseguro (lógica de negócio)
**Testar:** alterar preço/quantidade/desconto no corpo da requisição; aplicar cupom duas vezes; quantidade negativa;
pular etapas do fluxo; condição de corrida (duas requisições simultâneas de saque/cupom); trocar status de pedido pelo cliente;
reenviar webhook antigo.
**Corrigir:** recalcular tudo no servidor; transações e locks/constraints únicos; idempotência; máquina de estados no servidor;
webhooks autenticados e reconferidos na API do provedor.

## A05 Configuração incorreta
**Testar:** `checar-headers.mjs`; páginas de erro com stack trace; listagem de diretório; `/.git`, `/.env`, backups;
CORS; buckets de storage públicos; modo debug em produção; source maps públicos com segredos.
**Corrigir:** headers (ver `headers-e-infra.md`); erros genéricos ao usuário e detalhados só no log; buckets privados com URLs assinadas.

## A06 Componentes vulneráveis
`npm audit --omit=dev`, OSV-Scanner, Dependabot/Renovate; remover pacotes sem uso; atualizar framework (ex.: Next.js tem CVEs de bypass de middleware em versões antigas — mantenha atualizado).

## A07 Falhas de identificação e autenticação
Ver `autenticacao-e-sessao.md`.

## A08 Integridade de software e dados
Lockfile commitado; `npm ci` na CI; SRI em scripts de CDN; não desserializar dados não confiáveis; assinar artefatos; proteger pipeline (segredos da CI, branch protection).

## A09 Falhas de log e monitoramento
Registrar login, falhas de login, mudanças de permissão, ações financeiras e administrativas (audit log imutável);
nunca logar senhas/tokens/dados de cartão; alertas (Sentry, uptime); retenção definida.

## A10 SSRF
**Testar:** funções “importar por URL”, webhooks configuráveis, preview de link, upload por URL: tente `http://127.0.0.1`,
`http://169.254.169.254/` (metadados de nuvem), `http://[::1]`, redirecionamentos para IP interno, esquemas `file://`/`gopher://`.
**Corrigir:** allowlist de domínios; resolver DNS e bloquear faixas privadas/link-local; não seguir redirecionamentos sem revalidar; timeout curto.

## Outros que caem fora do Top 10 mas importam
CSRF (cookies `SameSite=Lax/Strict` + token ou checagem de `Origin` em mutações) · Clickjacking (`frame-ancestors`) ·
Open redirect (`?next=` só caminhos relativos internos) · Upload de arquivo (validar tipo real por magic bytes, tamanho, renomear, servir de domínio separado, nunca executar) ·
Path traversal (`../`) · Prototype pollution (`__proto__` em merges de JSON) · ReDoS (regex catastróficas em validação) ·
Rate limiting ausente · Enumeração de usuários por mensagens/tempo de resposta.
