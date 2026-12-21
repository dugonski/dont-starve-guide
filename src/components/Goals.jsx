import { memo, useState } from "react";
import { TIERS } from "../data/progression.js";
import { BY_ID, MAX_GOALS, ORDERED, PROG, STATUS_LABEL, img, itemsOf, peek } from "../lib.js";
import { Notes } from "./BossSheet.jsx";
import { Bar, CheckRow, ItemIcon, Portrait } from "./common.jsx";

/** Próxima coisa a fazer para um boss: primeiro item, requisito ou passo ainda não marcado. */
function nextStep(b, p) {
  if (p.defeated) return "Derrotado! Troque por um novo objetivo quando quiser.";
  const item = itemsOf(b).find((it) => !p.checks["i:" + it.id]);
  if (item) return "Conseguir " + item.name;
  const r = b.requirements.findIndex((_, i) => !p.checks["r" + i]);
  if (r >= 0) return b.requirements[r];
  const s = b.steps.findIndex((_, i) => !p.checks["s" + i]);
  if (s >= 0) return b.steps[s];
  return "Tudo pronto: hora da luta!";
}

/** Seletor para adicionar um boss aos objetivos (não derrotados, agrupados por fase). */
function GoalPicker({ goals, info, onAdd }) {
  return (
    <label className="goal-picker">
      <span className="goal-slot-n">+</span>
      <select value="" onChange={(e) => e.target.value && onAdd(e.target.value)} aria-label="Adicionar objetivo">
        <option value="">Escolher um boss para o objetivo...</option>
        {TIERS.map((t) => {
          const list = ORDERED.filter((b) => PROG[b.id]?.tier === t.id && !goals.includes(b.id) && info[b.id].st !== "derrotado");
          if (!list.length) return null;
          return (
            <optgroup key={t.id} label={t.label}>
              {list.map((b) => (
                <option key={b.id} value={b.id}>{b.name}{info[b.id].st === "bloqueado" ? " (bloqueado)" : ""}</option>
              ))}
            </optgroup>
          );
        })}
      </select>
    </label>
  );
}

function GoalRow({ n, b, inf, selected, onSelect, onRemove }) {
  return (
    <li className={"goal-row st-" + inf.st + (selected ? " sel" : "")}>
      <button className="goal-main" onClick={() => onSelect(b.id)} aria-pressed={selected}>
        <span className="goal-slot-n">{n}</span>
        <img src={img(b.id)} alt="" loading="lazy" />
        <span className="goal-text">
          <b>{b.name}</b>
          <small className="goal-status">{STATUS_LABEL[inf.st]} · {inf.done}/{inf.total}</small>
          <Bar done={inf.done} total={inf.total} k={"goal:" + b.id} />
          {inf.miss
            ? <small className="goal-next lock">🔒 Derrote antes: {inf.miss}</small>
            : <small className="goal-next">→ {nextStep(b, inf.p)}</small>}
        </span>
      </button>
      <button className="goal-x" onClick={() => onRemove(b.id)} title={"Tirar " + b.name + " dos objetivos"} aria-label={"Tirar " + b.name + " dos objetivos"}>✕</button>
    </li>
  );
}

/** Página da direita: tudo o que é preciso para o objetivo escolhido. */
function GoalDetail({ world, b, inf, onCheck, onNotes, onOpen, onDefeat }) {
  const p = inf.p;
  const items = itemsOf(b);
  const prereqs = PROG[b.id]?.prereqs || [];
  const check = (key, text) => (
    <CheckRow key={key} on={!!p.checks[key]} onChange={(v) => onCheck(b.id, key, v)}><span>{text}</span></CheckRow>
  );
  return (
    <>
      <div className="goal-head">
        <Portrait boss={b} />
        <div>
          <h2>{b.name}</h2>
          <p className="hp"><span aria-hidden="true">♥</span> {b.hp} de vida</p>
          <p className={"status-line st-" + inf.st}>{STATUS_LABEL[inf.st]}</p>
          <button className={"defeat-btn" + (p.defeated ? " on" : "")} aria-pressed={p.defeated} onClick={() => onDefeat(b.id)}>
            {p.defeated ? "✔ Derrotado" : "☐ Derrotei"}
          </button>
        </div>
      </div>
      <dl className="goal-facts">
        <dt>Onde</dt><dd>{b.where}</dd>
        <dt>Quando</dt><dd>{b.when}</dd>
      </dl>
      {prereqs.length > 0 && (
        <div className={"prereqs" + (inf.miss ? " missing" : "")}>
          <b>Antes:</b>{" "}
          {prereqs.map((pid) => {
            const ok = peek(world, pid).defeated;
            return (
              <button key={pid} className={"prereq" + (ok ? " ok" : "")} onClick={() => onOpen(pid)}>
                {(ok ? "✔ " : "✖ ") + BY_ID[pid].name}
              </button>
            );
          })}
        </div>
      )}
      <div className="sheet-progress goal-progress">
        <span>Checklist</span>
        <Bar done={inf.done} total={inf.total} cls="lg" k={"goald:" + b.id} />
        <b>{inf.done}/{inf.total}</b>
      </div>
      {items.length > 0 && (
        <>
          <h3>Itens</h3>
          <ul className="checklist goal-items">
            {items.map((it) => (
              <CheckRow key={it.id} on={!!p.checks["i:" + it.id]} onChange={(v) => onCheck(b.id, "i:" + it.id, v)}>
                <span className="goal-item"><ItemIcon item={it} /><span><b>{it.name}</b> <small>{it.desc}</small></span></span>
              </CheckRow>
            ))}
          </ul>
        </>
      )}
      <h3>Requisitos</h3>
      <ul className="checklist">{b.requirements.map((r, i) => check("r" + i, r))}</ul>
      <h3>Como sumonar</h3>
      <ol className="checklist steps">{b.steps.map((s, i) => check("s" + i, s))}</ol>
      {b.tip && <p className="tip">{b.tip}</p>}
      <h3>Anotações</h3>
      <Notes key={b.id} id={b.id} initial={p.notes || ""} onNotes={onNotes} />
      <p className="goal-more"><button className="mini-btn" onClick={() => onOpen(b.id)}>Ficha completa (drops, reaparecimento) →</button></p>
    </>
  );
}

