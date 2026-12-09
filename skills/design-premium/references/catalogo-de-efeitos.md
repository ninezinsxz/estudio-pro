# Catálogo de efeitos (receitas com código)

Cada receita traz: **quando usar**, **código** e **cuidados**. Ajuste seletores ao projeto.
Regra geral: comece pela versão **CSS**; suba para JS/GSAP só se precisar de controle fino.
Todas devem respeitar `prefers-reduced-motion` (veja `motion-e-animacao.md`).

Índice: 1 Smooth scroll · 2 Reveal de texto por linha · 3 Reveal no scroll (CSS) · 4 Barra de progresso ·
5 Manifesto palavra a palavra · 6 Parallax · 7 Reveal de imagem com clip-path · 8 Scroll horizontal fixado ·
9 Cards empilhados · 10 Marquee infinito · 11 Botão magnético · 12 Cursor customizado ·
13 Imagem que segue o cursor · 14 Borda/spotlight que segue o cursor · 15 Tilt 3D ·
16 Contador numérico · 17 Texto “scramble” · 18 Transição de página · 19 Sublinhado animado ·
20 Botão com preenchimento a partir do cursor · 21 Texto com brilho · 22 Acordeão suave ·
23 Entrada de modal/popover · 24 Preloader · 25 Galeria arrastável com inércia · 26 Zoom de imagem no scroll

---

## 1. Smooth scroll (Lenis + GSAP ScrollTrigger)
**Quando:** sites editoriais/portfólio com muito scroll animado. **Não** em apps/painéis.
```js
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
```
CSS recomendado pelo Lenis: `html.lenis, html.lenis body { height: auto; } .lenis.lenis-stopped { overflow: hidden; }`.
**Cuidados:** âncoras (`lenis.scrollTo("#id")`), modais (`lenis.stop()`), `data-lenis-prevent` em áreas com scroll interno.

## 2. Reveal de texto por linha (máscara)
```js
const split = SplitText.create(".js-lines", { type: "lines", mask: "lines", autoSplit: true,
  onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.07,
    scrollTrigger: { trigger: self.elements[0], start: "top 85%" } }) });
```
Versão CSS para uma linha só:
```css
.mask { overflow: clip; display: block; }
.mask > span { display: block; transform: translateY(105%); animation: up .9s var(--ease-out-expo) forwards; }
@keyframes up { to { transform: none; } }
```
**Cuidados:** leitores de tela leem o texto original (SplitText adiciona `aria-label` quando necessário); refaça o split no resize (`autoSplit`).

## 3. Reveal no scroll só com CSS (scroll-driven)
```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 30%;
    }
  }
}
@keyframes reveal { from { opacity: 0; transform: translateY(48px) scale(.98); } }
```
Fallback sem suporte: elemento já visível (nunca deixe conteúdo invisível por padrão).

## 4. Barra de progresso de leitura
```css
.progress { position: fixed; inset: 0 0 auto; height: 3px; background: var(--accent); transform-origin: 0 50%;
  animation: grow linear both; animation-timeline: scroll(root block); }
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

## 5. Manifesto: palavras acendem conforme o scroll
```js
const split = SplitText.create(".manifesto", { type: "words" });
gsap.fromTo(split.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none",
  scrollTrigger: { trigger: ".manifesto", start: "top 75%", end: "bottom 40%", scrub: true } });
```
**Cuidados:** contraste mínimo atingido no estado final; texto legível mesmo parado.

## 6. Parallax
CSS (nativo):
```css
@supports (animation-timeline: view()) {
  .parallax img { animation: px linear both; animation-timeline: view(); }
  @keyframes px { from { transform: translateY(-12%) scale(1.15); } to { transform: translateY(12%) scale(1.15); } }
}
```
GSAP: `gsap.to(".parallax img", { yPercent: 15, ease: "none", scrollTrigger: { trigger: ".parallax", scrub: true } })`.
**Cuidados:** amplitude pequena (10–20%); a imagem precisa de sobra (scale) para não mostrar borda.

## 7. Reveal de imagem com clip-path
```css
.img-reveal { clip-path: inset(0 0 100% 0); transition: clip-path 1.2s var(--ease-in-out-quart); }
.img-reveal.is-in { clip-path: inset(0 0 0 0); }
.img-reveal img { scale: 1.2; transition: scale 1.6s var(--ease-out-expo); }
.img-reveal.is-in img { scale: 1; }
```
```js
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))), { rootMargin: "0px 0px -15% 0px" });
document.querySelectorAll(".img-reveal").forEach((el) => io.observe(el));
```
Variações: `circle(0% at 50% 50%)` → `circle(75%)`; `polygon()` diagonal.

## 8. Scroll horizontal fixado (pin)
```js
const section = document.querySelector(".h-section");
const track = section.querySelector(".h-track");
const distance = () => track.scrollWidth - window.innerWidth;
gsap.to(track, { x: () => -distance(), ease: "none",
  scrollTrigger: { trigger: section, pin: true, scrub: 1, end: () => "+=" + distance(), invalidateOnRefresh: true } });
