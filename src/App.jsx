import { useCallback, useEffect, useState } from "react";
import { CATEGORIES } from "./data/bosses.js";
import { PEARL } from "./data/quests.js";
import {
  BY_ID, ORDERED, STORE_KEY, bp, download, haystack, loadStore, newWorld, norm, pearl, sanitizeWorld, saveStore, slug, status,
} from "./lib.js";
import Panel from "./components/Panel.jsx";
import BossGrid from "./components/BossGrid.jsx";
import BossSheet from "./components/BossSheet.jsx";
import Quests from "./components/Quests.jsx";

const VIEWS = [{ id: "progressao", label: "Progressão" }, { id: "categorias", label: "Categorias" }, { id: "missoes", label: "Missões da Pearl" }];
const FILTERS = [{ id: "all", label: "Todos" }, { id: "disponivel", label: "Disponíveis" }, { id: "andamento", label: "Em andamento" },
  { id: "bloqueado", label: "Bloqueados" }, { id: "derrotado", label: "Derrotados" }];

const initialHash = typeof location !== "undefined" ? location.hash.slice(1) : "";
const setHash = (h) => history.replaceState(null, "", location.pathname + location.search + (h ? "#" + h : ""));

export default function App() {
  const [store, setStore] = useState(loadStore);
  const [view, setView] = useState(initialHash === "missoes" ? "missoes" : "progressao");
  const [cat, setCat] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(BY_ID[initialHash] ? initialHash : null);
  const world = store.worlds[store.current];

  /** Altera uma cópia do progresso; fn recebe (mundo atual, store). */
  const update = useCallback((fn) => {
    setStore((s) => {
      const n = structuredClone(s);
      fn(n.worlds[n.current], n);
      return n;
    });
  }, []);

  useEffect(() => { saveStore(store); }, [store]);

  // Mantém várias abas do navegador sincronizadas
  useEffect(() => {
    const onStorage = (e) => { if (e.key === STORE_KEY) setStore(loadStore()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /* ---------- Ações ---------- */
  const openBoss = useCallback((id) => {
    if (!BY_ID[id]) return;
    setOpenId(id);
    setHash(id);
  }, []);
  const closeBoss = () => { setOpenId(null); setHash(view === "missoes" ? "missoes" : ""); };

  const toggleDefeat = (id) => update((w) => {
    const p = bp(w, id);
    p.defeated = !p.defeated;
    if (p.defeated && !p.kills) p.kills = 1;
  });

  function panelAction(act) {
    const w = world, count = Object.keys(store.worlds).length;
    if (act === "new") {
      const name = prompt("Nome do novo mundo:", "Mundo " + (count + 1));
      if (!name) return;
      const id = "w" + Date.now();
      update((_, s) => { s.worlds[id] = newWorld(name.trim().slice(0, 40)); s.current = id; });
    } else if (act === "rename") {
      const name = prompt("Novo nome para o mundo:", w.name);
      if (!name) return;
      update((ww) => { ww.name = name.trim().slice(0, 40); });
    } else if (act === "delete") {
      if (count < 2 || !confirm('Excluir o mundo "' + w.name + '" e todo o progresso dele?')) return;
      update((_, s) => { delete s.worlds[s.current]; s.current = Object.keys(s.worlds)[0]; });
    } else if (act === "reset") {
      if (!confirm('Zerar todo o progresso do mundo "' + w.name + '"?')) return;
      update((ww) => { ww.bosses = {}; ww.pearl = { done: {}, trip: {} }; });
    } else if (act === "export") {
      download("dst-progresso-" + slug(w.name) + ".json", { app: "dst-boss-checklist", version: 1, world: w });
    }
  }

  function importFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let clean;
      try { clean = sanitizeWorld(JSON.parse(reader.result)); } catch {
        alert("Não consegui ler esse arquivo. Use um arquivo exportado por este site.");
        return;
      }
      const id = "w" + Date.now();
      update((_, s) => { s.worlds[id] = clean; s.current = id; });
    };
    reader.readAsText(file);
  }

  function changeView(id) {
    setView(id);
    setHash(id === "missoes" ? "missoes" : "");
  }

  /* ---------- Lista filtrada ---------- */
  const q = norm(query.trim());
  const list = ORDERED.filter((b) =>
    (view !== "categorias" || cat === "all" || b.category === cat) &&
    (statusFilter === "all" || status(world, b) === statusFilter) &&
    (!q || haystack(world, b).includes(q)));
  const isQuests = view === "missoes";

  return (
    <>
      <div className="vignette" aria-hidden="true" />

      <header className="hero">
        <div className="hero-inner">
          <p className="hero-kicker">Seu diário de sobrevivência em</p>
          <h1 className="title">
            <span className="title-dont">Don't Starve</span>
            <span className="title-together">Together</span>
          </h1>
          <div className="banner"><span>Checklist de Bosses</span></div>
          <p className="hero-sub">Marque cada item, cada passo e cada boss derrotado. Seu progresso fica salvo neste navegador.<br />
            <em>Prepare-se... ou vire comida.</em></p>
        </div>
      </header>

      <main>
        <Panel store={store} world={world} onOpen={openBoss}
          onSelectWorld={(id) => update((_, s) => { s.current = id; })}
          onSeason={(season) => update((w) => { w.season = season; })}
          onAction={panelAction} onImportFile={importFile} />

        <section className="controls" aria-label="Filtros">
          <div className="tabs" id="views" role="tablist" aria-label="Visualização">
            {VIEWS.map((v) => (
              <button key={v.id} className="tab" role="tab" data-view={v.id} aria-selected={v.id === view} onClick={() => changeView(v.id)}>{v.label}</button>
            ))}
          </div>
          <label className="search">
            <span className="visually-hidden">Buscar boss</span>
            <input id="search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder={isQuests ? "Buscar missão ou item..." : "Buscar boss, item, lugar ou anotação..."} />
          </label>
        </section>

        {view === "categorias" && (
          <div className="tabs cats" id="tabs" role="tablist" aria-label="Categorias">
            {CATEGORIES.map((c) => (
              <button key={c.id} className="tab small" role="tab" data-cat={c.id} aria-selected={c.id === cat} onClick={() => setCat(c.id)}>{c.label}</button>
            ))}
          </div>
        )}

        {isQuests ? (
          <Quests world={world} query={query} onOpen={openBoss}
            onToggle={(id, on) => update((w) => {
              const p = pearl(w);
              if (on) p.done[id] = true;
              else {
                delete p.done[id];
                // desfazer uma reforma desfaz as seguintes
                PEARL.tasks.forEach((t) => { if (t.after && !p.done[t.after]) delete p.done[t.id]; });
              }
            })}
            onTrip={(i, on) => update((w) => { const p = pearl(w); if (on) p.trip[i] = true; else delete p.trip[i]; })}
            onClearTrip={() => update((w) => { pearl(w).trip = {}; })} />
        ) : (
          <>
            <div className="filters" id="filters" aria-label="Filtrar por situação">
              {FILTERS.map((f) => {
                const n = f.id === "all" ? ORDERED.length : ORDERED.filter((b) => status(world, b) === f.id).length;
                return (
                  <button key={f.id} className={"chip status-" + f.id + (statusFilter === f.id ? " on" : "")} data-status={f.id}
                    onClick={() => setStatusFilter(f.id)}>{f.label} <b>{n}</b></button>
                );
              })}
            </div>
            <p className="count" id="count" aria-live="polite">{list.length + (list.length === 1 ? " boss" : " bosses")} na lista</p>
            <BossGrid world={world} list={list} view={view} onOpen={openBoss} onDefeat={toggleDefeat} />
            {list.length === 0 && <p className="empty" id="empty">Nada por aqui... só a escuridão. Tente outra busca.</p>}
          </>
        )}
      </main>

      <BossSheet world={world} openId={openId} onClose={closeBoss} onOpen={openBoss} onDefeat={toggleDefeat}
        onCheck={(id, key, on) => update((w) => { const p = bp(w, id); if (on) p.checks[key] = true; else delete p.checks[key]; })}
        onKill={(id, d) => update((w) => { const p = bp(w, id); p.kills = Math.max(0, (p.kills || 0) + d); if (p.kills > 0) p.defeated = true; })}
        onClearChecks={(id) => update((w) => { bp(w, id).checks = {}; })}
        onNotes={(id, text) => update((w) => { bp(w, id).notes = text; })} />

      <footer className="footer">
        <p>Guia feito por fãs. <em>Don't Starve Together</em> é uma marca da Klei Entertainment. Este site não é oficial nem afiliado à Klei.</p>
        <p>Informações e imagens: <a href="https://dontstarve.wiki.gg" target="_blank" rel="noopener">Don't Starve Wiki</a> · Imagens © Klei Entertainment.</p>
        <p>O progresso fica salvo só neste navegador. Use "Exportar progresso" para levar para outro aparelho.</p>
        <p>Mecânicas podem mudar com atualizações do jogo. Última revisão: dezembro de 2026.</p>
      </footer>
    </>
  );
}
