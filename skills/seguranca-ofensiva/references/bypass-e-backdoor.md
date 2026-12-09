# Bypass de autenticação e backdoors

## A. "Dá para entrar de outra forma?" — caminhos alternativos de login/autorização
Mapeie **todas** as formas de obter sessão ou privilégio e teste cada uma:
- **Login social/OAuth**: vincular conta por e-mail não verificado (entro na conta de alguém criando social com o mesmo e-mail);
  `redirect_uri` frouxa; falta de `state`/PKCE; `id_token` sem validar assinatura/`aud`/`iss`.
- **Magic link / OTP**: código curto sem rate limit (força bruta de 6 dígitos); token reutilizável; link que não expira;
  previsibilidade (sequencial/timestamp); host do link vindo do header `Host` (envio o link para mim com host trocado).
- **Reset de senha** como via de acesso: token previsível, sem expiração, reutilizável, ou que não invalida a sessão antiga.
- **"Lembrar de mim"/tokens persistentes**: cookies que não expiram, sem rotação, sem revogação no logout.
- **Pular etapas**: chamar o endpoint pós-login/pós-MFA direto; concluir cadastro sem verificar e-mail; MFA que valida no cliente.
- **Impersonação/admin**: funções de "entrar como usuário" (support/impersonate) sem autorização forte, trocáveis por ID.
- **JWT**: `alg:none`, troca RS256→HS256 usando a chave pública como segredo, segredo fraco, não checar `exp`/`aud`.
- **Papel editável**: `role`/`is_admin` em `user_metadata`, no corpo da requisição, ou campo atualizável pelo próprio usuário.
- **Chaves de API/serviço** com escopo amplo demais, ou aceitas em endpoints que deveriam exigir sessão de usuário.
- **Endpoints internos/legados** (`/v1`, `/debug`, staging público) sem a mesma proteção da produção.
- **Proxy/middleware como "única" barreira**: no Next.js, a autorização precisa estar também na página/Route Handler/Server Action.

Para cada caminho: ele exige a mesma autorização do fluxo normal? Se não, é um bypass.

## B. "Tem como pôr uma brecha?" — superfícies que viram backdoor se mal feitas
Avalie se o sistema permitiria a alguém **plantar** acesso:
- Cadastro aberto de usuário com papel elevado; convite/claim de admin sem controle; primeiro usuário vira admin sem proteção.
- Upload que aceita e **serve/executa** arquivo (webshell): valide tipo real (magic bytes), renomeie, sirva de domínio separado, nunca execute.
- Funções de template/eval, importação de módulo por nome vindo do usuário, desserialização insegura, prototype pollution.
- Webhooks/callbacks configuráveis sem verificação (SSRF + execução).
- Chaves/segredos graváveis via API; variáveis de ambiente editáveis em runtime por usuário.
- Dependências: pacote malicioso/typosquatting, `postinstall`, script de build comprometido (ver `codigo-e-dependencias.md`).

## C. Detectar backdoor já existente (revisão de código)
Procure por: credenciais ou e-mails "mágicos" hardcoded que concedem acesso; comparações como
`if (senha === "..." || usuario === "dev")`; rotas secretas sem autenticação; checagens de papel que podem ser puladas;
`eval`/`exec`/`child_process` com entrada externa; parâmetros de "debug"/"admin" que elevam privilégio
(`?debug=1`, `X-Debug: true`, `is_admin=true`); contas de serviço com senha padrão; chaves commitadas no histórico do git.
```bash
rg -n --hidden -g '!node_modules' -e '===\s*["'\''](admin|root|dev|test|master)["'\'']' -e 'senha\s*===|password\s*===' -e 'backdoor|bypass|god ?mode|skipAuth|disableAuth|NODE_ENV.*development.*admin' .
```

## D. Regras
Tudo em escopo autorizado, com contas de teste e dados fictícios. Força bruta de OTP/senha só o mínimo para provar
a ausência de rate limit (ex.: 10 tentativas), nunca ataque real. Encontrou backdoor ou bypass: avise imediatamente.