```
**Cuidados:** no celular prefira scroll horizontal nativo com `scroll-snap-type: x mandatory` (mais acessível); teclado precisa alcançar todos os itens.

## 9. Cards empilhados (sticky stacking)
```css
.stack { display: grid; gap: 4vh; }
.stack .card { position: sticky; top: calc(12vh + var(--i) * 1.5rem); min-height: 70vh; border-radius: 24px; }
@supports (animation-timeline: view()) {
  .stack .card { animation: shrink linear both; animation-timeline: view(); animation-range: exit-crossing 0% exit-crossing 100%; }
  @keyframes shrink { to { transform: scale(.92); filter: brightness(.7); } }
}
```
No HTML: `style="--i: 0"`, `--i: 1`… em cada card.

## 10. Marquee infinito
```html
<div class="marquee" aria-label="Clientes: A, B, C">
  <div class="marquee__track" aria-hidden="true"><span>A · B · C · </span><span>A · B · C · </span></div>
</div>
```
```css
.marquee { overflow: clip; }
.marquee__track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
.marquee:hover .marquee__track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .marquee__track { animation: none; } }
```
**Cuidados:** conteúdo duplicado fica `aria-hidden`; ofereça pausa se for informativo (WCAG 2.2.2).

## 11. Botão magnético
```js
document.querySelectorAll("[data-magnetic]").forEach((el) => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
    yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
  });
  el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
});
```

## 12. Cursor customizado contextual
```html
<div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
```
```css
.cursor { position: fixed; top: 0; left: 0; width: 12px; height: 12px; border-radius: 50%; background: var(--accent);
  pointer-events: none; z-index: 9999; translate: -50% -50%; transition: width .3s, height .3s; mix-blend-mode: difference; }
