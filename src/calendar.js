import { DEFAULT_LENGTHS, DEFAULT_START, HOUND_WAVES, MOON, SEASON_EVENTS, SPECIAL_HOUNDS } from "./data/calendar.js";

/*
 * Calendário do mundo: a partir do dia atual calcula a estação e os próximos eventos.
 * world.cal = { day, start, lens, shift, hound }
 *   day   – dia atual do mundo (0 = sem dia; a estação é escolhida à mão)
 *   start – estação em que o mundo começou
 *   lens  – duração de cada estação (0 = estação desligada)
 *   shift – correção em dias (quando o jogador ajusta a estação à mão)
 *   hound – dia do último ataque de Hounds marcado (0 = nenhum)
 */
export const CAL_SEASONS = ["Outono", "Inverno", "Primavera", "Verão"];
export const MAX_DAY = 99999;
/** "o Inverno", "a Primavera"... */
export const withArticle = (s) => (s === "Primavera" ? "a " : "o ") + s;
export const MAX_LEN = 999;
const mod = (a, n) => ((a % n) + n) % n;
const int = (v, min, max, def) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) && n >= min && n <= max ? n : def;
};

/** Configuração completa do calendário, com os valores padrão no que faltar. */
export function calConfig(cal = {}) {
  const lens = {};
  for (const s of CAL_SEASONS) lens[s] = int(cal.lens?.[s], 0, MAX_LEN, DEFAULT_LENGTHS[s]);
  const start = CAL_SEASONS.includes(cal.start) ? cal.start : DEFAULT_START;
  const i = CAL_SEASONS.indexOf(start);
  // ano a partir da estação inicial, sem as estações desligadas
  const year = [];
  let offset = 0;
  for (let k = 0; k < 4; k++) {
    const season = CAL_SEASONS[(i + k) % 4];
    if (!lens[season]) continue;
    year.push({ season, len: lens[season], offset });
    offset += lens[season];
  }
  return { start, lens, year, total: offset, shift: int(cal.shift, -MAX_DAY, MAX_DAY, 0) };
}

export const isDefaultCal = (cfg) => cfg.start === DEFAULT_START && !cfg.shift && CAL_SEASONS.every((s) => cfg.lens[s] === DEFAULT_LENGTHS[s]);

/** Estação de um dia: nome, dia dentro dela (1 = primeiro), duração e a estação seguinte. */
export function seasonAt(cfg, day) {
  if (!cfg.total || !day) return null;
  const p = mod(day - 1 + cfg.shift, cfg.total);
  const k = cfg.year.findIndex((e) => p < e.offset + e.len);
  const e = cfg.year[k];
  const dayIn = p - e.offset + 1;
  return { season: e.season, dayIn, len: e.len, untilNext: e.len - dayIn + 1, next: cfg.year[(k + 1) % cfg.year.length].season };
}

/** Correção para o dia `day` cair na estação `season` com `left` dias restantes (contando hoje). */
export function shiftFor(cfg, day, season, left) {
  const e = cfg.year.find((x) => x.season === season);
  if (!e) return cfg.shift;
  const dayIn = e.len - Math.max(1, Math.min(e.len, left)) + 1;
  return mod(e.offset + dayIn - 1 - (day - 1), cfg.total);
}

export const houndWave = (day) => HOUND_WAVES.find((w) => day <= w.upTo);
export const specialHoundChance = (day) => SPECIAL_HOUNDS.find((w) => day <= w.upTo).chance;
/** Red Hounds no Verão e no Outono; Blue Hounds no Inverno e na Primavera. */
export const specialHound = (season) => (season === "Verão" || season === "Outono" ? "Red Hound" : "Blue Hound");

/**
 * Próximos eventos a partir de `day`, até `horizon` dias à frente, em ordem.
 * Cada evento: { key, kind, label, from, to, approx?, boss?, season?, note? }
 */
export function upcomingEvents(cfg, day, hound = 0, horizon = 30) {
  if (!day) return [];
  const out = [];
  const end = day + horizon;
  const now = seasonAt(cfg, day);

  if (now) {
    // começo de cada estação, da atual até o fim do horizonte
    const starts = [{ day: day - now.dayIn + 1, season: now.season, len: now.len }];
    for (let d = day + 1; d <= end; d++) {
      const s = seasonAt(cfg, d);
      if (s.dayIn === 1) {
        starts.push({ day: d, season: s.season, len: s.len });
        out.push({ key: "s" + d, kind: "season", season: s.season, label: "Começa " + withArticle(s.season), from: d, to: d });
      }
    }
    for (const st of starts) {
      for (const ev of SEASON_EVENTS) {
        if (ev.season !== st.season) continue;
        const last = st.day + st.len - 1;
        let from = st.day + (ev.fixedFrom ?? Math.floor(ev.dayFrom * st.len));
        const to = Math.min(last, st.day + (ev.fixedTo ?? Math.floor(ev.dayTo * st.len)));
        if (ev.minDay) from = Math.max(from, ev.minDay + 1);
        if (from > to || to < day || from > end) continue;
        out.push({ key: ev.id + from, kind: "boss", boss: ev.boss, label: ev.label, note: ev.note, approx: ev.approx, season: st.season, from, to });
      }
    }
  }

  // fases da lua (não dependem das estações)
  for (let d = day; d <= end; d++) {
    const m = mod(d - 1, MOON.cycle) + 1;
    if (m === MOON.fullMoon) out.push({ key: "full" + d, kind: "moon", label: "Lua Cheia", from: d, to: d,
      note: "Pigs viram Werepigs à noite. Minerar uma escultura dá a versão Clockwork." });
    if (m === MOON.newMoon && d > 1) out.push({ key: "new" + d, kind: "moon", boss: "shadowpieces", label: "Lua Nova", from: d, to: d,
      note: "As esculturas tremem: hora de invocar as Shadow Pieces." });
  }

  // próximo ataque de Hounds, contado do último ataque marcado
  if (hound && hound <= day) {
    const w = houndWave(hound);
    const from = hound + w.gap[0], to = hound + w.gap[1];
    if (to >= day) out.push({ key: "hound" + hound, kind: "hounds", label: "Ataque de Hounds", from, to,
      note: houndWave(from).count + " cães por jogador. Ouça os latidos antes." });
  }

  const rank = { season: 0, hounds: 1, boss: 2, moon: 3 };
  return out.sort((a, b) => Math.max(a.from, day) - Math.max(b.from, day) || rank[a.kind] - rank[b.kind]);
}

/** Texto de quando acontece: hoje, amanhã, em N dias ou agora (janela já aberta). */
export function whenLabel(ev, day) {
  if (ev.from <= day) return ev.to > day ? "agora" : "hoje";
  const n = ev.from - day;
  return n === 1 ? (ev.approx ? "~amanhã" : "amanhã") : "em " + (ev.approx ? "~" : "") + n + " dias";
}
export const dayLabel = (ev) => (ev.from === ev.to ? (ev.approx ? "por volta do dia " : "dia ") + ev.from : "dias " + ev.from + " a " + ev.to);

/** Valida o calendário de um mundo importado; retorna undefined se não houver nada útil. */
export function sanitizeCal(c) {
  if (!c || typeof c !== "object") return undefined;
  const cfg = calConfig(c);
  const clean = { day: int(c.day, 1, MAX_DAY, 0), start: cfg.start, lens: cfg.lens, shift: cfg.total ? mod(cfg.shift, cfg.total) : 0, hound: int(c.hound, 1, MAX_DAY, 0) };
  if (!cfg.total) clean.lens = { ...DEFAULT_LENGTHS };
  return clean;
}
