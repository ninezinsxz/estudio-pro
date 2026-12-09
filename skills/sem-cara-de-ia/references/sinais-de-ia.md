# Sinais de "cara de IA" (e como corrigir cada um)

Sites e apps gerados sem direção têm um visual genérico reconhecível. Abaixo, os sinais mais comuns e a correção.
Nenhum sinal sozinho condena; o conjunto é que entrega. Meça com o olho + o script `detectar-ia.mjs`.

| # | Sinal de "cara de IA" | Correção |
|---|---|---|
| 1 | Gradiente violeta/índigo→roxo→rosa padrão; texto com gradient | Paleta intencional da marca (OKLCH), neutros tingidos + 1 acento; título em cor sólida |
| 2 | Só Inter/system-ui, sem pareamento tipográfico | Display expressiva + texto neutra; escala modular; tracking e medida cuidados |
| 3 | Tudo em cards `rounded-2xl` com sombra suave (look "shadcn default") | Variar formas, bordas, elevação; nem tudo é card; usar o grid editorial |
| 4 | Layout 100% centralizado e simétrico, sem foco | Assimetria intencional, sobreposição, 1 elemento dominante por dobra |
| 5 | Grid de 3 cards de "features" idênticos (ícone + título + 2 linhas) | Variar layouts de seção; contar uma história, não listar blocos iguais |
| 6 | Emojis em títulos e ✨🚀💡 decorativos | Remover; usar ícones/ornamentos próprios com significado |
| 7 | Copy com buzzword ("seamless", "unlock", "cutting-edge", "in today's fast-paced world") | Reescrever específico, com voz de marca e benefício concreto |
| 8 | Headline vaga ("Welcome to", "The best way to", "Elevate your…") | "[Resultado] para [público] sem [objeção]"; concreto |
| 9 | Placeholder/lorem, nomes fictícios (John/Jane Doe), "Acme", "example.com" | Conteúdo real do cliente; o que faltar vira pendência marcada, não invenção |
| 10 | Depoimentos e estatísticas inventados; números redondos (99%, 10k+, 24/7) sem fonte | Só dados reais; sem dados, estado vazio honesto |
| 11 | Ícones de biblioteca padrão em tudo, sem personalidade | Set coeso, tratamento próprio, ou ilustração dirigida |
| 12 | Imagem stock genérica, sem direção de arte | Foto/arte dirigida do negócio; tratamento de cor consistente; recortes |
| 13 | Espaçamento uniforme, sem ritmo nem respiro | Alternar seções densas e de respiro; padding generoso (clamp 5–15rem) |
| 14 | Nenhum conceito/assinatura visual | Definir 1 ideia central e 1 assinatura (easing, máscara, textura) aplicada em tudo |
| 15 | Sem motion, ou fade-in genérico em tudo | Coreografia com easing/stagger próprios; 1 "momento uau" por página |
| 16 | Sem microdetalhes: 404, favicon, OG, `::selection`, foco | Cuidar de todos (ver checklist de acabamento em design-premium) |
| 17 | Hierarquia plana: tudo com o mesmo peso | Contraste de escala; o olho sabe onde começar |
| 18 | Glassmorphism/blur em excesso, sem propósito | Glass com parcimônia e contraste garantido (estilo da casa) |
| 19 | Texto que soa IA: hedging, em-dash em excesso, listas simétricas, tom neutro demais | Voz de marca, frases variadas, afirmações diretas |
| 20 | Estrutura de seções previsível e repetitiva (hero → 3 cards → CTA) | Sequência pensada para o conteúdo; variar formatos e ritmo |

## Como avaliar
1. **Primeira impressão (5 s)**: dá para dizer de que negócio é, ou poderia ser qualquer um? Se poderia ser qualquer um, é cara de IA.
2. Rode `node <skill>/scripts/detectar-ia.mjs <url>` e leia os sinais; capture screenshots (skill `qa-auditoria`) e olhe.
3. Classifique: **alto / médio / baixo** risco de parecer IA, com os sinais específicos e onde aparecem.

A correção de fundo é quase sempre a mesma: **conceito + conteúdo real + tipografia e paleta próprias + assinatura + detalhe.**