.cursor.is-big { width: 88px; height: 88px; }
@media not ((hover: hover) and (pointer: fine)) { .cursor { display: none; } }
```
```js
const c = document.querySelector(".cursor"), label = c.querySelector(".cursor__label");
const xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
const yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); });
document.querySelectorAll("[data-cursor]").forEach((el) => {
  el.addEventListener("pointerenter", () => { c.classList.add("is-big"); label.textContent = el.dataset.cursor; });
  el.addEventListener("pointerleave", () => { c.classList.remove("is-big"); label.textContent = ""; });
});
```
**Cuidados:** **nunca** esconda o cursor nativo em campos de texto; mantenha o cursor nativo visível ou use `cursor: none` só em áreas decorativas.

## 13. Imagem que segue o cursor numa lista
```js
const preview = document.querySelector(".list-preview");
const xTo = gsap.quickTo(preview, "x", { duration: 0.5, ease: "power3" });
const yTo = gsap.quickTo(preview, "y", { duration: 0.5, ease: "power3" });
document.querySelectorAll(".list li").forEach((li) => {
  li.addEventListener("pointerenter", () => { preview.src = li.dataset.img; gsap.to(preview, { autoAlpha: 1, scale: 1, duration: .4 }); });
  li.addEventListener("pointerleave", () => gsap.to(preview, { autoAlpha: 0, scale: .9, duration: .3 }));
  li.addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); });
});
```

## 14. Spotlight / borda iluminada que segue o cursor
```js
document.querySelectorAll(".glow-card").forEach((card) => card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--x", `${e.clientX - r.left}px`);
  card.style.setProperty("--y", `${e.clientY - r.top}px`);
}));
```
CSS em `cor-e-luz.md` (`.glow-card`).

## 15. Tilt 3D em card
```js
card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
  gsap.to(card, { rotateY: px * 12, rotateX: -py * 12, transformPerspective: 900, duration: 0.5, ease: "power3" });
});
card.addEventListener("pointerleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1, .5)" }));
```

## 16. Contador numérico (só com dados reais)
```js
function countUp(el, to, { duration = 1600, locale = "pt-BR", format = {} } = {}) {
  const fmt = new Intl.NumberFormat(locale, format); const start = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const tick = (now) => { const t = Math.min((now - start) / duration, 1); el.textContent = fmt.format(Math.round(to * ease(t))); if (t < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
```
Use `font-variant-numeric: tabular-nums` para não “tremer”. Valor final no HTML (SEO e sem JS).

## 17. Texto “scramble/decode”
```js
function scramble(el, finalText, { chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&", speed = 30 } = {}) {
  let frame = 0; const total = finalText.length * 3;
  const id = setInterval(() => {
    el.textContent = finalText.split("").map((ch, i) => (i < frame / 3 || ch === " ") ? ch : chars[Math.floor(Math.random() * chars.length)]).join("");
    if (++frame > total) { clearInterval(id); el.textContent = finalText; }
  }, speed);
}
```
Ponha `aria-label` com o texto final no elemento para leitores de tela.

## 18. Transições de página
**Multi-página (MPA), nativo:**
```css
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: .4s var(--ease-in-out-quart) both fade-out; }
::view-transition-new(root) { animation: .6s var(--ease-out-expo) both slide-up; }
.hero-img { view-transition-name: hero; } /* elemento compartilhado entre páginas */
```
**SPA:** `document.startViewTransition(() => updateDOM())`.
**Next.js/React:** consulte a documentação da versão instalada (`node_modules/next/dist/docs/`) sobre
suporte a View Transitions; alternativa: `AnimatePresence` do Motion em layout de template.
Clássico de estúdio: cortina (painel que cobre a tela com `clip-path`/`scaleY`, troca de rota, descobre).

## 19. Sublinhado animado de link
```css
.link { background: linear-gradient(currentColor 0 0) no-repeat 100% 100% / 0 1px; transition: background-size .5s var(--ease-out-expo); }
.link:hover, .link:focus-visible { background-position: 0 100%; background-size: 100% 1px; }
```

## 20. Botão com preenchimento a partir do cursor
```css
.btn-fill { position: relative; overflow: hidden; isolation: isolate; }
.btn-fill::before { content: ""; position: absolute; left: var(--x, 50%); top: var(--y, 50%); width: 0; aspect-ratio: 1;
  border-radius: 50%; background: var(--accent); translate: -50% -50%; z-index: -1; transition: width .6s var(--ease-out-expo); }
.btn-fill:hover::before { width: 250%; }
```
Defina `--x/--y` no `pointerenter` (mesma lógica da receita 14).

## 21. Texto com brilho passando
```css
.shine { background: linear-gradient(110deg, var(--fg) 40%, var(--accent) 50%, var(--fg) 60%) 0 0 / 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 4s linear infinite; }
@keyframes shine { to { background-position: -250% 0; } }
```

## 22. Acordeão com altura suave (sem medir altura)
```css
.acc__panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s var(--ease-out-expo); }
.acc[open] .acc__panel, .acc.is-open .acc__panel { grid-template-rows: 1fr; }
.acc__panel > div { overflow: hidden; }
```
Alternativa moderna: `interpolate-size: allow-keywords;` + transição de `height: auto` (onde suportado).

## 23. Entrada de modal/popover nativa
```css
dialog { opacity: 0; translate: 0 16px; transition: opacity .3s, translate .4s var(--ease-out-expo), display .4s allow-discrete, overlay .4s allow-discrete; }
dialog[open] { opacity: 1; translate: 0 0; }
@starting-style { dialog[open] { opacity: 0; translate: 0 16px; } }
```

## 24. Preloader
Só use se houver algo real carregando (cena WebGL, vídeo). Mostre progresso real
(`THREE.LoadingManager`, `Promise.all` de assets), máximo ~2 s, e pule em visitas seguintes
(`sessionStorage`). Nunca bloqueie conteúdo de SEO atrás do preloader.

## 25. Galeria arrastável com inércia
GSAP `Draggable` + `InertiaPlugin` (`Draggable.create(".track", { type: "x", inertia: true, bounds: ".wrap" })`)
ou Motion `drag="x"` com `dragConstraints` e `dragTransition`. Sempre adicione setas/teclado.

## 26. Zoom de imagem no scroll (hero que vira tela cheia)
```js
gsap.timeline({ scrollTrigger: { trigger: ".zoom", start: "top top", end: "+=100%", pin: true, scrub: 1 } })
  .fromTo(".zoom .frame", { clipPath: "inset(30% 35% round 24px)" }, { clipPath: "inset(0% 0% round 0px)", ease: "none" })
  .fromTo(".zoom img", { scale: 1.3 }, { scale: 1, ease: "none" }, 0);
```

---

### Efeitos WebGL (ver `webgl-3d-shaders.md`)
Distorção de imagem no hover (displacement), transição líquida entre imagens, gradiente vivo de fundo,
partículas formando texto/logo, cena 3D controlada pelo scroll, efeito de vidro refrativo, fluid simulation.
