# Estúdio Pro

**Um estúdio digital completo dentro do Claude Code**: 26 agentes especialistas, organizados em 4 equipes, mais
4 skills de conhecimento e 7 comandos prontos para criar, animar, testar e proteger **sites, websites e apps**.
O padrão de acabamento é o dos estúdios premiados que mais cobram no mundo.

| Equipe | Líder | Especialistas |
|---|---|---|
| 🎨 **Criação & Design** | `diretor-criativo` | `pesquisador-ux` · `designer-ui` · `arquiteto-design-system` · `designer-motion` · `designer-interacao` · `dev-criativo-webgl` · `redator-ux` · `designer-apps-mobile` |
| 🧩 **UX · UI · Design System** | `lider-ux-ui-system` | frente de 20 especialidades de UX/UI/sistema |
| 🎞️ **3D · Shaders · Motion** | `lider-3d-motion` | frente de 20 especialidades de 3D/animação |
| 🔎 **Pesquisa de Referências** | `curador-referencias` | `analista-interacoes` |
| 🫧 **Autenticidade (sem cara de IA)** | `detector-ia` + `refinador-anti-ia` | detecta o visual genérico de IA e refaz |
| 🧱 **Projeto sob medida** | `briefing-extrator` + `construtor-sob-medida` | do briefing/referência ao site+app pronto |
| ⚙️ **Back-end — engenharia** | `lider-backend` | frente de 20 especialidades de servidor/API |
| 🗄️ **Back-end — arquitetura & infra** | `arquiteto-backend` | frente de 20 especialidades de dados/escala/infra |
| 🛠️ **Engenharia front-end** | `engenheiro-frontend` | `engenheiro-performance` · `especialista-seo` |
| ✅ **Qualidade (QA)** | `lider-qa` | `cacador-de-bugs` · `auditor-acessibilidade` · `testador-responsivo` · `engenheiro-testes-e2e` · `revisor-visual` |
| 🛡️ **Segurança** | `lider-seguranca` | `pentester-web` · `pentester-api` · `auditor-autenticacao` · `caca-vazamento-dados` · `revisor-codigo-seguro` · `auditor-dependencias` · `auditor-infra-headers` · `auditor-seguranca-mobile` |

> Os quatro **líderes de frente** (`lider-ux-ui-system`, `lider-3d-motion`, `lider-backend`, `arquiteto-backend`) cada um incorpora **20 especialidades** e as percorre na própria tarefa — no Claude Code um subagente não abre outro subagente, então essa é a forma real de ter "um agente com 20 subagentes". A sessão principal despacha os líderes e, quando a tarefa é pontual, os especialistas granulares.

## O que vem dentro

```
estudio-pro/
├── .claude-plugin/          manifesto do plugin + marketplace
├── agents/                  37 agentes (inclui líderes de frente com 20 especialidades cada)
├── commands/                8 comandos: novo-site, redesign, auditoria, pentest, efeito, revisar-design, app-mobile, referencias
├── skills/
│   ├── estudio/             ORQUESTRADOR: equipes, pipelines, padrão de qualidade, formato de entrega
│   ├── design-premium/      base de design (14 referências, inclui shaders e motion avançado)
│   ├── backend-pro/         back-end: arquitetura, APIs, banco/RLS, pagamentos, filas, observabilidade, escala
│   ├── sem-cara-de-ia/      briefing→projeto sob medida, sinais de 'cara de IA', estilo da casa + scripts/detectar-ia.mjs
│   │   └── references/      anatomia de site premium, tipografia, cor e luz, grid, motion, catálogo de 26 efeitos,
│   │                        interações, WebGL/shaders, UX e heurísticas, design system, apps mobile, conversão e copy
│   ├── referencias-web/     onde achar os melhores sites, como analisar interações, biblioteca de padrões, ética
│   ├── qa-auditoria/        checklists, WCAG 2.2, Core Web Vitals, SEO, testes + scripts/varredura.mjs
│   └── seguranca-ofensiva/  regras de engajamento, OWASP Web/API/Mobile, auth, bypass/backdoor, vazamento de dados,
│                            headers + scripts/checar-headers.mjs e scripts/checar-exposicao.mjs
├── scripts/validar.mjs      valida a estrutura do plugin
└── instalar.sh              instalação sem o sistema de plugins
```

## Instalação

### Opção 1 — como plugin (recomendado)
No Claude Code:
```
/plugin marketplace add ninezinsxz/estudio-pro
/plugin install estudio-pro@estudio-pro
```
O repositório é privado: o computador precisa ter acesso ao GitHub com a sua conta (ex.: `gh auth login`).
Os comandos ficam como `/estudio-pro:novo-site`, `/estudio-pro:auditoria`, e assim por diante.

### Opção 2 — copiar para o seu usuário ou para um projeto
```bash
git clone https://github.com/ninezinsxz/estudio-pro.git
cd estudio-pro
./instalar.sh                         # para todos os seus projetos (~/.claude)
./instalar.sh ~/projetos/meu-site     # só para um projeto (meu-site/.claude)
```
Aqui os comandos ficam sem prefixo: `/novo-site`, `/auditoria`, `/pentest`…

Para atualizar: `git pull` e rode `./instalar.sh` de novo (ou `/plugin update`, se instalou como plugin).

## Como usar

