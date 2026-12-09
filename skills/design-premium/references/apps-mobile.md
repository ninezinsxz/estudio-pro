# Apps mobile (iOS, Android, cross-platform)

## Princípio
App não é site encolhido. Respeite as convenções da plataforma: o usuário já sabe usá-las.

## iOS — Human Interface Guidelines
- Navegação: `NavigationStack` (push), `TabView` (2–5 abas), sheets com detents para tarefas secundárias.
- Tipografia SF Pro com **Dynamic Type** (estilos `.body`, `.headline`, `.largeTitle`), nunca tamanho fixo.
- SF Symbols para ícones; cores semânticas (`.primary`, `.secondary`, `systemBackground`) para dark mode automático.
- Alvos ≥ 44×44 pt; respeitar safe areas e a barra inferior.
- Gestos do sistema: swipe-back na borda, pull-to-refresh, swipe actions em listas.
- Sign in with Apple obrigatório se houver login social de terceiros; exclusão de conta dentro do app.

## Android — Material Design 3
- Navegação: bottom navigation bar (3–5), navigation rail (tablets), top app bar, FAB para ação principal.
- **Dynamic color** (Material You) a partir do papel de parede; tokens de cor por papel (`primary`, `onPrimary`, `surfaceContainer`…).
- Tipografia em `sp` (respeita escala de fonte do sistema); alvos ≥ 48×48 dp.
- Botão voltar do sistema / predictive back gesture; edge-to-edge com insets.

## Cross-platform
| Stack | Quando |
|---|---|
| **React Native + Expo** | Time JS/React; compartilhar lógica com web; Expo Router, EAS Build/Update |
| **Flutter** | UI altamente customizada e consistente entre plataformas; bom desempenho de animação |
| **SwiftUI / Jetpack Compose** | Máxima qualidade nativa; widgets, integrações profundas |
| **PWA** | Orçamento baixo, conteúdo/comércio; instalação, offline, push (iOS 16.4+ com limitações) |

Animação no RN: **Reanimated** (roda na UI thread) + **Gesture Handler**; listas com **FlashList**; imagens com `expo-image`.

## Padrões de app que convertem
- **Onboarding**: 3 telas no máximo, ou melhor, valor imediato e permissões pedidas no contexto (não na abertura).
- **Paywall**: benefícios claros, preço por período, teste grátis explícito, restaurar compras, termos visíveis.
- **Permissões**: tela de pré-permissão explicando o porquê antes do alerta do sistema.
- **Estados offline**: cache, fila de ações, aviso discreto.
- **Notificações push**: opt-in contextual, preferências granulares.

## Performance percebida
Tela inicial < 2 s, 60/120 fps em scroll, skeletons, prefetch da próxima tela, imagens dimensionadas.

## Checklist de loja
Ícones e splash em todos os tamanhos, screenshots por tamanho de tela, política de privacidade,
rótulos de privacidade (App Store) / Data safety (Google Play), exclusão de conta, conformidade LGPD.
