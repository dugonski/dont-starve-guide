import { memo, useEffect, useRef } from "react";
import { TIERS } from "../data/progression.js";
import { MAX_GOALS, ORDERED, PROG, STATUS_LABEL, catLabel, itemsOf, norm, seasonOf } from "../lib.js";
import { Bar, ItemIcon, Portrait } from "./common.jsx";

export function Tags({ boss, now }) {
  const s = seasonOf(boss);
  return (
    <>
      <span className="tag">{catLabel(boss.category)}</span>
      {s && <span className={"tag season-" + norm(s)}>{s}</span>}
      {now && <span className="tag now-tag">Estação atual</span>}
    </>
  );
}

const HP = {};
const hpShort = (b) => (HP[b.id] ??= (b.hp.match(/\d[\d.]{2,}/) || [b.hp])[0]);

/** Estrela para marcar/desmarcar um boss como objetivo (até MAX_GOALS). */
export function GoalButton({ goal, full, onClick, label }) {
  const off = !goal && full;
  return (
    <button className={"goal-btn" + (goal ? " on" : "")} aria-pressed={goal} disabled={off} onClick={onClick}
      title={goal ? "Tirar dos objetivos" : off ? `Você já tem ${MAX_GOALS} objetivos` : "Marcar como objetivo"}>
      <svg className="mark" viewBox="0 0 14 18" aria-hidden="true"><path d="M2 2h10v14l-5-4-5 4z" /></svg>
      {label ? <span>{goal ? "Objetivo" : "Marcar como objetivo"}</span> : <span className="visually-hidden">Objetivo</span>}
    </button>
  );
}

// Só redesenha quando os dados deste boss mudam (props comparadas uma a uma).
const BossCard = memo(function BossCard({ boss: b, i, p, st, done, total, miss, now, goal, goalFull, onOpen, onDefeat, onGoal }) {
  const tilt = (((i * 37) % 7) - 3) * 0.4;
  const items = itemsOf(b);
  const open = () => onOpen(b.id);
  return (
    <article className={"card st-" + st + (now ? " now" : "")} data-id={b.id}
      tabIndex={0} role="button" aria-label={"Abrir checklist de " + b.name}
      style={{ "--tilt": tilt + "deg", "--delay": Math.min(i * 0.03, 0.5) + "s" }}
      onClick={open}
      onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); } }}>
      <span className="ribbon">{STATUS_LABEL[st]}{p.kills > 1 ? " ×" + p.kills : ""}</span>
      <Portrait boss={b} />
      <h2>{b.name}</h2>
      <p className="pt">{b.where}</p>
      <div className="tags">
        <Tags boss={b} now={now} />
        <span className="tag hp-tag">♥ {hpShort(b)}</span>
      </div>
      {miss ? <p className="lock-note"><b>Derrote antes:</b> {miss}</p> : <p className="sum">{b.summary}</p>}
      <div className="card-progress">
        <Bar done={done} total={total} k={"card:" + b.id} />
        <small>{done}/{total} do checklist</small>
      </div>
      {items.length > 0 && (
        <div className="item-strip">
          {items.map((it) => (
            <span key={it.id} className={"item-chip" + (p.checks["i:" + it.id] || p.defeated ? " got" : "")} title={it.name}>
              <ItemIcon item={it} />
            </span>
          ))}
        </div>
      )}
      <div className="card-foot">
        <button className={"defeat-btn" + (p.defeated ? " on" : "")} data-defeat={b.id} aria-pressed={p.defeated}
          onClick={(e) => { e.stopPropagation(); onDefeat(b.id); }}>
          {p.defeated ? "Derrotado" : "Derrotei"}
        </button>
        <GoalButton goal={goal} full={goalFull} onClick={(e) => { e.stopPropagation(); onGoal(b.id); }} />
        <span className="more">Abrir</span>
      </div>
    </article>
  );
});

/** Lista de bosses: por fase (progressão) ou em grade única (categorias). */
function BossGrid({ info, list, view, goalsKey, onOpen, onDefeat, onGoal }) {
  const goals = goalsKey ? goalsKey.split(",") : [];
  const full = goals.length >= MAX_GOALS;
  // as cartas só fazem a animação de entrada na primeira renderização
  const first = useRef(true);
  const noAnim = !first.current;
  useEffect(() => { first.current = false; }, []);

  let i = 0;
  const card = (b) => <BossCard key={b.id} boss={b} i={i++} {...info[b.id]} goal={goals.includes(b.id)} goalFull={full}
    onOpen={onOpen} onDefeat={onDefeat} onGoal={onGoal} />;

  return (
    <section className={"grid" + (noAnim ? " no-anim" : "")} id="grid">
      {view === "progressao"
        ? TIERS.map((t) => {
          const shown = list.filter((b) => PROG[b.id]?.tier === t.id);
          if (!shown.length) return null;
          const all = ORDERED.filter((b) => PROG[b.id]?.tier === t.id);
          const d = all.filter((b) => info[b.id].p.defeated).length;
          return (
            <section className="tier" key={t.id}>
              <header className="tier-head">
                <h2>{t.label}</h2>
                <p>{t.desc}</p>
                <div className="tier-progress"><Bar done={d} total={all.length} k={"sec:" + t.id} /><b>{d}/{all.length}</b></div>
              </header>
              <div className="grid-cards">{shown.map(card)}</div>
            </section>
          );
        })
        : <div className="grid-cards">{list.map(card)}</div>}
    </section>
  );
}
export default memo(BossGrid);
