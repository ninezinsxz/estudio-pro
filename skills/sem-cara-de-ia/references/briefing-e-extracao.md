# Briefing e extração de referências

Três entradas possíveis do usuário, um mesmo objetivo: chegar a um briefing com **conteúdo, marca e dados reais**.

## Entrada A — só uma descrição ("quero um site/app de academia")
Faça o briefing a partir do setor e de perguntas objetivas. Não invente dados do negócio; levante o que é padrão do setor
(estrutura, páginas, funções) e pergunte o que é específico (nome, marca, planos, horários, endereço, fotos).

## Entrada B — referência da própria empresa (Instagram, perfil do Google, site antigo)
Extraia os dados reais (só de propriedades do próprio usuário ou com autorização; trate como privados):
- **Site antigo**: WebFetch nas páginas → nome, descrição, serviços/produtos, planos e preços, textos, contatos, horários,
  endereço, redes, depoimentos, fotos, identidade (cores, fontes, logo). Liste o que vale manter, melhorar e remover.
- **Instagram/redes/Google**: bio, destaques, serviços e ofertas citados, tom de voz, identidade visual, avaliações,
  endereço/horário/telefone. Use o que estiver publicamente disponível e seja do usuário.
- Baixe/aponte os **ativos reais** (logo, fotos) para reuso, respeitando direitos.

## Entrada C — "refazer o site da pessoa"
Combine B (extrair o conteúdo e a marca do site atual) com uma auditoria do que está ruim (use `revisor-visual`,
`detector-ia`, `qa-auditoria`). Preserve o que funciona (conteúdo, SEO, URLs) e refaça o resto com conceito próprio.

## Briefing estruturado (o que entregar)
```
Negócio: <nome, o que faz, diferencial, há quanto tempo>
Setor e público: <quem é o cliente, concorrentes, tom>
Objetivo e métrica: <ex.: gerar matrículas/agendamentos; meta>
Marca: <logo, cores, fontes, tom — o que já existe>
Dados reais: <endereço, horários, WhatsApp/telefone, mapa, redes, CNPJ>
Conteúdo existente: <serviços/planos/preços, textos, fotos, depoimentos reais>
Arquitetura de informação: <páginas/telas e ordem — ver padrões do setor>
Funções: <site: ...; app: ...> (agendamento, pagamento, área do aluno, push...)
Escopo site × app: <o que vai em cada um>
Pendências (perguntar ao cliente): <o que falta — fotos, preços, textos...>
Riscos/dependências · Conformidade: <LGPD, CDC>
```

## Padrões de IA por setor (ponto de partida da arquitetura)
Ex.: **academia** → hero com proposta + CTA (matricular/agendar aula), modalidades/planos com preços, grade de horários,
estrutura/fotos reais, equipe/professores, depoimentos reais, localização com mapa, matrícula/checkout, FAQ, contato/WhatsApp;
**app** → login/área do aluno, agenda de aulas e check-in, plano/pagamento, treinos, notificações. Adapte ao negócio real.

## Regras
- **Nunca invente** nome, preço, depoimento, número, endereço. O que falta vira pendência explícita.
- Dados do usuário são privados: não os envie a serviços externos sem autorização.
- Se a referência não for claramente do usuário, confirme antes de extrair.
