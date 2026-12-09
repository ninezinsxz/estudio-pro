#!/usr/bin/env node
// Verificação PASSIVA de segurança HTTP: headers, cookies, HTTPS, CORS, exposição de versão e arquivos sensíveis.
// Uso: node checar-headers.mjs <url> [--json] [--sem-arquivos]
// Faz ~15 requisições GET/OPTIONS simples. Use somente em sites seus ou com autorização.

const args = process.argv.slice(2);
const alvo = args.find((a) => !a.startsWith("--"));
if (!alvo) { console.error("Uso: node checar-headers.mjs <url> [--json] [--sem-arquivos]"); process.exit(1); }
const comoJson = args.includes("--json");
const UA = "EstudioPro-ChecagemDeSeguranca/1.0 (teste autorizado)";
const base = new URL(alvo);
const achados = [];
const add = (severidade, item, detalhe, correcao) => achados.push({ severidade, item, detalhe, correcao });

async function req(url, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try { return await fetch(url, { redirect: "manual", ...opts, signal: ctrl.signal, headers: { "User-Agent": UA, ...(opts.headers ?? {}) } }); }
  finally { clearTimeout(t); }
}

// 1) HTTP -> HTTPS
if (base.protocol === "https:" && !["localhost", "127.0.0.1"].includes(base.hostname)) {
  try {
    const http = new URL(base); http.protocol = "http:";
    const r = await req(http.href);
    const loc = r.headers.get("location") ?? "";
    if (!(r.status >= 300 && r.status < 400 && loc.startsWith("https://"))) add("Média", "Redirecionamento HTTPS", `HTTP respondeu ${r.status} sem redirecionar para HTTPS`, "Redirecionar todo HTTP para HTTPS (301/308) e ativar HSTS.");
  } catch { /* porta 80 fechada é aceitável */ }
} else if (base.protocol === "http:" && !["localhost", "127.0.0.1"].includes(base.hostname)) {
  add("Alta", "HTTPS", "Alvo servido em HTTP", "Servir somente via HTTPS.");
}

// 2) Página principal (seguindo redirecionamentos)
let res;
try { res = await req(base.href, { redirect: "follow" }); }
catch (e) { console.error(`Não foi possível acessar ${base.href}: ${e.message}`); process.exit(1); }
const h = res.headers;
const final = new URL(res.url || base.href);
const ehHttps = final.protocol === "https:";

const hsts = h.get("strict-transport-security");
if (ehHttps) {
  if (!hsts) add("Média", "Strict-Transport-Security", "ausente", "Strict-Transport-Security: max-age=63072000; includeSubDomains; preload");
  else { const m = /max-age=(\d+)/i.exec(hsts); if (!m || Number(m[1]) < 15552000) add("Baixa", "Strict-Transport-Security", `max-age baixo: ${hsts}`, "Use max-age de pelo menos 6 meses (ideal 2 anos)."); }
}

const csp = h.get("content-security-policy");
const cspRO = h.get("content-security-policy-report-only");
if (!csp) add(cspRO ? "Baixa" : "Média", "Content-Security-Policy", cspRO ? "apenas Report-Only" : "ausente", "Definir CSP com nonce/strict-dynamic, object-src 'none', base-uri 'self', frame-ancestors.");
else {
  const diretiva = (n) => (csp.split(";").map((s) => s.trim()).find((s) => s.toLowerCase().startsWith(n + " ")) ?? "");
  const script = diretiva("script-src") || diretiva("default-src");
  if (/'unsafe-inline'/.test(script) && !/'nonce-|'sha(256|384|512)-|'strict-dynamic'/.test(script)) add("Média", "CSP script-src", "'unsafe-inline' sem nonce/hash anula a proteção contra XSS", "Trocar por nonce ou hash.");
  if (/'unsafe-eval'/.test(script)) add("Baixa", "CSP script-src", "'unsafe-eval' presente", "Remover se possível.");
  if (/(^|\s)\*(\s|$)|https:(\s|$)/.test(script)) add("Média", "CSP script-src", "curinga permite scripts de qualquer origem", "Restringir origens.");
  if (!diretiva("object-src") && !/default-src 'none'/.test(csp)) add("Baixa", "CSP object-src", "ausente", "object-src 'none'");
  if (!diretiva("base-uri")) add("Baixa", "CSP base-uri", "ausente", "base-uri 'self'");
  if (!diretiva("frame-ancestors") && !h.get("x-frame-options")) add("Média", "Clickjacking", "sem frame-ancestors nem X-Frame-Options", "frame-ancestors 'none' (ou 'self').");
}
if (!csp && !h.get("x-frame-options")) add("Média", "Clickjacking", "sem frame-ancestors nem X-Frame-Options", "Content-Security-Policy: frame-ancestors 'none'");
if ((h.get("x-content-type-options") ?? "").toLowerCase() !== "nosniff") add("Baixa", "X-Content-Type-Options", "ausente", "X-Content-Type-Options: nosniff");
if (!h.get("referrer-policy")) add("Baixa", "Referrer-Policy", "ausente", "Referrer-Policy: strict-origin-when-cross-origin");
if (!h.get("permissions-policy")) add("Informativa", "Permissions-Policy", "ausente", "Permissions-Policy: camera=(), microphone=(), geolocation=()");
if (!h.get("cross-origin-opener-policy")) add("Informativa", "Cross-Origin-Opener-Policy", "ausente", "Cross-Origin-Opener-Policy: same-origin");

