import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { PEARL } from "./data/quests.js";
import {
  BY_ID, EMPTY_BOSS, EMPTY_PEARL, MAX_GOALS, MISSION_OF, ORDERED, STORE_KEY, bossInfo, download, loadStore, matches, newWorld, norm, sanitizeWorld, saveStore, slug,
} from "./lib.js";
import { calConfig, seasonAt } from "./calendar.js";
import Panel from "./components/Panel.jsx";
import BossGrid from "./components/BossGrid.jsx";
import BossSheet from "./components/BossSheet.jsx";
import Quests from "./components/Quests.jsx";
import Goals from "./components/Goals.jsx";
import { MissionBanner, MissionFilter } from "./components/Missions.jsx";

const VIEWS = [{ id: "objetivos", label: "Objetivos" }, { id: "progressao", label: "Progressão" }, { id: "missoes", label: "Missões da Pearl" }];
const FILTERS = [{ id: "all", label: "Todos" }, { id: "disponivel", label: "Disponíveis" }, { id: "andamento", label: "Em andamento" },
  { id: "bloqueado", label: "Bloqueados" }, { id: "derrotado", label: "Derrotados" }];

const initialHash = typeof location !== "undefined" ? location.hash.slice(1) : "";
// abas que têm endereço próprio (#objetivos, #missoes)
const HASH_VIEWS = ["objetivos", "missoes"];
const setHash = (h) => history.replaceState(null, "", location.pathname + location.search + (h ? "#" + h : ""));

