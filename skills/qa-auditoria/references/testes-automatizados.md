# Testes automatizados

## Pirâmide
Muitos testes **unitários** (lógica, utilitários, validação Zod) → alguns de **integração/componente**
(Testing Library) → poucos **E2E** (fluxos críticos com Playwright) → **regressão visual** nos componentes/páginas-chave.

## Playwright E2E — boas práticas
- Seletores por papel/texto acessível: `page.getByRole("button", { name: "Criar conta" })` (testa a acessibilidade de graça).
- Sem `waitForTimeout`; use asserções que esperam: `await expect(locator).toBeVisible()`.
- Projetos para desktop e celular (`devices["iPhone 13"]`, `devices["Pixel 7"]`).
- Estado isolado por teste; login via `storageState`.
- Rode com `--trace off` por padrão; `--trace on` para depurar uma falha.

```ts
import { test, expect } from "@playwright/test";
test("visitante consegue assinar a newsletter", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("E-mail").fill("pessoa@exemplo.com");
  await page.getByRole("button", { name: "Quero receber" }).click();
  await expect(page.getByRole("status")).toHaveText(/confirme seu e-mail/i);
});
```

## Regressão visual
```ts
test("home — visual", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" }); // estabiliza animações
  await expect(page).toHaveScreenshot("home.png", { fullPage: true, maxDiffPixelRatio: 0.01, mask: [page.locator("[data-dinamico]")] });
});
```
Gere a linha de base em ambiente igual ao da CI (fontes!).

## Erros de console como falha de teste
```ts
test.beforeEach(({ page }) => {
  page.on("pageerror", (e) => { throw e; });
  page.on("console", (m) => { if (m.type() === "error") throw new Error(m.text()); });
});
```

## Mobile nativo
iOS: XCTest/XCUITest · Android: Espresso/Compose testing · React Native: Jest + React Native Testing Library, E2E com **Maestro** ou Detox.

## CI
Lint → typecheck → unit → build → E2E → visual. Falhou, não publica. Artefatos: relatório HTML do Playwright e traces das falhas.
