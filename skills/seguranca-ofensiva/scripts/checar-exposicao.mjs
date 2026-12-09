#!/usr/bin/env node
// Verificação PASSIVA de exposição de dados: segredos no bundle do cliente, source maps, dados no HTML inicial,
// arquivos/rotas sensíveis, GraphQL introspection e caminhos vazados em robots/sitemap.
// Uso: node checar-exposicao.mjs <url> [--json] [--sem-graphql]
// Faz GETs simples + (opcional) UMA query de introspecção GraphQL. Só em sites seus ou com autorização.
// NUNCA imprime segredos inteiros nem dados reais: só o tipo, um trecho mascarado e o local.

const args = process.argv.slice(2);
const alvo = args.find((a) => !a.startsWith("--"));
if (!alvo) { console.error("Uso: node checar-exposicao.mjs <url> [--json] [--sem-graphql]"); process.exit(1); }
const comoJson = args.includes("--json");
const semGraphql = args.includes("--sem-graphql");
const UA = "EstudioPro-ChecagemDeExposicao/1.0 (teste autorizado)";
const base = new URL(alvo);
const achados = [];
const add = (sev, item, detalhe, correcao) => achados.push({ severidade: sev, item, detalhe, correcao });
const mascarar = (s) => s.length <= 8 ? s[0] + "***" : s.slice(0, 4) + "***" + s.slice(-2);

async function get(url, opts = {}) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 20000);
  try { return await fetch(url, { redirect: "follow", ...opts, signal: ctrl.signal, headers: { "User-Agent": UA, ...(opts.headers ?? {}) } }); }
  finally { clearTimeout(t); }
}

