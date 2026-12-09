#!/usr/bin/env node
// Detector heurístico de "cara de IA" num site. Navega na página e pontua sinais do visual genérico de IA.
// Uso: node detectar-ia.mjs <url> [--json] [--largura 1440]
// É INDICATIVO, não prova: ajuda o olho humano. Rode em sites seus (local/staging).

import { createRequire } from "node:module";
import path from "node:path";

const args = parse(process.argv.slice(2));
if (!args._[0]) { console.error("Uso: node detectar-ia.mjs <url> [--json] [--largura 1440]"); process.exit(1); }
const url = args._[0];
const largura = Number(args.largura ?? 1440);
const { chromium } = await carregarPlaywright();

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: largura, height: 900 } });
await page.goto(url, { waitUntil: "load", timeout: 30000 });
await page.waitForTimeout(700);
await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });

const r = await page.evaluate(analisar);
await browser.close();

// Pontuação: cada sinal tem peso; soma vira risco
const PESOS = {
  gradiente_ia: 2, gradient_text: 1, tipografia_unica: 2, cards_uniformes: 2, tudo_centralizado: 1,
  grid_3_features: 1, emoji_titulo: 2, buzzwords: 2, headline_vaga: 2, placeholder: 3, numeros_sem_fonte: 1,
  sem_favicon: 1, sem_og: 1, sem_motion_hint: 1, hierarquia_plana: 1, glass_excesso: 1, sparkles: 1,
};
let pontos = 0; const sinais = [];
for (const [k, achou] of Object.entries(r.flags)) if (achou) { pontos += PESOS[k] ?? 1; sinais.push({ sinal: k, detalhe: r.detalhes[k] }); }
const max = Object.values(PESOS).reduce((a, b) => a + b, 0);
const pct = Math.round((pontos / max) * 100);
const risco = pct >= 55 ? "ALTO" : pct >= 30 ? "MÉDIO" : "BAIXO";

const LABEL = {
  gradiente_ia: "Gradiente violeta/índigo→roxo→rosa padrão de IA",
  gradient_text: "Título com texto em gradiente",
  tipografia_unica: "Sem pareamento tipográfico (só Inter/system, nenhuma display)",
  cards_uniformes: "Muitos cards arredondados+sombra iguais (look shadcn default)",
  tudo_centralizado: "Seções quase todas centralizadas (sem foco/assimetria)",
  grid_3_features: "Grid de 3 cards de 'features' idênticos",
  emoji_titulo: "Emoji em títulos (h1–h3)",
  buzzwords: "Copy com buzzwords genéricas",
  headline_vaga: "Headline vaga ('Welcome to', 'The best way to'...)",
  placeholder: "Conteúdo placeholder / nomes fictícios / exemplo",
  numeros_sem_fonte: "Estatísticas com números redondos sem fonte",
  sem_favicon: "Sem favicon", sem_og: "Sem imagem Open Graph",
  sem_motion_hint: "Sem indícios de motion/animação (nenhuma transição/keyframe)",
  hierarquia_plana: "Hierarquia de títulos plana/repetitiva",
  glass_excesso: "Glassmorphism/blur em excesso",
  sparkles: "Emojis decorativos ✨🚀💡 na interface",
};

if (args.json) { console.log(JSON.stringify({ url, pct, risco, pontos, max, sinais, amostras: r.amostras }, null, 2)); process.exit(0); }
console.log(`\nDetector de "cara de IA" — ${url}`);
console.log(`Risco: ${risco} (${pct}/100, ${pontos} de ${max} pontos)\n`);
if (!sinais.length) console.log("Nenhum sinal forte de 'cara de IA'. Confirme com o olho humano e o conceito/voz da marca.");
for (const s of sinais) console.log(`• ${LABEL[s.sinal] ?? s.sinal}${s.detalhe ? ` — ${s.detalhe}` : ""}`);
console.log(`\nHeurístico e indicativo. A correção de fundo: conceito + conteúdo real + tipografia/paleta próprias + assinatura + detalhe. Ver sinais-de-ia.md.`);

