---
description: Cria um efeito visual, animação ou interação específica, por exemplo texto revelado por linha, scroll horizontal fixado ou imagem com distorção no hover
argument-hint: <efeito desejado> [onde aplicar] [referência]
---

Use a skill `estudio` (**Pipeline E**) e a skill `design-premium` (`catalogo-de-efeitos.md`, `motion-e-animacao.md`, `webgl-3d-shaders.md`) para criar:

$ARGUMENTS

1. Descreva a mecânica em uma partitura de motion (ordem, durações, easing, gatilho).
2. Escolha a técnica mais leve (CSS → scroll-driven/View Transitions → GSAP/Motion → WebGL) compatível com a stack do projeto,
   usando `designer-motion`, `designer-interacao` ou `dev-criativo-webgl` conforme o caso.
3. Implemente com fallback para `prefers-reduced-motion`, toque e dispositivos fracos.
4. Verifique no navegador (sem erros de console, sem CLS) e explique como ajustar.
Se houver site de referência, recrie a mecânica com código e assets próprios — não copie marca nem arte.