for (const nome of ["x-powered-by", "x-aspnet-version", "x-aspnetmvc-version"]) if (h.get(nome)) add("Baixa", "Exposição de tecnologia", `${nome}: ${h.get(nome)}`, "Remover o header (Next.js: poweredByHeader: false).");
const server = h.get("server");
if (server && /\d/.test(server)) add("Baixa", "Exposição de versão", `Server: ${server}`, "Ocultar a versão do servidor.");

// 3) Cookies
const cookies = typeof h.getSetCookie === "function" ? h.getSetCookie() : (h.get("set-cookie") ? [h.get("set-cookie")] : []);
for (const c of cookies) {
  const nome = c.split("=")[0];
  const attrs = c.toLowerCase();
  const falta = [];
  if (ehHttps && !attrs.includes("; secure")) falta.push("Secure");
  if (!attrs.includes("httponly")) falta.push("HttpOnly");
  if (!attrs.includes("samesite")) falta.push("SameSite");
  if (falta.length) add(/sess|auth|token|sid/i.test(nome) ? "Média" : "Baixa", `Cookie ${nome}`, `sem ${falta.join(", ")}`, "Cookies de sessão: Secure; HttpOnly; SameSite=Lax (ou Strict). HttpOnly pode faltar só em cookies que o JS precisa ler e que não são sensíveis.");
}

// 4) CORS
const origemFalsa = "https://origem-de-teste.invalid";
try {
  const r = await req(final.href, { headers: { Origin: origemFalsa } });
  const acao = r.headers.get("access-control-allow-origin");
  const acac = r.headers.get("access-control-allow-credentials");
  if (acao === origemFalsa && acac === "true") add("Alta", "CORS", "Reflete Origin arbitrário com Allow-Credentials: true", "Usar allowlist explícita de origens.");
  else if (acao === origemFalsa) add("Média", "CORS", "Reflete Origin arbitrário", "Usar allowlist explícita.");
  else if (acao === "*") add("Informativa", "CORS", "Access-Control-Allow-Origin: * (ok para conteúdo público sem credenciais)", "Confirmar que não há dados privados.");
} catch {}

// 5) Arquivos sensíveis expostos
if (!args.includes("--sem-arquivos")) {
  const testes = [
    ["/.env", (t) => /^[A-Z0-9_]+\s*=/m.test(t)],
    ["/.env.local", (t) => /^[A-Z0-9_]+\s*=/m.test(t)],
    ["/.env.production", (t) => /^[A-Z0-9_]+\s*=/m.test(t)],
    ["/.git/HEAD", (t) => t.startsWith("ref:") || /^[0-9a-f]{40}/.test(t)],
    ["/.git/config", (t) => t.includes("[core]")],
    ["/.DS_Store", (t) => t.includes("Bud1")],
    ["/.vscode/settings.json", (t) => t.trim().startsWith("{")],
    ["/server-status", (t) => /Apache Server Status/i.test(t)],
    ["/phpinfo.php", (t) => /phpinfo\(\)|PHP Version/i.test(t)],
    ["/backup.zip", (_t, r) => (r.headers.get("content-type") ?? "").includes("zip")],
    ["/dump.sql", (t) => /CREATE TABLE|INSERT INTO/i.test(t)],
    ["/wp-config.php.bak", (t) => t.includes("DB_PASSWORD")],
  ];
  for (const [caminho, confirma] of testes) {
    try {
      const r = await req(new URL(caminho, final.origin).href);
      if (r.status !== 200) continue;
      const texto = (await r.text()).slice(0, 4000);
      if (confirma(texto, r)) add("Crítica", "Arquivo sensível exposto", `${caminho} acessível publicamente (conteúdo não exibido)`, "Bloquear o acesso imediatamente e ROTACIONAR qualquer segredo contido nele.");
    } catch {}
  }
}

// Saída
const ordem = { "Crítica": 0, "Alta": 1, "Média": 2, "Baixa": 3, "Informativa": 4 };
achados.sort((a, b) => ordem[a.severidade] - ordem[b.severidade]);
if (comoJson) { console.log(JSON.stringify({ alvo: base.href, final: final.href, status: res.status, achados }, null, 2)); process.exit(0); }
console.log(`\nChecagem passiva de segurança — ${final.href} (HTTP ${res.status})\n`);
if (!achados.length) console.log("Nenhum problema encontrado nas verificações passivas. Isso não substitui revisão de código nem testes de autorização.");
for (const a of achados) console.log(`[${a.severidade}] ${a.item}: ${a.detalhe}\n   → ${a.correcao}`);
const resumo = Object.entries(achados.reduce((acc, a) => ((acc[a.severidade] = (acc[a.severidade] ?? 0) + 1), acc), {})).map(([k, v]) => `${k}: ${v}`).join(" · ");
console.log(`\nResumo: ${resumo || "0 achados"}`);
