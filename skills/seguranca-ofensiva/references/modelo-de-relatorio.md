# Modelo de relatório de segurança

```markdown
# Relatório de segurança — <projeto> — <data>

## Escopo e método
- Alvos: ... · Ambiente: ... · Período: ... · Autorizado por: ...
- Técnicas: análise estática, dependências, headers, testes manuais de autorização/lógica, scanner X em staging.
- Fora do escopo / não testado: ...

## Resumo executivo
<3–5 linhas em linguagem de negócio: risco geral, achados críticos, ação recomendada>

| Severidade | Qtd |
|---|---|
| Crítica | 0 |
| Alta | 0 |
| Média | 0 |
| Baixa | 0 |
| Informativa | 0 |

## Achados

### [ALTA] SEG-01 — IDOR permite ler pedidos de outros usuários
- **CVSS 3.1:** 7.5 (AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N)
- **Onde:** `GET /api/pedidos/[id]` — `src/app/api/pedidos/[id]/route.ts:18`
- **Descrição:** o endpoint busca o pedido só pelo `id`, sem filtrar pelo dono.
- **Prova (contas de teste):** usuário-teste-A requisitou o pedido do usuário-teste-B e recebeu 200 com os dados.
- **Impacto:** exposição de dados pessoais e de compra (LGPD).
- **Correção:** filtrar por `user_id = sessão.userId` e garantir RLS na tabela `orders`; adicionar teste automatizado.
- **Status:** aberto | corrigido em <commit> | retestado em <data>

## Pontos positivos
<o que já está bem feito>

## Plano de ação
1. Imediato (24–72 h): críticas e altas.
2. Curto prazo (2 semanas): médias.
3. Contínuo: dependências, monitoramento, reteste.
```

## Escala de severidade (guia rápido)
- **Crítica**: execução remota de código, bypass total de autenticação, acesso a todos os dados, alteração de pagamentos.
- **Alta**: IDOR em dados pessoais, XSS armazenado, escalada para admin, segredo de produção exposto.
- **Média**: XSS refletido com mitigação parcial, CSRF em ação relevante, falta de rate limit em login, enumeração de usuários.
- **Baixa**: headers ausentes, informação de versão exposta, cookies sem uma flag.
- **Informativa**: boas práticas.
