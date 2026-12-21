import { useEffect, useRef } from "react";
import { TIERS } from "../data/progression.js";
import {
  ORDERED, PROG, STATUS_LABEL, catLabel, inSeason, itemsOf, missingPrereqs, namesOf, norm, peek, progress, seasonOf, status,
} from "../lib.js";
import { Bar, ItemIcon, Portrait } from "./common.jsx";

export function Tags({ world, boss }) {
  const s = seasonOf(boss);
  return (
    <>
      <span className="tag">{catLabel(boss.category)}</span>
      {s && <span className={"tag season-" + norm(s)}>{s}</span>}
      {inSeason(world, boss) && status(world, boss) !== "derrotado" && <span className="tag now-tag">Nesta estação!</span>}
    </>
  );
}

function BossCard({ world, boss: b, i, onOpen, onDefeat }) {
  const st = status(world, b), p = progress(world, b), bpd = peek(world, b.id), miss = missingPrereqs(world, b);
  const tilt = (((i * 37) % 7) - 3) * 0.4;
  const items = itemsOf(b);
  const open = () => onOpen(b.id);
  return (
    <article className={"card st-" + st + (inSeason(world, b) && st !== "derrotado" ? " now" : "")} data-id={b.id}
      tabIndex={0} role="button" aria-label={"Abrir checklist de " + b.name}
      style={{ "--tilt": tilt + "deg", "--delay": Math.min(i * 0.03, 0.5) + "s" }}
      onClick={open}
      onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); } }}>
      <span className="ribbon">{STATUS_LABEL[st]}{bpd.kills > 1 ? " ×" + bpd.kills : ""}</span>
      <Portrait boss={b} />
      <h2>{b.name}</h2>
      <p className="pt">{b.where}</p>
      <div className="tags">
        <Tags world={world} boss={b} />
        <span className="tag hp-tag">♥ {(b.hp.match(/\d[\d.]{2,}/) || [b.hp])[0]}</span>
      </div>
      {miss.length
        ? <p className="lock-note">🔒 Derrote antes: {namesOf(miss).join(", ")}</p>
        : <p className="sum">{b.summary}</p>}
      <div className="card-progress">
        <Bar done={p.done} total={p.total} k={"card:" + b.id} />
        <small>{p.done}/{p.total} do checklist</small>
      </div>
      {items.length > 0 && (
        <div className="item-strip">
          {items.map((it) => (
            <span key={it.id} className={"item-chip" + (bpd.checks["i:" + it.id] || bpd.defeated ? " got" : "")} title={it.name}>
              <ItemIcon item={it} />
            </span>
          ))}
        </div>
      )}
      <div className="card-foot">
        <button className={"defeat-btn" + (bpd.defeated ? " on" : "")} data-defeat={b.id} aria-pressed={bpd.defeated}
          onClick={(e) => { e.stopPropagation(); onDefeat(b.id); }}>
          {bpd.defeated ? "✔ Derrotado" : "☐ Derrotei"}
        </button>
        <span className="more">Abrir →</span>
      </div>
    </article>
  );
}

/** Lista de bosses: por fase (progressão) ou em grade única (categorias). */
export default function BossGrid({ world, list, view, onOpen, onDefeat }) {
  // as cartas só fazem a animação de entrada na primeira renderização
  const first = useRef(true);
  const noAnim = !first.current;
  useEffect(() => { first.current = false; }, []);

  let i = 0;
  const card = (b) => <BossCard key={b.id} world={world} boss={b} i={i++} onOpen={onOpen} onDefeat={onDefeat} />;

  return (
    <section className={"grid" + (noAnim ? " no-anim" : "")} id="grid">
      {view === "progressao"
        ? TIERS.map((t) => {
          const shown = list.filter((b) => PROG[b.id]?.tier === t.id);
          if (!shown.length) return null;
          const all = ORDERED.filter((b) => PROG[b.id]?.tier === t.id);
          const d = all.filter((b) => peek(world, b.id).defeated).length;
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