// Padrões de segredo (prefixo/forma públicos; o valor nunca é exibido inteiro)
const SEGREDOS = [
  [/sk_live_[A-Za-z0-9]{10,}/g, "Chave secreta Stripe (sk_live)"],
  [/sk_test_[A-Za-z0-9]{10,}/g, "Chave de teste Stripe (sk_test)"],
  [/rk_live_[A-Za-z0-9]{10,}/g, "Restricted key Stripe"],
  [/AKIA[0-9A-Z]{16}/g, "Access key AWS (AKIA)"],
  [/AIza[0-9A-Za-z\-_]{35}/g, "Chave de API Google (AIza)"],
  [/ghp_[A-Za-z0-9]{36}/g, "Token GitHub (ghp_)"],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/g, "Token Slack (xox)"],
  [/eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g, "JWT exposto"],
  [/-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/g, "Chave privada"],
  [/"?service_role"?\s*[:=]\s*["'][A-Za-z0-9._-]{20,}/g, "Supabase service_role"],
  [/SUPABASE_(?:SERVICE_ROLE_KEY|SECRET|JWT_SECRET)\s*[:=]\s*["'][^"']{10,}/g, "Segredo Supabase"],
  [/(?:SECRET|PRIVATE|PASSWORD|PASSWD|API_?KEY|TOKEN)\s*[:=]\s*["'][^"'\s]{12,}["']/gi, "Possível segredo (SECRET/TOKEN/PASSWORD)"],
];
const PUBLICO_SUSPEITO = /(?:NEXT_PUBLIC|EXPO_PUBLIC|VITE|REACT_APP)_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|PRIVATE|PASSWORD|TOKEN)[A-Z0-9_]*/g;

function varrerTexto(texto, origem) {
  for (const [re, nome] of SEGREDOS) {
    const vistos = new Set();
    for (const m of texto.matchAll(re)) {
      const v = m[0]; if (vistos.has(v)) continue; vistos.add(v);
      add("Crítica", "Segredo exposto no cliente", `${nome} em ${origem} (${mascarar(v)})`, "Remover do cliente, mover para o servidor e ROTACIONAR a chave imediatamente.");
      if (vistos.size >= 3) break;
    }
  }
  const pub = new Set([...texto.matchAll(PUBLICO_SUSPEITO)].map((m) => m[0]));
  for (const nome of [...pub].slice(0, 5)) add("Alta", "Variável pública com nome de segredo", `${nome} em ${origem}`, "Chave secreta não pode ter prefixo público. Renomear e mover para o servidor; rotacionar.");
}

// 1) Página principal
let html = "", res;
try { res = await get(base.href); html = await res.text(); }
catch (e) { console.error(`Não foi possível acessar ${base.href}: ${e.message}`); process.exit(1); }
const origem = new URL(res.url || base.href).origin;
varrerTexto(html.slice(0, 500000), "HTML da página");

// Dados no estado inicial (SSR)
for (const re of [/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i, /window\.__NUXT__\s*=\s*([\s\S]*?)<\/script>/i, /window\.__INITIAL_STATE__\s*=\s*([\s\S]*?)<\/script>/i]) {
  const m = re.exec(html);
  if (m) {
    const bloco = m[1];
    const camposSensiveis = (bloco.match(/"(password|passwordHash|senha|hashedPassword|cpf|rg|token|secret|creditCard|cvv|access_token|refresh_token)"\s*:/gi) || []).map((s) => s.replace(/["\s:]/g, ""));
    if (camposSensiveis.length) add("Alta", "Dados sensíveis no estado inicial (SSR)", `Campos no HTML inicial: ${[...new Set(camposSensiveis)].slice(0, 8).join(", ")}`, "Não serializar campos sensíveis para o cliente; use DTO de saída.");
    varrerTexto(bloco, "estado inicial (SSR)");
  }
}

// Comentários HTML suspeitos
if (/<!--[\s\S]*?(senha|password|token|api|endpoint|todo|fixme|debug|http)[\s\S]*?-->/i.test(html)) {
  const c = [...html.matchAll(/<!--([\s\S]*?)-->/g)].map((m) => m[1].trim()).filter((t) => /senha|password|token|api|endpoint|http|debug/i.test(t)).slice(0, 3);
  if (c.length) add("Baixa", "Comentário HTML suspeito", c.map((t) => t.slice(0, 80)).join(" | "), "Remover comentários com informação interna do HTML de produção.");
}

// 2) Scripts da mesma origem: segredos + source maps
const scripts = [...html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1]);
let checados = 0;
for (const src of scripts) {
  let u; try { u = new URL(src, origem); } catch { continue; }
  if (u.origin !== origem || checados >= 20) continue;
  checados++;
  try {
    const r = await get(u.href); if (!r.ok) continue;
    const js = (await r.text()).slice(0, 2000000);
    varrerTexto(js, `script ${u.pathname}`);
    // source map referenciado
    const sm = /\/\/[#@]\s*sourceMappingURL=(\S+)/.exec(js);
    if (sm && !sm[1].startsWith("data:")) {
      try { const rm = await get(new URL(sm[1], u).href); if (rm.ok && (await rm.text()).includes('"sources"')) add("Média", "Source map exposto", `${u.pathname} → ${sm[1]} (código-fonte e caminhos internos acessíveis)`, "Desativar source maps em produção ou protegê-los (Next.js: productionBrowserSourceMaps: false)."); } catch {}
    }
  } catch {}
}

// 3) Arquivos e rotas sensíveis / de exposição
const rotas = [
  ["/.well-known/security.txt", "info", (t) => /contact/i.test(t)],
  ["/robots.txt", "robots", (t) => /^disallow:/im.test(t)],
  ["/sitemap.xml", "sitemap", (t) => t.includes("<urlset") || t.includes("<sitemapindex")],
  ["/swagger.json", "api-doc", (t) => t.includes("swagger") || t.includes("openapi")],
  ["/openapi.json", "api-doc", (t) => t.includes("openapi")],
  ["/api-docs", "api-doc", (t) => /swagger|openapi|redoc/i.test(t)],
  ["/_next/static/", "listing", (t) => /Index of|<title>Directory/i.test(t)],
  ["/actuator", "debug", (t) => t.includes("_links") || t.includes("health")],
  ["/debug", "debug", (t) => /debug/i.test(t)],
  ["/.well-known/apple-app-site-association", "info", (t) => t.includes("applinks") || t.includes("appID")],
];
for (const [caminho, tipo, confirma] of rotas) {
  try {
    const r = await get(new URL(caminho, origem).href);
    if (!r.ok) { if (caminho === "/.well-known/security.txt") add("Informativa", "security.txt ausente", "Sem /.well-known/security.txt", "Opcional: publicar um canal de contato de segurança."); continue; }
    const t = (await r.text()).slice(0, 20000);
    if (!confirma(t)) continue;
    if (tipo === "robots" || tipo === "sitemap") {
      const caminhos = tipo === "robots" ? [...t.matchAll(/disallow:\s*(\S+)/gi)].map((m) => m[1]) : [...t.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      const sensiveis = caminhos.filter((c) => /admin|painel|dashboard|interno|private|debug|test|staging|config|backup|api\/internal/i.test(c)).slice(0, 8);
      if (sensiveis.length) add("Baixa", `Caminhos revelados em ${tipo}`, sensiveis.join(" | "), "Não liste caminhos internos em robots/sitemap; proteja-os com autenticação (bloquear no robots não os protege).");
    } else if (tipo === "api-doc") add("Média", "Documentação de API pública", `${caminho} acessível`, "Restringir /swagger, /openapi, /api-docs a ambientes internos.");
    else if (tipo === "listing") add("Média", "Listagem de diretório", `${caminho} lista arquivos`, "Desativar a listagem de diretório no servidor.");
    else if (tipo === "debug") add("Alta", "Endpoint de debug/monitoramento exposto", `${caminho} acessível`, "Proteger ou remover endpoints de debug/actuator em produção.");
    else if (tipo === "info") add("Informativa", caminho, "presente", "");
  } catch {}
}

// 4) GraphQL introspection (uma query mínima, sem dados)
if (!semGraphql) {
  for (const ep of ["/graphql", "/api/graphql"]) {
    try {
      const r = await get(new URL(ep, origem).href, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: "{__schema{queryType{name}}}" }) });
      if (!r.ok) continue;
      const j = await r.json().catch(() => null);
      if (j?.data?.__schema) add("Média", "GraphQL introspection habilitada", `${ep} responde a introspecção, revelando todo o schema`, "Desativar introspecção em produção; limitar profundidade/complexidade.");
    } catch {}
  }
}

// Saída
const ordem = { "Crítica": 0, "Alta": 1, "Média": 2, "Baixa": 3, "Informativa": 4 };
achados.sort((a, b) => ordem[a.severidade] - ordem[b.severidade]);
if (comoJson) { console.log(JSON.stringify({ alvo: base.href, achados }, null, 2)); process.exit(0); }
console.log(`\nChecagem passiva de exposição de dados — ${origem}\n`);
if (!achados.length) console.log("Nenhuma exposição encontrada nas verificações passivas. Isso não substitui testes de API com contas, revisão de RLS nem revisão de código.");
for (const a of achados) console.log(`[${a.severidade}] ${a.item}: ${a.detalhe}${a.correcao ? `\n   → ${a.correcao}` : ""}`);
const resumo = Object.entries(achados.reduce((acc, a) => ((acc[a.severidade] = (acc[a.severidade] ?? 0) + 1), acc), {})).map(([k, v]) => `${k}: ${v}`).join(" · ");
console.log(`\nResumo: ${resumo || "0 achados"}`);
console.log("Lembrete: provar exposição sem copiar dados reais; PII real exposta → pare e avise.");
