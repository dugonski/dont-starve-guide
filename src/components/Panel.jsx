import { memo, useEffect, useRef } from "react";
import { TIERS } from "../data/progression.js";
import { ORDERED, PROG, STATUS_LABEL, img } from "../lib.js";
import Calendar from "./Calendar.jsx";

/**
 * Coleção de retratos agrupada por fase; acende quando o boss é derrotado.
 * statusKey = situação de cada boss (na ordem de ORDERED) separada por vírgula: só redesenha quando muda.
 */
const Collection = memo(function Collection({ statusKey, onOpen }) {
  const prevDead = useRef(null); // bosses derrotados no render anterior (para animar os novos)
  const st = statusKey.split(",");
  const stOf = Object.fromEntries(ORDERED.map((b, i) => [b.id, st[i]]));
  const dead = st.filter((x) => x === "derrotado").length;
  const nowDead = {};
  useEffect(() => { prevDead.current = nowDead; });
  return (
    <div className="collection">
      <p className="col-head"><b>{dead}</b> de {ORDERED.length} bosses na coleção</p>
      <div className="col-groups">
        {TIERS.map((t) => {
          const list = ORDERED.filter((b) => PROG[b.id]?.tier === t.id);
          const d = list.filter((b) => stOf[b.id] === "derrotado").length;
          return (
            <div className="col-group" key={t.id}>
              <small>{t.label} <i>{d}/{list.length}</i></small>
              <div className="col-row">
                {list.map((b) => {
                  const dd = stOf[b.id] === "derrotado";
                  if (dd) nowDead[b.id] = true;
                  const fresh = dd && prevDead.current && !prevDead.current[b.id];
                  return (
                    <button key={b.id} className={"col-face" + (dd ? " dead" : "") + (fresh ? " fresh" : "")}
                      data-open={b.id} title={b.name + " – " + STATUS_LABEL[stOf[b.id]]} onClick={() => onOpen(b.id)}>
                      <img src={img(b.id)} alt={b.name} loading="lazy" />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

/** Painel do topo: mundo, calendário (dia e estação) e a coleção de retratos dos bosses. */
function Panel({ store, world, statusKey, onSelectWorld, onSeason, onCal, onAction, onImportFile, onOpen }) {
  const fileRef = useRef(null);
  const worldIds = Object.keys(store.worlds);

  return (
    <section className="panel" id="panel" aria-label="Progresso">
      <div className="panel-row">
        <label className="world">
          <span>Mundo</span>
          <select id="world-select" value={store.current} onChange={(e) => onSelectWorld(e.target.value)}>
            {worldIds.map((id) => <option key={id} value={id}>{store.worlds[id].name}</option>)}
          </select>
        </label>
        <div className="world-actions">
          <button className="mini-btn" data-act="new" onClick={() => onAction("new")}>+ Novo</button>
          <button className="mini-btn" data-act="rename" onClick={() => onAction("rename")}>Renomear</button>
          <button className="mini-btn" data-act="delete" disabled={worldIds.length < 2} onClick={() => onAction("delete")}>Excluir</button>
        </div>
      </div>
      <div className="panel-row cal-row">
        <Calendar world={world} onCal={onCal} onSeason={onSeason} onOpen={onOpen} />
      </div>
      <div className="panel-row big-progress">
        <Collection statusKey={statusKey} onOpen={onOpen} />
      </div>
      <div className="panel-row data-actions">
        <button className="mini-btn" data-act="export" onClick={() => onAction("export")}>Exportar progresso</button>
        <button className="mini-btn" data-act="import" onClick={() => fileRef.current.click()}>Importar</button>
        <button className="mini-btn danger" data-act="reset" onClick={() => onAction("reset")}>Zerar este mundo</button>
        <input ref={fileRef} type="file" id="import-file" accept="application/json,.json" hidden
          onChange={(e) => { if (e.target.files[0]) onImportFile(e.target.files[0]); e.target.value = ""; }} />
      </div>
    </section>
  );
}

export default memo(Panel);
