import { memo, useEffect, useRef, useState } from "react";
import { BY_ID, MAX_GOALS, PROG, STATUS_LABEL, inSeason, itemsOf, missingPrereqs, peek, progress, status } from "../lib.js";
import { GoalButton, Tags } from "./BossGrid.jsx";
import { Bar, CheckRow, ItemIcon, Portrait } from "./common.jsx";

/** Ficha do boss em um <dialog> modal, com o checklist completo. */
function BossSheet({ world, openId, goalsKey, onGoal, onClose, onOpen, onDefeat, onCheck, onKill, onClearChecks, onNotes }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (openId && !d.open) {
      if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    } else if (!openId && d.open) d.close();
    if (openId) d.scrollTop = 0;
  }, [openId]);

  const b = openId && BY_ID[openId];
  return (
    <dialog className="sheet" id="sheet" aria-labelledby="sheet-title" ref={ref}
      onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className="sheet-paper">
        <button className="close" id="close" aria-label="Fechar" onClick={() => ref.current.close()}>✕</button>
        <div id="sheet-body">{b && <SheetBody key={b.id} {...{ world, b, goalsKey, onGoal, onOpen, onDefeat, onCheck, onKill, onClearChecks, onNotes }} />}</div>
      </div>
    </dialog>
  );
}

function SheetBody({ world, b, goalsKey, onGoal, onOpen, onDefeat, onCheck, onKill, onClearChecks, onNotes }) {
  const goals = goalsKey ? goalsKey.split(",") : [];
  const p = peek(world, b.id), pr = progress(world, b), st = status(world, b), miss = missingPrereqs(world, b);
  const prereqs = PROG[b.id]?.prereqs || [];
  const items = itemsOf(b);
  const check = (key, text) => (
    <CheckRow key={key} on={!!p.checks[key]} onChange={(v) => onCheck(b.id, key, v)}><span>{text}</span></CheckRow>
  );

  return (
    <>
      <div className="sheet-head">
        <Portrait boss={b} big />
        <div className="sheet-title">
          <h2 id="sheet-title">{b.name}</h2>
          <p className="hp"><span aria-hidden="true">♥</span> {b.hp} de vida</p>
          <p className={"status-line st-" + st}>{STATUS_LABEL[st]}</p>
          <div className="defeat-row">
            <button className={"defeat-btn big" + (p.defeated ? " on" : "")} data-defeat={b.id} aria-pressed={p.defeated} onClick={() => onDefeat(b.id)}>
              {p.defeated ? "Derrotado" : "Marcar como derrotado"}
            </button>
            <span className="kills" aria-label="Vitórias">
              <button className="kill-btn" data-kill="-1" aria-label="Diminuir vitórias" onClick={() => onKill(b.id, -1)}>−</button>
              <b>{p.kills || 0}</b><small>vitória{p.kills === 1 ? "" : "s"}</small>
              <button className="kill-btn" data-kill="1" aria-label="Somar vitória" onClick={() => onKill(b.id, 1)}>+</button>
            </span>
            <GoalButton label goal={goals.includes(b.id)} full={goals.length >= MAX_GOALS} onClick={() => onGoal(b.id)} />
          </div>
        </div>
      </div>
      <div className="tags"><Tags boss={b} now={inSeason(world, b) && st !== "derrotado"} /></div>
      {b.fight && <Fight fight={b.fight} />}
      <p>{b.summary}</p>
      {prereqs.length > 0 && (
        <div className={"prereqs" + (miss.length ? " missing" : "")}>
          <b>Pré-requisitos:</b>{" "}
          {prereqs.map((pid) => {
            const ok = peek(world, pid).defeated;
            return (
              <button key={pid} className={"prereq" + (ok ? " ok" : "")} data-open={pid} onClick={() => onOpen(pid)}>
                {BY_ID[pid].name}
              </button>
            );
          })}
        </div>
      )}
      <div className="facts">
        <div className="fact"><b>Onde</b>{b.where}</div>
        <div className="fact"><b>Quando</b>{b.when}</div>
        <div className="fact"><b>Reaparece</b>{b.respawn}</div>
      </div>
      <div className="sheet-progress">
        <span>Checklist</span>
        <Bar done={pr.done} total={pr.total} cls="lg" k={"sheet:" + b.id} />
        <b>{pr.done}/{pr.total}</b>
        <button className="mini-btn" data-act="clear-boss" onClick={() => onClearChecks(b.id)}>Desmarcar tudo</button>
      </div>
      {items.length > 0 && (
        <>
          <h3>Itens necessários</h3>
          <div className="item-grid">
            {items.map((it) => {
              const on = !!p.checks["i:" + it.id];
              return (
                <label key={it.id} className={"item-card" + (on ? " on" : "")}>
                  <input type="checkbox" checked={on} onChange={(e) => onCheck(b.id, "i:" + it.id, e.target.checked)} />
                  <span className="item-portrait"><ItemIcon item={it} /><span className="tick" aria-hidden="true">✔</span></span>
                  <div><b>{it.name}</b><p>{it.desc}</p></div>
                </label>
              );
            })}
          </div>
        </>
      )}
      <h3>Requisitos</h3>
      <ul className="checklist">{b.requirements.map((r, i) => check("r" + i, r))}</ul>
      <h3>Como sumonar</h3>
      <ol className="checklist steps">{b.steps.map((s, i) => check("s" + i, s))}</ol>
      <h3>Drops</h3>
      <ul>{b.drops.map((d, i) => <li key={i}>{d}</li>)}</ul>
      {b.tip && <p className="tip">{b.tip}</p>}
      <h3>Minhas anotações</h3>
      <Notes id={b.id} initial={p.notes || ""} onNotes={onNotes} inSheet />
    </>
  );
}

