# Como analisar um site de referência

Objetivo: entender **como** o efeito é feito para recriar a mecânica — não para copiar o código/arte proprietários.

## 1. Observar o comportamento
Abra o site (WebFetch para o HTML; navegador integrado ou Playwright para interações) e descreva:
- **Entrada**: o que acontece no load (preloader? reveal de título por linha/máscara? imagem abrindo em clip-path?).
- **Scroll**: o que muda ao rolar — parallax, pin/fixação, scroll horizontal, cards empilhados, troca de cor/tema,
  progresso, vídeo/sequência de imagens controlada pelo scroll, texto que "acende" palavra a palavra. Anote a sensação
  (tem inércia/smooth scroll? o ritmo é rápido ou lento?).
- **Mouse/cursor**: cursor customizado, botões magnéticos, imagem que segue o cursor, distorção no hover, tilt 3D, spotlight.
- **Transições**: entre páginas/estados (cortina, shared element, fade+slide), aberturas de menu, modais.
- **3D/WebGL**: tem canvas? malhas, partículas, shader de gradiente, distorção de imagem?
- **Microdetalhes**: easing (elástico? suave?), stagger, foco, seleção de texto, grão, tipografia variável animada.

## 2. Descobrir a técnica/bibliotecas (sem copiar código)
- Veja o HTML (WebFetch): nomes de arquivos e libs costumam aparecer — `gsap`, `ScrollTrigger`, `lenis`/`locomotive-scroll`,
  `three`, `@react-three/fiber`, `swiper`, `splitting`, `barba`/View Transitions, `matter.js`, `pixi.js`, `tempus`.
- Detecção de stack: Wappalyzer/BuiltWith (framework, CMS, hospedagem). O `<canvas>` indica WebGL/Canvas 2D.
- Classes utilitárias (Tailwind), `data-*` de bibliotecas de scroll, `aria-*` ajudam a inferir o padrão.
- Codrops/GSAP showcase frequentemente explicam exatamente a técnica daquele tipo de efeito — procure o tutorial equivalente.

## 3. Escrever a "partitura" da mecânica
Para cada efeito, registre em termos reproduzíveis:
`gatilho → o que se move (propriedade) → curva/duração → stagger → máscara/clip → física (spring/inércia) → fallback`.
Ex.: "Ao entrar na viewport, as linhas do título sobem de 110% com máscara, expo.out 1.1s, stagger 0.08; imagem abre por
clip-path inset de baixo para cima, power4.inOut 1.4s, 0.1s depois."

## 4. Avaliar custo e viabilidade
- Dá para fazer em CSS puro / scroll-driven? Precisa de GSAP? Precisa mesmo de WebGL?
- Peso, impacto em LCP/INP/CLS, suporte a `prefers-reduced-motion`, comportamento no celular/toque.
- Encaixa na stack do projeto (Next.js/React)? Esforço estimado (baixo/médio/alto).

## 5. Entregar
Uma ficha por referência: URL · o que impressiona · mecânica (partitura) · técnica/libs prováveis · como adaptar ao projeto ·
dificuldade. Depois, o plano de implementação (ver `biblioteca-de-padroes.md` e a skill `design-premium`).
