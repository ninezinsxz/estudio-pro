# Pagamentos e webhooks

Alinhado às regras financeiras do produto. **Nunca simule confirmação de pagamento.**

## Fluxo correto
1. **Pedido antes do pagamento**: crie o pedido no servidor com identificador único e **chave de idempotência**.
   Preço, descontos e frete são **recalculados no servidor**; valor vindo do cliente é ignorado.
2. Gere a cobrança no provedor (sandbox por padrão; produção só com aprovação expressa).
3. A página de sucesso **não** libera nada. Acesso/entrega só após **evento confirmado** do provedor.
4. **Webhook verificado** atualiza o status; releia na API do provedor antes de aplicar (não confie só no corpo recebido).
5. Estados distintos: `CREATED` → `PENDING` → `CONFIRMED` (autorizado) ≠ `RECEIVED` (liquidado) ≠ saldo disponível.
6. Efeitos (liberar produto, creditar afiliado) via evento de domínio, idempotentes.

## Webhooks — regras
- **Autenticidade**: valide assinatura/token conforme a doc oficial do provedor. Rejeite o que não valida.
- **Registre o evento bruto** antes de processar (tabela `webhook_events` com `UNIQUE(provider, external_id)`).
- **Idempotência**: se o `external_id` já foi processado, não reprocessa (evita duplicar crédito/entrega).
- **Reconferência**: para eventos financeiros, consulte a API do provedor e aplique o status via função controlada (ex.: `apply_payment_status`).
- Responda rápido (2xx) e processe pesado de forma assíncrona (fila) quando necessário; o provedor reenvia em falha.
- Rate limit e proteção contra replay (timestamp + assinatura).

## Dados de cartão
Nunca armazene PAN/CVV. Tokenização fica no provedor. Siga PCI-DSS (campos hospedados/iframe do provedor).

## Comissão de afiliado / split
- Comissão só fica disponível após liquidação **e** prazo de garantia.
- Split/repasse só após aprovação comercial, técnica (provedor) e validação jurídica.
- A plataforma não se apresenta como carteira digital nem custodiante.

## Antifraude e abuso
Rate limit no checkout; limite de tentativas de cartão; verificação de corrida em cupom/saldo; auditoria de toda ação financeira
em `audit_logs`. Não invente vendas/métricas — indicadores vêm do banco; sem dados, estado vazio honesto.
