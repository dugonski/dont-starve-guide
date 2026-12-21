import { useLayoutEffect, useRef, useState } from "react";
import { ICONS } from "../icons.js";
import { img } from "../lib.js";

// Lembra a largura anterior de cada barra (por chave) para animar mesmo quando o componente é recriado.
const lastPct = {};
const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Barra de progresso que cresce/encolhe com animação a partir do valor anterior. */
export function Bar({ done, total, cls = "", k }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const barRef = useRef(null);
  const fillRef = useRef(null);
  const from = useRef(k && !reduceMotion ? (k in lastPct ? lastPct[k] : 0) : pct);

  useLayoutEffect(() => {
    const bar = barRef.current, fill = fillRef.current;
    const prev = from.current;
    from.current = pct;
    if (k) lastPct[k] = pct;
    if (prev === pct || reduceMotion) { fill.style.width = pct + "%"; return; }
    fill.style.width = prev + "%";
    void bar.offsetWidth; // aplica a largura antiga antes de trocar
    const raf = requestAnimationFrame(() => {
      fill.style.width = pct + "%";
      bar.classList.remove("grow", "shrink");
      void bar.offsetWidth;
      bar.classList.add(pct > prev ? "grow" : "shrink");
    });
    return () => cancelAnimationFrame(raf);
  }, [pct, k]);

  return (
    <span ref={barRef} className={"bar " + cls} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
      <span ref={fillRef} />
    </span>
  );
}

export function Seal({ icon }) {
  return (
    <span className="seal" aria-hidden="true">
      <svg viewBox="0 0 64 64" dangerouslySetInnerHTML={{ __html: ICONS[icon] || ICONS.eye }} />
    </span>
  );
}

/** Retrato do boss; se a imagem falhar, mostra o selo desenhado. */
export function Portrait({ boss, big }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={"portrait" + (big ? " big" : "") + (failed ? " noimg" : "")}>
      {!failed && <img src={img(boss.id)} alt={boss.name} loading="lazy" onError={() => setFailed(true)} />}
      <Seal icon={boss.icon} />
    </figure>
  );
}

/** Ícone que some (sem quebrar o layout) se a imagem não carregar. */
export function Icon({ src, alt = "" }) {
  return <img src={img(src)} alt={alt} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />;
}
export const ItemIcon = ({ item }) => <Icon src={"items/" + item.id} />;
export const QIcon = ({ icon, alt }) => <Icon src={"quest/" + icon} alt={alt} />;

/** Checkbox estilizada usada nas listas de checklist. */
export function CheckRow({ on, onChange, children, disabled, className = "" }) {
  return (
    <li className={"check" + (on ? " on" : "") + (className ? " " + className : "")}>
      <label>
        <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
        <span className="box" aria-hidden="true" />
        {children}
      </label>
    </li>
  );
}
