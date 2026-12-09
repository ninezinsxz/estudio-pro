---
description: Detecta se um site/app tem cara de IA e o refaz até ficar autêntico (conceito, paleta e tipografia próprias, conteúdo real, assinatura, detalhe e estilo da casa)
argument-hint: <URL local/staging ou a parte do projeto a avaliar>
---

Use a skill `estudio` e execute o **Pipeline J (tirar a cara de IA)** em:

$ARGUMENTS

1. `detector-ia`: rode `scripts/detectar-ia.mjs` (skill `sem-cara-de-ia`) e capture screenshots; faça o teste dos 5 segundos.
   Dê o risco (alto/médio/baixo) e os sinais específicos, com onde aparecem.
2. `refinador-anti-ia`: refaça pelos sinais de maior peso — conceito/assinatura, paleta intencional, pareamento tipográfico,
   conteúdo real, motion próprio, microdetalhes e o estilo da casa.
3. Rode o `detectar-ia.mjs` de novo (alvo: risco BAIXO) e mostre antes × depois.
Mantenha conteúdo e dados reais; não copie marca/arte de terceiros.
