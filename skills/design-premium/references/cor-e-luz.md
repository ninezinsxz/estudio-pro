# Cor e luz

## Montando a paleta
1. **Neutros** primeiro (são 80–90% da interface). Use neutros levemente tingidos pela cor da marca,
   nunca cinza puro: em OKLCH, croma 0,005–0,02 com o matiz da marca.
2. **Um acento** para ação/identidade. Um segundo acento só se houver papel claro.
3. **Semânticas**: sucesso, aviso, erro, informação — cada uma com fundo, borda, texto e ícone.
4. Gere escalas de 50 a 950 em **OKLCH** (luminosidade perceptualmente uniforme).

```css
:root {
  --brand-h: 265;
  --neutral-50:  oklch(0.985 0.004 var(--brand-h));
  --neutral-100: oklch(0.96 0.006 var(--brand-h));
  --neutral-500: oklch(0.55 0.012 var(--brand-h));
  --neutral-900: oklch(0.20 0.015 var(--brand-h));
  --neutral-950: oklch(0.13 0.015 var(--brand-h));
  --accent:      oklch(0.68 0.21 var(--brand-h));
  --accent-fg:   oklch(0.99 0 0);
}
```

## Contraste (WCAG 2.2 AA)
- Texto normal ≥ 4,5:1; texto grande (≥ 24 px ou 18,66 px negrito) ≥ 3:1.
- Componentes de UI e foco ≥ 3:1 contra o fundo adjacente.
- Ferramentas: contraste do DevTools, `apca-w3` para avaliação perceptual complementar.
- Nunca dependa só de cor para comunicar estado (use ícone/texto).

## Modo escuro bem feito
- Fundo não é `#000`: use quase-preto tingido (ex.: `oklch(0.14 0.01 265)`).
- Elevação = superfícies mais claras, não sombras mais fortes.
- Reduza saturação de acentos e sombras; aumente um pouco o peso de texto fino.
- `color-scheme: light dark;` e `light-dark()` para tokens:
```css
:root { color-scheme: light dark; --bg: light-dark(#fafaf9, oklch(0.14 0.01 265)); }
```

## Luz, textura e profundidade (o “brilho caro”)
```css
/* Grão analógico por cima de tudo (leve, sem imagem) */
.grain::after {
  content: ""; position: fixed; inset: -50%; pointer-events: none; z-index: 100;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: .06; mix-blend-mode: overlay;
}
/* Gradiente de malha (mesh) com radiais sobrepostos */
.mesh {
  background:
    radial-gradient(60% 50% at 20% 20%, oklch(0.75 0.15 300 / .55), transparent 70%),
    radial-gradient(50% 60% at 80% 30%, oklch(0.80 0.14 200 / .5), transparent 70%),
    radial-gradient(70% 60% at 50% 100%, oklch(0.70 0.18 20 / .45), transparent 70%),
    var(--neutral-950);
}
/* Borda iluminada que segue o cursor (defina --x/--y via JS) */
.glow-card {
  border: 1px solid transparent;
  background:
    linear-gradient(var(--neutral-900), var(--neutral-900)) padding-box,
    radial-gradient(300px circle at var(--x, 50%) var(--y, 50%), oklch(0.8 0.15 265), transparent 40%) border-box;
}
/* Vidro (glassmorphism) com contraste garantido */
.glass { background: oklch(1 0 0 / .08); backdrop-filter: blur(16px) saturate(140%); border: 1px solid oklch(1 0 0 / .14); }
```

## Sombras realistas (em camadas)
```css
--shadow-md: 0 1px 1px oklch(0 0 0 / .04), 0 2px 4px oklch(0 0 0 / .05), 0 8px 16px oklch(0 0 0 / .06);
--shadow-lg: 0 2px 2px oklch(0 0 0 / .03), 0 8px 16px oklch(0 0 0 / .06), 0 24px 48px oklch(0 0 0 / .10);
```

## Psicologia (use como ponto de partida, não regra)
Azul: confiança/tecnologia · Verde: crescimento/finanças · Preto + dourado: luxo · Laranja: energia/ação ·
Roxo: criatividade/premium · Vermelho: urgência/paixão. A cultura e a categoria do produto pesam mais.
