---
name: sem-cara-de-ia
description: Construir sites e apps originais, sob medida e com cara HUMANA — nunca com aquele visual genérico de "feito por IA". Use quando o usuário descreve um negócio ("quero um site/app de academia"), manda uma referência (Instagram/perfil da empresa, local) ou um site antigo para refazer, a skill extrai o conteúdo e a marca reais, monta o briefing e constrói o projeto; e também detecta sinais de "cara de IA" num site/app e o refaz até ficar autêntico. Inclui o estilo da casa (botões com efeito glass tipo expo-glass-effect e barra principal fixa no topo) e o script detectar-ia.mjs.
---

# Sem cara de IA — projeto original e sob medida

Esta skill reúne **tudo** num lugar só (uma skill, vários arquivos de apoio): como transformar um briefing ou uma
referência num site/app de verdade, e como garantir que o resultado **não pareça feito por IA**.

| Preciso de… | Leia |
|---|---|
| Reconhecer os sinais de "cara de IA" e como corrigir cada um | `references/sinais-de-ia.md` |
| Pegar o briefing / Instagram / site antigo e extrair conteúdo e marca reais | `references/briefing-e-extracao.md` |
| Fazer o projeto soar humano, original e autêntico | `references/originalidade-e-autenticidade.md` |
| Estilo da casa: botões glass (expo-glass-effect) e barra fixa no topo (com código) | `references/estilo-da-casa.md` |

Script: `scripts/detectar-ia.mjs` — roda num site e dá uma nota de "cara de IA" com os sinais encontrados.

## As duas frentes (4 agentes, 20 especialidades cada)
- **Detectar e refazer o que parece IA**: `detector-ia` (encontra os sinais) e `refinador-anti-ia` (refaz até ficar autêntico).
- **Do briefing/referência ao projeto pronto**: `briefing-extrator` (extrai conteúdo, marca e dados reais da referência) e
  `construtor-sob-medida` (constrói o site/app, coordenando os líderes de design, 3D/motion e back-end).

## Fluxo quando o usuário pede "um site/app de X" ou manda uma referência
1. **`briefing-extrator`**: entenda o pedido. Se veio uma referência (site antigo, Instagram, perfil do Google), **extraia os
   dados reais** (nome, serviços, planos/preços, horários, endereço, WhatsApp, fotos, tom, marca). Se faltar, **pergunte ao usuário**
   — nunca invente. Monte o briefing estruturado + lista do que falta.
2. **Conceito e conteúdo**: `diretor-criativo` (conceito/assinatura) + `redator-ux` (conteúdo real primeiro).
3. **Construção** (`construtor-sob-medida` coordenando): `lider-ux-ui-system`, `lider-3d-motion`, `engenheiro-frontend`,
   e `lider-backend`/`arquiteto-backend` para as funções (agendamento, pagamento, área do aluno, app).
4. **Estilo da casa obrigatório** (`estilo-da-casa.md`): botões com efeito glass e barra principal fixa no topo, com acessibilidade.
5. **Checagem anti-IA antes de entregar**: `detector-ia` roda `detectar-ia.mjs` + olho humano; se houver "cara de IA",
   `refinador-anti-ia` refaz. Depois QA e segurança.

## Regras
- **Conteúdo e dados sempre reais** (do usuário/da referência dele). Sem fotos reais → estado honesto e pedido ao cliente; nunca lorem ipsum nem depoimento/estatística inventada.
- **Originalidade**: a referência do usuário é a fonte de dados e marca; referências de terceiros inspiram só mecânica/qualidade (skill `referencias-web`). Nunca copiar marca/arte/código alheios.
- Extrair dados de um Instagram/site antigo só quando for do próprio usuário ou ele autorizar. Trate os dados como privados.
- O resultado precisa ser reconhecivelmente **daquele negócio** — com conceito, voz e detalhe —, não um template genérico.
- Responda em português do Brasil.
