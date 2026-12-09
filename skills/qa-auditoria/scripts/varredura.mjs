#!/usr/bin/env node
// Varredura de qualidade: navega pelo site (mesma origem) em várias larguras e registra erros.
// Uso: node varredura.mjs <url-inicial> [--max-paginas 25] [--larguras 375,768,1440]
//        [--saida ./relatorio-qa] [--esperar 600] [--incluir /a,/b] [--excluir /sair,/admin]
//        [--sem-screenshots] [--ci]
// Rode apenas contra sites seus (local/staging). Não faz nada destrutivo: só GET e navegação.

import { createRequire } from "node:module";
import fs from "node:fs/promises";
import path from "node:path";

const args = parseArgs(process.argv.slice(2));
if (!args._[0] || args.ajuda) {
  console.log("Uso: node varredura.mjs <url> [--max-paginas N] [--larguras 375,768,1440] [--saida dir] [--esperar ms] [--incluir /a,/b] [--excluir /sair] [--sem-screenshots] [--ci]");
  process.exit(args._[0] ? 0 : 1);
}

const inicio = new URL(args._[0]);
const maxPaginas = Number(args["max-paginas"] ?? 25);
const larguras = String(args.larguras ?? "375,768,1440").split(",").map((n) => Number(n.trim())).filter(Boolean);
const saida = path.resolve(String(args.saida ?? "relatorio-qa"));
const esperar = Number(args.esperar ?? 600);
const comScreenshots = !args["sem-screenshots"];
const excluir = String(args.excluir ?? "/logout,/sair,/signout").split(",").filter(Boolean);
const IGNORAR_EXT = /\.(pdf|zip|rar|7z|png|jpe?g|gif|webp|avif|svg|ico|mp4|webm|mp3|wav|woff2?|ttf|otf|css|js|json|xml|txt)$/i;

const SEVERIDADE = {
  "erro-servidor": "P0", "pagina-nao-encontrada": "P1", "excecao-js": "P1", "link-quebrado": "P1",
  "overflow-horizontal": "P1", "sem-viewport": "P1", "controle-sem-nome": "P1", "campo-sem-label": "P1",
  "erro-console": "P2", "requisicao-falhou": "P2", "resposta-http-erro": "P2", "imagem-sem-alt": "P2",
  "imagem-quebrada": "P2", "sem-title": "P2", "sem-lang": "P2",
  "sem-meta-description": "P3", "sem-h1": "P3", "h1-multiplo": "P3", "alvo-toque-pequeno": "P3",
};

const { chromium } = await carregarPlaywright();
await fs.mkdir(path.join(saida, "screenshots"), { recursive: true });

const browser = await chromium.launch();
const achados = [];
const paginas = [];
const fila = [normalizar(inicio.href)];
for (const p of String(args.incluir ?? "").split(",").filter(Boolean)) fila.push(normalizar(new URL(p, inicio).href));
const visitadas = new Set();
const linksInternos = new Map(); // url -> página onde apareceu

function registrar(tipo, url, largura, detalhe) {
  achados.push({ severidade: SEVERIDADE[tipo] ?? "P3", tipo, url, largura, detalhe: String(detalhe).slice(0, 500) });
}

