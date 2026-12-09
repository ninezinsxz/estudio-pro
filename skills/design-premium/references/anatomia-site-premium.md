# Anatomia de um site “caro”

O que separa um site de R$ 3 mil de um de R$ 300 mil não é a quantidade de efeitos. É a
**soma de centenas de decisões pequenas e coerentes**, todas a serviço de um conceito.

## 1. Sinais de site premium

| Área | Amador | Estúdio premiado |
|---|---|---|
| Conceito | “Site bonito” | Uma ideia central que guia tudo (ex.: “precisão suíça”, “matéria orgânica”, “arquivo editorial”) |
| Tipografia | Fonte padrão, tamanhos aleatórios | Display expressiva + texto neutra, escala modular, títulos gigantes (8–20vw), tracking ajustado |
| Grid | Centralizado e simétrico | Grid de 12 colunas rigoroso + quebras intencionais, assimetria, sobreposição |
| Espaço | Apertado | Respiro generoso; seções com 120–240 px de padding vertical no desktop |
| Cor | Muitas cores | Paleta contida (neutros + 1 acento), luz e textura (grão, gradiente sutil) |
| Imagem | Banco de imagem genérico | Fotografia/arte dirigida, recortes, tratamento de cor consistente |
| Motion | Fade-in em tudo | Coreografia: reveal por linha, máscaras, parallax sutil, easing próprio, stagger |
| Interação | Hover que muda cor | Cursor contextual, botões magnéticos, feedback tátil, transições de página contínuas |
| Carregamento | Tela branca | Preloader com propósito (ou nenhum), skeletons, fontes sem flash |
| Detalhes | Esquecidos | 404 criativa, favicon, OG image, seleção de texto colorida, scrollbar, estados de foco |
| Performance | Pesado | Rápido mesmo com WebGL: lazy-load, code-split, imagens AVIF/WebP, fontes subset |

## 2. Estrutura típica de uma home premiada

1. **Hero** com tipografia monumental ou cena 3D/vídeo, uma frase de posicionamento e um gesto de motion
   marcante na entrada (texto revelado por máscara, imagem em clip-path abrindo).
2. **Manifesto / declaração** — texto grande que se revela conforme o scroll (palavra por palavra ou opacidade progressiva).
3. **Trabalhos/produtos em destaque** — grid editorial, cards com hover de imagem (distorção, zoom, cursor “Ver”).
4. **Seção imersiva** — scroll horizontal fixado (pin), cards empilhados (sticky stacking) ou cena 3D controlada pelo scroll.
5. **Prova** — números reais animados, logos reais de clientes, depoimentos reais (nunca inventados).
6. **Serviços/processo** — acordeão ou lista com hover que revela imagem seguindo o cursor.
7. **CTA final** gigante + **footer** trabalhado (tipografia enorme, marquee, links, horário local).

## 3. A “assinatura” do estúdio

Escolha **um** elemento recorrente que vira identidade:
- Um easing próprio (ex.: `cubic-bezier(0.76, 0, 0.24, 1)`) usado em tudo.
- Um formato de máscara (círculo, pílula, linha diagonal) que aparece em reveals, botões e transições.
- Uma textura (grão analógico, retícula, linhas de grid visíveis).
- Um comportamento de cursor.
- Um ritmo de stagger (ex.: 0,06 s entre linhas).

## 4. Tendências 2025–2026 (use com critério)

- Tipografia variável animada (eixos `wght`, `wdth`, `slnt` reagindo ao scroll/cursor).
- Bento grids com microanimações em cada célula.
- CSS nativo substituindo JS: scroll-driven animations, View Transitions entre páginas, `@starting-style`,
  `anchor positioning`, `:has()`, container queries.
- WebGL/WebGPU discreto: distorção de imagens, gradientes vivos, partículas leves, malhas 3D em hero.
- Estética “editorial/brutalista refinada”: grids expostos, mono fonts, metadados como ornamento.
- Interfaces com sensação física: molas (spring physics), inércia, arrastar com momentum.
- Dark mode com luz: brilhos (glow), bordas iluminadas, gradientes cônicos sutis.
- Microcopy com personalidade e motion de UI orientado a feedback (não decoração).

## 5. Checklist de acabamento (polimento final)

- [ ] Fontes carregadas sem FOIT/FOUT feio (`font-display: swap` + fallback métrico ajustado com `size-adjust`).
- [ ] `::selection` com cor da marca.
- [ ] Foco visível bonito (`:focus-visible` com outline customizado).
- [ ] Favicon SVG + PNG, `apple-touch-icon`, manifest, `theme-color`.
- [ ] Open Graph/Twitter image desenhada (1200×630).
- [ ] Página 404 e 500 com o mesmo cuidado da home.
- [ ] Estados vazios, de erro e de carregamento desenhados.
- [ ] Links com hover consistente; links externos sinalizados.
- [ ] Imagens com `width`/`height` (zero CLS) e `alt` real.
- [ ] Animações respeitam `prefers-reduced-motion`.
- [ ] Nada quebra em 320 px nem em 2560 px.
- [ ] Textos revisados (ortografia, acentos, hifenização `hyphens: auto` com `lang="pt-BR"`).
