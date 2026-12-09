# Design system e tokens

## Camadas de tokens
1. **Primitivos** (valores crus): `blue-500`, `space-4`, `radius-2`.
2. **Semânticos** (intenção): `color-bg`, `color-fg-muted`, `color-action`, `color-danger-bg`, `space-section`.
3. **De componente** (opcional): `button-primary-bg`, `card-radius`.
Componentes **só** usam semânticos/componente — trocar tema = trocar o mapeamento.

## Conjunto mínimo
- **Cor**: bg, bg-subtle, surface, surface-raised, border, border-strong, fg, fg-muted, fg-subtle, action, action-hover, action-fg, focus-ring, success/warning/danger/info (bg, border, fg).
- **Tipografia**: famílias, escala (step--1 … display), pesos, entrelinhas, tracking.
- **Espaço**: 0, 1(4px), 2(8), 3(12), 4(16), 6(24), 8(32), 12(48), 16(64), 24(96), 32(128).
- **Raio**: none, sm(6), md(10), lg(16), xl(24), full.
- **Sombra/elevação**: 0–4.
- **Motion**: durações e easings (ver `motion-e-animacao.md`).
- **Z-index**: base, dropdown, sticky, overlay, modal, toast, cursor.
- **Breakpoints** e **larguras de container**.

## Tailwind CSS v4 (tokens via `@theme`)
```css
@import "tailwindcss";
@theme {
  --font-display: "Display", "Display Fallback", sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --color-bg: oklch(0.985 0.004 265);
  --color-fg: oklch(0.20 0.015 265);
  --color-action: oklch(0.62 0.21 265);
  --radius-card: 1.25rem;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
}
@layer base {
  .dark { --color-bg: oklch(0.14 0.01 265); --color-fg: oklch(0.96 0.005 265); }
}
```
Classes geradas: `bg-bg`, `text-fg`, `bg-action`, `rounded-card`, `ease-out-expo`, `font-display`.
(Tailwind v3: tokens em `tailwind.config` → `theme.extend`.) Verifique a versão do projeto antes.

## Componentes base (ordem de construção)
Button · IconButton · Link · Input/Textarea/Select/Checkbox/Radio/Switch · Label/FieldError/HelpText ·
Card · Badge · Avatar · Tooltip · Popover · Dialog/Sheet · Dropdown/Menu · Tabs · Accordion · Toast ·
Skeleton · Spinner · EmptyState · Table · Pagination · Breadcrumb · Navbar · Footer.

Para cada componente documente: anatomia, variantes (`primary/secondary/ghost/danger`), tamanhos,
estados, acessibilidade (papel ARIA, teclado), do/don't, código.

## Bases recomendadas (não reinventar acessibilidade)
- **Radix UI / React Aria / Ark UI / Base UI**: primitivos acessíveis sem estilo.
- **shadcn/ui**: componentes copiados para o projeto (Radix + Tailwind) — ótimo ponto de partida, mas
  personalize tokens e detalhes para não ficar com “cara de shadcn”.
- `class-variance-authority` (cva) + `tailwind-merge` para variantes.

## Governança
- Um componente novo só entra se não der para compor com os existentes.
- Versionamento e changelog; Storybook ou página `/design-system` interna para visualizar.
- Tokens sincronizados com Figma (Variables) via Tokens Studio ou export manual.
- Testes visuais (Playwright screenshots) nos componentes críticos.