/** Bloco "Na luta": ataques e como desviar, fraquezas, imunidades e o que levar. */
function Fight({ fight }) {
  const lists = [["Fraquezas", fight.weak], ["Imunidades", fight.immune], ["Leve", fight.gear]].filter(([, l]) => l?.length);
  return (
    <section className="fight" aria-labelledby="fight-title">
      <h3 id="fight-title">Na luta</h3>
      <ul className="fight-attacks">
        {fight.attacks.map((a, i) => (
          <li key={i}>
            <div className="fight-atk"><b>{a.name}</b>{a.dmg && <span className="dmg">{a.dmg}</span>}</div>
            <p>{a.dodge}</p>
          </li>
        ))}
      </ul>
      {lists.length > 0 && (
        <div className="fight-lists">
          {lists.map(([label, l]) => (
            <div key={label} className="fight-list">
              <b>{label}</b>
              <ul>{l.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** Anotações: o texto fica local enquanto digita e vai para o progresso após uma pausa (ou ao fechar). */
export function Notes({ id, initial, onNotes, inSheet }) {
  const [text, setText] = useState(initial);
  const pending = useRef(null);
  const ref = useRef(null);
  // se a anotação mudar em outro lugar (ficha, outra aba), atualiza quando não estiver digitando aqui
  useEffect(() => {
    if (document.activeElement !== ref.current && pending.current === null) setText(initial);
  }, [initial]);
  const flush = useRef(() => {});
  flush.current = () => {
    if (pending.current === null) return;
    clearTimeout(pending.current);
    pending.current = null;
    onNotes(id, text);
  };
  useEffect(() => () => flush.current(), []);
  return (
    <textarea ref={ref} id={inSheet ? "notes" : undefined} className="notes" rows={3} placeholder="Ex.: Loot Stash perto da base, ao norte do pântano..." value={text}
      onBlur={() => flush.current()}
      onChange={(e) => {
        setText(e.target.value.slice(0, 2000));
        clearTimeout(pending.current);
        pending.current = setTimeout(() => flush.current(), 400);
      }} />
  );
}

export default memo(BossSheet);