while (fila.length && visitadas.size < maxPaginas) {
  const url = fila.shift();
  if (visitadas.has(url)) continue;
  visitadas.add(url);
  const resumo = { url, status: null, larguras: {} };
  paginas.push(resumo);

  for (const [i, largura] of larguras.entries()) {
    const context = await browser.newContext({
      viewport: { width: largura, height: largura < 500 ? 812 : 900 },
      isMobile: largura < 500, hasTouch: largura < 500,
      userAgent: largura < 500 ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 EstudioProQA" : undefined,
    });
    const page = await context.newPage();
    const erros = { console: 0, js: 0, rede: 0 };

    page.on("console", (msg) => { if (msg.type() === "error") { erros.console++; registrar("erro-console", url, largura, msg.text()); } });
    page.on("pageerror", (err) => { erros.js++; registrar("excecao-js", url, largura, err.message); });
    page.on("requestfailed", (req) => {
      const motivo = req.failure()?.errorText ?? "";
      if (motivo.includes("ERR_ABORTED")) return; // navegação/cancelamento normal
      erros.rede++; registrar("requisicao-falhou", url, largura, `${req.method()} ${req.url()} — ${motivo}`);
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && res.url() !== url) { erros.rede++; registrar(res.status() >= 500 ? "erro-servidor" : "resposta-http-erro", url, largura, `${res.status()} ${res.url()}`); }
    });

    let resposta;
    try {
      resposta = await page.goto(url, { waitUntil: "load", timeout: 30000 });
      await page.waitForTimeout(esperar);
      // rola até o fim para disparar lazy-load e animações de scroll
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.8)) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
        scrollTo(0, 0);
      });
      await page.waitForTimeout(250);
    } catch (e) {
      registrar("erro-servidor", url, largura, `Falha ao carregar: ${e.message}`);
      await context.close();
      continue;
    }

    const status = resposta?.status() ?? 0;
    resumo.status = status;
    if (status >= 500) registrar("erro-servidor", url, largura, `Página respondeu ${status}`);
    else if (status === 404) registrar("pagina-nao-encontrada", url, largura, `Página respondeu 404`);
    if (status >= 400) { resumo.larguras[largura] = erros; await context.close(); continue; }

    const info = await page.evaluate(analisarPagina, { verificarToque: largura < 500 });

    if (info.overflow) registrar("overflow-horizontal", url, largura, `scrollWidth ${info.overflow.scrollWidth}px > ${largura}px. Elementos: ${info.overflow.culpados.join(" | ")}`);
    if (i === 0) {
      if (!info.title) registrar("sem-title", url, largura, "<title> ausente ou vazio");
      if (!info.description) registrar("sem-meta-description", url, largura, "meta description ausente");
      if (!info.lang) registrar("sem-lang", url, largura, "<html lang> ausente");
      if (!info.viewport) registrar("sem-viewport", url, largura, "meta viewport ausente");
      if (info.h1 === 0) registrar("sem-h1", url, largura, "nenhum <h1>");
      if (info.h1 > 1) registrar("h1-multiplo", url, largura, `${info.h1} elementos <h1>`);
      for (const s of info.semAlt) registrar("imagem-sem-alt", url, largura, s);
      for (const s of info.semNome) registrar("controle-sem-nome", url, largura, s);
      for (const s of info.semLabel) registrar("campo-sem-label", url, largura, s);
    }
    for (const s of info.quebradas) registrar("imagem-quebrada", url, largura, s);
    if (info.toquePequeno.length) registrar("alvo-toque-pequeno", url, largura, `${info.toquePequeno.length} alvo(s) < 24px: ${info.toquePequeno.slice(0, 5).join(" | ")}`);

    for (const href of info.links) {
      let u; try { u = new URL(href, url); } catch { continue; }
      if (u.origin !== inicio.origin || !/^https?:$/.test(u.protocol)) continue;
      const n = normalizar(u.href);
      if (excluir.some((p) => u.pathname.startsWith(p))) continue;
      if (!linksInternos.has(n)) linksInternos.set(n, url);
      if (!IGNORAR_EXT.test(u.pathname) && !visitadas.has(n) && !fila.includes(n)) fila.push(n);
    }

    if (comScreenshots) {
      const arquivo = `${slug(url)}-${largura}.png`;
      await page.screenshot({ path: path.join(saida, "screenshots", arquivo), fullPage: true }).catch(() => {});
      resumo.larguras[largura] = { ...erros, screenshot: `screenshots/${arquivo}` };
    } else resumo.larguras[largura] = erros;
    await context.close();
  }
}

// Verifica links internos que não foram visitados (limite de 200, só GET, sem seguir para fora)
const req = await browser.newContext();
let checados = 0;
for (const [link, origem] of linksInternos) {
  if (visitadas.has(link) || checados >= 200) continue;
  checados++;
  try {
    const r = await req.request.get(link, { timeout: 15000, maxRedirects: 5 });
    if (r.status() >= 400) registrar("link-quebrado", origem, "-", `${r.status()} ${link}`);
  } catch (e) { registrar("link-quebrado", origem, "-", `${link} — ${e.message}`); }
}
for (const p of paginas) if (p.status === 404) registrar("link-quebrado", linksInternos.get(p.url) ?? p.url, "-", `404 ${p.url}`);
await req.close();
await browser.close();

