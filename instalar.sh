#!/usr/bin/env bash
# Instala o Estúdio Pro sem o sistema de plugins, copiando agentes, skills e comandos.
#   ./instalar.sh                      → instala para o seu usuário (~/.claude), vale em todos os projetos
#   ./instalar.sh /caminho/do/projeto  → instala só nesse projeto (/caminho/do/projeto/.claude)
set -euo pipefail
ORIGEM="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ALVO="${1:-$HOME}"
case "$ALVO" in */.claude) DESTINO="$ALVO" ;; *) DESTINO="${ALVO%/}/.claude" ;; esac

mkdir -p "$DESTINO/agents" "$DESTINO/skills" "$DESTINO/commands"

for f in "$ORIGEM"/agents/*.md; do cp "$f" "$DESTINO/agents/"; done
for s in "$ORIGEM"/skills/*/; do
  nome="$(basename "$s")"
  rm -rf "$DESTINO/skills/$nome"
  cp -R "$s" "$DESTINO/skills/$nome"
done
for f in "$ORIGEM"/commands/*.md; do cp "$f" "$DESTINO/commands/"; done

echo "Estúdio Pro instalado em: $DESTINO"
echo "  agentes:  $(ls "$ORIGEM"/agents/*.md | wc -l | tr -d ' ')"
echo "  skills:   $(ls -d "$ORIGEM"/skills/*/ | wc -l | tr -d ' ')"
echo "  comandos: $(ls "$ORIGEM"/commands/*.md | wc -l | tr -d ' ')  (ex.: /novo-site, /auditoria, /pentest)"
echo "Reinicie o Claude Code (ou abra uma nova sessão) para carregar."
