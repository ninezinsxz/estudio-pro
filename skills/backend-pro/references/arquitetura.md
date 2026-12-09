# Arquitetura de back-end

## Monólito modular (padrão do estúdio)
Um único deploy, organizado por **domínios** com fronteiras claras. Evita a complexidade operacional de microserviços
e mantém transações e refatoração simples. Parta para serviços separados só com necessidade real (escala isolada, time separado, SLA distinto).

```
src/
  server/
    domains/
      <dominio>/            # ex.: orders, payments, accounts, catalog
        service.ts          # regras de negócio (puras quando possível)
        repository.ts       # acesso a dados (SQL/ORM) — único lugar que fala com o banco
        schema.ts           # contratos Zod de entrada/saída do domínio
        types.ts
    auth/                   # sessão, papéis (requireUser/requireRole)
    db/                     # cliente, migrations helpers
    integrations/           # provedores externos (pagamento, e-mail) com contrato próprio
  app/                      # rotas/Route Handlers/Server Actions (camada de entrega)
```

## Camadas (fluxo de uma requisição)
Entrega (Route Handler / Server Action / resolver) → **valida entrada (Zod)** → **autoriza (sessão + papel + dono)** →
chama **service** (regra de negócio) → **repository** (dados) → monta **DTO de saída** (só os campos permitidos) → responde.
Erros viram respostas tratadas; nada de stack trace para o cliente.

## DDD leve
- **Linguagem ubíqua**: nomes de código iguais aos do negócio.
- **Agregados** com invariantes protegidas no service (ex.: um pedido só confirma se tem itens e valor > 0).
- **Eventos de domínio** (ex.: `PaymentConfirmed`) para disparar efeitos (liberar acesso, creditar afiliado) de forma desacoplada.
- Regra de negócio **não** mora no componente de UI, no Route Handler nem no banco — mora no service.

## Fronteiras de confiança
Cliente ↔ servidor ↔ banco ↔ terceiros. Em cada travessia: validar, autorizar, tratar erro e timeout. No Next.js, o
proxy/middleware não é barreira de autorização suficiente — cheque sessão/papel também na página, Route Handler e Server Action.

## Contratos
Defina o schema Zod uma vez por domínio e reutilize na entrada (parse) e na saída (DTO). Tipos derivam do schema (`z.infer`).
Nunca retorne a entidade inteira do banco: use allowlist de campos.
