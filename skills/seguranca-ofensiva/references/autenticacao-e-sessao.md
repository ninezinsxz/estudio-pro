# Autenticação e sessão

## Checklist de teste
- [ ] **Enumeração**: login, cadastro e “esqueci a senha” dão a mesma resposta (e tempo parecido) para e-mail existente ou não.
- [ ] **Rate limit** em login, cadastro, reset, verificação de código (por IP **e** por conta), com bloqueio progressivo.
- [ ] **Senhas**: mínimo 8 (ideal 12+), checagem contra senhas vazadas (HIBP k-anonymity), sem regras de composição absurdas, permitir colar.
- [ ] **Reset de senha**: token aleatório (≥ 128 bits), uso único, expira em ≤ 1 h, invalidado ao trocar senha; link não vaza via `Referer` (`Referrer-Policy`); host do link não vem do header `Host` (host header injection).
- [ ] **Sessão**: cookie `HttpOnly; Secure; SameSite=Lax` (ou Strict), `Path=/`; ID novo após login (anti-fixation); expiração por inatividade e absoluta; logout invalida no servidor; “sair de todos os dispositivos”.
- [ ] **Troca de e-mail/senha** exige senha atual ou reautenticação; notifica o e-mail antigo.
- [ ] **MFA** (TOTP/passkeys) disponível, obrigatório para admin; códigos de recuperação; MFA não pulável chamando a etapa seguinte direto.
- [ ] **OAuth/OIDC**: `state` e PKCE; `redirect_uri` exata (sem curinga); validar `id_token` (assinatura, `aud`, `iss`, `nonce`); vincular contas só com e-mail verificado.
- [ ] **JWT**: algoritmo fixo no servidor (rejeitar `none` e troca RS256→HS256); segredo forte; `exp` curto + refresh rotativo com detecção de reuso; não guardar dados sensíveis no payload; não confiar em claims editáveis pelo usuário (ex.: `user_metadata` no Supabase **não** serve para papel — use `app_metadata` ou tabela com RLS).
- [ ] **Magic link / OTP**: expiração curta, uso único, limite de tentativas.
- [ ] **Escalada de privilégio**: usuário não consegue alterar o próprio papel (campo `role` no perfil, update via API).
- [ ] **CAPTCHA** (Cloudflare Turnstile) em cadastro/login após falhas.
- [ ] Mensagens de erro e logs não vazam tokens.

## Supabase (específico)
- RLS ligado em **todas** as tabelas de `public`; políticas separadas por operação (`select/insert/update/delete`) com `using` **e** `with check`.
- `service_role`/secret key só no servidor; nunca `NEXT_PUBLIC_`.
- Funções `security definer` com `set search_path = ''` e checagem de `auth.uid()` dentro.
- Storage: políticas por bucket; buckets privados para dados de usuário.
- Teste RLS logando como usuários diferentes e tentando ler/alterar dados alheios via REST (`/rest/v1/tabela?select=*`).

## Next.js (específico)
- Proxy/middleware **não** é barreira de autorização suficiente: cheque sessão e papel na página/Route Handler/Server Action.
- Server Actions: validar entrada (Zod), sessão e autorização em **cada** ação; checagem de `Origin` é feita pelo framework, mas não confie só nela.
- Não vazar dados de servidor para o cliente via props de Client Components (use `server-only` e DTOs).
