# Layout, grid e composição

## Grid
- Desktop: 12 colunas, gutter 24–32 px, margens 40–80 px (ou `clamp(1.25rem, 4vw, 5rem)`).
- Tablet: 8 colunas. Celular: 4 colunas, margens 16–24 px.
- Alinhe tudo ao grid; quebre-o **de propósito** (imagem sangrando, título atravessando colunas).

```css
.grid {
  --cols: 4; --gap: 1rem;
  display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: var(--gap); padding-inline: clamp(1rem, 4vw, 5rem);
}
@media (min-width: 768px)  { .grid { --cols: 8;  --gap: 1.5rem; } }
@media (min-width: 1200px) { .grid { --cols: 12; --gap: 2rem; } }
/* Layout “bleed”: conteúdo limitado, mas filhos podem sangrar */
.wrapper { display: grid; grid-template-columns: [full-start] minmax(1rem, 1fr) [content-start] min(72rem, 100% - 2rem) [content-end] minmax(1rem, 1fr) [full-end]; }
.wrapper > * { grid-column: content; }
.wrapper > .full { grid-column: full; }
```

## Espaçamento
Escala de 4/8 px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256. Seções: `padding-block: clamp(5rem, 12vw, 15rem)`.
**Regra da proximidade:** espaço dentro de um grupo < espaço entre grupos.

## Composição
- **Hierarquia visual**: 1 elemento dominante por dobra; o olho precisa saber onde começar.
- **Padrões de leitura**: F (conteúdo denso), Z (landing pages), olhar centralizado (hero monumental).
- **Contraste de escala**: título gigante + texto pequeno = sofisticação.
- **Assimetria equilibrada**: peso visual distribuído, não espelhado.
- **Ritmo**: alterne seções densas e de respiro; varie layouts (não repita “imagem à esquerda, texto à direita”).
- **Regra dos terços / proporção áurea** para recortes de imagem e posicionamento de foco.

## Padrões de layout modernos
- **Bento grid**: células de tamanhos variados (`grid-template-areas`), cada uma com uma ideia e microanimação.
- **Editorial**: colunas de texto, citações grandes, legendas, numeração e metadados.
- **Split screen** com um lado fixo (sticky) e outro rolando.
- **Scroll horizontal fixado** para galerias/processos.
- **Cards empilhados** (sticky stacking) para etapas/serviços.
- **Full-bleed media** alternando com blocos de texto contidos.

## Responsividade de verdade
- **Mobile-first** no CSS; mas desenhe desktop e celular juntos (são composições diferentes, não encolhidas).
- **Container queries** para componentes que mudam conforme o espaço que ocupam:
```css
.card-wrap { container-type: inline-size; }
@container (min-width: 32rem) { .card { grid-template-columns: 1fr 1fr; } }
```
- Alvos de toque ≥ 44×44 px (Apple) / 48×48 dp (Material); WCAG 2.2 mínimo 24×24 px.
- Use `dvh`/`svh` em vez de `vh` no celular (barra do navegador).
- Imagens com `srcset`/`sizes` ou `next/image`; arte dirigida com `<picture>` quando o recorte muda.
- Breakpoints para testar: 320, 375, 414, 768, 1024, 1280, 1440, 1920, 2560.
