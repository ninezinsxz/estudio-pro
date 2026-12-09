# Headers, CSP, CORS, TLS e infraestrutura

## Headers recomendados
```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy: (ver abaixo)
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(self)
Cross-Origin-Opener-Policy: same-origin
X-Frame-Options: DENY            (legado; CSP frame-ancestors substitui)
```
Remova `X-Powered-By` (Next: `poweredByHeader: false`) e banners de versão de servidor.

## CSP
Comece em `Content-Security-Policy-Report-Only`, colete violações, depois ative.
```
default-src 'self';
script-src 'self' 'nonce-{NONCE}' 'strict-dynamic';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https://<cdn-de-imagens>;
font-src 'self';
connect-src 'self' https://<projeto>.supabase.co wss://<projeto>.supabase.co;
frame-src https://challenges.cloudflare.com;
frame-ancestors 'none';
base-uri 'self'; form-action 'self'; object-src 'none';
upgrade-insecure-requests;
```
No Next.js, nonce por requisição é gerado no proxy/middleware (consulte a doc da versão instalada sobre CSP).
Evite `'unsafe-eval'` e `*`.

## Cookies
`Secure; HttpOnly; SameSite=Lax` (Strict para sessão admin); prefixo `__Host-` quando possível; escopo mínimo de domínio.

## CORS
- Sem CORS se a API só é usada pelo próprio site.
- Nunca refletir `Origin` arbitrário com `Access-Control-Allow-Credentials: true`.
- Allowlist explícita; `Vary: Origin`.

## TLS
TLS 1.2+ (ideal 1.3), sem cifras fracas, certificado válido com renovação automática, HSTS. Teste com `testssl.sh` ou SSL Labs.

## DNS e e-mail
SPF, DKIM e DMARC (`p=quarantine`/`reject`) para evitar spoofing do domínio; CAA restringindo emissores de certificado;
remover registros apontando para serviços desativados (subdomain takeover).

## Nuvem e hospedagem (Vercel, Cloudflare, Supabase, AWS)
- Variáveis de ambiente separadas por ambiente; previews sem acesso a dados de produção.
- Proteção de deploys de preview (senha/Vercel Authentication).
- WAF e rate limiting na borda (Cloudflare), bot protection em formulários.
- Buckets privados por padrão; URLs assinadas com expiração.
- Princípio do menor privilégio em chaves e contas; MFA em todos os painéis; revisar quem tem acesso.
- Backups testados (restauração) e logs centralizados.

## Arquivos que nunca podem estar públicos
`/.env*`, `/.git/`, `/.DS_Store`, `/backup.zip`, `/dump.sql`, `/*.map` com segredos, `/phpinfo.php`, `/server-status`, `/.vscode/`, painéis de admin sem auth.
