# Banco de dados (PostgreSQL)

## Modelagem
- Identificadores de tabela/coluna em inglês, `snake_case`. Chaves primárias: `uuid` (v7 se possível, ordenável) ou `bigint` identity.
- Toda tabela: `created_at timestamptz default now()`, `updated_at timestamptz` (trigger), e dono quando aplicável (`user_id`/`account_id`).
- Datas em `timestamptz` (UTC); converta para `America/Sao_Paulo` só na exibição.
- Enums via tabela de referência ou `CHECK`/tipo enum; evite strings livres para status.
- Normalize por padrão; desnormalize só com motivo medido.

## Dinheiro (inegociável)
- Valores em **centavos** (`bigint`), nunca `float`/`numeric` com arredondamento implícito; sempre com coluna de **moeda** (`currency char(3)`).
- **Saldos não são colunas editáveis**: derivam de um razão (`ledger_entries`) **append-only** (sem UPDATE/DELETE). Correção = lançamento de estorno/ajuste auditado.
- Toda operação financeira em **transação**; use constraints (`CHECK (amount <> 0)`), e locks quando houver corrida (saque, cupom).

## Integridade
- Chaves estrangeiras com `ON DELETE` pensado (restrict/cascade/set null conforme o caso).
- `UNIQUE` para idempotência (ex.: `UNIQUE(provider, external_id)` em webhooks; `UNIQUE(idempotency_key)` em pedidos).
- `CHECK` para invariantes simples; `NOT NULL` agressivo.
- Transações com nível de isolamento adequado (`serializable`/`repeatable read`) onde há corrida.

## Índices e performance
- Índice para toda FK e para colunas de filtro/ordenação frequentes; índices parciais e compostos conforme as queries reais.
- Meça com `EXPLAIN (ANALYZE, BUFFERS)`; elimine N+1 (faça join/`in` em vez de consulta em loop).
- Paginação por cursor usa índice sobre `(created_at, id)`. Evite `OFFSET` grande.
- `pg_stat_statements` para achar queries lentas.

## RLS (Row Level Security) — padrão do estúdio
- **RLS habilitado em todas as tabelas de `public`.** Tabela nova sem política = bug.
- Políticas separadas por operação (`select/insert/update/delete`), com `USING` **e** `WITH CHECK`.
- Padrão de dono: `USING (user_id = auth.uid())`. Papel nunca vem de dado editável pelo usuário.
- Funções `SECURITY DEFINER` com `SET search_path = ''` e checagem de `auth.uid()` dentro.
- Teste RLS logando como usuários diferentes e tentando ler/alterar dados alheios (inclusive via REST, com chave anon).

## Migrations
- Toda alteração = **nova** migration versionada (`supabase/migrations/` ou similar); nunca editar migration já aplicada.
- **Zero-downtime** (expand/contract): 1) adicionar coluna/tabela nullable; 2) backfill em lotes; 3) passar a escrever/ler no novo;
  4) tornar NOT NULL/remover o antigo numa migration posterior. Nunca renomear/dropar em uso direto.
- Índices em tabela grande: `CREATE INDEX CONCURRENTLY`. Evite lock longo em produção.
- Migration reversível quando possível; teste aplicar e reverter num banco limpo (`db:reset`/`db:test`).
