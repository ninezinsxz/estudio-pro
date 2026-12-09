# Checklist de qualidade (antes de publicar)

## Funcional
- [ ] Todos os fluxos críticos funcionam do início ao fim (cadastro, login, recuperação de senha, compra, contato).
- [ ] Caminhos tristes: senha errada, cartão recusado, sessão expirada, sem internet, campo vazio, dado duplicado.
- [ ] Clique duplo em botões de envio não duplica ação (botão desabilita + idempotência no servidor).
- [ ] Voltar/avançar do navegador e recarregar a página não quebram estado.
- [ ] Deep links e URLs compartilhadas abrem o conteúdo certo.
- [ ] Formulários: validação no cliente **e** no servidor; mensagens claras; dados preservados após erro.
- [ ] Datas, fuso, moeda e números no formato pt-BR.

## Técnico
- [ ] Zero erros de console e exceções JS nas páginas principais.
- [ ] Zero requisições 4xx/5xx inesperadas; links internos sem 404.
- [ ] Sem erro de hidratação (React/Next) — conteúdo do servidor igual ao do cliente (datas, `Math.random`, `window`).
- [ ] Build de produção sem warnings relevantes; lint e typecheck limpos.
- [ ] Páginas 404 e 500 personalizadas.
- [ ] Variáveis de ambiente documentadas; nada de segredo no bundle do cliente.

## Visual e responsivo
- [ ] Sem overflow horizontal em 320–2560 px.
- [ ] Imagens nítidas (2×) e sem distorção; `object-fit` correto.
- [ ] Textos não cortam nem sobrepõem; títulos longos quebram bem.
- [ ] Estados hover/foco/ativo/desabilitado/carregando/erro/vazio implementados.
- [ ] Modo escuro (se houver) sem texto ilegível nem imagens “estourando”.
- [ ] Testado em Chrome, Safari (iOS e macOS), Firefox, Samsung Internet; Android médio.

## Acessibilidade (resumo — detalhes em acessibilidade-wcag.md)
- [ ] Navegação completa por teclado com foco visível.
- [ ] Contraste AA; textos alternativos; labels em campos; landmarks; hierarquia de títulos.
- [ ] Testado com leitor de tela (NVDA/VoiceOver/TalkBack) nos fluxos críticos.

## Performance (detalhes em performance-web-vitals.md)
- [ ] LCP < 2,5 s · INP < 200 ms · CLS < 0,1 (celular, 4G).
- [ ] Imagens otimizadas, fontes otimizadas, JS dividido, terceiros adiados.

## SEO e compartilhamento
- [ ] Title e description únicos, canonical, OG/Twitter, sitemap.xml, robots.txt, dados estruturados.

## Legal (Brasil)
- [ ] Política de privacidade e termos; banner de cookies quando houver rastreamento não essencial (LGPD).
- [ ] CNPJ/razão social e canal de atendimento visíveis em e-commerce (Decreto 7.962/2013).
- [ ] Direito de arrependimento de 7 dias informado em vendas online (CDC art. 49).

## Prioridades
P0 crítico (bloqueia fluxo, perde dados/dinheiro, falha de segurança) → corrigir antes de publicar ·
P1 alto (muitos usuários afetados) → antes de publicar · P2 médio → próxima iteração · P3 cosmético → backlog.
