# WebGL, 3D e shaders

## Escolha da ferramenta
| Necessidade | Ferramenta |
|---|---|
| Cena 3D em React | **React Three Fiber** + `@react-three/drei` (+ `@react-three/postprocessing`) |
| 3D vanilla / controle total | **Three.js** (WebGLRenderer; WebGPURenderer + TSL quando o alvo suportar) |
| Efeitos 2D com shader, leves | **OGL** ou `curtains.js`-like próprio com Three `PlaneGeometry` |
| Gradientes vivos de fundo | Shader de fragmento simples ou CSS mesh (bem mais barato) |
| Modelos 3D | glTF/GLB comprimido com **Draco**/**Meshopt** + texturas **KTX2** (`gltf-transform`) |
| Cenas criadas visualmente | Spline (export para web), Blender → glTF |
| Física | Rapier (`@react-three/rapier`) |

## Receita: distorção de imagem no hover (fragment shader)
```glsl
// fragment
uniform sampler2D uTexture; uniform sampler2D uDisp; uniform float uProgress; varying vec2 vUv;
void main() {
  vec4 d = texture2D(uDisp, vUv);
  vec2 uv = vUv + d.r * 0.08 * uProgress * vec2(1.0, -0.5);
  gl_FragColor = texture2D(uTexture, uv);
}
```
Anime `uProgress` 0→1 no hover com GSAP. Para transição entre duas imagens, misture `uTex1`/`uTex2`
com `mix()` controlado pelo progresso e o mapa de deslocamento.

## Receita: hero com gradiente vivo (shader de ruído)
```glsl
uniform float uTime; varying vec2 vUv;
// use uma função de ruído simplex (ex.: glsl-noise) — snoise(vec3)
void main() {
  float n = snoise(vec3(vUv * 1.6, uTime * 0.08));
  vec3 a = vec3(0.10, 0.08, 0.20), b = vec3(0.55, 0.30, 0.95), c = vec3(0.95, 0.45, 0.55);
  vec3 col = mix(a, b, smoothstep(-0.6, 0.6, n));
  col = mix(col, c, smoothstep(0.35, 0.9, n) * 0.6);
  gl_FragColor = vec4(col, 1.0);
}
```

## Receita: R3F com scroll
```tsx
"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls, useScroll, Environment, Float } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";
function Shape() {
  const ref = useRef<Mesh>(null); const scroll = useScroll();
  useFrame(() => { if (ref.current) ref.current.rotation.y = scroll.offset * Math.PI * 2; });
  return (<Float floatIntensity={1}><mesh ref={ref}><torusKnotGeometry args={[1, 0.32, 256, 32]} /><meshPhysicalMaterial roughness={0.15} transmission={1} thickness={1.2} /></mesh></Float>);
}
export default function Scene() {
  return (<Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: true }}>
    <ScrollControls pages={3} damping={0.2}><Shape /></ScrollControls><Environment preset="city" /></Canvas>);
}
```
No Next.js: carregue a cena com `dynamic(() => import("./Scene"), { ssr: false })` e um fallback estático (imagem).

## Orçamento de performance para 3D
- Celular: ≤ 100 mil triângulos, ≤ 50 draw calls, texturas ≤ 1024–2048 px, `dpr` máximo 1,5–2.
- Pare o render loop quando fora da tela (`frameloop="demand"` no R3F + `invalidate()`, ou IntersectionObserver).
- Instancing (`InstancedMesh`) para muitos objetos iguais; merge de geometrias estáticas.
- Pós-processamento é caro: bloom e DOF só no desktop forte; detecte GPU (`detect-gpu`) e degrade.
- Carregue a cena **depois** do LCP; o conteúdo principal não depende do WebGL.
- Sempre tenha fallback: sem WebGL, `prefers-reduced-motion`, bateria/economia de dados (`navigator.connection.saveData`).

## Acessibilidade em canvas
O canvas é invisível para leitores de tela: o conteúdo/textos importantes ficam em HTML; o canvas
recebe `aria-hidden="true"` se for decorativo ou uma descrição (`role="img"` + `aria-label`) se for informativo.