// ---------- no navegador ----------
function analisar() {
  const txt = document.body.innerText || "";
  const flags = {}; const detalhes = {}; const amostras = {};
  const estilos = (sel) => [...document.querySelectorAll(sel)].map((el) => getComputedStyle(el));

  // 1) Gradiente IA (hues violeta/índigo/rosa) em background-image
  const grads = [];
  for (const el of document.querySelectorAll("*")) {
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg.includes("gradient")) grads.push(bg);
    if (grads.length > 400) break;
  }
  const temHexViolaceo = grads.join(" ").match(/#(6366f1|818cf8|8b5cf6|a855f7|7c3aed|d946ef|ec4899|6d28d9|4f46e5)/i);
  const temRgbViolaceo = grads.some((g) => /rgba?\(\s*(1[23]\d|1[0-6]\d)\s*,\s*\d{1,3}\s*,\s*(2[0-4]\d|25[0-5])/.test(g));
  flags.gradiente_ia = !!(temHexViolaceo || temRgbViolaceo); if (flags.gradiente_ia) detalhes.gradiente_ia = (temHexViolaceo?.[0]) || "tons violeta/índigo em gradiente";

  // 2) Texto com gradiente (clip)
  flags.gradient_text = [...document.querySelectorAll("h1,h2,h3,.gradient-text")].some((el) => {
    const cs = getComputedStyle(el);
    return (cs.webkitBackgroundClip === "text" || cs.backgroundClip === "text") && cs.backgroundImage.includes("gradient");
  });

  // 3) Tipografia única
  const familias = new Set([...document.querySelectorAll("h1,h2,h3,p,body,button,a")].map((el) => getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase()).filter(Boolean));
  const soGenericas = [...familias].every((f) => /inter|system-ui|-apple-system|roboto|arial|helvetica|sans-serif|ui-sans/.test(f));
  flags.tipografia_unica = familias.size <= 1 || soGenericas; detalhes.tipografia_unica = [...familias].slice(0, 4).join(", ");

  // 4) Cards uniformes (rounded + shadow)
  const blocos = [...document.querySelectorAll("div,section,article,li")].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 180 && r.height > 120; });
  const comoCard = blocos.filter((el) => { const cs = getComputedStyle(el); return parseFloat(cs.borderRadius) >= 10 && cs.boxShadow !== "none"; });
  flags.cards_uniformes = blocos.length >= 3 && comoCard.length >= 3 && comoCard.length / Math.max(blocos.length, 1) > 0.5;
  if (flags.cards_uniformes) detalhes.cards_uniformes = `${comoCard.length} blocos arredondados+sombra`;

  // 5) Centralização geral
  const secoes = [...document.querySelectorAll("section, main > div")];
  const centrados = secoes.filter((el) => getComputedStyle(el).textAlign === "center");
  flags.tudo_centralizado = secoes.length >= 2 && centrados.length / secoes.length >= 0.6;

  // 6) Grid de 3 features idênticas
  for (const cont of document.querySelectorAll("div,section,ul")) {
    const cs = getComputedStyle(cont);
    if (!cs.display.includes("grid") && !cs.display.includes("flex")) continue;
    const filhos = [...cont.children].filter((c) => c.getBoundingClientRect().width > 120);
    if (filhos.length === 3) {
      const temIconeTitulo = filhos.every((c) => c.querySelector("svg,img,[class*=icon]") && c.querySelector("h2,h3,h4,strong,b,p"));
      if (temIconeTitulo) { flags.grid_3_features = true; break; }
    }
  }

  // 7) Emoji em títulos / 20) sparkles
  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/u;
  flags.emoji_titulo = [...document.querySelectorAll("h1,h2,h3")].some((el) => emoji.test(el.textContent));
  flags.sparkles = /[\u{2728}\u{1F680}\u{1F4A1}\u{1F525}\u{2B50}]/u.test(txt);

  // 8) Buzzwords
  const buzz = ["seamless","cutting-edge","cutting edge","unlock","revolutioniz","elevate your","game-chang","in today's fast-paced","supercharge","harness the power","take your .* to the next level","unleash","empower your","solução inovadora","soluções inovadoras","transforme o seu","leve o seu .* para o próximo nível","descomplicar","potencialize"];
  const achouBuzz = buzz.filter((b) => new RegExp(b, "i").test(txt));
  flags.buzzwords = achouBuzz.length >= 1; detalhes.buzzwords = achouBuzz.slice(0, 3).join(", ");

  // 9) Headline vaga
  const h1 = (document.querySelector("h1")?.textContent || "").trim();
  flags.headline_vaga = /^(welcome to|the best way to|your .* ,? simplified|elevate|bem-vindo|a melhor forma de|o seu .* em um só lugar|tudo o que você precisa)/i.test(h1); amostras.h1 = h1.slice(0, 80);

  // 10) Placeholder / nomes fictícios
  const ph = ["lorem ipsum","john doe","jane doe","acme","example.com","yourcompany","your company","lorem","placeholder","nome sobrenome","fulano","sicrano","sua empresa aqui","logo aqui","texto de exemplo"];
  const achouPh = ph.filter((p) => txt.toLowerCase().includes(p));
  flags.placeholder = achouPh.length >= 1; detalhes.placeholder = achouPh.slice(0, 3).join(", ");

  // 11) Estatísticas redondas sem fonte
  flags.numeros_sem_fonte = (txt.match(/(\d{2,3}%|\d+k\+|\d{4,}\+|24\/7)/g) || []).length >= 3;

  // 12/13) favicon, og
  flags.sem_favicon = !document.querySelector("link[rel~='icon'], link[rel='shortcut icon'], link[rel='apple-touch-icon']");
  flags.sem_og = !document.querySelector("meta[property='og:image'], meta[name='twitter:image']");

  // 14) Motion hint (há transição/animação declarada?)
  let temMotion = false;
  for (const el of [...document.querySelectorAll("*")].slice(0, 1200)) { const cs = getComputedStyle(el); if ((cs.transitionDuration && cs.transitionDuration !== "0s") || (cs.animationName && cs.animationName !== "none")) { temMotion = true; break; } }
  flags.sem_motion_hint = !temMotion;

  // 15) Hierarquia plana (muitos h2/h3 do mesmo tamanho, 1 nível só)
  const niveis = new Set([...document.querySelectorAll("h1,h2,h3,h4")].map((el) => el.tagName));
  flags.hierarquia_plana = document.querySelectorAll("h1,h2,h3,h4").length >= 4 && niveis.size <= 1;

  // 18) Glass em excesso
  const comBlur = [...document.querySelectorAll("*")].slice(0, 1500).filter((el) => { const cs = getComputedStyle(el); return (cs.backdropFilter && cs.backdropFilter !== "none") || (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== "none"); });
  flags.glass_excesso = comBlur.length >= 8; if (flags.glass_excesso) detalhes.glass_excesso = `${comBlur.length} elementos com backdrop-filter`;

  return { flags, detalhes, amostras };
}

async function carregarPlaywright() {
  const req = createRequire(path.join(process.cwd(), "noop.js"));
  for (const n of ["playwright", "@playwright/test", "playwright-core"]) { try { return req(n); } catch {} }
  for (const n of ["playwright", "@playwright/test"]) { try { return await import(n); } catch {} }
  console.error("Playwright não encontrado. Instale: npm i -D playwright && npx playwright install chromium"); process.exit(1);
}
function parse(argv) { const out = { _: [] }; for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a.startsWith("--")) { const k = a.slice(2); const v = argv[i + 1]; if (v === undefined || v.startsWith("--")) out[k] = true; else { out[k] = v; i++; } } else out._.push(a); } return out; }
