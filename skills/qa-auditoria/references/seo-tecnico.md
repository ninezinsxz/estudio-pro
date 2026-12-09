# SEO técnico

## Essencial por página
- `<title>` único (50–60 caracteres) e `meta description` (140–160) com a intenção de busca.
- Um `h1` claro; hierarquia de títulos lógica.
- `<link rel="canonical">`; `hreflang` se houver idiomas.
- Open Graph (`og:title`, `og:description`, `og:image` 1200×630, `og:url`, `og:type`) e `twitter:card`.
- URLs legíveis em português, minúsculas, com hífens (`/cursos/design-de-interfaces`).
- Conteúdo principal no HTML do servidor (SSR/SSG) — não dependa de JS para o Google ver.

## Site
- `sitemap.xml` e `robots.txt` (Next.js: `app/sitemap.ts`, `app/robots.ts`).
- Páginas privadas/painel com `noindex` e fora do sitemap.
- 301 para URLs que mudaram; nada de cadeias de redirecionamento.
- HTTPS, sem conteúdo misto; Core Web Vitals bons.
- Links internos com texto descritivo; breadcrumbs.

## Dados estruturados (JSON-LD)
`Organization`, `WebSite` (com `SearchAction`), `BreadcrumbList`, `Product` + `Offer` (preço em BRL, disponibilidade),
`Course`, `Article`, `FAQPage` (só se o FAQ for visível), `LocalBusiness`. Valide no Rich Results Test.
Nunca marque avaliações inexistentes.

## Next.js App Router
Use a Metadata API (`export const metadata` / `generateMetadata`) e `opengraph-image.tsx` para OG dinâmica.
Confira a documentação da versão instalada em `node_modules/next/dist/docs/`.

## Conteúdo
Responda a intenção de busca melhor que os concorrentes; E-E-A-T (experiência, especialidade, autoridade, confiança);
atualize conteúdos antigos; imagens com `alt` e nomes de arquivo descritivos.
