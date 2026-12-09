# Estilo da casa (obrigatório nos designs)

Duas assinaturas fixas do estúdio, aplicadas em todo site/app, **sempre com acessibilidade e contraste garantidos**:
(1) botões com **efeito glass** (tipo `expo-glass-effect`) e (2) **barra principal fixa no topo**.

## 1. Botão glass — Web (CSS)
```css
.btn-glass {
  position: relative; isolation: isolate;
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .8rem 1.4rem; border-radius: 999px;
  font-weight: 600; line-height: 1; color: var(--fg, CanvasText);
  background: color-mix(in oklab, Canvas 22%, transparent);
  -webkit-backdrop-filter: blur(14px) saturate(170%);
  backdrop-filter: blur(14px) saturate(170%);
  border: 1px solid color-mix(in oklab, CanvasText 16%, transparent);
  box-shadow:
    inset 0 1px 0 oklch(1 0 0 / .4),      /* brilho superior (luz) */
    inset 0 -1px 0 oklch(0 0 0 / .05),
    0 1px 1px oklch(0 0 0 / .04),
    0 10px 30px oklch(0 0 0 / .14);        /* sombra de elevação */
  transition: transform .2s var(--ease-out-expo, cubic-bezier(.16,1,.3,1)), box-shadow .3s, background .3s;
}
.btn-glass::before { /* reflexo especular no topo */
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: -1;
  background: linear-gradient(180deg, oklch(1 0 0 / .55), transparent 42%); opacity: .7; mix-blend-mode: screen;
}
.btn-glass:hover { transform: translateY(-1px); box-shadow: inset 0 1px 0 oklch(1 0 0/.5), 0 14px 40px oklch(0 0 0/.2); }
.btn-glass:active { transform: translateY(0) scale(.98); }
.btn-glass:focus-visible { outline: 2px solid var(--accent, Highlight); outline-offset: 2px; }
.btn-glass--primary { background: color-mix(in oklab, var(--accent) 40%, transparent); color: var(--accent-fg, white); }

/* Fallbacks obrigatórios (sem eles o texto fica ilegível) */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .btn-glass { background: var(--surface-raised, Canvas); }
}
@media (prefers-reduced-transparency: reduce) {
  .btn-glass { background: var(--surface-raised, Canvas); -webkit-backdrop-filter: none; backdrop-filter: none; }
}
```
Regras: o texto do botão mantém contraste ≥ 4,5:1 **contra o conteúdo que passa atrás** no pior caso (sobre imagem/clara e
escura). Se não der para garantir, use a variante sólida. O glass funciona melhor sobre fundo com alguma textura/imagem.

## 1b. Botão glass — App (Expo / React Native)
Use o módulo oficial **`expo-glass-effect`** (vidro "líquido" do iOS 26); caia para `expo-blur` (BlurView) ou sólido fora disso.
```tsx
import { Platform } from "react-native";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect"; // iOS 26+
import { BlurView } from "expo-blur";

export function GlassButton({ children, onPress, style }) {
  if (isLiquidGlassAvailable?.()) {
    return <GlassView style={[styles.btn, style]} isInteractive>{children}</GlassView>;
  }
  if (Platform.OS === "ios") {
    return <BlurView intensity={40} tint="light" style={[styles.btn, style]}>{children}</BlurView>;
  }
  return <View style={[styles.btn, styles.solid, style]}>{children}</View>; // Android/fallback sólido
}
```
`expo install expo-glass-effect expo-blur`. Garanta alvo ≥ 44pt, estados pressed/disabled e contraste do rótulo.

## 2. Barra principal fixa no topo — Web
```css
.site-nav {
  position: fixed; inset-block-start: 0; inset-inline: 0; z-index: var(--z-sticky, 100);
  display: flex; align-items: center; justify-content: space-between;
  block-size: var(--nav-h, 4rem);
  padding-inline: clamp(1rem, 4vw, 2.5rem);
  padding-block-start: env(safe-area-inset-top, 0);
  background: color-mix(in oklab, Canvas 62%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(140%); backdrop-filter: blur(16px) saturate(140%);
  border-block-end: 1px solid color-mix(in oklab, CanvasText 10%, transparent);
  transition: background .3s, box-shadow .3s, transform .3s var(--ease-out-expo);
}
.site-nav[data-scrolled="true"] { box-shadow: 0 8px 30px oklch(0 0 0 / .1); }
@media (prefers-reduced-transparency: reduce) { .site-nav { background: Canvas; backdrop-filter: none; -webkit-backdrop-filter: none; } }

/* não deixar a nav fixa cobrir conteúdo nem âncoras */
:root { scroll-padding-top: calc(var(--nav-h, 4rem) + 1rem); }
main { padding-block-start: var(--nav-h, 4rem); }
```
```js
// marca "scrolled" (sombra) e opcional esconder ao rolar para baixo
const nav = document.querySelector(".site-nav");
let last = 0;
addEventListener("scroll", () => {
  const y = scrollY; nav.dataset.scrolled = y > 8;
  // opcional: nav.style.transform = y > last && y > 200 ? "translateY(-100%)" : "none";
  last = y;
}, { passive: true });
```
Acessibilidade da nav: use `<header><nav aria-label="Principal">`; inclua um **skip link** ("Pular para o conteúdo");
menu mobile com foco preso e `Esc`; a barra não pode esconder o foco do teclado (por isso `scroll-padding-top`).

## 2b. Barra fixa — App
iOS: barra de navegação nativa fixa (`NavigationStack`) ou `GlassView` no topo respeitando safe area. Android: top app bar
fixa (Material 3) edge-to-edge com insets. React Native: cabeçalho fixo fora da `ScrollView`, com `SafeAreaView`.

## Onde isso é obrigatório
`designer-ui`, `engenheiro-frontend`, `lider-ux-ui-system`, `designer-apps-mobile` e `construtor-sob-medida` aplicam o estilo
da casa por padrão. Glass com **parcimônia** (botões, nav, alguns cards), nunca na tela inteira, sempre com fallback e contraste.
