---
description: Auditoria completa de qualidade — bugs, acessibilidade, responsividade, performance, SEO e visual — com relatório priorizado P0–P3
argument-hint: <URL local/staging e/ou parte do projeto>
---

Use a skill `estudio` e execute o **Pipeline C (auditoria completa)** em:

$ARGUMENTS

1. Rode primeiro os comandos de verificação do projeto (lint, typecheck, testes, build) e a varredura
   `varredura.mjs` da skill `qa-auditoria` (se houver URL).
2. Em paralelo: `cacador-de-bugs`, `auditor-acessibilidade`, `testador-responsivo`, `engenheiro-performance`, `especialista-seo`, `revisor-visual`.
3. `lider-qa` consolida num relatório único P0–P3, com evidências e o que **não** foi testado.
4. Não corrija nada ainda: me mostre o relatório e pergunte o que corrigir.
