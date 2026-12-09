# Tipografia

## Princípios
- **Hierarquia por contraste**: tamanho, peso, família, cor e espaço — use 2 ou 3 alavancas, não todas.
- **Escala modular**: razão 1,25 (Major Third) para apps densos; 1,333 (Perfect Fourth) ou 1,5 para
  sites editoriais; displays podem saltar fora da escala (clamp com vw).
- **Medida**: 45–75 caracteres por linha (`max-width: 65ch`).
- **Entrelinha**: texto 1,5–1,7; títulos 0,9–1,15; displays gigantes 0,85–1.
- **Tracking**: títulos grandes com `letter-spacing` negativo (−0,02em a −0,05em); caixa-alta e
  textos pequenos com tracking positivo (+0,05em a +0,12em).

## Escala fluida (CSS)
```css
:root {
  --step--1: clamp(0.83rem, 0.80rem + 0.15vw, 0.94rem);
  --step-0:  clamp(1.00rem, 0.95rem + 0.25vw, 1.13rem);
  --step-1:  clamp(1.25rem, 1.15rem + 0.50vw, 1.50rem);
  --step-2:  clamp(1.56rem, 1.38rem + 0.90vw, 2.00rem);
  --step-3:  clamp(1.95rem, 1.63rem + 1.60vw, 2.83rem);
  --step-4:  clamp(2.44rem, 1.90rem + 2.70vw, 4.00rem);
  --display: clamp(3.5rem, 1rem + 11vw, 14rem);
}
h1.display { font-size: var(--display); line-height: .88; letter-spacing: -0.045em; }
p { font-size: var(--step-0); line-height: 1.6; max-width: 65ch; text-wrap: pretty; }
h1, h2, h3 { text-wrap: balance; }
```

## Pares que funcionam (fontes gratuitas/abertas)
| Estilo | Display | Texto |
|---|---|---|
| Editorial elegante | Fraunces, Instrument Serif, Playfair Display | Inter, Manrope |
| Tech/precisão | Space Grotesk, Unbounded | IBM Plex Sans + IBM Plex Mono |
| Suíço/minimal | Inter Tight, Geist | Inter, Geist |
| Expressivo | Syne, Clash Display (Fontshare), Cabinet Grotesk (Fontshare) | Satoshi (Fontshare), General Sans |
| Luxo | Cormorant Garamond, Bodoni Moda | Jost, Montserrat leve |
| Brutalista | Archivo Black, Anton | JetBrains Mono, Space Mono |

Fontes pagas de estúdio (licenciar antes de usar): Neue Montreal, PP Editorial New, PP Neue Machina,
Söhne, GT America, Aeonik, Migra, Canela. **Sempre verifique a licença para web.**

## Carregamento sem salto de layout
```css
@font-face {
  font-family: "Display";
  src: url("/fonts/display.woff2") format("woff2");
  font-weight: 100 900; /* variável */
  font-display: swap;
}
@font-face { /* fallback ajustado para reduzir CLS */
  font-family: "Display Fallback";
  src: local("Arial");
  size-adjust: 104%; ascent-override: 92%; descent-override: 24%; line-gap-override: 0%;
}
h1 { font-family: "Display", "Display Fallback", sans-serif; }
```
- Next.js: `next/font` faz subset, self-host e fallback métrico automaticamente.
- `<link rel="preload" as="font" type="font/woff2" crossorigin>` só para a fonte do hero.
- Subset `latin` + `latin-ext` cobre o português (acentos).

## Tipografia variável animada
```css
.title { font-variation-settings: "wght" 300; transition: font-variation-settings .6s cubic-bezier(.2,.8,.2,1); }
.title:hover { font-variation-settings: "wght" 800; }
```
Com scroll: ligue `--wght` a uma timeline (ver catálogo de efeitos, “scroll-driven”).

## Detalhes profissionais
- Aspas e travessões corretos (“ ” — –), reticências (…), espaço fino antes de unidades quando apropriado.
- `font-variant-numeric: tabular-nums` em tabelas, preços e contadores.
- `hanging-punctuation: first` em citações; `hyphens: auto` com `lang="pt-BR"` em colunas estreitas.
- Evite viúvas/órfãs em títulos (`text-wrap: balance`) e parágrafos (`text-wrap: pretty`).
- Caixa-alta só em rótulos curtos, com tracking positivo.