export default function App() {
  const [store, setStore] = useState(loadStore);
  const [view, setView] = useState(HASH_VIEWS.includes(initialHash) ? initialHash : "progressao");
  const [mission, setMission] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(BY_ID[initialHash] ? initialHash : null);
  const world = store.worlds[store.current];

  /*
   * Atualizações imutáveis e localizadas: só os objetos que mudam são copiados,
   * assim os componentes memorizados dos outros bosses não redesenham.
   */
  const setWorld = useCallback((fn) => setStore((s) => {
    const w = { ...s.worlds[s.current] };
    fn(w);
    return { ...s, worlds: { ...s.worlds, [s.current]: w } };
  }), []);
  const setBoss = useCallback((id, fn) => setWorld((w) => {
    const old = w.bosses[id] || EMPTY_BOSS;
    const nb = { ...old, checks: { ...old.checks } };
    fn(nb);
    w.bosses = { ...w.bosses, [id]: nb };
  }), [setWorld]);
  const setPearl = useCallback((fn) => setWorld((w) => {
    const old = w.pearl || EMPTY_PEARL;
    const np = { done: { ...old.done }, trip: { ...old.trip } };
    fn(np);
    w.pearl = np;
  }), [setWorld]);

  // Salva no navegador após uma pausa curta (e ao sair da página), em vez de a cada tecla.
  const saved = useRef("");
  useEffect(() => {
    const write = () => {
      const json = JSON.stringify(store);
      if (json !== saved.current) { saved.current = json; saveStore(store); }
    };
    const t = setTimeout(write, 250);
    window.addEventListener("pagehide", write);
    return () => { clearTimeout(t); window.removeEventListener("pagehide", write); };
  }, [store]);

  // Mantém várias abas do navegador sincronizadas
  useEffect(() => {
    const onStorage = (e) => { if (e.key === STORE_KEY) { saved.current = e.newValue || ""; setStore(loadStore()); } };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /* ---------- Ações ---------- */
  const openBoss = useCallback((id) => {
    if (!BY_ID[id]) return;
    setOpenId(id);
    setHash(id);
  }, []);
  const viewRef = useRef(view);
  viewRef.current = view;
  const closeBoss = useCallback(() => { setOpenId(null); setHash(HASH_VIEWS.includes(viewRef.current) ? viewRef.current : ""); }, []);

  const toggleDefeat = useCallback((id) => setBoss(id, (p) => {
    p.defeated = !p.defeated;
    if (p.defeated && !p.kills) p.kills = 1;
  }), [setBoss]);
  const onCheck = useCallback((id, key, on) => setBoss(id, (p) => { if (on) p.checks[key] = true; else delete p.checks[key]; }), [setBoss]);
  const onKill = useCallback((id, d) => setBoss(id, (p) => { p.kills = Math.max(0, (p.kills || 0) + d); if (p.kills > 0) p.defeated = true; }), [setBoss]);
  const onClearChecks = useCallback((id) => setBoss(id, (p) => { p.checks = {}; }), [setBoss]);
  const onNotes = useCallback((id, text) => setBoss(id, (p) => { p.notes = text; }), [setBoss]);
  const onSetGoals = useCallback((fn) => setWorld((w) => { w.goals = fn(w.goals || []); }), [setWorld]);
  const toggleGoal = useCallback((id) => onSetGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : g.length >= MAX_GOALS ? g : [...g, id])), [onSetGoals]);
  const onSelectWorld = useCallback((id) => setStore((s) => ({ ...s, current: id })), []);
  const onSeason = useCallback((season) => setWorld((w) => { w.season = season; }), [setWorld]);
  // calendário: com o dia preenchido, a estação atual é calculada a partir dele
  const onCal = useCallback((fn) => setWorld((w) => {
    const c = { ...(w.cal || {}) };
    fn(c);
    w.cal = c;
    const now = seasonAt(calConfig(c), c.day);
    if (now) w.season = now.season;
  }), [setWorld]);
  const onToggleQuest = useCallback((id, on) => setPearl((p) => {
    if (on) p.done[id] = true;
    else {
      delete p.done[id];
      // desfazer uma reforma desfaz as seguintes
      PEARL.tasks.forEach((t) => { if (t.after && !p.done[t.after]) delete p.done[t.id]; });
    }
  }), [setPearl]);
  const onTrip = useCallback((i, on) => setPearl((p) => { if (on) p.trip[i] = true; else delete p.trip[i]; }), [setPearl]);
  const onClearTrip = useCallback(() => setPearl((p) => { p.trip = {}; }), [setPearl]);

  // As ações do painel leem o estado atual por ref, para a função não mudar a cada render.
  const storeRef = useRef(store);
  storeRef.current = store;
  const panelAction = useCallback((act) => {
    const store = storeRef.current, w = store.worlds[store.current], count = Object.keys(store.worlds).length;
    if (act === "new") {
      const name = prompt("Nome do novo mundo:", "Mundo " + (count + 1));
      if (!name) return;
      const id = "w" + Date.now();
      setStore((s) => ({ current: id, worlds: { ...s.worlds, [id]: newWorld(name.trim().slice(0, 40)) } }));
    } else if (act === "rename") {
      const name = prompt("Novo nome para o mundo:", w.name);
      if (!name) return;
      setWorld((ww) => { ww.name = name.trim().slice(0, 40); });
    } else if (act === "delete") {
      if (count < 2 || !confirm('Excluir o mundo "' + w.name + '" e todo o progresso dele?')) return;
      setStore((s) => {
        const worlds = { ...s.worlds };
        delete worlds[s.current];
        return { current: Object.keys(worlds)[0], worlds };
      });
    } else if (act === "reset") {
      if (!confirm('Zerar todo o progresso do mundo "' + w.name + '"?')) return;
      setWorld((ww) => { ww.bosses = {}; ww.pearl = { done: {}, trip: {} }; ww.goals = []; });
    } else if (act === "export") {
      download("dst-progresso-" + slug(w.name) + ".json", { app: "dst-boss-checklist", version: 1, world: w });
    }
  }, [setWorld]);

  const importFile = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      let clean;
      try { clean = sanitizeWorld(JSON.parse(reader.result)); } catch {
        alert("Não consegui ler esse arquivo. Use um arquivo exportado por este site.");
        return;
      }
      const id = "w" + Date.now();
      setStore((s) => ({ current: id, worlds: { ...s.worlds, [id]: clean } }));
    };
    reader.readAsText(file);
  }, []);

  function changeView(id) {
    setView(id);
    setHash(HASH_VIEWS.includes(id) ? id : "");
  }

  /* ---------- Lista filtrada ---------- */
  // situação de cada boss: recalculada só quando o progresso do mundo muda
  const info = useMemo(() => bossInfo(world), [world.bosses, world.season]); // eslint-disable-line react-hooks/exhaustive-deps
  const statusKey = ORDERED.map((b) => info[b.id].st).join(",");
  // a busca filtra em segundo plano, sem travar a digitação
  const deferredQuery = useDeferredValue(query);
  const q = norm(deferredQuery.trim());
  const list = useMemo(() => ORDERED.filter((b) =>
    (mission === "all" || MISSION_OF[b.id] === mission) &&
    (statusFilter === "all" || info[b.id].st === statusFilter) &&
    matches(world, b, q)), [info, mission, statusFilter, q]); // eslint-disable-line react-hooks/exhaustive-deps
  // contagem por situação (dentro do grupo escolhido) e derrotados por grupo
  const counts = useMemo(() => {
    const c = { all: 0 };
    for (const b of ORDERED) {
      if (mission !== "all" && MISSION_OF[b.id] !== mission) continue;
      c.all++;
      c[info[b.id].st] = (c[info[b.id].st] || 0) + 1;
    }
    return c;
  }, [info, mission]);
  const tally = useMemo(() => {
    const t = {};
    for (const b of ORDERED) {
      for (const k of ["all", MISSION_OF[b.id]]) {
        t[k] ??= { dead: 0, total: 0 };
        t[k].total++;
        if (info[b.id].st === "derrotado") t[k].dead++;
      }
    }
    return t;
  }, [info]);
  const isQuests = view === "missoes";
  const isGoals = view === "objetivos";
  const goals = world.goals || [];
  const goalsKey = goals.join(",");

  return (
    <>
      <div className="vignette" aria-hidden="true" />

      {!isGoals && <header className="hero">
        <div className="hero-inner">
          <h1 className="title">
            <span className="title-dont">Don't Starve</span>
            <span className="title-together">Together</span>
          </h1>
          <div className="banner"><span>Checklist de Bosses</span></div>
          <p className="hero-sub">Marque cada item, cada passo e cada boss derrotado. Seu progresso fica salvo neste navegador.</p>
        </div>
      </header>}

      <main className={isGoals ? "focus" : undefined}>
        {!isGoals && <Panel store={store} world={world} statusKey={statusKey} onOpen={openBoss}
          onSelectWorld={onSelectWorld} onSeason={onSeason} onCal={onCal} onAction={panelAction} onImportFile={importFile} />}

        <section className="controls" aria-label="Filtros">
          <div className="tabs" id="views" role="tablist" aria-label="Visualização">
            {VIEWS.map((v) => (
              <button key={v.id} className="tab" role="tab" data-view={v.id} aria-selected={v.id === view} onClick={() => changeView(v.id)}>{v.label}</button>
            ))}
          </div>
          {!isGoals && <label className="search">
            <span className="visually-hidden">Buscar boss</span>
            <input id="search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder={isQuests ? "Buscar missão ou item..." : "Buscar boss, item, lugar ou anotação..."} />
          </label>}
        </section>

        {isGoals ? (
          <Goals world={world} info={info} onSetGoals={onSetGoals} onCheck={onCheck} onNotes={onNotes} onOpen={openBoss} onDefeat={toggleDefeat} />
        ) : isQuests ? (
          <Quests world={world} query={deferredQuery} onOpen={openBoss}
            onToggle={onToggleQuest} onTrip={onTrip} onClearTrip={onClearTrip} />
        ) : (
          <>
            <MissionFilter mission={mission} tally={tally} onChange={setMission} />
            <MissionBanner mission={mission} tally={tally} />
            <div className="filters" id="filters" aria-label="Filtrar por situação">
              {FILTERS.map((f) => {
                const n = counts[f.id] || 0;
                return (
                  <button key={f.id} className={"chip status-" + f.id + (statusFilter === f.id ? " on" : "")} data-status={f.id}
                    onClick={() => setStatusFilter(f.id)}>{f.label} <b>{n}</b></button>
                );
              })}
            </div>
            <p className="count" id="count" aria-live="polite">{list.length + (list.length === 1 ? " boss" : " bosses")} na lista</p>
            <BossGrid info={info} list={list} theme={mission} goalsKey={goalsKey} onOpen={openBoss} onDefeat={toggleDefeat} onGoal={toggleGoal} />
            {list.length === 0 && <p className="empty" id="empty">Nenhum boss encontrado com essa busca.</p>}
          </>
        )}
      </main>

      <BossSheet world={world} openId={openId} goalsKey={goalsKey} onGoal={toggleGoal} onClose={closeBoss} onOpen={openBoss} onDefeat={toggleDefeat}
        onCheck={onCheck} onKill={onKill} onClearChecks={onClearChecks} onNotes={onNotes} />

      <footer className="footer">
        <p>Guia feito por fãs. <em>Don't Starve Together</em> é uma marca da Klei Entertainment. Este site não é oficial nem afiliado à Klei.</p>
        <p>Informações e imagens: <a href="https://dontstarve.wiki.gg" target="_blank" rel="noopener">Don't Starve Wiki</a>. Imagens © Klei Entertainment.</p>
        <p>O progresso fica salvo só neste navegador. Use "Exportar progresso" para levar para outro aparelho.</p>
        <p>Mecânicas podem mudar com atualizações do jogo. Última revisão: dezembro de 2026.</p>
      </footer>
    </>
  );
}
