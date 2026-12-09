# Acessibilidade — WCAG 2.2 nível AA

No Brasil: Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63) exige sites acessíveis; eMAG para governo.

## Os 4 princípios (POUR)
**Perceptível · Operável · Compreensível · Robusto.**

## Critérios que mais falham (verifique sempre)
| Critério | O que checar |
|---|---|
| 1.1.1 Conteúdo não textual | `alt` descritivo; decorativas com `alt=""`; ícones-botão com `aria-label` |
| 1.3.1 Info e relações | HTML semântico: `header/nav/main/footer`, `h1`→`h6` em ordem, listas, tabelas com `th`, `label` em campos |
| 1.4.3 Contraste (mínimo) | 4,5:1 texto; 3:1 texto grande |
| 1.4.4 / 1.4.10 Redimensionar / Reflow | Zoom 200% e largura 320 px sem perda de conteúdo nem scroll horizontal |
| 1.4.11 Contraste não textual | Bordas de input, ícones, foco ≥ 3:1 |
| 1.4.12 Espaçamento de texto | Layout aguenta entrelinha 1,5 e espaçamento extra sem cortar |
| 1.4.13 Conteúdo em hover/foco | Tooltips dispensáveis (Esc), persistentes e “hoveráveis” |
| 2.1.1 Teclado | Tudo operável por teclado; sem armadilha de foco |
| 2.2.2 Pausar, parar, ocultar | Movimento automático > 5 s pode ser pausado |
| 2.3.1 Três flashes | Nada pisca > 3×/s |
| 2.4.3 Ordem do foco | Lógica, segue a leitura |
| 2.4.4 Propósito do link | “Saiba mais” sozinho não; contexto no texto ou `aria-label` |
| 2.4.7 / 2.4.11 Foco visível / não obscurecido (2.2) | Foco visível e não escondido por header fixo/banner de cookies |
| 2.5.7 Movimentos de arrastar (2.2) | Toda ação de arrastar tem alternativa com clique |
| 2.5.8 Tamanho do alvo (2.2) | ≥ 24×24 px (ou espaçamento equivalente) |
| 3.1.1 Idioma da página | `<html lang="pt-BR">` |
| 3.3.1 / 3.3.3 Identificação e sugestão de erro | Erro em texto, ligado ao campo (`aria-describedby`), com sugestão |
| 3.3.7 Entrada redundante (2.2) | Não pedir o mesmo dado duas vezes no fluxo |
| 3.3.8 Autenticação acessível (2.2) | Sem teste cognitivo; permitir colar senha e gerenciadores de senha |
| 4.1.2 Nome, função, valor | Componentes customizados com `role`, estado (`aria-expanded`, `aria-checked`) e nome |
| 4.1.3 Mensagens de status | `role="status"`/`aria-live` para toasts, contadores de carrinho, resultados de busca |

## Ferramentas
- **axe-core** (`@axe-core/playwright`) em testes automatizados:
```ts
import AxeBuilder from "@axe-core/playwright";
const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
expect(r.violations).toEqual([]);
```
- Lighthouse (aba Acessibilidade), extensão axe DevTools, WAVE.
- **Manual (obrigatório)**: navegar só com teclado; NVDA (Windows, grátis), VoiceOver (Mac/iOS), TalkBack (Android);
  zoom 200%; modo de alto contraste do Windows; `prefers-reduced-motion`.

Automação encontra ~30–40% dos problemas. O resto exige teste manual.

## Padrões ARIA corretos
Use o padrão do **WAI-ARIA Authoring Practices** (APG) para tabs, menu, combobox, dialog, accordion, carousel.
Primeira regra do ARIA: se existe elemento HTML nativo (`button`, `dialog`, `details`, `select`), use-o.
