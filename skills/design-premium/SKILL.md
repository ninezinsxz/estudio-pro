---
name: design-premium
description: Base de conhecimento de design de nível de estúdio premiado para sites, websites e apps — direção de arte, tipografia, cor, grid, UI, UX, design system/tokens, motion e animação (GSAP, Motion, CSS scroll-driven, View Transitions), catálogo de efeitos visuais com código (smooth scroll, text reveal, parallax, cursor customizado, botões magnéticos, marquee, sticky stacking, transições de página, grão, gradientes), WebGL/Three.js/shaders, microinterações, copy de conversão e padrões de apps iOS/Android. Use ao criar, redesenhar, animar ou criticar qualquer interface.
---

# Design Premium — base de conhecimento

Esta skill é a biblioteca do estúdio. **Leia só a referência que a tarefa pede.**

| Preciso de… | Leia |
|---|---|
| Entender o que faz um site parecer “caro” | `references/anatomia-site-premium.md` |
| Escolher fontes, escala, hierarquia | `references/tipografia.md` |
| Paleta, contraste, luz, modo escuro | `references/cor-e-luz.md` |
| Grid, espaçamento, composição, responsividade | `references/layout-e-grid.md` |
| Princípios de animação, easing, coreografia, ferramentas | `references/motion-e-animacao.md` |
| Receitas de efeitos com código pronto | `references/catalogo-de-efeitos.md` |
| Hover, cursor, drag, gestos, feedback, estados | `references/interacoes.md` |
| Three.js, React Three Fiber, shaders, WebGPU (base) | `references/webgl-3d-shaders.md` |
| Shaders e 3D avançado (ruído, SDF, GPGPU, Fresnel, pós-processamento, WebGPU/TSL) | `references/shaders-avancado.md` |
| Motion avançado (coreografia, timelines, física, transição de página) | `references/motion-avancado.md` |
| Pesquisa, heurísticas, arquitetura de informação, fluxos | `references/ux-pesquisa-e-heuristicas.md` |
| Tokens, componentes, temas, Tailwind | `references/design-system-e-tokens.md` |
| iOS (HIG), Android (Material 3), React Native, Flutter | `references/apps-mobile.md` |
| Copy, estrutura de landing page, conversão | `references/conversao-e-copy.md` |

## Processo de criação (resumo)

1. **Descobrir** — objetivo de negócio, público, tom, concorrentes, restrições técnicas e de marca.
2. **Conceituar** — uma ideia central (“metáfora visual”) que guia tipografia, cor, motion e interação.
3. **Estruturar** — arquitetura de informação, conteúdo real, wireframe de baixa fidelidade.
4. **Sistematizar** — tokens e componentes antes de telas.
5. **Compor** — layouts com grid, hierarquia e ritmo; desktop e celular pensados juntos.
6. **Animar** — coreografia de entrada, scroll, hover e transição de página.
7. **Implementar** — HTML semântico, CSS moderno, JS só onde precisa; performance e acessibilidade.
8. **Polir** — detalhes de 1 px, estados, microcopy, carregamento, 404, favicon, OG image.
9. **Validar** — QA, acessibilidade, performance, segurança, teste com usuários quando possível.

## Regras de ouro

- Comece pelo **conteúdo real**; lorem ipsum esconde problemas de layout.
- **Uma** ideia forte por página vale mais que dez efeitos.
- Limite: 1–2 famílias tipográficas, 1 cor de destaque, 1 easing principal, 1 assinatura de motion.
- Todo efeito tem **fallback**: `prefers-reduced-motion`, sem JS, GPU fraca, conexão lenta.
- Anime só `transform`, `opacity`, `filter` e `clip-path` sempre que possível (compositor da GPU).
- Teste em **375 px, 768 px, 1440 px** e num celular Android médio real ou emulado (CPU 4× mais lenta).
- **Estilo da casa (obrigatório)**: botões com efeito glass (tipo expo-glass-effect) e barra principal fixa no topo, com acessibilidade e contraste — ver `skills/sem-cara-de-ia/references/estilo-da-casa.md`.
- Não copie: inspire-se na **mecânica** e no nível de acabamento, crie identidade própria.
