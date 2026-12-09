---
name: referencias-web
description: Pesquisa e curadoria dos melhores sites e apps do mundo para inspirar e guiar a implementação — encontra sites premiados de grandes empresas e estúdios (design impecável, interações de scroll, efeitos de mouse, motion, 3D/WebGL), descobre quais técnicas e bibliotecas usam, e traduz a MECÂNICA desses efeitos em especificação pronta para implementar no projeto do usuário (com identidade própria, sem copiar marca, textos ou arte). Use quando o usuário quer ver referências, "sites bons como o da empresa X", ideias de interação ou trazer um efeito visto por aí para o próprio site.
---

# Referências Web — pesquisa e curadoria

Esta skill encontra os melhores sites/apps do mundo para um objetivo, entende **como** eles conseguem aquele acabamento e
aquelas interações, e transforma isso em um plano implementável no projeto do usuário — com **identidade própria**.

| Preciso de… | Leia |
|---|---|
| Onde procurar os melhores sites (galerias, prêmios, diretórios, estúdios) | `references/onde-encontrar.md` |
| Como analisar um site e descobrir técnicas/bibliotecas | `references/como-analisar.md` |
| Catálogo de interações-assinatura dos tops → como implementar | `references/biblioteca-de-padroes.md` |
| A linha entre inspiração e cópia (ética, licenças, fontes) | `references/etica-e-originalidade.md` |

## Fluxo de trabalho
1. **Briefing**: categoria do projeto, objetivo, público, tom, e que tipo de referência interessa
   (ex.: "interações ao rolar", "efeitos de mouse", "hero 3D", "e-commerce premium", "SaaS", "portfólio editorial").
2. **Pesquisa** (`onde-encontrar.md`): buscar com WebSearch nas galerias/prêmios certos e em buscas específicas;
   abrir candidatos com WebFetch/navegador. Priorizar sites recentes, relevantes à categoria e tecnicamente notáveis.
3. **Curadoria**: selecionar 6–12, cada um com: URL, por que é bom (1–2 linhas), o que extrair, nível de dificuldade de recriar.
4. **Análise** (`como-analisar.md`): para cada referência escolhida, descrever a **mecânica** das interações/efeitos
   (gatilho, o que se move, easing, stagger, máscara, física) e, quando possível, as bibliotecas usadas (GSAP, Lenis, Three.js…).
5. **Tradução para implementação** (`biblioteca-de-padroes.md` + skill `design-premium`): mapear cada efeito para a técnica
   mais leve que o entrega, adaptado à stack e à identidade do projeto. Entregar como tarefas para `designer-motion`,
   `designer-interacao`, `dev-criativo-webgl` ou `engenheiro-frontend`.
6. **Entrega**: um "moodboard técnico" — referências + o que foi tirado de cada uma + plano de implementação priorizado.

## Regra de ouro (inspiração ≠ cópia)
O que se reaproveita é a **mecânica e o nível de acabamento** (como o scroll revela, como o cursor reage, o ritmo do motion).
Nunca se copia marca, logotipo, textos, fotos, ilustrações, paleta exata nem o layout idêntico de um site específico.
Fontes e assets de terceiros exigem licença própria. Detalhes em `references/etica-e-originalidade.md`.

## Ferramentas
WebSearch (achar os sites), WebFetch ou o navegador integrado (abrir e ler), e, quando houver URL, o Playwright da skill
`qa-auditoria` para capturar screenshots e observar o comportamento. Detecção de stack: Wappalyzer/BuiltWith, ver bibliotecas
no HTML/JS (sem baixar código proprietário para reusar — só para entender a técnica).
