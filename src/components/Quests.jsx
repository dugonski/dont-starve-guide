import { Fragment, memo } from "react";
import { PEARL as P } from "../data/quests.js";
import { QUEST_BY_ID, pearlPeek, pearlState, questLocked, questMatches } from "../lib.js";
import { Bar, CheckRow, QIcon } from "./common.jsx";

function Opt({ o }) {
  return (
    <span className="q-opt" title={o.name}>
      <QIcon icon={o.icon} />
      <span>{o.name}{o.qty > 1 && <> <b>×{o.qty}</b></>}</span>
    </span>
  );
}

// Só redesenha quando a própria missão muda.
const QuestCard = memo(function QuestCard({ t, done, locked, now, onToggle }) {
  const onlyAlts = t.needs.length === 1 && t.needs[0].length > 1;
  return (
    <article className={"quest" + (done ? " done" : "") + (locked ? " locked" : "") + (now ? " now" : "")} data-quest-card={t.id}>
      <header className="q-head">
        <span className="q-icon"><QIcon icon={t.icon} alt={t.title} /></span>
        <div>
          <h3>{t.title}</h3>
          <div className="tags">
            <span className="tag">{t.once ? "Uma vez" : "Repetível"}</span>
            {t.season && <span className={"tag season-" + t.season.toLowerCase()}>{t.season}</span>}
            {now && <span className="tag now-tag">Estação atual</span>}
          </div>
        </div>
        <label className="q-check" title={locked ? "Faça a etapa anterior antes" : "Marcar como feita"}>
          <input type="checkbox" data-quest={t.id} checked={done} disabled={locked} onChange={(e) => onToggle(t.id, e.target.checked)} />
          <span className="box" aria-hidden="true" /><span className="visually-hidden">Feita</span>
        </label>
      </header>
      {locked && <p className="lock-note"><b>Faça antes:</b> {QUEST_BY_ID[t.after].title}</p>}
      <p className="q-mode">{onlyAlts ? "Qualquer uma destas opções:" : t.needs.length > 1 ? "Precisa de tudo:" : "Precisa de:"}</p>
      {/* grupos ligados por "+" (todos necessários); dentro do grupo, "ou" (basta um) */}
      <div className="q-opts">
        {t.needs.map((row, r) => (
          <Fragment key={r}>
            {r > 0 && <span className="q-plus" aria-label="e">+</span>}
            <div className="q-row">
              {row.map((o, i) => (
                <Fragment key={i}>
                  {i > 0 && <span className="q-or">ou</span>}
                  <Opt o={o} />
                </Fragment>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
      {t.tools && (
        <>
          <p className="q-mode small">Ajuda:</p>
          <div className="q-opts tools">{t.tools.map((o, i) => <Opt key={i} o={o} />)}</div>
        </>
      )}
      <p className="q-how">{t.how}</p>
      {t.repeat && <p className="q-note"><b>Repetir:</b> {t.repeat}</p>}
      {t.tip && <p className="q-tip"><b>Dica:</b> {t.tip}</p>}
    </article>
  );
});

/** Aba "Missões da Pearl": amizade, recompensas, tarefas, lista de viagem e decoração. */
function Quests({ world, query, onToggle, onTrip, onClearTrip, onOpen }) {
  const st = pearlState(world), d = pearlPeek(world), trip = d.trip;
  const name = st.level >= 8 ? "Pearl" : "Crabby Hermit";
  const left = Math.max(0, 10 - st.count);
  const tripN = P.trip.items.filter((_, i) => trip[i]).length;
  const dec = P.decoration;

  let goal;
  if (st.ready) {
    goal = (
      <p className="q-goal ok"><QIcon icon="pearlspearl" />
        <span><b>Pearl's Pearl recebida.</b> O Crab King já pode ser enfrentado.{" "}
          <button className="mini-btn" data-open="crabking" onClick={() => onOpen("crabking")}>Ver Crab King</button></span>
      </p>
    );
  } else if (st.count >= 10) {
    goal = <p className="q-goal warn"><QIcon icon="hermithome" /><span>Amizade no nível 10. Falta terminar as reformas da <b>Hermit Home</b> para receber a Pearl's Pearl.</span></p>;
  } else {
    goal = (
      <p className="q-goal"><QIcon icon="pearlspearl" />
        <span>Falta{left === 1 ? "" : "m"} <b>{left}</b> tarefa{left === 1 ? "" : "s"} para a Pearl's Pearl{st.house ? "." : " (incluindo as reformas da Hermit Home)."}</span>
      </p>
    );
  }

  const groups = P.groups.map((g) => {
    const all = P.tasks.filter((t) => t.group === g.id);
    const shown = all.filter((t) => questMatches(t, query));
    if (!shown.length) return null;
    const n = all.filter((t) => d.done[t.id]).length;
    return (
      <section className="tier" key={g.id}>
        <header className="tier-head">
          <h2>{g.label}</h2>
          <p>{g.desc}</p>
          <div className="tier-progress"><Bar done={n} total={all.length} k={"qg:" + g.id} /><b>{n}/{all.length}</b></div>
        </header>
        <div className="quest-grid">{shown.map((t) => {
          const done = !!d.done[t.id];
          return <QuestCard key={t.id} t={t} done={done} locked={questLocked(world, t) && !done}
            now={!!t.season && world.season === t.season && !done} onToggle={onToggle} />;
        })}</div>
      </section>
    );
  }).filter(Boolean);

  return (
    <section className="quests" id="quests" aria-label="Missões da Pearl">
      <section className="pearl-hero">
        <figure className="portrait big"><QIcon icon="pearl" alt="Pearl" /></figure>
        <div className="pearl-info">
          <h2>{name}{name !== "Crabby Hermit" && <> <small>(Crabby Hermit)</small></>}</h2>
          <p>{P.intro}</p>
          <div className="pearl-meter"><span>Amizade</span><Bar done={st.level} total={10} cls="lg" k="pearl" /><b>Nível {st.level}/10</b></div>
          {goal}
          <p className="q-note"><b>Onde:</b> {P.where}</p>
        </div>
      </section>

      <section className="tier">
        <header className="tier-head"><h2>Recompensas por nível</h2><p>{P.levelNote}</p></header>
        <ol className="levels">
          {P.levels.map((l) => (
            <li key={l.lv} className={"lv" + (st.level >= l.lv ? " got" : "") + (st.level + 1 === l.lv ? " next" : "")}>
              <span className="lv-n">{l.lv}</span><QIcon icon={l.icon} /><p>{l.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {groups.length ? groups : <p className="empty">Nenhuma missão com esse nome.</p>}

      <section className="tier">
        <header className="tier-head">
          <h2>Lista para uma viagem</h2>
          <p>{P.trip.desc}</p>
          <div className="tier-progress"><Bar done={tripN} total={P.trip.items.length} k="trip" /><b>{tripN}/{P.trip.items.length}</b></div>
        </header>
        <div className="trip-box">
          <ul className="checklist trip">
            {P.trip.items.map((it, i) => (
              <CheckRow key={i} on={!!trip[i]} onChange={(v) => onTrip(i, v)}>
                <QIcon icon={it.icon} /><span>{it.name} <b>×{it.qty}</b></span>
              </CheckRow>
            ))}
          </ul>
          <button className="mini-btn" data-act="clear-trip" onClick={onClearTrip}>Desmarcar lista</button>
        </div>
      </section>

      <details className="q-extra">
        <summary>Depois do Lunar Rift: Decoração do território da Pearl</summary>
        <p>{dec.intro}</p>
        <h3>O que cada pontuação libera</h3>
        <ul className="q-list">
          {dec.rewards.map((r, i) => <li key={i}><QIcon icon={r.icon} /><b className="pts">{r.pts}</b><span>{r.text}</span></li>)}
        </ul>
        <h3>Principais fontes de pontos</h3>
        <ul className="q-list">
          {dec.sources.map((r, i) => <li key={i}><QIcon icon={r.icon} /><span>{r.text}</span><b className="pts">+{r.pts}</b></li>)}
        </ul>
        <p className="q-note"><b>Atenção:</b> {dec.penalties}</p>
      </details>
    </section>
  );
}

export default memo(Quests);
