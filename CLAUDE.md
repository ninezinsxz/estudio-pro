# CLAUDE.md — manutenção do Estúdio Pro

Este repositório é um **plugin do Claude Code** (agentes, skills e comandos), não um app.

- Idioma: português do Brasil em todo o conteúdo; nomes de arquivos/agentes em kebab-case sem acentos.
- Agentes em `agents/<nome>.md` — `name` igual ao nome do arquivo; `description` diz **quando** usar.
- Skills em `skills/<nome>/SKILL.md` — conteúdo longo vai para `references/` (carregado sob demanda); scripts em `scripts/`.
- Frontmatter é YAML: não use `: ` nem ` #` em valores sem aspas.
- Novo agente precisa aparecer na tabela de equipes de `skills/estudio/SKILL.md` e no `README.md`.
- Scripts `.mjs` sem dependências além do Node 18+ (a varredura usa o Playwright do projeto-alvo).
- Antes de commitar: `node scripts/validar.mjs` e `node --check` nos scripts alterados.
- Conteúdo de segurança ofensiva sempre com escopo autorizado, sem DoS, força bruta massiva ou dados reais.
