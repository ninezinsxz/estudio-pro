# UX: pesquisa, heurísticas e arquitetura

## Descoberta rápida (quando não há tempo/verba para pesquisa grande)
1. **Objetivo de negócio** e métrica de sucesso (ex.: taxa de conversão do checkout).
2. **Proto-personas** (hipóteses explícitas): quem, contexto, objetivo, frustrações, objeções.
3. **Jobs to be Done**: “Quando ___, eu quero ___, para que ___.”
4. **Análise de concorrentes/referências**: o que fazem bem, padrões esperados da categoria, lacunas.
5. **Dados existentes**: analytics, buscas internas, tickets de suporte, gravações de sessão.
6. **5 testes de usabilidade** com usuários reais encontram ~85% dos problemas graves (Nielsen).

## 10 heurísticas de Nielsen (use para auditar)
1. Visibilidade do status do sistema · 2. Correspondência com o mundo real · 3. Controle e liberdade (desfazer) ·
4. Consistência e padrões · 5. Prevenção de erros · 6. Reconhecer em vez de lembrar · 7. Flexibilidade e eficiência ·
8. Estética e minimalismo · 9. Ajudar a reconhecer, diagnosticar e corrigir erros · 10. Ajuda e documentação.
Severidade: 0 não é problema · 1 cosmético · 2 menor · 3 maior · 4 catástrofe.

## Leis de UX úteis
Fitts (alvos grandes e próximos) · Hick (menos opções = decisão mais rápida) · Jakob (usuários esperam que
seu site funcione como os outros) · Miller (agrupar em blocos) · Tesler (complexidade não some, alguém absorve) ·
Doherty (resposta < 400 ms mantém o fluxo) · Pico-final (o fim da experiência marca a memória) ·
Von Restorff (o diferente é lembrado — use no CTA) · Lei de Postel (aceite entradas flexíveis, ex.: CPF com ou sem pontos).

## Arquitetura de informação
- Card sorting (aberto/fechado) e tree testing para validar menus.
- Navegação: ≤ 7 itens principais; rótulos com palavras do usuário, não do organograma.
- Breadcrumbs em hierarquias profundas; busca quando > ~50 itens.
- Sitemap + fluxos de usuário (happy path + caminhos de erro).

## Fluxos críticos (desenhe também os caminhos tristes)
Cadastro/login (social, magic link, recuperação) · Onboarding (valor em < 60 s) · Busca/filtro ·
Checkout (mínimo de campos, PIX/cartão/boleto, resumo claro, sem surpresa de preço) · Cancelamento (honesto, sem dark patterns) ·
Estados vazios (explicam e convidam à primeira ação) · Erros (o que aconteceu + o que fazer).

## Dark patterns proibidos
Confirmshaming, custos escondidos, assinatura difícil de cancelar, contagem regressiva falsa, escassez falsa,
pré-seleção de extras, “roach motel”. Além de antiéticos, violam o CDC e a LGPD no Brasil.

## Formulários (onde mais se perde conversão)
- Um campo por linha; labels sempre visíveis; `autocomplete` correto (`email`, `tel`, `postal-code`, `cc-number`…).
- `inputmode` adequado (`numeric`, `email`, `tel`); máscara que não briga com o cursor.
- Validação inline ao sair do campo; mensagem específica (“CPF precisa ter 11 dígitos”), não “Campo inválido”.
- Botão de envio diz a ação (“Criar conta”), não “Enviar”.
- Preenchimento automático por CEP; não peça o que dá para inferir.

## Métricas
Conversão, abandono por etapa, tempo até valor, taxa de erro em formulários, SUS (System Usability Scale),
NPS/CSAT, retenção D1/D7/D30 (apps), Core Web Vitals de campo (CrUX/RUM).
