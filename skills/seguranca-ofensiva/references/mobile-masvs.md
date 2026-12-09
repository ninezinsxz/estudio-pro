# Apps mobile — OWASP MASVS v2

| Grupo | Verificar |
|---|---|
| **STORAGE** | Tokens no Keychain (iOS) / Keystore + EncryptedSharedPreferences (Android) / `expo-secure-store`; nada sensível em AsyncStorage, logs, screenshots do app switcher, backups, clipboard |
| **CRYPTO** | Algoritmos modernos; sem chaves hardcoded; aleatoriedade segura |
| **AUTH** | Autorização no servidor (o app é cliente não confiável); biometria ligada a chave criptográfica, não só a um booleano; sessão revogável |
| **NETWORK** | Só HTTPS/TLS; ATS (iOS) e Network Security Config (Android) sem exceções; certificate pinning para apps de alto risco (com plano de rotação) |
| **PLATFORM** | Deep links/universal links validados (não abrir URLs arbitrárias, não executar ações sem confirmação); WebViews sem `javascriptEnabled` desnecessário nem pontes JS expostas; intents/exported components protegidos; permissões mínimas |
| **CODE** | Dependências atualizadas; validação de entradas; sem debug/logs em release; atualização forçada para versões vulneráveis |
| **RESILIENCE** | Ofuscação (R8/ProGuard), detecção de root/jailbreak e adulteração para apps financeiros (defesa em profundidade, não barreira) |
| **PRIVACY** | Coleta mínima, consentimento, rótulos de privacidade das lojas corretos, exclusão de conta, LGPD |

## Teste
1. Análise estática do APK/IPA: MobSF, jadx/apktool (procurar chaves, endpoints, segredos em `strings`).
2. Análise dinâmica em emulador/dispositivo de teste: proxy (Burp/ZAP) para ver o tráfego; Frida/objection para inspecionar armazenamento.
3. Reaproveite os testes de API (`owasp-api.md`) — a maioria das falhas graves de app está no backend.
4. **Segredos no app são públicos**: qualquer chave embutida no bundle (inclusive React Native/Expo `EXPO_PUBLIC_*`) pode ser extraída.
