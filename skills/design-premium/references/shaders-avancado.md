# Shaders e 3D avançado

Para o básico (quando usar WebGL, orçamento, R3F, fallback) veja `webgl-3d-shaders.md`. Aqui vão as técnicas que
diferenciam um hero "ok" de um premiado.

## Fundamentos de shader que você precisa dominar
- **Fragment shader** roda por pixel; **vertex shader** por vértice. UV `[0..1]`, `gl_FragCoord` em pixels.
- Funções-chave: `mix`, `step`, `smoothstep`, `clamp`, `fract`, `mod`, `length`, `distance`, `dot`, `pow`, `sin/cos`.
- **Ruído**: value, Perlin, simplex (glsl-noise), FBM (soma de oitavas) para nuvens/mármore/fumaça; Voronoi para células/cristais.
- **SDF** (signed distance fields) para formas e tipografia nítida; raymarching para cenas procedurais 3D no fragment.
- **Uniforms** para animar: `uTime`, `uMouse`, `uProgress`, `uResolution`, texturas.

## Técnicas-assinatura (com a ideia de implementação)
- **Gradiente/mesh vivo**: FBM de simplex → `mix` entre 2–3 cores por `smoothstep`; anime o eixo z do ruído com `uTime`.
- **Distorção de imagem no hover**: mapa de deslocamento (displacement) desloca o UV; anime `uProgress` 0→1 no hover.
- **Transição líquida entre imagens**: `mix(tex1, tex2, smoothstep(dispMap - w, dispMap + w, uProgress))`.
- **Dissolve/revelação por ruído**: `step(noise(uv), uProgress)` para aparecer/sumir em padrão orgânico.
- **Refração/vidro**: distorça o fundo pela normal (fake) ou use `MeshTransmissionMaterial` (drei) com `thickness`, `roughness`, `chromaticAberration`.
- **Fresnel/rim light**: `pow(1.0 - dot(normal, viewDir), p)` para borda iluminada — dá aquele brilho caro.
- **Partículas GPGPU**: posições/velocidades em FBO (textura); milhões de pontos animados na GPU (curl noise para fluxo orgânico).
- **Pós-processamento** (@react-three/postprocessing): Bloom seletivo (emissive), DOF, chromatic aberration, vignette, noise/grain, SSAO — com parcimônia e só no desktop forte.

## WebGPU / TSL (quando o alvo suportar)
Three.js r160+ tem `WebGPURenderer` e **TSL** (Three Shading Language) — escreva shaders em JS/TS, portável para WebGL/WebGPU.
Use detecção de suporte e caia para WebGL. Compute shaders (WebGPU) para partículas/simulações pesadas.

## Pipeline de performance (crítico)
- `dpr={[1, 2]}` e limite em celular; `frameloop="demand"` + `invalidate()` quando a cena é estática entre interações.
- Instancing para repetição; merge de geometrias estáticas; LOD para modelos distantes.
- Texturas KTX2/Basis (GPU-compressed), glTF com Draco/Meshopt; `dispose()` de geometrias/materiais/texturas ao desmontar.
- Carregue a cena **após o LCP**; `Suspense` + fallback estático (imagem/gradiente CSS). Detecte GPU fraca (`detect-gpu`) e degrade.
- Pause em aba oculta (`document.hidden`) e fora da viewport (IntersectionObserver).
- Meça: 60 fps estável, memória não crescendo, sem perdas de contexto WebGL.

## Ferramentas de autoria
R3F + drei + postprocessing; leva/Theatre.js para roteirizar cenas no scroll; Spline/Blender→glTF para modelos;
lygia (biblioteca de funções GLSL reutilizáveis); Shadertoy para prototipar (porte, não copie sem licença).

## Acessibilidade e robustez
Canvas decorativo = `aria-hidden`; conteúdo e texto importantes sempre em HTML. `prefers-reduced-motion` → cena estática/parada.
Respeite `saveData` e bateria. Sempre haja um fallback visual bonito sem WebGL.