### Com comandos
| Comando | O que faz |
|---|---|
| `/novo-site <descrição>` | Pesquisa → rotas criativas (você escolhe) → design system → UI → motion → código → QA → segurança |
| `/redesign <página ou URL>` | Diagnóstico com screenshots → nova direção → redesenho sem perder funcionalidades |
| `/auditoria <URL local>` | Bugs, acessibilidade, responsividade, performance, SEO e visual em paralelo → relatório P0–P3 |
| `/pentest <alvo próprio>` | Todas as brechas: código → dependências → headers → exposição de dados → login alternativo/bypass, backdoors e vazamento (clientes e do próprio site) → relatório CVSS |
| `/efeito <efeito>` | Cria uma animação, efeito ou interação específica com fallback acessível |
| `/revisar-design <URL ou imagem>` | Crítica com notas e correções priorizadas |
| `/app-mobile <app ou fluxo>` | Fluxo e telas de app iOS/Android/React Native/Flutter com padrões nativos |
| `/referencias <objetivo>` | Pesquisa os melhores sites do mundo e traz as interações (scroll, mouse, motion, 3D) como plano para implementar no seu projeto |
| `/sob-medida <negócio/referência>` | Cria o site/app a partir do que você descrever ou de uma referência (Instagram/site antigo), com dados reais, estilo da casa e sem cara de IA |
| `/sem-ia <URL>` | Detecta se tem cara de IA e refaz até ficar autêntico |

### Com linguagem natural
A skill `estudio` é acionada automaticamente quando o pedido é de design, site, app, animação, teste ou segurança:

- “Cria uma landing page premium para meu curso de fotografia, com hero em tipografia gigante e scroll horizontal nos módulos.”
- “Quero aquele efeito de texto que aparece linha por linha quando rola a página.”
- “Procura todos os erros do meu site rodando em localhost:3000.”
- “Faz um teste de segurança no meu app em staging: IDOR, XSS, autenticação e headers.”
- “Acha os melhores sites de e-commerce do mundo e traz as interações de scroll para o meu.”
- “Vê se tem como entrar no meu app de outra forma e se vaza dado de cliente — testa em staging.”
- “Quero um site e um app para uma academia na Vila Madalena; segue o Instagram dela como referência.”
- “Meu site tem cara de IA — detecta e refaz pra parecer de gente.”
- “Usa o `designer-motion` para coreografar a entrada da home.”

### Scripts que você pode rodar direto
```bash
# Varredura de qualidade: erros de console/JS, 404/500, links quebrados, overflow, alt, labels, SEO básico + screenshots
node skills/qa-auditoria/scripts/varredura.mjs http://localhost:3000 --saida ./relatorio-qa

# Checagem passiva de segurança: headers, CSP, cookies, CORS, HTTPS, arquivos sensíveis expostos
node skills/seguranca-ofensiva/scripts/checar-headers.mjs https://staging.meusite.com.br

# Checagem passiva de vazamento: segredos no bundle, source maps, dados no HTML inicial, GraphQL introspection
node skills/seguranca-ofensiva/scripts/checar-exposicao.mjs https://staging.meusite.com.br
```
A varredura precisa do Playwright (`npm i -D playwright && npx playwright install chromium`). A checagem de headers usa só Node 18+.

## Como funcionam “agentes e subagentes”

Quem coordena é a sessão principal do Claude, seguindo a skill `estudio`:

1. Ela entende o pedido e escolhe um **pipeline**.
2. Chama o **líder** da equipe, que devolve um plano com tarefas atribuídas a especialistas.
3. Dispara os **especialistas**, em paralelo quando as tarefas são independentes.
4. O líder (ou a sessão principal) revisa e junta tudo num relatório final: o que foi feito, o que foi testado (com o resultado real), problemas por prioridade, pendências e riscos.

Cada agente começa sem o contexto da conversa. Por isso, tarefas pequenas são feitas direto, sem abrir agente.

## Regras que o estúdio segue

- **Conceito antes de efeito**, e cada efeito tem fallback (`prefers-reduced-motion`, toque, dispositivo fraco).
- **Performance e acessibilidade fazem parte do design**: LCP < 2,5 s, INP < 200 ms, CLS < 0,1 e WCAG 2.2 AA.
- **Originalidade**: os sites de referência inspiram a mecânica do efeito. Marca, texto e arte de terceiros nunca são copiados.
- **Honestidade**: depoimentos, números e clientes nunca são inventados. Placeholder fica marcado como placeholder.
- **Respeito ao projeto**: os agentes leem o `CLAUDE.md`, a stack e os componentes antes de criar, e reutilizam em vez de duplicar.
- **Segurança ofensiva só com autorização**: os testes de ataque rodam apenas em sites e apps seus, de preferência em local ou staging, sem DoS, sem força bruta massiva e sem mexer em dados reais (veja `skills/seguranca-ofensiva/references/regras-de-engajamento.md`).

## Personalizar

- **Novo agente**: crie `agents/<nome>.md` com frontmatter `name` e `description`, depois cite o agente na tabela de equipes de `skills/estudio/SKILL.md`.
- **Nova receita de efeito**: adicione em `skills/design-premium/references/catalogo-de-efeitos.md`.
- **Seu estilo de estúdio**: edite a seção “Padrão de qualidade” em `skills/estudio/SKILL.md`.
- Depois de qualquer mudança: `node scripts/validar.mjs`.
