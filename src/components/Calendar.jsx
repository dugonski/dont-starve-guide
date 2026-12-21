import { useEffect, useState } from "react";
import { DEFAULT_LENGTHS } from "../data/calendar.js";
import {
  CAL_SEASONS, MAX_DAY, MAX_LEN, calConfig, dayLabel, houndWave, isDefaultCal, seasonAt, shiftFor, specialHound, specialHoundChance,
  upcomingEvents, whenLabel, withArticle,
} from "../calendar.js";
import { BY_ID, SEASONS, img, norm } from "../lib.js";

const MAX_EVENTS = 6;

/** Ajustes do calendário para mundos com outras configurações. */
function Adjust({ cfg, day, now, onCal }) {
  const [season, setSeason] = useState(now?.season || cfg.start);
  const [left, setLeft] = useState(now ? String(now.untilNext) : "");
  useEffect(() => { if (now) { setSeason(now.season); setLeft(String(now.untilNext)); } }, [now?.season, now?.untilNext]); // eslint-disable-line react-hooks/exhaustive-deps

  const setLen = (s, v) => onCal((c) => {
    const n = Math.max(0, Math.min(MAX_LEN, parseInt(v, 10) || 0));
    const lens = { ...calConfig(c).lens, [s]: n };
    if (!CAL_SEASONS.some((x) => lens[x])) return; // pelo menos uma estação ligada
    c.lens = lens;
  });
  const fix = () => onCal((c) => { c.shift = shiftFor(calConfig(c), c.day, season, parseInt(left, 10) || 1); });

  return (
    <div className="cal-adjust">
      <p className="cal-hint">Use se o seu mundo tem estações com outra duração ou se a estação calculada não bate com o jogo.</p>
      {day > 0 && now && (
        <div className="cal-fix">
          <span>No jogo, a estação é</span>
          <select value={season} onChange={(e) => setSeason(e.target.value)}>
            {cfg.year.map((e) => <option key={e.season} value={e.season}>{e.season}</option>)}
          </select>
          <span>e faltam</span>
          <input type="number" min="1" max={cfg.lens[season] || 1} value={left} onChange={(e) => setLeft(e.target.value)} aria-label="Dias restantes na estação" />
          <span>dias para acabar.</span>
          <button className="mini-btn" onClick={fix}>Corrigir</button>
        </div>
      )}
      <div className="cal-lens">
        <label>
          <span>Estação inicial</span>
          <select value={cfg.start} onChange={(e) => onCal((c) => { c.start = e.target.value; c.shift = 0; })}>
            {CAL_SEASONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        {CAL_SEASONS.map((s) => (
          <label key={s} className={"cal-len season-" + norm(s)}>
            <span>{s}</span>
            <input type="number" min="0" max={MAX_LEN} value={cfg.lens[s]} onChange={(e) => setLen(s, e.target.value)} />
            <small>dias</small>
          </label>
        ))}
      </div>
      <p className="cal-hint">
        Padrão: Outono {DEFAULT_LENGTHS.Outono}, Inverno {DEFAULT_LENGTHS.Inverno}, Primavera {DEFAULT_LENGTHS.Primavera} e
        Verão {DEFAULT_LENGTHS["Verão"]} dias. Use 0 para uma estação desligada.
      </p>
      <div className="cal-adjust-actions">
        <button className="mini-btn" disabled={isDefaultCal(cfg)} onClick={() => onCal((c) => { delete c.start; delete c.lens; c.shift = 0; })}>Voltar ao padrão</button>
        {day > 0 && <button className="mini-btn" onClick={() => onCal((c) => { c.day = 0; })}>Escolher a estação à mão</button>}
      </div>
    </div>
  );
}

/** Calendário do mundo: dia atual, estação calculada e os próximos eventos. */
export default function Calendar({ world, onCal, onSeason, onOpen }) {
  const cal = world.cal || {};
  const day = cal.day || 0;
  const cfg = calConfig(cal);
  const now = seasonAt(cfg, day);
  const [draft, setDraft] = useState(day ? String(day) : "");
  const [adjust, setAdjust] = useState(false);
  useEffect(() => setDraft(day ? String(day) : ""), [day]);

  const setDay = (n) => onCal((c) => { c.day = Math.max(1, Math.min(MAX_DAY, n)); });
  const commit = () => {
    const n = parseInt(draft, 10);
    if (n >= 1) setDay(n);
    else if (draft.trim() === "") onCal((c) => { c.day = 0; });
    else setDraft(day ? String(day) : "");
  };

  const events = upcomingEvents(cfg, day, cal.hound || 0).slice(0, MAX_EVENTS);
  const wave = day ? houndWave(day) : null;
  const chance = day ? specialHoundChance(day) : 0;
  const houndToday = !!day && cal.hound === day;

  return (
    <div className="calendar">
      <div className="cal-top">
        <div className="cal-day">
          <span>Dia</span>
          <button className="mini-btn" aria-label="Dia anterior" disabled={day <= 1} onClick={() => setDay(day - 1)}>−1</button>
          <input type="number" inputMode="numeric" min="1" max={MAX_DAY} placeholder="?" value={draft} aria-label="Dia atual do mundo"
            onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }} />
          <button className="mini-btn" aria-label="Próximo dia" onClick={() => setDay(day + 1)}>+1</button>
        </div>
        {now ? (
          <p className="cal-now">
            <span className={"tag season-" + norm(now.season)}>{now.season}</span>
            <span>dia {now.dayIn} de {now.len}</span>
            {cfg.year.length > 1 && <span className="cal-left">
              {now.untilNext === 1 ? withArticle(now.next) + " começa amanhã" : "faltam " + now.untilNext + " dias para " + withArticle(now.next)}
            </span>}
          </p>
        ) : (
          <div className="seasons">
            <span>Estação atual:</span>
            <button className={"chip" + (!world.season ? " on" : "")} data-season="" onClick={() => onSeason("")}>—</button>
            {SEASONS.map((s) => (
              <button key={s} className={"chip season-" + norm(s) + (world.season === s ? " on" : "")} data-season={s} onClick={() => onSeason(s)}>{s}</button>
            ))}
          </div>
        )}
        <button className={"mini-btn cal-toggle" + (adjust ? " on" : "")} aria-expanded={adjust} onClick={() => setAdjust((a) => !a)}>
          {adjust ? "Fechar ajustes" : "Ajustar"}
        </button>
      </div>

      {!day && <p className="cal-hint">Digite o dia que aparece no relógio do jogo para ver a estação e o que vem nos próximos dias.</p>}
      {adjust && <Adjust cfg={cfg} day={day} now={now} onCal={onCal} />}

      {day > 0 && (
        <>
          <ul className="cal-events" aria-label="Próximos eventos">
            {events.map((ev) => {
              const boss = ev.boss && BY_ID[ev.boss];
              const body = (
                <>
                  <span className={"cal-when" + (ev.from <= day ? " now" : "")}>{whenLabel(ev, day)}</span>
                  {boss ? <img src={img(boss.id)} alt="" loading="lazy" /> : <span className={"cal-mark " + ev.kind + (ev.season ? " season-" + norm(ev.season) : "")} aria-hidden="true" />}
                  <span className="cal-text">
                    <b>{ev.label}</b> <small>{dayLabel(ev)}</small>
                    {ev.note && <i>{ev.note}</i>}
                  </span>
                </>
              );
              return (
                <li key={ev.key} className={"cal-ev " + ev.kind}>
                  {boss ? <button onClick={() => onOpen(boss.id)} title={"Abrir a ficha: " + boss.name}>{body}</button> : <div>{body}</div>}
                </li>
              );
            })}
          </ul>
          <div className="cal-hounds">
            <p>
              <b>Hounds:</b> nesta fase, ataques a cada {wave.gap[0]} a {wave.gap[1]} dias, com {wave.count} cães por jogador.
              {chance > 0 && now && <> {now.season === "Primavera" ? "Na" : "No"} {now.season}, {chance}% de chance de cada um ser {specialHound(now.season)}.</>}
            </p>
            <button className={"mini-btn" + (houndToday ? " on" : "")} aria-pressed={houndToday}
              onClick={() => onCal((c) => { c.hound = houndToday ? 0 : c.day; })}>
              {houndToday ? "Ataque marcado hoje" : "Os cães atacaram hoje"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
