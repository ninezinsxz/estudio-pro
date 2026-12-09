# Interações e microinterações

## Anatomia de uma microinteração (Dan Saffer)
1. **Gatilho** (usuário ou sistema) → 2. **Regras** (o que acontece) → 3. **Feedback** (o que a pessoa vê/ouve/sente) →
4. **Loops e modos** (o que muda com o tempo/repetição).

## Estados que todo componente interativo precisa
`default` · `hover` · `focus-visible` · `active/pressed` · `disabled` · `loading` · `success` · `error` · `selected` · `dragging`.
Desenhe todos. Um botão sem estado `loading` gera cliques duplos (e pedidos duplicados).

## Feedback em até 100 ms
- Clique → resposta visual imediata (`:active` com `scale(.97)`), mesmo que a ação demore.
- Ação > 1 s → indicador de progresso; > 10 s → progresso com estimativa e possibilidade de sair.
- **UI otimista** quando o risco é baixo (curtir, favoritar), com rollback e aviso se falhar.
  Nunca para pagamento, exclusão ou qualquer coisa financeira.

## Padrões que encantam
| Padrão | Detalhe que faz diferença |
|---|---|
| Botão | press com scale .97, ícone que se desloca no hover, spinner que mantém a largura |
| Toggle | thumb com spring, cor e ícone mudando, `role="switch"` + `aria-checked` |
| Input | label flutuante ou fixa, validação ao sair do campo (não a cada tecla), mensagem de erro específica |
| Copiar | ícone vira check por 2 s + `aria-live="polite"` “Copiado” |
| Like | pop com overshoot + partículas sutis; contador com `tabular-nums` |
| Menu mobile | abertura em cortina com stagger dos links; trava o scroll; foco preso; `Esc` fecha |
| Tabs | indicador que desliza (FLIP/`layoutId`) |
| Drag & drop | item levanta (sombra + scale), placeholder, reordenação animada, alternativa por teclado |
| Pull to refresh / swipe | resistência elástica, limiar claro, haptics no app |
| Toast | entra de baixo, empilha, pausa no hover, `role="status"` |
| Skeleton | formato real do conteúdo, shimmer sutil, sem layout shift na troca |
| Formulário longo | progresso por etapas, salvar rascunho, resumo antes de enviar |

## Hover em dispositivos de toque
Use `@media (hover: hover) and (pointer: fine)` para efeitos de hover; no toque, a informação revelada
no hover precisa estar visível ou acessível por toque.

## Teclado e foco
- Ordem de tabulação lógica; nada de `tabindex` > 0.
- `:focus-visible` com contraste ≥ 3:1 e espessura ≥ 2 px.
- Modais: foco vai para dentro, fica preso, volta ao gatilho ao fechar (`<dialog>` nativo resolve boa parte).
- Atalhos (`⌘K` paleta de comandos) com descoberta visível.

## Som e haptics (apps)
- Haptics: `UIImpactFeedbackGenerator` (iOS), `HapticFeedbackConstants` (Android), `navigator.vibrate` (web Android, use pouco).
- Som de UI só com opção de desligar e volume baixo.

## Gestos (apps e web mobile)
Tap, double tap, long press, swipe, pinch, drag. Sempre dê alternativa visível (botão) para gesto escondido.
Bibliotecas: `@use-gesture/react`, Motion (`drag`, `whileTap`), React Native Gesture Handler + Reanimated.