// Relatório
const ordem = { P0: 0, P1: 1, P2: 2, P3: 3 };
achados.sort((a, b) => ordem[a.severidade] - ordem[b.severidade] || a.tipo.localeCompare(b.tipo));
const contagem = achados.reduce((acc, a) => ((acc[a.severidade] = (acc[a.severidade] ?? 0) + 1), acc), {});
await fs.writeFile(path.join(saida, "relatorio.json"), JSON.stringify({ inicio: inicio.href, geradoEm: new Date().toISOString(), larguras, paginas, contagem, achados }, null, 2));

const md = [];
md.push(`# Relatório de varredura de qualidade`, "", `- Início: ${inicio.href}`, `- Páginas visitadas: ${paginas.length} (máx. ${maxPaginas})`, `- Links internos verificados: ${linksInternos.size}`, `- Larguras: ${larguras.join(", ")} px`, `- Gerado em: ${new Date().toISOString()}`, "");
md.push(`## Resumo`, "", `| Severidade | Quantidade |`, `|---|---|`, ...["P0", "P1", "P2", "P3"].map((s) => `| ${s} | ${contagem[s] ?? 0} |`), "");
md.push(`## Páginas`, "", `| Página | Status | ${larguras.map((l) => `${l}px (console/js/rede)`).join(" | ")} |`, `|---|---|${larguras.map(() => "---").join("|")}|`);
for (const p of paginas) md.push(`| ${p.url} | ${p.status ?? "falhou"} | ${larguras.map((l) => { const w = p.larguras[l]; return w ? `${w.console}/${w.js}/${w.rede}` : "—"; }).join(" | ")} |`);
md.push("", `## Achados`, "");
if (!achados.length) md.push("Nenhum problema detectado pelas verificações automáticas. Isso **não** substitui revisão visual, de acessibilidade com leitor de tela, nem de segurança.");
const agrupados = new Map();
for (const a of achados) { const k = `${a.severidade} · ${a.tipo}`; if (!agrupados.has(k)) agrupados.set(k, []); agrupados.get(k).push(a); }
for (const [k, lista] of agrupados) {
  md.push(`### ${k} (${lista.length})`, "");
  for (const a of lista.slice(0, 40)) md.push(`- \`${a.url}\` @ ${a.largura}px — ${a.detalhe.replace(/\n/g, " ")}`);
  if (lista.length > 40) md.push(`- … e mais ${lista.length - 40} (ver relatorio.json)`);
  md.push("");
}
md.push(`## Limitações`, "", `Verificações automáticas não avaliam estética, hierarquia, copy, contraste de cores em imagens, fluxo com login, nem segurança. Revise os screenshots em \`screenshots/\`.`);
await fs.writeFile(path.join(saida, "relatorio.md"), md.join("\n"));

console.log(`Páginas: ${paginas.length} · P0: ${contagem.P0 ?? 0} · P1: ${contagem.P1 ?? 0} · P2: ${contagem.P2 ?? 0} · P3: ${contagem.P3 ?? 0}`);
console.log(`Relatório: ${path.join(saida, "relatorio.md")}`);
if (args.ci && ((contagem.P0 ?? 0) + (contagem.P1 ?? 0)) > 0) process.exit(1);

// ---------- funções ----------

