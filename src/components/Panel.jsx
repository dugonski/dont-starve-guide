import { useEffect, useRef } from "react";
import { TIERS } from "../data/progression.js";
import { ORDERED, PROG, SEASONS, STATUS_LABEL, img, norm, peek, status } from "../lib.js";

/** Painel do topo: mundo, estação e a coleção de retratos dos bosses. */
export default function Panel({ store, world, onSelectWorld, onSeason, onAction, onImportFile, onOpen }) {
  const fileRef = useRef(null);
  const prevDead = useRef(null); // bosses derrotados no render anterior (para animar os novos)
  const worldIds = Object.keys(store.worlds);
  const dead = ORDERED.filter((b) => peek(world, b.id).defeated).length;

  const nowDead = {};
  const groups = TIERS.map((t) => {
    const list = ORDERED.filter((b) => PROG[b.id]?.tier === t.id);
    const d = list.filter((b) => peek(world, b.id).defeated).length;
    return (
      <div className="col-group" key={t.id}>
        <small>{t.label} <i>{d}/{list.length}</i></small>
        <div className="col-row">
          {list.map((b) => {
            const dd = peek(world, b.id).defeated;
            if (dd) nowDead[b.id] = true;
            const fresh = dd && prevDead.current && !prevDead.current[b.id];
            return (
              <button key={b.id} className={"col-face" + (dd ? " dead" : "") + (fresh ? " fresh" : "")}
                data-open={b.id} title={b.name + " – " + STATUS_LABEL[status(world, b)]} onClick={() => onOpen(b.id)}>
                <img src={img(b.id)} alt={b.name} loading="lazy" />
              </button>
            );
          })}
        </div>
      </div>
    );
  });
  useEffect(() => { prevDead.current = nowDead; });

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
        <div className="seasons">
          <span>Estação atual:</span>
          <button className={"chip" + (!world.season ? " on" : "")} data-season="" onClick={() => onSeason("")}>—</button>
          {SEASONS.map((s) => (
            <button key={s} className={"chip season-" + norm(s) + (world.season === s ? " on" : "")} data-season={s} onClick={() => onSeason(s)}>{s}</button>
          ))}
        </div>
      </div>
      <div className="panel-row big-progress">
        <div className="collection">
          <p className="col-head"><b>{dead}</b> de {ORDERED.length} bosses na coleção</p>
          <div className="col-groups">{groups}</div>
        </div>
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
