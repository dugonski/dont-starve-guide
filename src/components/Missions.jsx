import { memo } from "react";
import { MISSIONS } from "../data/progression.js";
import { img } from "../lib.js";

/** Filtro por grupo da aba Progressão: Todos, Missão Lunar, Missão das Sombras, Gigantes, Outros. */
export const MissionFilter = memo(function MissionFilter({ mission, tally, onChange }) {
  return (
    <div className="missions" role="group" aria-label="Filtrar por missão">
      {MISSIONS.map((m) => {
        const t = tally[m.id] || { dead: 0, total: 0 };
        return (
          <button key={m.id} className={"mission m-" + m.id + (mission === m.id ? " on" : "")} data-mission={m.id}
            aria-pressed={mission === m.id} onClick={() => onChange(m.id)}>
            {m.deco && (
              <span className="mission-icons" aria-hidden="true">
                {m.deco.slice(0, 2).map((d) => <img key={d} src={img(d)} alt="" />)}
              </span>
            )}
            <span className="mission-label">{m.label}</span>
            <small>{t.dead}/{t.total}</small>
          </button>
        );
      })}
    </div>
  );
});

/** Faixa decorada que aparece quando um grupo está selecionado (enfeitada nas missões Lunar e das Sombras). */
export const MissionBanner = memo(function MissionBanner({ mission, tally }) {
  const m = MISSIONS.find((x) => x.id === mission);
  if (!m || m.id === "all") return null;
  const t = tally[m.id];
  return (
    <section className={"mission-banner b-" + m.id + (m.deco ? "" : " no-deco")} aria-label={m.label}>
      {m.deco && (
        <div className="banner-deco" aria-hidden="true">
          {m.deco.map((d, i) => (
            <img key={d} src={img(d)} alt="" style={{ "--r": ((i * 47) % 30) - 15 + "deg", "--y": ((i * 29) % 18) - 9 + "px" }} />
          ))}
        </div>
      )}
      <div className="banner-text">
        <h2>{m.label}</h2>
        <p>{m.desc}</p>
      </div>
      <p className="banner-count"><b>{t.dead}</b> de {t.total} derrotados</p>
    </section>
  );
});
