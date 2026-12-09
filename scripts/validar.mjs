#!/usr/bin/env node
// Valida a estrutura do plugin: manifestos JSON, frontmatter de agentes, skills e comandos, e referências citadas.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const erros = [];
const fm = (arquivo) => {
  const txt = fs.readFileSync(arquivo, "utf8").replace(/\r\n/g, "\n");
  const m =/^---\n([\s\S]*?)\n---\n/.exec(txt);
  if (!m) { erros.push(`${arquivo}: sem frontmatter`); return {}; }
  for (const l of m[1].split("\n")) {
    const v = l.slice(l.indexOf(":") + 1).trim();
    if (/^[a-z-]+:/.test(l) && !/^["']/.test(v) && (/: /.test(v) || / #/.test(v))) erros.push(`${arquivo}: valor YAML com ": " ou " #" sem aspas (quebra o parser) → ${l.slice(0, 60)}…`);
  }
  return Object.fromEntries(m[1].split("\n").filter((l) => /^[a-z-]+:/.test(l)).map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
};

for (const j of [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) {
  try { JSON.parse(fs.readFileSync(path.join(raiz, j), "utf8")); } catch (e) { erros.push(`${j}: JSON inválido (${e.message})`); }
}

const agentes = fs.readdirSync(path.join(raiz, "agents")).filter((f) => f.endsWith(".md"));
const nomesAgentes = new Set();
for (const f of agentes) {
  const d = fm(path.join(raiz, "agents", f));
  if (d.name !== f.replace(/\.md$/, "")) erros.push(`agents/${f}: name "${d.name}" difere do arquivo`);
  if (!d.description || d.description.length < 40) erros.push(`agents/${f}: description ausente ou curta`);
  nomesAgentes.add(d.name);
}

const skills = fs.readdirSync(path.join(raiz, "skills"));
for (const s of skills) {
  const arq = path.join(raiz, "skills", s, "SKILL.md");
  if (!fs.existsSync(arq)) { erros.push(`skills/${s}: sem SKILL.md`); continue; }
  const d = fm(arq);
  if (d.name !== s) erros.push(`skills/${s}/SKILL.md: name "${d.name}" difere da pasta`);
  if (!d.description) erros.push(`skills/${s}/SKILL.md: sem description`);
  const txt = fs.readFileSync(arq, "utf8");
  for (const [, ref] of txt.matchAll(/`((?:references|scripts)\/[\w.-]+)`/g)) {
    if (!fs.existsSync(path.join(raiz, "skills", s, ref))) erros.push(`skills/${s}: cita ${ref}, que não existe`);
  }
}

for (const f of fs.readdirSync(path.join(raiz, "commands"))) {
  const d = fm(path.join(raiz, "commands", f));
  if (!d.description) erros.push(`commands/${f}: sem description`);
}

// Todo agente citado em crases nos arquivos do plugin precisa existir
const citados = new Set();
const varrer = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) { if (!["node_modules", ".git"].includes(e.name)) varrer(p); }
  else if (p.endsWith(".md")) for (const [, n] of fs.readFileSync(p, "utf8").matchAll(/`([a-z]+(?:-[a-z0-9]+)+)`/g)) citados.add(n);
} };
varrer(raiz);
const prefixosAgente = ["diretor-", "pesquisador-", "designer-", "arquiteto-", "dev-", "redator-", "engenheiro-", "especialista-", "lider-", "cacador-", "auditor-", "testador-", "revisor-", "pentester-"];
for (const n of citados) if (prefixosAgente.some((p) => n.startsWith(p)) && !nomesAgentes.has(n)) erros.push(`agente citado não existe: ${n}`);

if (erros.length) { console.error("Problemas encontrados:\n- " + erros.join("\n- ")); process.exit(1); }
console.log(`OK — ${agentes.length} agentes, ${skills.length} skills, ${fs.readdirSync(path.join(raiz, "commands")).length} comandos.`);
