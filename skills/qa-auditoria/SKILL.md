---
name: qa-auditoria
description: Detecção de erros e auditoria de qualidade de sites, web apps e apps — bugs de runtime, erros de console, requisições quebradas, links quebrados, hidratação, layout quebrado, responsividade, cross-browser, acessibilidade (WCAG 2.2), performance (Core Web Vitals/Lighthouse), SEO técnico, testes E2E com Playwright e regressão visual. Inclui o script varredura.mjs que navega pelo site e gera relatório com erros e screenshots em 375/768/1440 px. Use para revisar, testar, auditar ou depurar qualquer site ou app.
---

# QA e Auditoria

## Ferramenta principal: `scripts/varredura.mjs`

Navega pelo site (mesma origem), em várias larguras, e registra: erros de console, exceções JS,
requisições com falha, respostas 4xx/5xx, links internos quebrados, imagens sem `alt`, imagens quebradas,
overflow horizontal (layout vazando), alvos de toque pequenos, `<title>`/meta description ausentes,
`h1` ausente ou duplicado, `lang` ausente — e tira screenshots de página inteira.

```bash
# requer playwright (já presente em muitos projetos; senão: npm i -D playwright)
node <caminho-da-skill>/scripts/varredura.mjs http://localhost:3000 --max-paginas 30 --saida ./relatorio-qa
# opções: --larguras 375,768,1440  --sem-screenshots  --incluir /blog,/produtos  --esperar 800
```
Saída: `relatorio-qa/relatorio.md`, `relatorio-qa/relatorio.json` e `relatorio-qa/screenshots/`.
Rode **contra ambiente local ou staging**. Depois **leia os screenshots** (ferramenta Read mostra imagens)
para julgar o visual — o script acha erros técnicos; olhos humanos/IA acham erros de design.

## Referências
| Tema | Arquivo |
|---|---|
| Checklist geral de qualidade e prioridades | `references/checklist-qualidade.md` |
| Acessibilidade WCAG 2.2 | `references/acessibilidade-wcag.md` |
| Performance e Core Web Vitals | `references/performance-web-vitals.md` |
| SEO técnico | `references/seo-tecnico.md` |
| Testes E2E, visuais e de componente | `references/testes-automatizados.md` |

## Fluxo de auditoria
1. **Rodar o que o projeto já tem**: lint, typecheck, testes unitários, E2E, build. Anote falhas reais.
2. **Varredura** com o script, nas larguras 375/768/1440.
3. **Auditorias especializadas** em paralelo (acessibilidade, performance, SEO, visual, segurança).
4. **Reproduzir** cada problema antes de reportar (passos + resultado esperado vs. obtido).
5. **Priorizar**: P0 (quebra fluxo crítico/segurança/dados) · P1 (afeta muitos usuários) · P2 (incômodo) · P3 (cosmético).
6. **Corrigir** a causa raiz, adicionar teste que teria pego o bug, rodar tudo de novo.

## Formato de achado
```
### [P1] Botão "Comprar" não responde no Safari iOS
- Onde: /produto/[slug] — src/components/BuyButton.tsx:42
- Passos: 1) abrir no iPhone 375px 2) tocar em Comprar
- Esperado: abre o checkout · Obtido: nada acontece; console: "TypeError: ..."
- Causa provável: ...
- Correção sugerida: ...
- Evidência: screenshots/produto-375.png
```

Nunca declare “sem erros” sem ter rodado as verificações; diga exatamente o que foi e o que não foi testado.
