import { BOSSES, CATEGORIES } from "./data/bosses.js";
import { ITEMS } from "./data/items.js";
import { GIANTS, PROGRESSION, SHADOW_EXTRA } from "./data/progression.js";
import { PEARL } from "./data/quests.js";
import { calConfig, sanitizeCal, seasonAt } from "./calendar.js";

export const SEASONS = ["Outono", "Inverno", "Primavera", "Verão"];
export const STORE_KEY = "dstguide:v1";
export const MAX_GOALS = 3;
export const STATUS_LABEL = { derrotado: "Derrotado", bloqueado: "Bloqueado", andamento: "Em andamento", disponivel: "Disponível" };

/** Caminho de uma imagem da pasta public/img (respeita o base do Vite). */
export const img = (path) => import.meta.env.BASE_URL + "img/" + path + ".webp";

export const BY_ID = Object.fromEntries(BOSSES.map((b) => [b.id, b]));
export const PROG = Object.fromEntries(
  PROGRESSION.map((p, i) => [p.id, { tier: p.tier, prereqs: p.prereqs || [], season: p.season || "", order: i }])
);
// Bosses na ordem de progressão (qualquer boss sem entrada vai para o fim)
export const ORDERED = BOSSES.slice().sort((a, b) => (PROG[a.id]?.order ?? 999) - (PROG[b.id]?.order ?? 999));
export const QUEST_BY_ID = Object.fromEntries(PEARL.tasks.map((t) => [t.id, t]));

export function norm(s) {
  return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
export function catLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

/* ================= Armazenamento ================= */
export function newWorld(name) {
  return { name, season: "", bosses: {} };
}
export function loadStore() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s && s.worlds && s.worlds[s.current]) return s;
  } catch { /* ignora dados corrompidos */ }
  return { current: "w1", worlds: { w1: newWorld("Meu mundo") } };
}
export function saveStore(store) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* modo privado etc. */ }
}
export const EMPTY_BOSS = { defeated: false, kills: 0, checks: {}, notes: "" };
export const EMPTY_PEARL = { done: {}, trip: {} };
/** Progresso de um boss (somente leitura). */
export const peek = (w, id) => w.bosses[id] || EMPTY_BOSS;
export const pearlPeek = (w) => w.pearl || EMPTY_PEARL;

/* ================= Regras de progresso ================= */
export function itemsOf(b) {
  return (b.items || []).map((id) => (ITEMS[id] ? { id, ...ITEMS[id] } : null)).filter(Boolean);
}
function checkKeys(b) {
  return itemsOf(b).map((it) => "i:" + it.id)
    .concat(b.requirements.map((_, i) => "r" + i))
    .concat(b.steps.map((_, i) => "s" + i));
}
export function progress(w, b) {
  const keys = checkKeys(b), p = peek(w, b.id);
  const done = p.defeated ? keys.length : keys.filter((k) => p.checks[k]).length;
  return { done, total: keys.length };
}
export function missingPrereqs(w, b) {
  return (PROG[b.id]?.prereqs || []).filter((id) => !peek(w, id).defeated);
}
export function status(w, b) {
  if (peek(w, b.id).defeated) return "derrotado";
  if (missingPrereqs(w, b).length) return "bloqueado";
  return progress(w, b).done > 0 ? "andamento" : "disponivel";
}
/** Grupo do filtro da Progressão: lunar, sombras, gigantes ou outros. */
export function missionOf(b) {
  if (b.category === "lunar") return "lunar";
  if (b.category === "shadow" || SHADOW_EXTRA.includes(b.id)) return "sombras";
  return GIANTS.includes(b.id) ? "gigantes" : "outros";
}
export const MISSION_OF = Object.fromEntries(BOSSES.map((b) => [b.id, missionOf(b)]));
export const seasonOf = (b) => PROG[b.id]?.season || "";
export const inSeason = (w, b) => !!w.season && seasonOf(b) === w.season;
export const namesOf = (ids) => ids.map((id) => BY_ID[id]?.name ?? id);
// Texto de busca fixo de cada boss (calculado uma vez); só as anotações mudam.
const STATIC_HAY = Object.fromEntries(BOSSES.map((b) => [b.id, norm([b.name, b.hp, itemsOf(b).map((it) => it.name).join(" "), b.where, b.when,
  b.summary, b.requirements.join(" "), b.steps.join(" "), b.drops.join(" "), catLabel(b.category)].join(" "))]));
export function matches(w, b, q) {
  if (!q) return true;
  if (STATIC_HAY[b.id].includes(q)) return true;
  const notes = peek(w, b.id).notes;
  return !!notes && norm(notes).includes(q);
}

/** Situação de todos os bosses do mundo, calculada uma vez por mudança. */
export function bossInfo(w) {
  const out = {};
  for (const b of ORDERED) {
    const p = peek(w, b.id);
    const pr = progress(w, b);
    const miss = missingPrereqs(w, b);
    const st = p.defeated ? "derrotado" : miss.length ? "bloqueado" : pr.done > 0 ? "andamento" : "disponivel";
    out[b.id] = { p, st, done: pr.done, total: pr.total, miss: namesOf(miss).join(", "), now: inSeason(w, b) && st !== "derrotado" };
  }
  return out;
}

/* ================= Pearl ================= */
export function pearlState(w) {
  const d = pearlPeek(w).done;
  const count = PEARL.tasks.filter((t) => d[t.id]).length;
  const house = !!(d.casa1 && d.casa2 && d.casa3);
  return { count, level: Math.min(10, count), house, ready: count >= 10 && house };
}
export const questLocked = (w, t) => !!t.after && !pearlPeek(w).done[t.after];
export function questMatches(t, q) {
  if (!q) return true;
  const names = t.needs.flat().concat(t.tools || []).map((o) => o.name);
  return norm([t.title, t.how, t.tip || "", t.repeat || ""].concat(names).join(" ")).includes(norm(q));
}

/* ================= Exportar / importar ================= */
export function slug(s) {
  return norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "mundo";
}
export function download(name, data) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
/** Valida um mundo vindo de um arquivo exportado; lança erro se o formato for inválido. */
export function sanitizeWorld(data) {
  const w = data.world || data;
  if (!w || typeof w.bosses !== "object") throw new Error("formato");
  const clean = newWorld(String(w.name || "Mundo importado").slice(0, 40));
  clean.season = SEASONS.includes(w.season) ? w.season : "";
  for (const id of Object.keys(w.bosses)) {
    if (!BY_ID[id]) continue;
    const s = w.bosses[id] || {};
    const checks = {};
    for (const k of Object.keys(s.checks || {})) if (s.checks[k] === true) checks[k] = true;
    clean.bosses[id] = { defeated: !!s.defeated, kills: Math.max(0, parseInt(s.kills, 10) || 0), checks, notes: String(s.notes || "").slice(0, 2000) };
  }
  if (w.pearl && typeof w.pearl === "object") {
    const done = {}, trip = {};
    for (const k of Object.keys(w.pearl.done || {})) if (QUEST_BY_ID[k] && w.pearl.done[k] === true) done[k] = true;
    for (const k of Object.keys(w.pearl.trip || {})) if (/^\d+$/.test(k) && w.pearl.trip[k] === true) trip[k] = true;
    clean.pearl = { done, trip };
  }
  const cal = sanitizeCal(w.cal);
  if (cal) {
    clean.cal = cal;
    const now = seasonAt(calConfig(cal), cal.day);
    if (now) clean.season = now.season;
  }
  if (Array.isArray(w.goals)) clean.goals = [...new Set(w.goals.filter((id) => BY_ID[id]))].slice(0, MAX_GOALS);
  return clean;
}
