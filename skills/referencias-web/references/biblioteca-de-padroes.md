# Biblioteca de padrões: interação-assinatura dos tops → como implementar

Cada padrão recorrente nos melhores sites, mapeado para a receita de implementação (no `catalogo-de-efeitos.md` da skill
`design-premium`) e o agente que executa. Recrie a mecânica com código e assets próprios.

| Padrão (o que você vê nos tops) | Técnica recomendada | Receita / skill | Agente |
|---|---|---|---|
| Scroll suave com inércia (sensação "pesada", elegante) | Lenis + rAF | efeito 1 | designer-motion |
| Título que sobe por linha ao entrar | SplitText + máscara (ou CSS) | efeitos 2, 3 | designer-motion |
| Manifesto que "acende" palavra a palavra no scroll | GSAP scrub por palavra | efeito 5 | designer-motion |
| Parallax de imagens/camadas | CSS scroll-driven ou GSAP | efeito 6 | designer-motion |
| Imagem abrindo em clip-path/máscara | clip-path + IntersectionObserver | efeito 7 | designer-motion |
| Seção horizontal fixada (galeria/processo) | ScrollTrigger pin + x | efeito 8 | designer-motion |
| Cards/painéis empilhando (sticky stacking) | position sticky + scroll-driven | efeito 9 | designer-ui + designer-motion |
| Marquee/ticker de logos ou palavras | CSS keyframes + duplicação | efeito 10 | designer-motion |
| Botão magnético | GSAP quickTo no pointermove | efeito 11 | designer-interacao |
| Cursor customizado contextual ("Ver", "Arraste") | elemento fixo + quickTo + difference | efeito 12 | designer-interacao |
| Lista com imagem que segue o cursor | preview + quickTo no pointermove | efeito 13 | designer-interacao |
| Card com borda/spotlight seguindo o cursor | gradiente em --x/--y | efeito 14 | designer-interacao |
| Tilt 3D de card no hover | rotateX/Y por posição | efeito 15 | designer-interacao |
| Números que sobem (métricas reais) | countUp com rAF | efeito 16 | designer-interacao |
| Transição de página contínua (cortina/shared element) | View Transitions API ou GSAP | efeito 18 | designer-motion + engenheiro-frontend |
| Hero com gradiente/mesh vivo | shader de ruído ou CSS mesh | cor-e-luz + webgl | dev-criativo-webgl |
| Distorção de imagem no hover (WebGL) | displacement shader | webgl-3d-shaders | dev-criativo-webgl |
| Cena 3D controlada pelo scroll | R3F + ScrollControls | webgl-3d-shaders | dev-criativo-webgl |
| Partículas formando logo/texto | Three.js points + shader | webgl-3d-shaders | dev-criativo-webgl |
| Galeria arrastável com inércia | Draggable + Inertia ou Motion drag | efeito 25 | designer-interacao |
| Hero que vira tela cheia no scroll (zoom) | clip-path + scale no scrub | efeito 26 | designer-motion |
| Grão/textura por cima de tudo | SVG noise + mix-blend | cor-e-luz | designer-ui |
| Tipografia variável reagindo a scroll/cursor | font-variation-settings animado | tipografia | designer-motion |

## Como montar um site "nível top" combinando padrões
Um site premiado raramente tem um efeito só: ele tem **uma assinatura** (ex.: um easing + uma máscara) aplicada de forma
coerente em entrada, scroll, hover e transição de página. Escolha 1 assinatura e 3–5 padrões da tabela que sirvam ao
conteúdo — não todos. Priorize o "momento uau" do hero e a transição entre seções; o resto apoia.

## Sempre
Fallback para `prefers-reduced-motion`, toque (sem hover) e dispositivo fraco; conteúdo visível se o JS/WebGL falhar;
animar só transform/opacity/clip-path/filter; carregar WebGL após o LCP. (Padrão de qualidade na skill `design-premium`.)
