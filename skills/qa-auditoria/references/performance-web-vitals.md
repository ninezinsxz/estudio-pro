# Performance e Core Web Vitals

## Metas (percentil 75, celular)
| Métrica | Bom | O que mede |
|---|---|---|
| **LCP** | < 2,5 s | Quando o maior conteúdo aparece |
| **INP** | < 200 ms | Resposta às interações |
| **CLS** | < 0,1 | Estabilidade do layout |
| TTFB | < 0,8 s | Resposta do servidor |
| FCP | < 1,8 s | Primeiro conteúdo |

## Como medir
- **Laboratório**: Lighthouse (`npx lighthouse <url> --preset=desktop` ou mobile padrão), DevTools Performance com CPU 4× e rede “Fast 4G”, WebPageTest.
- **Campo (usuários reais)**: CrUX / PageSpeed Insights, biblioteca `web-vitals` enviando para analytics, Vercel Speed Insights.
- Bundle: `@next/bundle-analyzer`, `source-map-explorer`.

## LCP
- Imagem do hero: `fetchpriority="high"`, sem `loading="lazy"`, formato AVIF/WebP, dimensionada (`next/image` com `priority`/`preload` conforme a versão).
- Fonte do título pré-carregada; CSS crítico inline; sem render-blocking de terceiros.
- TTFB baixo: cache na borda (CDN), SSG/ISR onde der, consultas de banco otimizadas.
- Hero não depende de JS/WebGL para aparecer.

## INP
- Quebre tarefas longas (> 50 ms): `scheduler.yield()`/`setTimeout`, Web Workers para cálculo pesado.
- Menos JS: Server Components, code-splitting (`dynamic()`), remova dependências grandes.
- Handlers leves; atualize UI primeiro e faça trabalho pesado depois (`startTransition`).
- Terceiros (chat, analytics, pixels) com carregamento adiado (`next/script` `strategy="lazyOnload"` ou Partytown).

## CLS
- `width`/`height` ou `aspect-ratio` em imagens, vídeos, iframes, anúncios.
- Reserve espaço para conteúdo dinâmico (banners, skeletons do tamanho real).
- Fontes com fallback métrico ajustado (`size-adjust`) ou `next/font`.
- Animações só com `transform`.

## Imagens
AVIF > WebP > JPEG; `srcset`/`sizes`; lazy-load abaixo da dobra; vídeos de fundo curtos, sem áudio, `preload="none"`, poster, e versão menor no celular.

## Orçamento sugerido (página de marketing)
JS inicial ≤ 170 KB comprimido · CSS ≤ 50 KB · imagem do hero ≤ 200 KB · fontes ≤ 100 KB (2 arquivos) · ≤ 50 requisições.

## Rede e cache
HTTP/2-3, Brotli, `Cache-Control: public, max-age=31536000, immutable` para assets com hash, `preconnect` para origens críticas, `stale-while-revalidate` em dados.