/**
 * Aba "Objetivos": um diário em forma de livro aberto para deixar na tela enquanto joga.
 * Esquerda: até 3 objetivos com o próximo passo e o que falta coletar. Direita: o objetivo escolhido em detalhe.
 */
function Goals({ world, info, onSetGoals, onCheck, onNotes, onOpen, onDefeat }) {
  const goals = (world.goals || []).filter((id) => BY_ID[id]);
  const [sel, setSel] = useState(null);
  const selected = goals.includes(sel) ? sel : goals[0] || null;

  const add = (id) => { onSetGoals((g) => (g.includes(id) || g.length >= MAX_GOALS ? g : [...g, id])); setSel(id); };
  const remove = (id) => onSetGoals((g) => g.filter((x) => x !== id));

  // Itens que ainda faltam, somando todos os objetivos não derrotados
  const gather = [];
  const byItem = {};
  for (const id of goals) {
    const b = BY_ID[id], p = info[id].p;
    if (p.defeated) continue;
    for (const it of itemsOf(b)) {
      if (p.checks["i:" + it.id]) continue;
      if (!byItem[it.id]) gather.push((byItem[it.id] = { it, bosses: [] }));
      byItem[it.id].bosses.push(b);
    }
  }

  const sb = selected && BY_ID[selected];
  return (
    <section className="book" id="goals" aria-label="Diário de objetivos">
      <div className="book-marks" aria-hidden="true">
        {goals.map((id, i) => (
          <span key={id} className={"book-mark m" + i + (id === selected ? " sel" : "")} />
        ))}
      </div>
      <div className="book-spread">
        <section className="page page-left">
          <header className="page-head">
            <h2>Diário de objetivos</h2>
            <p>{world.name} · até {MAX_GOALS} metas por vez</p>
          </header>
          <ol className="goal-list">
            {goals.map((id, i) => (
              <GoalRow key={id} n={i + 1} b={BY_ID[id]} inf={info[id]} selected={id === selected} onSelect={setSel} onRemove={remove} />
            ))}
          </ol>
          {goals.length < MAX_GOALS && <GoalPicker goals={goals} info={info} onAdd={add} />}
          {goals.length === 0 && (
            <p className="page-hint">Escolha até três bosses que você quer enfrentar. Também dá para marcar a ☆ em qualquer card ou ficha.</p>
          )}

          {gather.length > 0 && (
            <>
              <h3 className="page-sub">Para coletar</h3>
              <ul className="checklist gather">
                {gather.map(({ it, bosses }) => (
                  <CheckRow key={it.id} on={false} onChange={() => bosses.forEach((b) => onCheck(b.id, "i:" + it.id, true))}>
                    <span className="goal-item"><ItemIcon item={it} /><span><b>{it.name}</b> <small>para {bosses.map((b) => b.name).join(", ")}</small></span></span>
                  </CheckRow>
                ))}
              </ul>
            </>
          )}
          <p className="page-n">i</p>
        </section>

        <section className="page page-right">
          {sb
            ? <GoalDetail world={world} b={sb} inf={info[sb.id]} onCheck={onCheck} onNotes={onNotes} onOpen={onOpen} onDefeat={onDefeat} />
            : (
              <div className="page-empty">
                <p>Página em branco.</p>
                <p><em>Escolha um objetivo e os requisitos dele aparecem aqui.</em></p>
              </div>
            )}
          <p className="page-n">ii</p>
        </section>
      </div>
    </section>
  );
}

export default memo(Goals);