function analisarPagina({ verificarToque }) {
  const descrever = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += `#${el.id}`;
    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 2).filter(Boolean) : [];
    if (cls.length) s += "." + cls.join(".");
    const txt = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    return txt ? `${s} "${txt}"` : s;
  };
  const visivel = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };

  const vw = document.documentElement.clientWidth;
  let overflow = null;
  if (document.documentElement.scrollWidth > vw + 1) {
    const culpados = [];
    for (const el of document.body.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && r.width > 0 && getComputedStyle(el).position !== "fixed") {
        // pega o elemento mais externo que vaza (pai não vaza)
        const pr = el.parentElement?.getBoundingClientRect();
        if (!pr || pr.right <= vw + 1) culpados.push(descrever(el));
      }
      if (culpados.length >= 5) break;
    }
    overflow = { scrollWidth: document.documentElement.scrollWidth, culpados };
  }

  const semAlt = [...document.images].filter((img) => !img.hasAttribute("alt") && visivel(img)).slice(0, 20).map((img) => img.currentSrc || img.src);
  const quebradas = [...document.images].filter((img) => img.complete && img.naturalWidth === 0 && (img.currentSrc || img.src)).slice(0, 20).map((img) => img.currentSrc || img.src);

  const nomeAcessivel = (el) => {
    if (el.getAttribute("aria-label")?.trim() || el.getAttribute("title")?.trim()) return true;
    const lb = el.getAttribute("aria-labelledby");
    if (lb && lb.split(/\s+/).some((id) => document.getElementById(id)?.textContent.trim())) return true;
    if (el.textContent.trim()) return true;
    return [...el.querySelectorAll("img[alt], svg[aria-label], [aria-label]")].some((n) => (n.getAttribute("alt") || n.getAttribute("aria-label") || "").trim());
  };
  const semNome = [...document.querySelectorAll("a[href], button, [role=button], [role=link]")].filter((el) => visivel(el) && !nomeAcessivel(el)).slice(0, 20).map(descrever);

  const semLabel = [...document.querySelectorAll("input, select, textarea")].filter((el) => {
    if (["hidden", "submit", "button", "reset", "image"].includes(el.type) || !visivel(el)) return false;
    if (el.getAttribute("aria-label")?.trim() || el.getAttribute("aria-labelledby") || el.closest("label")) return false;
    if (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) return false;
    return !el.getAttribute("title");
  }).slice(0, 20).map((el) => `${descrever(el)} [name=${el.name || "?"}]`);

  const toquePequeno = verificarToque ? [...document.querySelectorAll("a[href], button, [role=button], input[type=checkbox], input[type=radio], select")].filter((el) => {
    if (!visivel(el)) return false;
    if (el.tagName === "A" && getComputedStyle(el).display === "inline" && el.closest("p, li")) return false; // exceção WCAG: link em texto
    const r = el.getBoundingClientRect();
    return r.width < 24 || r.height < 24;
  }).map(descrever) : [];

  return {
    overflow, semAlt, quebradas, semNome, semLabel, toquePequeno,
    title: document.title.trim(),
    description: document.querySelector('meta[name="description"]')?.content?.trim() ?? "",
    lang: document.documentElement.getAttribute("lang") ?? "",
    viewport: !!document.querySelector('meta[name="viewport"]'),
    h1: document.querySelectorAll("h1").length,
    links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")).filter((h) => h && !h.startsWith("#") && !/^(mailto|tel|javascript|sms|whatsapp):/i.test(h)),
  };
}

async function carregarPlaywright() {
  const req = createRequire(path.join(process.cwd(), "noop.js"));
  for (const nome of ["playwright", "@playwright/test", "playwright-core"]) {
    try { return req(nome); } catch {}
  }
  for (const nome of ["playwright", "@playwright/test"]) {
    try { return await import(nome); } catch {}
  }
  console.error("Playwright não encontrado. Instale no projeto: npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

function normalizar(href) { const u = new URL(href); u.hash = ""; if (u.pathname.length > 1 && u.pathname.endsWith("/")) u.pathname = u.pathname.slice(0, -1); return u.href; }
function slug(url) { const u = new URL(url); return (u.pathname === "/" ? "home" : u.pathname.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-")).slice(0, 80) + (u.search ? "-" + u.search.replace(/[^a-z0-9]+/gi, "").slice(0, 20) : ""); }
function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") out.ajuda = true;
    else if (a.startsWith("--")) { const k = a.slice(2); const v = argv[i + 1]; if (v === undefined || v.startsWith("--")) out[k] = true; else { out[k] = v; i++; } }
    else out._.push(a);
  }
  return out;
}
