# Motion e animação

## Princípios (adaptados dos 12 princípios da Disney para UI)
1. **Propósito**: orientar, dar feedback, mostrar relação espacial, criar emoção. Sem propósito, remova.
2. **Easing**: nada se move em velocidade constante. Entradas desaceleram (ease-out), saídas aceleram (ease-in).
3. **Duração**: microinterações 100–200 ms; transições de UI 200–400 ms; reveals de página 600–1200 ms;
   coreografias de hero até ~1,6 s no total. Elementos maiores/distâncias maiores = mais tempo.
4. **Stagger**: 30–80 ms entre itens cria leitura e ritmo.
5. **Continuidade**: o elemento que o usuário tocou é o que se transforma (shared element / FLIP).
6. **Antecipação e follow-through**: leve overshoot (spring) para sensação física.
7. **Hierarquia**: o mais importante anima primeiro.
8. **Consistência**: um conjunto pequeno de easings/durações como tokens.

## Tokens de motion
```css
:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);     /* reveals elegantes */
  --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1); /* transições de página, máscaras */
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);  /* pop com overshoot */
  --dur-1: 120ms; --dur-2: 240ms; --dur-3: 480ms; --dur-4: 900ms;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
Em GSAP: `power4.out`, `expo.out`, `power3.inOut`, `CustomEase`. Em Motion (Framer): springs
`{ type: "spring", stiffness: 300, damping: 30 }` ou `{ duration: .8, ease: [0.16, 1, 0.3, 1] }`.

## Ferramentas — quando usar cada uma
| Ferramenta | Use para | Observação |
|---|---|---|
| **CSS transitions/keyframes** | Hover, estados, loaders, entradas simples | Mais leve; sempre a primeira opção |
| **CSS scroll-driven animations** (`animation-timeline: view()/scroll()`) | Reveals e progresso ligados ao scroll | Nativo, roda fora da main thread; Chrome/Edge/Safari 26+; prover fallback |
| **View Transitions API** | Transições entre estados e páginas (MPA e SPA) | `document.startViewTransition`, `@view-transition { navigation: auto; }` |
| **`@starting-style`** | Animar entrada de elementos (dialog, popover, display:none → block) | Nativo |
| **Web Animations API** | Animações imperativas sem biblioteca | `el.animate(keyframes, opts)` |
| **GSAP** (+ ScrollTrigger, SplitText, Flip, Observer) | Coreografias complexas, timelines, pin, scrub | Padrão da indústria; plugins agora gratuitos |
| **Motion** (ex-Framer Motion) | React: layout animations, gestos, AnimatePresence, springs | `motion/react` |
| **Lenis** | Smooth scroll com inércia | Combine com ScrollTrigger; desligue no reduced-motion |
| **Lottie / Rive** | Ilustrações animadas e ícones interativos | Rive tem state machines e é leve |
| **Three.js / R3F / OGL** | 3D, shaders, distorções | Ver `webgl-3d-shaders.md` |
| **Theatre.js** | Sequências cinematográficas com editor visual | Para cenas 3D roteirizadas |

## Coreografia de uma entrada de hero (exemplo GSAP)
```js
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);

const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  const split = SplitText.create(".hero h1", { type: "lines", mask: "lines" });
  const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.2 } });
  tl.from(split.lines, { yPercent: 110, stagger: 0.08 })
    .from(".hero .media", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "power4.inOut" }, 0.1)
    .from(".hero .meta > *", { opacity: 0, y: 16, stagger: 0.05, duration: 0.8 }, "-=0.8");
  return () => split.revert();
});
```

## Animação em React
```tsx
"use client";
import { motion, useReducedMotion } from "motion/react";
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >{children}</motion.div>
  );
}
```
Em Next.js App Router, componentes animados são Client Components (`"use client"`); mantenha
o máximo possível como Server Component e isole só a parte animada.

## Performance de animação
- Anime `transform`/`opacity`; evite `top/left/width/height/box-shadow` animados.
- `will-change` só durante a animação e em poucos elementos.
- Não leia layout (`getBoundingClientRect`) dentro de loops de animação; use `ResizeObserver` e cache.
- `IntersectionObserver` para iniciar/pausar animações fora da tela.
- Pause loops (`requestAnimationFrame`, vídeos, WebGL) quando `document.hidden`.
- Teste com CPU throttling 4× no DevTools e grave um Performance profile: alvo 60 fps, sem long tasks > 50 ms.

## Acessibilidade de motion
- `prefers-reduced-motion: reduce` → troque movimento por fade curto ou estado final direto.
- Nada pisca mais de 3 vezes por segundo (WCAG 2.3.1).
- Movimento automático > 5 s precisa de botão pausar (WCAG 2.2.2) — vale para carrosséis, marquees, vídeos de fundo.
- Smooth scroll não pode quebrar âncoras, `Tab`, busca do navegador nem leitores de tela.
