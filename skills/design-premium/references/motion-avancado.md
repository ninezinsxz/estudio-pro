# Motion avançado — coreografia de nível premiado

Base em `motion-e-animacao.md`. Aqui, a camada que faz o motion parecer dirigido por um estúdio.

## Coreografia (pense como cinema)
- **Partitura antes do código**: liste trilhas (título, mídia, metadados, fundo), cada uma com início, duração, easing e relação com as outras.
- **Hierarquia temporal**: o elemento mais importante entra primeiro; os demais seguem com stagger e leve sobreposição (não em sequência rígida).
- **Overlap e antecipação**: comece o próximo antes de o anterior terminar (`-=0.6` em GSAP); micro-antecipação (recuo antes de avançar) dá vida.
- **Continuidade (shared element)**: o elemento clicado é o que se transforma na próxima tela (FLIP/`Flip` do GSAP, `layoutId` do Motion, View Transitions).
- **Ritmo/assinatura**: escolha 1 easing principal e 1 tipo de máscara e repita em entrada, scroll, hover e transição de página.

## Timelines e controle fino (GSAP)
- `gsap.timeline()` com `defaults`, labels e posição relativa; `useGSAP()`/`gsap.context()` em React para cleanup automático.
- `gsap.matchMedia()` para variações por breakpoint e `prefers-reduced-motion` no mesmo lugar.
- `quickTo`/`quickSetter` para seguir o cursor a 60 fps; `CustomEase`/`CustomBounce` para curvas próprias.
- ScrollTrigger: `scrub` (ligar ao scroll), `pin`, `snap`, `toggleActions`, `invalidateOnRefresh` (recalcular no resize), `containerAnimation` (gatilhos dentro de scroll horizontal).
- SplitText com `mask` e `autoSplit` (re-split no resize); Observer para gestos unificados (wheel/touch/drag).

## Física e naturalidade
- **Springs** (Motion: `stiffness`/`damping`/`mass`) para UI que responde a gesto; GSAP `elastic`/`back` para pop.
- **Inércia/momentum** em arrastar (InertiaPlugin, `dragTransition`); `lerp` por frame para suavizar seguimento do cursor/scroll.
- Evite movimento linear por acaso: tudo tem aceleração/desaceleração.

## CSS/plataforma moderna (prefira quando resolve)
- **Scroll-driven** (`animation-timeline: view()/scroll()`) para reveals e parallax — roda fora da main thread.
- **View Transitions** (MPA `@view-transition { navigation: auto; }` e SPA `startViewTransition`) para transição de página contínua.
- `@starting-style` + `transition-behavior: allow-discrete` para animar entrada/saída de `dialog`/`popover`/`display:none`.
- `interpolate-size: allow-keywords` para animar `height: auto`.

## Transição de página (padrão de estúdio)
Cortina: painel cobre a tela (`clip-path`/`scaleY` com easing forte) → troca a rota → descobre, revelando o conteúdo já pronto.
Em React/Next, isole no template/layout; combine com shared element para o herói continuar entre páginas.

## Performance e acessibilidade (sempre)
Anime só `transform`/`opacity`/`clip-path`/`filter`; `will-change` só durante a animação; `IntersectionObserver` para
iniciar/pausar; pause loops em aba oculta. `prefers-reduced-motion` → troque movimento por fade curto ou estado final;
nada pisca > 3×/s; movimento automático > 5 s pode ser pausado; conteúdo nunca fica invisível se a animação falhar.
