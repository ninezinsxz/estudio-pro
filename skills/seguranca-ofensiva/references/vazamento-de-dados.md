# Vazamento e exposição de dados

Objetivo: descobrir se dados de **clientes** (PII, pedidos, e-mails, telefones, documentos) ou do **próprio site/app**
(código, segredos, configuração, banco) estão acessíveis a quem não deveria — sem copiar nenhum dado real.

## 1. No navegador / bundle do cliente (tudo isso é público para qualquer visitante)
- **Segredos no JavaScript**: procure no bundle por `sk_live`, `service_role`, chaves de API, tokens, `PRIVATE KEY`, strings tipo JWT.
  Lembre: `NEXT_PUBLIC_*`, `EXPO_PUBLIC_*`, `VITE_*` vão para o cliente — nenhuma chave secreta pode ter esses prefixos.
- **Source maps** (`.js.map`) acessíveis em produção revelam o código-fonte, comentários e caminhos internos. Devem estar desativados ou protegidos.
- **Dados embutidos no HTML/JSON inicial**: `__NEXT_DATA__`, estado do Redux/React Query, respostas de API no SSR — veja se vazam
  dados de outros usuários, campos internos (hash de senha, flags, custo), e-mails de terceiros.
- **Comentários HTML** com endpoints, credenciais de teste, TODOs sensíveis.

## 2. Arquivos e caminhos expostos
`.env*`, `.git/`, `.DS_Store`, backups (`.zip`, `.sql`, `.bak`, `~`), `/config`, `/debug`, `/status`, `/actuator`,
listagem de diretório, `/storybook`, documentação de API pública (`/swagger`, `/api-docs`, `/redoc`),
`robots.txt`/`sitemap.xml` revelando rotas de admin, `/.well-known/security.txt` (ausência é só informativa).

## 3. APIs que entregam demais (a maior fonte de vazamento real)
- **Exposição excessiva**: endpoint devolve o objeto inteiro do banco (senha com hash, tokens, dados de pagamento, e-mails de outros).
  A correção é um DTO de saída explícito, não “esconder no front”.
- **BOLA/IDOR**: trocar o ID e receber dados de outro cliente (ver `owasp-api.md`, API1).
- **Listagem sem filtro**: `GET /api/usuarios` sem paginação/autorização; `limit` enorme.
- **Busca/filtro** que aceita campos não previstos e vaza registros.
- **GraphQL**: introspecção ligada em produção; queries que atravessam relações até dados privados.
- **Supabase/Firebase**: com a chave pública (anon) + sem RLS adequada, dá para ler tabelas inteiras via REST
  (`/rest/v1/clientes?select=*`) ou coleções do Firestore. Teste como usuário anônimo e como usuário A lendo dados de B.
- **Storage**: buckets públicos, URLs previsíveis (`/uploads/1.pdf`, `/uploads/2.pdf`), objetos sem expiração.

## 4. Mensagens de erro e logs
Stack traces em produção, SQL em mensagens de erro, caminhos de arquivo, versões; logs que gravam senhas/tokens/PAN;
logs acessíveis publicamente.

## 5. Fora do app
- **OSINT do próprio domínio** (só o domínio do usuário): buscadores podem ter indexado páginas/arquivos que deveriam ser privados
  (use `site:dominio.com` nas suas próprias propriedades). Repositórios públicos com segredos no histórico do git.
  Chaves vazadas em pastes/commits antigos. **Não** teste contas/dados de terceiros.
- **Metadados** de arquivos enviados (PDF/imagem) com nomes, geolocalização, caminhos internos.

## 6. Como testar sem causar dano
- Crie 2 clientes de teste (A e B) com dados fictícios. Prove o vazamento lendo **o registro de teste de B**, nunca dados reais.
- Se um endpoint lista muitos registros reais, confirme a falha com `count`/cabeçalhos ou 1 registro e **pare** — não baixe a base.
- Encontrou PII real exposta? Pare, não copie, registre só a evidência mínima (URL + tipo de dado) e avise o usuário na hora.

## 7. Correções típicas
DTO de saída explícito (allowlist de campos) · RLS/autorização por dono em toda consulta · paginação e limites ·
remover source maps e segredos do cliente · buckets privados + URLs assinadas · erros genéricos ao usuário · rotacionar segredos vazados ·
headers (`Referrer-Policy`, `X-Content-Type-Options`) · desligar introspecção GraphQL em produção.

## 8. LGPD
Vazamento de dado pessoal pode exigir comunicação à ANPD e aos titulares (Lei 13.709/2018, art. 48).
Minimização: só colete e só devolva o necessário. Oriente o usuário a avaliar o dever de notificação quando houver exposição real.
