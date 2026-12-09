# Regras de engajamento

Antes de qualquer teste ativo, registre (no chat ou num arquivo `SEGURANCA-ESCOPO.md` do projeto):

```
Alvo(s): <URLs, apps, repositórios>
Dono/autorização: <quem autorizou; o usuário confirmou que é dono ou tem permissão escrita>
Ambiente: local | staging | produção (produção exige autorização expressa)
Contas de teste: <usuário A (papel), usuário B (papel), admin de teste>
Fora do escopo: <provedores de pagamento, e-mail, terceiros, domínios compartilhados>
Técnicas permitidas: análise estática, varredura passiva, testes manuais de lógica, scanners com rate limit
Técnicas proibidas: DoS, força bruta massiva, engenharia social, exclusão/alteração de dados reais
Janela: <datas/horários>
Contato em caso de incidente: <pessoa>
```

## Sempre proibido (mesmo com autorização)
- Testar sistemas de terceiros (provedor de pagamento, CDN, e-mail, APIs externas) — eles têm programas próprios de bug bounty.
- Ataques de negação de serviço ou testes de carga não combinados.
- Manter acesso, instalar backdoor, apagar logs.
- Usar dados pessoais reais encontrados; copiar bases.

## Produção
Somente: verificações passivas (headers, TLS, arquivos expostos), testes manuais pontuais com contas de teste,
scanners em modo baseline/passivo. Scanners ativos e fuzzing ficam para staging.

## Se encontrar algo crítico
1. Pare o teste daquele vetor. 2. Registre evidência mínima. 3. Avise o usuário imediatamente com a correção sugerida.
4. Se houver indício de que alguém já explorou (logs), trate como incidente: rotacionar segredos, revisar acessos, avaliar comunicação à ANPD/titulares (LGPD art. 48).
