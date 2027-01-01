(function () {
  "use strict";

  // Ícones desenhados à mão (reserva quando a imagem do boss não carrega)
  var S = 'fill="none" stroke="#e8d6a8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    winter: '<g ' + S + '><path d="M32 8v48M11 20l42 24M11 44l42-24"/><path d="M26 12l6 6 6-6M26 52l6-6 6 6M10 28l8-2-2-8M54 36l-8 2 2 8M10 36l8 2-2 8M54 28l-8-2 2-8"/></g>',
    spring: '<g ' + S + '><circle cx="32" cy="30" r="6"/><path d="M32 24c-4-12 8-12 0 0M38 30c12-4 12 8 0 0M32 36c4 12-8 12 0 0M26 30c-12 4-12-8 0 0"/><path d="M32 36v20M32 48c6-6 12-4 12-4"/></g>',
    summer: '<g ' + S + '><circle cx="32" cy="32" r="11"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M14 50l6-6M44 20l6-6"/></g>',
    autumn: '<g ' + S + '><path d="M32 54C14 44 12 24 32 8c20 16 18 36 0 46z"/><path d="M32 58V16M32 30l-8-6M32 40l9-7"/></g>',
    fire: '<g ' + S + '><path d="M32 56c-12 0-18-9-16-20 2-8 8-10 8-20 8 6 10 12 10 18 3-3 4-6 4-10 7 7 10 14 10 18 0 9-7 14-16 14z"/><path d="M32 56c-5 0-7-4-6-8 1-4 6-6 6-10 4 4 6 7 6 10 0 5-2 8-6 8z"/></g>',
    bee: '<g ' + S + '><ellipse cx="32" cy="36" rx="12" ry="16"/><path d="M20 32h24M21 40h22M24 48h16"/><path d="M26 22c-10-12-20-4-10 4M38 22c10-12 20-4 10 4"/><path d="M28 20l-4-10M36 20l4-10"/></g>',
    farm: '<g ' + S + '><path d="M10 52h44"/><path d="M20 52V40M20 40c-8 0-10-8-10-8 8 0 10 8 10 8zM20 44c8-2 10-10 10-10-8 0-10 10-10 10"/><circle cx="44" cy="24" r="6"/><path d="M38 20l-10-6M50 20l10-6M44 30v8M40 36l-6 6M48 36l6 6"/></g>',
    eye: '<g ' + S + '><path d="M6 32c10-14 42-14 52 0-10 14-42 14-52 0z"/><circle cx="32" cy="32" r="9"/><circle cx="32" cy="32" r="3" fill="#8c1c13"/><path d="M22 18l-4-8M32 15V6M42 18l4-8"/></g>',
    mushroom: '<g ' + S + '><path d="M8 32c0-14 11-22 24-22s24 8 24 22z"/><path d="M24 32v20c0 4 16 4 16 0V32"/><circle cx="22" cy="22" r="3"/><circle cx="40" cy="18" r="3"/><circle cx="44" cy="27" r="2"/></g>',
    ruins: '<g ' + S + '><path d="M14 56V22M28 56V16M42 56V24M54 56V30"/><path d="M8 56h50M10 22h8M24 16h8M38 24h8"/><path d="M28 28l-4 6M42 36l4 4"/></g>',
    chain: '<g ' + S + '><rect x="8" y="22" width="18" height="12" rx="6" transform="rotate(-30 17 28)"/><rect x="23" y="26" width="18" height="12" rx="6" transform="rotate(20 32 32)"/><rect x="38" y="28" width="18" height="12" rx="6" transform="rotate(-25 47 34)"/><path d="M14 56V44M50 56V46"/></g>',
    junk: '<g ' + S + '><path d="M8 54l10-18 10 8 8-14 12 10 8 14z"/><circle cx="22" cy="20" r="8"/><path d="M22 12v-4M22 28v4M14 20h-4M30 20h4"/><path d="M40 16l10 6"/></g>',
    newmoon: '<g ' + S + '><circle cx="32" cy="32" r="22"/><path d="M22 22c4 3 4 6 0 9M42 22c-4 3-4 6 0 9" /><path d="M24 44c4-3 12-3 16 0"/></g>',
    bone: '<g ' + S + '><circle cx="32" cy="26" r="16"/><circle cx="25" cy="25" r="4"/><circle cx="39" cy="25" r="4"/><path d="M32 30l-2 5h4z"/><path d="M22 40v10h20V40M27 44v6M32 44v6M37 44v6"/></g>',
    atrium: '<g ' + S + '><path d="M10 56V28a22 22 0 0 1 44 0v28"/><path d="M20 56V30a12 12 0 0 1 24 0v26"/><path d="M28 36l4 6 4-6M32 42v8"/></g>',
    wave: '<g ' + S + '><path d="M6 40c8-8 12 8 20 0s12 8 20 0 8 4 12 2"/><path d="M6 50c8-8 12 8 20 0s12 8 20 0 8 4 12 2"/><path d="M18 30c4-14 26-14 30-4M44 22l6-6M48 28l8-2"/></g>',
    crab: '<g ' + S + '><ellipse cx="32" cy="38" rx="16" ry="10"/><path d="M18 34c-8-4-12-14-6-20 2 6 6 4 8 0 4 6 0 12-2 16M46 34c8-4 12-14 6-20-2 6-6 4-8 0-4 6 0 12 2 16"/><path d="M18 44l-8 8M22 46l-4 10M46 44l8 8M42 46l4 10"/><circle cx="28" cy="30" r="2"/><circle cx="36" cy="30" r="2"/></g>',
    ice: '<g ' + S + '><path d="M6 44l12-8 8 4 10-10 10 6 12-4"/><path d="M14 44l6 12M30 40l-2 16M44 36l4 20"/><path d="M26 22c6-14 18-14 22-4l-6 2"/></g>',
    fullmoon: '<g ' + S + '><circle cx="32" cy="32" r="22"/><circle cx="25" cy="26" r="4"/><circle cx="40" cy="38" r="5"/><circle cx="38" cy="22" r="2"/></g>',
    crystal: '<g ' + S + '><path d="M32 6l10 16-10 36-10-36z"/><path d="M22 22h20"/><path d="M14 30l6 6-4 16M50 30l-6 6 4 16"/></g>'
  };

  var SEASONS = ["Outono", "Inverno", "Primavera", "Verão"];
  var STORE_KEY = "dstguide:v1";

  var BY_ID = {};
  window.BOSSES.forEach(function (b) { BY_ID[b.id] = b; });
  var PROG = {};
  var FIGHTS = window.FIGHTS, GEAR = window.GEAR;
  // summon em etapas ([título, itens]) vira um objeto só, e as etapas ficam em f.stages
  Object.keys(FIGHTS).forEach(function (id) {
    var f = FIGHTS[id];
    if (!Array.isArray(f.summon)) { f.summon = f.summon || {}; return; }
    f.stages = f.summon;
    f.summon = Object.assign.apply(null, [{}].concat(f.stages.map(function (s) { return s[1]; })));
  });
  // Itens das missões da Pearl entram na mesma mochila dos bosses
  var P = window.PEARL, QUEST_BY_ID = {};
  function questItem(icon) { return icon === "winch" ? "pinchinwinch" : icon; }
  P.tasks.forEach(function (t) {
    QUEST_BY_ID[t.id] = t;
    [].concat.apply(t.tools || [], t.needs).forEach(function (o) {
      var id = questItem(o.icon);
      if (!GEAR[id] && !window.ITEMS[id]) GEAR[id] = { name: o.name, img: "quest/" + o.icon };
    });
  });
  // Aba Rifts: receita de cada item que dá para fazer e se ele já vem marcado
  var RIFTS = window.RIFTS, CRAFT = {};
  RIFTS.forEach(function (r) {
    r.gear.forEach(function (g) { CRAFT[g[0]] = { def: !!g[1], cost: (r.cost || {})[g[0]] || GEAR[g[0]].recipe }; });
  });
  window.PROGRESSION.forEach(function (p, i) { PROG[p.id] = { tier: p.tier, prereqs: p.prereqs || [], season: p.season || "", order: i }; });
  // Bosses na ordem de progressão (qualquer boss sem entrada vai para o fim)
  var ORDERED = window.BOSSES.slice().sort(function (a, b) {
    return (PROG[a.id] ? PROG[a.id].order : 999) - (PROG[b.id] ? PROG[b.id].order : 999);
  });

  var $ = function (id) { return document.getElementById(id); };
  var viewEl = $("view"), ribbons = $("ribbons"), nav = $("nav"), search = $("search");
  var panel = $("panel"), worldDlg = $("world"), worldBtn = $("world-btn");

  // view: home | objetivos | missoes | rifts | party | boss. season: aba da tela inicial (vazio = Todos)
  // goal: objetivo aberto. slot/group/swap: ilha do inventário (espaço clicado, categoria aberta e se é troca). quest: missão aberta. rift: shadow | lunar. chars: escolha de personagem aberta
  var ui = { view: "home", bossId: null, season: "", cat: "all", q: "", item: null, goal: null, slot: null, group: null, swap: false, quest: null, rift: null, chars: false };

  /* ================= Armazenamento (localStorage) ================= */
  function newWorld(name) { return { name: name, season: "", bosses: {}, bag: {}, inv: {} }; }

  // Antes cada boss marcava os próprios itens ("i:axe"). Agora o mundo tem uma mochila só, com quantidades.
  function migrateItems(w) {
    var changed = false;
    if (!w.bag || typeof w.bag !== "object") w.bag = {};
    // a lista de viagem da Pearl virou mochila também
    if (w.pearl && w.pearl.trip) {
      Object.keys(w.pearl.trip).forEach(function (i) {
        var it = P.trip.items[i], item = it && questItem(it.icon);
        if (item && known(item)) w.bag[item] = Math.max(w.bag[item] || 0, it.qty);
        changed = true;
      });
      delete w.pearl.trip;
    }
    Object.keys(w.bosses || {}).forEach(function (id) {
      var b = w.bosses[id], f = FIGHTS[id] || {};
      Object.keys((b && b.checks) || {}).forEach(function (k) {
        if (k.slice(0, 2) !== "i:") return;
        var item = k.slice(2), need = (f.summon && f.summon[item]) || (f.help && f.help[item]) || 0;
        // item de boss já derrotado foi gasto na luta
        if (need && !b.defeated) w.bag[item] = Math.max(w.bag[item] || 0, need);
        delete b.checks[k];
        changed = true;
      });
    });
    return changed;
  }

  function loadStore() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && s.worlds && s.worlds[s.current]) {
        Object.keys(s.worlds).forEach(function (id) { migrateItems(s.worlds[id]); });
        return s;
      }
    } catch (e) { /* ignora dados corrompidos */ }
    return { current: "w1", worlds: { w1: newWorld("Meu mundo") } };
  }
  var store = loadStore();

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* modo privado etc. */ }
  }
  function save() { persist(); if (world().party) schedulePush(); }
  function world() { return store.worlds[store.current]; }
  function bp(id) {
    var w = world();
    if (!w.bosses[id]) w.bosses[id] = { defeated: false, kills: 0, checks: {}, notes: "" };
    return w.bosses[id];
  }
  function peek(id) { return world().bosses[id] || { defeated: false, kills: 0, checks: {}, notes: "" }; }
  // done: feitas. pick: escolhidas. alt: opção usada quando a missão aceita mais de um item
  function pearlPeek() { return Object.assign({ done: {}, pick: {}, alt: {} }, world().pearl); }
  function pearl() { return (world().pearl = pearlPeek()); }

  /* ================= Party (mundo compartilhado em tempo real) ================= */
  // Firebase Realtime Database pela API REST e streaming (sem SDK).
  // O endereço do banco fica em assets/party-config.js; vazio esconde a party.
  var PARTY_DB = String(window.PARTY_DB || "").trim().replace(/\/+$/, "");
  var CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem I, O, 0 e 1 para não confundir
  var CODE_RE = /^[A-Z2-9]{6}$/;
  var KEY_OK = /^[^.#$\[\]\/]+$/;
  var ME_KEY = "dstguide:me";
  var ONLINE_MS = 150000; // o sinal de vida vai a cada minuto
  var party = { code: null, es: null, remote: null, status: "off", timer: null, beat: null, sending: false, skew: 0, plain: false };

  var me = (function () {
    try { var m = JSON.parse(localStorage.getItem(ME_KEY)); if (m && m.id) return m; } catch (e) { /* ignora */ }
    return { id: "m" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36), name: "" };
  })();
  function saveMe() { try { localStorage.setItem(ME_KEY, JSON.stringify(me)); } catch (e) { /* ignora */ } }
  function askName() {
    var n = prompt("Seu nome na party:", me.name || "");
    if (!n || !n.trim()) return false;
    me.name = n.trim().slice(0, 24);
    saveMe();
    return true;
  }

  function partyUrl(code, sub) { return PARTY_DB + "/parties/" + code + (sub || "") + ".json"; }
  function send(method, url, body) {
    return fetch(url, { method: method, body: body === undefined ? undefined : JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function newCode() {
    var c = "", r = new Uint32Array(6);
    crypto.getRandomValues(r);
    for (var i = 0; i < 6; i++) c += CODE_CHARS[r[i] % CODE_CHARS.length];
    return c;
  }

  // O mundo vira uma lista plana de caminhos ("bosses/klaus/checks/r0": true) para mandar só o que mudou
  function flatWorld(w) {
    var f = {};
    if (w.name) f.name = String(w.name);
    if (w.season) f.season = w.season;
    var g = (w.goals || []).filter(function (id) { return BY_ID[id]; });
    if (g.length) f.goals = g.join(",");
    Object.keys(w.bosses || {}).forEach(function (id) {
      if (!KEY_OK.test(id)) return;
      var b = w.bosses[id] || {}, base = "bosses/" + id + "/";
      if (b.defeated) f[base + "defeated"] = true;
      if (b.kills > 0) f[base + "kills"] = b.kills;
      if (b.notes) f[base + "notes"] = String(b.notes);
      Object.keys(b.checks || {}).forEach(function (k) { if (b.checks[k] && KEY_OK.test(k)) f[base + "checks/" + k] = true; });
    });
    Object.keys(w.bag || {}).forEach(function (k) { if (w.bag[k] > 0 && KEY_OK.test(k)) f["bag/" + k] = w.bag[k]; });
    var pl = w.pearl || {};
    ["done", "pick", "alt"].forEach(function (s) {
      Object.keys(pl[s] || {}).forEach(function (k) { if (pl[s][k] && KEY_OK.test(k)) f["pearl/" + s + "/" + k] = pl[s][k]; });
    });
    Object.keys(w.rifts || {}).forEach(function (k) { if (craftOk(k, w.rifts[k])) f["rifts/" + k] = w.rifts[k]; });
    Object.keys(w.inv || {}).forEach(function (b) {
      Object.keys(w.inv[b] || {}).forEach(function (k) { if (slotOk(b, k, w.inv[b][k])) f["inv/" + b + "/" + k] = w.inv[b][k]; });
    });
    return f;
  }
  function flatTree(o, prefix, out) {
    out = out || {};
    if (!o || typeof o !== "object") return out;
    Object.keys(o).forEach(function (k) {
      var v = o[k], path = prefix ? prefix + "/" + k : k;
      if (v && typeof v === "object") flatTree(v, path, out); else if (v !== null && v !== undefined) out[path] = v;
    });
    return out;
  }
  function setPath(root, path, data) {
    var s = String(path).split("/").filter(Boolean);
    if (!s.length) return data === undefined ? null : data;
    if (!root || typeof root !== "object") root = {};
    var o = root;
    for (var i = 0; i < s.length - 1; i++) {
      if (!o[s[i]] || typeof o[s[i]] !== "object") o[s[i]] = {};
      o = o[s[i]];
    }
    if (data === null) delete o[s[s.length - 1]]; else o[s[s.length - 1]] = data;
    return root;
  }
  function unflat(f) {
    var t = {};
    Object.keys(f).forEach(function (k) { setPath(t, k, f[k]); });
    return t;
  }
  function diffFlat(a, b) {
    var d = {}, n = 0;
    Object.keys(b).forEach(function (k) { if (a[k] !== b[k]) { d[k] = b[k]; n++; } });
    Object.keys(a).forEach(function (k) { if (!(k in b)) { d[k] = null; n++; } });
    return n ? d : null;
  }
  // Remonta o mundo a partir dos caminhos, aceitando só o que o site conhece
  function applyFlat(w, f) {
    var bosses = {}, bag = {}, inv = {}, pearlS = { done: {}, pick: {}, alt: {}, trip: {} }, rifts = {}, goals = [], season = "";
    Object.keys(f).forEach(function (path) {
      var v = f[path], s = path.split("/");
      if (path === "name") { if (String(v).trim()) w.name = String(v).slice(0, 40); }
      else if (path === "season") { if (SEASONS.indexOf(v) >= 0) season = v; }
      else if (path === "goals") {
        goals = String(v).split(",").filter(function (id, i, a) { return BY_ID[id] && a.indexOf(id) === i; }).slice(0, MAX_GOALS);
      } else if (s[0] === "bosses" && BY_ID[s[1]]) {
        var b = bosses[s[1]] || (bosses[s[1]] = { defeated: false, kills: 0, checks: {}, notes: "" });
        if (s[2] === "defeated") b.defeated = v === true;
        else if (s[2] === "kills") b.kills = Math.max(0, parseInt(v, 10) || 0);
        else if (s[2] === "notes") b.notes = String(v).slice(0, 2000);
        else if (s[2] === "checks" && s[3] && v === true) b.checks[s[3]] = true;
      } else if (s[0] === "bag" && known(s[1])) {
        var n = parseInt(v, 10);
        if (n > 0) bag[s[1]] = Math.min(n, MAX_ITEM);
      } else if (s[0] === "inv" && slotOk(s[1], s[2], v)) {
        (inv[s[1]] || (inv[s[1]] = {}))[s[2]] = v;
      } else if (s[0] === "rifts" && craftOk(s[1], v)) {
        rifts[s[1]] = v;
      } else if (s[0] === "pearl" && s[1] === "alt" && known(v)) pearlS.alt[s[2]] = v;
      else if (s[0] === "pearl" && (s[1] === "done" || s[1] === "pick" || s[1] === "trip") && s[2] && v === true) pearlS[s[1]][s[2]] = true;
    });
    w.season = season; w.bosses = bosses; w.pearl = pearlS; w.goals = goals; w.bag = bag; w.inv = inv; w.rifts = rifts;
    return migrateItems(w);
  }

  function partyWorld() { var w = world(); return w && w.party && w.party === party.code ? w : null; }

  // Chegou mudança do servidor: junta com o que ainda não foi enviado daqui
  function onRemote() {
    var w = partyWorld();
    if (!w) return;
    var before = w.partyBase || {};
    var pending = diffFlat(before, flatWorld(w));
    var now = flatTree(party.remote && party.remote.world, "");
    var changed = !!diffFlat(before, now);
    w.partyBase = Object.assign({}, now);
    if (pending) Object.keys(pending).forEach(function (k) { if (pending[k] === null) delete now[k]; else now[k] = pending[k]; });
    if (changed || pending) {
      var migrated = applyFlat(w, now);
      persist();
      if (pending || migrated) schedulePush();
      renderRemote();
    } else renderPartyBox();
  }
  function renderRemote() {
    var el = document.activeElement;
    if (el && el.dataset && el.dataset.notes) { renderPanel(); renderTop(); } // não atrapalha quem está escrevendo
    else renderAll();
  }

  function schedulePush() { clearTimeout(party.timer); party.timer = setTimeout(pushNow, 350); }
  function pushNow() {
    var w = partyWorld();
    if (!w || party.sending || !party.remote) return;
    var d = diffFlat(w.partyBase || {}, flatWorld(w));
    if (!d) { renderPartyBox(); return; }
    var body = {};
    Object.keys(d).forEach(function (k) { body["world/" + k] = d[k]; });
    party.sending = true;
    renderPartyBox();
    send("PATCH", partyUrl(party.code), body).then(function () {
      party.sending = false;
      Object.keys(d).forEach(function (k) { party.remote = setPath(party.remote, "world/" + k, d[k]); });
      var ww = partyWorld();
      if (ww) { ww.partyBase = flatTree(party.remote && party.remote.world, ""); persist(); }
      if (party.status === "offline") party.status = "online";
      pushNow();
    }).catch(function () {
      party.sending = false;
      party.status = "offline";
      renderPartyBox();
      clearTimeout(party.timer);
      party.timer = setTimeout(pushNow, 5000);
    });
  }

  function beat() {
    if (!party.code || !party.remote || document.hidden) return;
    party.beatAt = Date.now();
    var code = party.code, mine = { name: me.name || "Sem nome", seen: { ".sv": "timestamp" } };
    if (!party.plain && me.char) mine.char = me.char;
    if (!party.plain && myHunt()) mine.hunt = myHunt();
    send("PUT", partyUrl(code, "/members/" + me.id), mine).catch(function (e) {
      // banco com regras que só aceitam nome e horário: continua como antes e avisa na aba Party
      if (!/^HTTP 4/.test(e.message) || party.code !== code || party.plain || !(mine.char || mine.hunt)) return;
      party.plain = true; beat(); renderPartyBox();
    });
  }
  function leaveMember(code) {
    if (PARTY_DB) send("DELETE", partyUrl(code, "/members/" + me.id)).catch(function () { /* ignora */ });
  }

  function disconnectParty() {
    if (party.es) party.es.close();
    clearInterval(party.beat);
    clearTimeout(party.timer);
    party.es = null; party.code = null; party.remote = null; party.status = "off"; party.sending = false; party.plain = false;
  }
  function connectParty() {
    var w = world(), code = w && w.party;
    if (code && code === party.code && party.es) return;
    disconnectParty();
    if (!code || !PARTY_DB || !window.EventSource) return;
    party.code = code;
    party.status = "connecting";
    var es = party.es = new EventSource(partyUrl(code));
    function handle(kind) {
      return function (e) {
        if (party.es !== es) return;
        var msg;
        try { msg = JSON.parse(e.data); } catch (x) { return; }
        if (!msg || typeof msg.path !== "string") return;
        var first = !party.remote;
        if (kind === "put") party.remote = setPath(party.remote, msg.path, msg.data);
        else Object.keys(msg.data || {}).forEach(function (k) { party.remote = setPath(party.remote, msg.path + "/" + k, msg.data[k]); });
        if (!party.remote) { party.status = "missing"; renderPartyBox(); return; }
        party.status = "online";
        var mine = party.remote.members && party.remote.members[me.id];
        if (mine && typeof mine.seen === "number" && party.beatAt) { party.skew = mine.seen - party.beatAt; party.beatAt = 0; }
        if (first) { beat(); clearInterval(party.beat); party.beat = setInterval(beat, 60000); }
        onRemote();
      };
    }
    es.addEventListener("put", handle("put"));
    es.addEventListener("patch", handle("patch"));
    es.addEventListener("cancel", function () { party.status = "denied"; renderPartyBox(); });
    es.onerror = function () {
      if (party.es !== es || party.status === "missing" || party.status === "denied") return;
      party.status = "offline"; renderPartyBox();
    };
  }

  function createParty() {
    if (!askName()) return;
    var w = world(), tries = 5;
    (function attempt() {
      var code = newCode();
      send("GET", partyUrl(code) + "?shallow=true").then(function (v) {
        if (v !== null) { if (--tries > 0) return attempt(); throw new Error("ocupado"); }
        var flat = flatWorld(w);
        return send("PUT", partyUrl(code), { created: { ".sv": "timestamp" }, world: unflat(flat) }).then(function () {
          w.party = code;
          w.partyBase = flat;
          persist(); renderAll();
        });
      }).catch(function () { alert("Não consegui criar a party. Confira a internet e tente de novo."); });
    })();
  }
  function joinParty(raw) {
    var code = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!CODE_RE.test(code)) { alert("Código inválido. Ele tem 6 letras e números, como K7PX2M."); return; }
    var have = Object.keys(store.worlds).filter(function (id) { return store.worlds[id].party === code; })[0];
    if (have) { store.current = have; persist(); renderAll(); return; }
    if (!askName()) return;
    send("GET", partyUrl(code) + "?shallow=true").then(function (v) {
      if (!v || !v.world) { alert("Não achei nenhuma party com o código " + code + "."); return; }
      var id = "w" + Date.now(), w = newWorld("Party " + code);
      w.party = code;
      w.partyBase = flatWorld(w);
      store.worlds[id] = w;
      store.current = id;
      persist(); renderAll();
    }).catch(function () { alert("Não consegui entrar na party. Confira a internet e tente de novo."); });
  }
  function partyAction(act, btn) {
    var w = world();
    if (act === "party-create") createParty();
    else if (act === "party-join") { var c = prompt("Código da party:"); if (c) joinParty(c); }
    else if (act === "party-copy") copyInvite(btn);
    else if (act === "party-name") { if (askName()) { beat(); renderAll(); } }
    else if (act === "party-leave") {
      if (!confirm("Sair da party? O progresso continua neste navegador, mas para de sincronizar.")) return;
      leaveMember(w.party);
      delete w.party; delete w.partyBase;
      persist(); renderAll();
    }
  }
  function copyInvite(btn) {
    var code = world().party, link = location.origin + location.pathname + "?party=" + code;
    var text = "Entra na minha party do checklist de DST: " + link + " (código " + code + ")";
    var done = function () { if (btn) { btn.textContent = "Convite copiado!"; setTimeout(function () { btn.textContent = "Copiar convite"; }, 1800); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { prompt("Copie o convite:", link); });
    else prompt("Copie o convite:", link);
  }

  var PARTY_STATUS = { connecting: "conectando…", online: "sincronizado", offline: "sem conexão, tentando de novo",
    missing: "essa party não existe mais", denied: "o servidor recusou o acesso", saving: "salvando…" };
  function partyHtml() {
    var w = world();
    if (!w.party) {
      return '<span class="party-label">Party</span>' +
        '<span class="party-hint">Jogue com amigos: todos marcam o mesmo progresso.</span>' +
        '<div class="world-actions"><button class="mini-btn" data-act="party-create">Criar party</button>' +
        '<button class="mini-btn" data-act="party-join">Entrar com código</button></div>';
    }
    var st = party.sending || (party.status === "online" && w.partyBase && diffFlat(w.partyBase, flatWorld(w))) ? "saving" : party.status;
    var now = Date.now() + party.skew;
    var members = party.remote && party.remote.members ? Object.keys(party.remote.members).map(function (id) {
      var m = party.remote.members[id] || {};
      var on = id === me.id || (typeof m.seen === "number" && now - m.seen < ONLINE_MS);
      return '<span class="member' + (on ? " on" : "") + '" title="' + (on ? "Online" : "Offline") + '">' + esc(String(m.name || "Sem nome").slice(0, 24)) + (id === me.id ? " (você)" : "") + "</span>";
    }).join("") : "";
    return '<span class="party-label">Party</span>' +
      '<b class="party-code" title="Código da party">' + esc(w.party) + "</b>" +
      '<span class="party-status st-' + (st || "off") + '">' + (PARTY_STATUS[st] || "") + "</span>" +
      (members ? '<span class="members">' + members + "</span>" : "") +
      '<div class="world-actions"><a class="mini-btn" href="#party">Ver a party</a><button class="mini-btn" data-act="party-copy">Copiar convite</button>' +
      '<button class="mini-btn" data-act="party-leave">Sair da party</button></div>';
  }
  function renderPartyBox() {
    var box = $("party-box");
    if (box) box.innerHTML = partyHtml();
    renderTop();
    // o sinal de vida dos outros chega toda hora: só redesenha se algo mudou, para não fechar uma lista aberta
    if (ui.view === "party" && partyPage() !== shown) renderView();
  }

  /* ================= Objetivos (até 3 bosses por mundo) ================= */
  var MAX_GOALS = 3;
  function goalsOf() { return (world().goals || []).filter(function (id) { return BY_ID[id]; }); }
  function toggleGoal(id) {
    var g = goalsOf(), i = g.indexOf(id);
    if (i >= 0) g.splice(i, 1);
    else if (g.length < MAX_GOALS) { g.push(id); ui.goal = id; ui.slot = null; }
    else return;
    world().goals = g;
    save(); renderAll();
  }

  /* ================= Mochila (itens do mundo, com quantidade) ================= */
  var MAX_ITEM = 999;
  function known(id) { return !!(GEAR[id] || window.ITEMS[id]); }
  function have(id) { return (world().bag || {})[id] || 0; }
  function setHave(id, n) {
    var w = world();
    if (!w.bag) w.bag = {};
    n = Math.max(0, Math.min(MAX_ITEM, n));
    if (n) w.bag[id] = n; else delete w.bag[id];
    save(); renderAll();
  }
  function itemName(id) { return (GEAR[id] || window.ITEMS[id] || { name: id }).name; }
  function isState(id) { return !!(window.ITEMS[id] || {}).state; }
  function itemImg(id) {
    var src = window.ITEMS[id] ? "items/" + id : (GEAR[id] && GEAR[id].img) || "gear/" + id;
    return '<img src="assets/img/' + src + '.webp" alt="" width="64" height="64">';
  }
  function missing(need) { return Object.keys(need).filter(function (i) { return have(i) < need[i]; }); }
  function lacks(n) { return n === 1 ? "Falta 1" : "Faltam " + n; }
  /* ================= Inventário de cada objetivo =================
     world.inv[boss][espaço] = "item:quantidade". Espaços: hand, head, body e s0 a s14, como no jogo. */
  var BAR = 15, EQUIP = [["hand", "Arma"], ["head", "Head"], ["body", "Armor"]];
  var ALL_SLOTS = EQUIP.map(function (e) { return e[0]; });
  for (var n = 0; n < BAR; n++) ALL_SLOTS.push("s" + n);
  function readSlot(v) {
    var m = /^(\w+):(\d{1,3})$/.exec(v);
    return m && known(m[1]) && +m[2] > 0 ? { id: m[1], n: +m[2] } : null;
  }
  function slotOk(boss, key, v) { return !!BY_ID[boss] && ALL_SLOTS.indexOf(key) >= 0 && !!readSlot(v); }
  function invOf(boss) { return (world().inv || {})[boss] || {}; }
  function isEquip(key) { return key[0] !== "s"; }
  function setSlot(boss, key, id, n) {
    var w = world(), inv = w.inv || (w.inv = {}), row = inv[boss] || (inv[boss] = {});
    if (id && n > 0) row[key] = id + ":" + (isEquip(key) ? 1 : Math.min(n, MAX_ITEM)); else delete row[key];
    if (!Object.keys(row).length) delete inv[boss];
  }
  // Quanto de cada item o inventário pede
  function planned(boss) {
    var inv = invOf(boss), out = {};
    ALL_SLOTS.forEach(function (k) {
      var it = readSlot(inv[k]);
      if (it) out[it.id] = (out[it.id] || 0) + it.n;
    });
    return out;
  }
  // Sugestão do guia: veste a primeira arma e armadura e guarda o resto
  function suggest(boss) {
    var next = 0, need = FIGHTS[boss].fight;
    Object.keys(need).forEach(function (id) {
      var n = need[id], cat = window.SLOTS.filter(function (c) { return c.items.indexOf(id) >= 0; })[0];
      if (cat && ALL_SLOTS.indexOf(cat.id) >= 0 && !invOf(boss)[cat.id]) { setSlot(boss, cat.id, id, 1); n--; }
      if (n > 0) setSlot(boss, "s" + next++, id, n);
    });
  }

  /* ================= Regras de progresso ================= */
  function missingPrereqs(b) {
    return (PROG[b.id] ? PROG[b.id].prereqs : []).filter(function (id) { return !peek(id).defeated; });
  }
  function status(b) {
    if (peek(b.id).defeated) return "derrotado";
    if (missingPrereqs(b).length) return "bloqueado";
    return missing(FIGHTS[b.id].summon).length ? "faltam" : "pronto";
  }
  // Conta só o que falta para o boss aparecer
  function statusHtml(b) {
    var st = status(b), need = FIGHTS[b.id].summon;
    var text = { derrotado: "Derrotado", bloqueado: "Bloqueado", pronto: Object.keys(need).length ? "Pronto" : "Sem item" }[st] || lacks(missing(need).length);
    return '<em class="st-' + st + '">' + text + "</em>";
  }
  function seasonOf(b) { return PROG[b.id] ? PROG[b.id].season : ""; }
  function tierOf(b) { return PROG[b.id] ? PROG[b.id].tier : window.TIERS[0].id; }
  function inTier(id) { return ORDERED.filter(function (b) { return tierOf(b) === id; }); }

  /* ================= Utilidades de HTML ================= */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function seal(icon) {
    return '<span class="seal" aria-hidden="true"><svg viewBox="0 0 64 64">' + (ICONS[icon] || ICONS.eye) + "</svg></span>";
  }
  function face(b) {
    return '<span class="face"><img src="assets/img/' + b.id + '.webp" alt="" loading="lazy" ' +
      'onerror="this.parentNode.classList.add(\'noimg\');this.remove()">' + seal(b.icon) + "</span>";
  }
  function catLabel(id) {
    var c = window.CATEGORIES.find(function (x) { return x.id === id; });
    return c ? c.label : id;
  }
  function bar(done, total) {
    return '<span class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '">' +
      '<span style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></span></span>';
  }
  function plural(list) { return list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " e " + list[list.length - 1]; }
  function namesOf(ids) { return ids.map(function (id) { return BY_ID[id] ? BY_ID[id].name : id; }); }
  function haystack(b) {
    var f = FIGHTS[b.id], items = Object.keys(Object.assign({}, f.summon, f.fight, f.help, f.bonus && f.bonus[1])).map(itemName);
    return norm([b.name, f.spawn, items.join(" "), b.where, b.when, b.summary, f.tips.join(" "), (f.plan || []).join(" "), b.requirements.join(" "),
      b.steps.join(" "), b.drops.join(" "), catLabel(b.category), peek(b.id).notes].join(" "));
  }

  /* ================= Painel de progresso ================= */
  function renderPanel() {
    var w = world();
    var total = ORDERED.length;
    var dead = ORDERED.filter(function (b) { return peek(b.id).defeated; }).length;
    var worldOpts = Object.keys(store.worlds).map(function (id) {
      return '<option value="' + id + '"' + (id === store.current ? " selected" : "") + ">" + esc(store.worlds[id].name) + "</option>";
    }).join("");
    var seasons = ['<button class="chip' + (!w.season ? " on" : "") + '" data-season="">Nenhuma</button>'].concat(SEASONS.map(function (s) {
      return '<button class="chip season-' + norm(s) + (w.season === s ? " on" : "") + '" data-season="' + s + '">' + s + "</button>";
    })).join("");
    // Coleção: um retrato por boss, agrupado por fase; acende quando derrotado
    var tiers = window.TIERS.map(function (t) {
      var list = inTier(t.id);
      var d = list.filter(function (b) { return peek(b.id).defeated; }).length;
      return '<div class="col-group"><small>' + esc(t.label) + " " + d + "/" + list.length + '</small><div class="col-row">' +
        list.map(function (b) {
          return '<a class="col-face' + (peek(b.id).defeated ? " dead" : "") + '" href="#' + b.id + '" title="' + esc(b.name) + '">' +
            '<img src="assets/img/' + b.id + '.webp" alt="' + esc(b.name) + '" loading="lazy"></a>';
        }).join("") + "</div></div>";
    }).join("");

    panel.innerHTML =
      '<div class="panel-row">' +
        '<label class="world"><span>Mundo</span><select id="world-select">' + worldOpts + "</select></label>" +
        '<div class="world-actions">' +
          '<button class="mini-btn" data-act="new">+ Novo</button>' +
          '<button class="mini-btn" data-act="rename">Renomear</button>' +
          '<button class="mini-btn" data-act="delete"' + (Object.keys(store.worlds).length < 2 ? " disabled" : "") + ">Excluir</button>" +
        "</div>" +
        '<div class="seasons"><span>Estação atual:</span>' + seasons + "</div>" +
      "</div>" +
      (PARTY_DB ? '<div class="panel-row party" id="party-box">' + partyHtml() + "</div>" : "") +
      '<div class="panel-row big-progress">' +
        '<div class="collection"><p class="col-head"><b>' + dead + "</b> de " + total + " bosses derrotados</p>" +
          '<div class="col-groups">' + tiers + "</div></div>" +
      "</div>" +
      '<div class="panel-row data-actions">' +
        '<button class="mini-btn" data-act="export">Exportar progresso</button>' +
        '<button class="mini-btn" data-act="import">Importar</button>' +
        '<button class="mini-btn danger" data-act="reset">Zerar este mundo</button>' +
        '<input type="file" id="import-file" accept="application/json,.json" hidden>' +
      "</div>";
  }

  /* ================= Rifts =================
     world.rifts[item] = "on" | "off": o que a pessoa vai fazer. Sem registro, vale o que já vem marcado em rifts.js */
  function craftOk(id, v) { return !!CRAFT[id] && (v === "on" || v === "off"); }
  function isCraft(id) {
    var v = (world().rifts || {})[id];
    return v ? v === "on" : CRAFT[id].def && !have(id); // o que já está na mochila não precisa ser feito
  }
  function amounts(list) {
    return Object.keys(list).map(function (i) {
      return '<span class="mat" title="' + esc(itemName(i)) + '"><b>' + list[i] + "</b>" + itemImg(i).replace('alt=""', 'alt="' + esc(itemName(i)) + '"') + "</span>";
    }).join("");
  }
  function riftFinds(r) {
    var q = norm(ui.q.trim());
    function hit(words) { return !q || norm(words.join(" ")).indexOf(q) >= 0; }
    return {
      gear: r.gear.filter(function (g) { return hit([itemName(g[0]), GEAR[g[0]].stat].concat(Object.keys(CRAFT[g[0]].cost).map(itemName))); }),
      mobs: r.mobs.filter(function (m) { return hit([m.name, m.where].concat(m.kill, Object.keys(m.drops).map(itemName))); })
    };
  }
  // Quantos matar para o que falta de um componente, do melhor ao pior caso
  function killsText(m, i, left) {
    var lo = Math.ceil(left / m.main[i][1]), hi = Math.ceil(left / m.main[i][0]);
    return (m.verb || "Mate") + " " + (lo === hi ? lo : lo + " a " + hi) + " " + m.unit[hi > 1 ? 1 : 0] + " para " +
      (left > 1 ? "os " + left + " " + itemName(i) + " que faltam" : "o " + itemName(i) + " que falta");
  }
  function mobHtml(m, need) {
    var todo = Object.keys(m.drops).filter(function (i) { return have(i) < (need[i] || 0); });
    return '<article class="pp mob' + (todo.length || m.foe ? "" : " gray") + '" data-mob="' + m.id + '"><img class="pic" src="assets/img/rift/' + m.id + '.webp" alt="" loading="lazy">' +
      "<div><h3>" + esc(m.name) + "</h3>" + (m.hp ? '<p class="life">' + esc(m.hp) + (m.foe ? "" : " de vida") + "</p>" : "") + "<p>" + esc(m.where) + "</p></div>" +
      (m.foe ? "" : '<p class="drop">' + Object.keys(m.drops).map(function (i) {
        return '<span class="mat' + (todo.indexOf(i) >= 0 ? " want" : "") + '">' + itemImg(i) + "<b>" + m.drops[i] + "</b> " + esc(itemName(i)) + "</span>";
      }).join("") + (m.per ? "<small>" + esc(m.per) + "</small>" : "") + "</p>") +
      todo.filter(function (i) { return m.main && m.main[i]; }).map(function (i) { return '<p class="miss">' + esc(killsText(m, i, need[i] - have(i))) + "</p>"; }).join("") +
      // no celular as dicas abrem ao tocar; no computador ficam sempre à vista
      '<button class="mais" data-open-quest="' + m.id + '" aria-expanded="' + (ui.quest === m.id) + '">' + (m.foe ? "Como lidar" : m.verb ? "Como minerar" : "Como matar") + "<i></i></button>" +
      '<div class="tips">' + m.kill.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div></article>";
  }
  function riftsHtml() {
    var r = RIFTS.filter(function (x) { return x.id === ui.rift; })[0] || (have("lunarrift") && !have("shadowrift") ? RIFTS[1] : RIFTS[0]);
    var found = riftFinds(r);
    // a busca vale para as duas rifts: se nada bate nesta, mostra a outra
    if (!found.gear.length && !found.mobs.length) RIFTS.forEach(function (x) {
      var f = riftFinds(x);
      if (f.gear.length || f.mobs.length) { r = x; found = f; }
    });
    var on = have(r.state), need = {}, use = {}, given = {}, rift = {}, rest = {};
    r.gear.forEach(function (g) {
      var cost = CRAFT[g[0]].cost;
      if (isCraft(g[0])) Object.keys(cost).forEach(function (i) {
        need[i] = (need[i] || 0) + cost[i];
        (use[i] = use[i] || []).push(itemName(g[0]));
      });
    });
    r.mobs.forEach(function (m) { Object.assign(given, m.drops); });
    Object.keys(need).forEach(function (i) { (given[i] && i !== "nightmarefuel" ? rift : rest)[i] = need[i]; });

    var bag = Object.keys(need).length ? bagHtml(Object.assign({}, rift, rest), [["Da rift", rift], ["Outros materiais", rest]], {}, {
      title: "Componentes", done: "Você já tem tudo para fazer o que marcou.",
      extra: function (id) {
        return '<p class="how">Para: ' + esc(plural(use[id])) + "</p>";
      }
    }) : '<section class="pp tape bag"><h2>Componentes</h2><p class="miss ok-text">Marque o que vai fazer para somar os componentes.</p></section>';

    return '<div class="hh"><h2>Rifts</h2><p>Marque o que vai fazer e veja quem matar para conseguir os componentes</p></div>' +
      '<div class="tabs duo">' + RIFTS.map(function (x) {
        return '<button class="pp ' + (x === r ? "strip" : "gray") + '" data-rift="' + x.id + '" aria-pressed="' + (x === r) + '"><span class="face"><img src="assets/img/rift/' + x.id + '.webp" alt=""></span><span><b>' +
          x.name + "</b><em>" + x.place + ", " + (have(x.state) ? "ativa" : "ainda não ativa") + "</em></span></button>";
      }).join("") + "</div>" +
      (on ? "" : '<section class="pp wake"><div class="cnt"><b>' + r.name + ' ainda não ativa neste mundo</b><button class="bt" data-of="' + r.state + '" data-full="1">Já ativei</button></div>' + guideHtml(r.state, 0) + "</section>") +
      '<div class="p2 rf"><section class="pp ml"><h2>O que fazer</h2>' + (found.gear.length ? "<ul>" + found.gear.map(function (g) {
        var id = g[0], c = isCraft(id);
        return '<li class="cr' + (c ? " on" : "") + '"><label class="tick"><input type="checkbox" data-craft="' + id + '"' + (c ? " checked" : "") + '><span class="box"></span>' + itemImg(id) +
          "<span>" + esc(itemName(id)) + "<small>" + esc(have(id) ? "Você já tem" : GEAR[id].stat) + "</small></span><em>" + amounts(CRAFT[id].cost) + "</em></label></li>";
      }).join("") + "</ul>" : "<p>Nenhum item com esse nome.</p>") + "</section>" +
      bag +
      '<div class="alvos"><h3 class="sub">Quem matar</h3>' +
        (found.mobs.length ? '<div class="mobs">' + found.mobs.map(function (m) { return mobHtml(m, need); }).join("") + "</div>" : '<p class="none">Nenhum mob com esse nome.</p>') + "</div>" +
      '<section class="pp gray bosses"><h3>Bosses que também dão</h3><ul class="also">' + r.bosses.map(function (b) {
          return '<li><a href="#' + b[0] + '">' + face(BY_ID[b[0]]) + "<span>" + esc(BY_ID[b[0]].name) + "</span></a><em>" + amounts(b[1]) + "</em></li>";
        }).join("") + "</ul></section>" +
      '<section class="pp gray fases"><h3>Fases da rift</h3>' + listHtml(r.phases) + "<p>" + esc(r.time) + "</p>" +
        (on ? '<button class="bt" data-of="' + r.state + '" data-add="-1">Desmarcar rift ativa</button>' : "") + "</section></div>";
  }

  /* ================= Aba Party: quem busca o quê e o que já caiu =================
     Cada jogador manda o próprio registro: { name, seen, char, hunt }. hunt é um boss, "pearl" ou um item das Rifts. */
  var CHARS = ["Wilson", "Willow", "Wolfgang", "Wendy", "WX-78", "Wickerbottom", "Woodie", "Wes", "Maxwell", "Wigfrid", "Webber", "Winona",
    "Warly", "Wortox", "Wormwood", "Wurt", "Walter", "Wanda"].map(function (n) { return { id: n.toLowerCase().replace("-", ""), name: n }; });
  function charOk(id) { return CHARS.some(function (c) { return c.id === id; }); }
  function huntOk(id) { return typeof id === "string" && (id === "pearl" || Object.prototype.hasOwnProperty.call(BY_ID, id) || Object.prototype.hasOwnProperty.call(CRAFT, id)); }
  function huntName(id) { return id === "pearl" ? "Pearl" : BY_ID[id] ? BY_ID[id].name : itemName(id); }
  function myHunt() { var h = world().hunt; return huntOk(h) ? h : ""; }
  function setHunt(id) {
    if (huntOk(id)) world().hunt = id; else delete world().hunt;
    persist(); beat(); renderAll();
  }
  function ago(ms) {
    var m = Math.round(ms / 60000), h = Math.round(m / 60), d = Math.round(h / 24);
    return "visto há " + (m < 60 ? Math.max(1, m) + " min" : h < 24 ? h + (h === 1 ? " hora" : " horas") : d + (d === 1 ? " dia" : " dias"));
  }
  // Quem está na party: eu primeiro, depois quem está online
  function players() {
    var all = (party.remote && party.remote.members) || {}, now = Date.now() + party.skew;
    return [{ me: true, name: me.name || "Você", on: true, char: charOk(me.char) ? me.char : "", hunt: myHunt() }].concat(
      Object.keys(all).filter(function (id) { return id !== me.id && all[id] && typeof all[id] === "object"; }).map(function (id) {
        var m = all[id], seen = typeof m.seen === "number" ? m.seen : 0;
        return { name: String(m.name || "Sem nome").slice(0, 24), on: now - seen < ONLINE_MS, seen: seen ? ago(now - seen) : "offline",
          char: charOk(m.char) ? m.char : "", hunt: huntOk(m.hunt) ? m.hunt : "" };
      }).sort(function (a, b) { return b.on - a.on || a.name.localeCompare(b.name); }));
  }
  function charImg(id, head) {
    return id ? '<img src="assets/img/char/' + id + (head ? "-head" : "") + '.webp" alt="">' : "<i>?</i>";
  }
  // O que falta para o que o jogador busca: { text, need, ok }
  function huntInfo(id) {
    if (id === "pearl") {
      var left = 10 - P.tasks.filter(function (t) { return pearlPeek().done[t.id]; }).length;
      return { need: left > 0 ? pearlNeeds().need : {}, sub: "amizade nível " + Math.min(10, 10 - left) + " de 10",
        ok: left <= 0, text: left > 0 ? (left === 1 ? "Falta 1 missão" : "Faltam " + left + " missões") : "Amizade completa" };
    }
    if (BY_ID[id] && peek(id).defeated) return { need: {}, ok: true, text: "Já derrotado" };
    if (!BY_ID[id] && have(id)) return { need: {}, ok: true, text: "Já feito" };
    var lock = BY_ID[id] ? missingPrereqs(BY_ID[id]) : [];
    var need = BY_ID[id] ? Object.assign({}, FIGHTS[id].summon, FIGHTS[id].fight) : CRAFT[id].cost, miss = missing(need);
    var list = miss.slice(0, 3).map(function (i) { return (isState(i) ? "" : need[i] - have(i) + " ") + itemName(i); });
    if (miss.length > 3) list.push("mais " + (miss.length - 3));
    return { need: need, ok: !miss.length && !lock.length, text: lock.length ? "Antes: " + plural(namesOf(lock))
      : miss.length ? (miss.length === 1 && need[miss[0]] - have(miss[0]) === 1 ? "Falta " : "Faltam ") + plural(list) : "Tudo pronto" };
  }
  function huntPicker() {
    var cur = myHunt();
    function opt(id, label) { return '<option value="' + id + '"' + (id === cur ? " selected" : "") + ">" + esc(label) + "</option>"; }
    return '<select id="hunt" aria-label="O que você está buscando"><option value="">' + (cur ? "Não estou buscando nada" : "Escolha o que buscar") + "</option>" +
      window.TIERS.map(function (t) {
        return '<optgroup label="' + esc(t.label) + '">' + inTier(t.id).filter(function (b) { return b.id === cur || !peek(b.id).defeated; }).map(function (b) {
          return opt(b.id, b.name + (missingPrereqs(b).length ? " (bloqueado)" : ""));
        }).join("") + "</optgroup>";
      }).join("") + '<optgroup label="Pearl">' + opt("pearl", "Missões da Pearl") + "</optgroup>" +
      RIFTS.map(function (r) {
        return '<optgroup label="' + r.name + '">' + r.gear.map(function (g) { return opt(g[0], itemName(g[0])); }).join("") + "</optgroup>";
      }).join("") + "</select>";
  }
  function playerHtml(p, all) {
    var h = p.hunt, info = h && huntInfo(h), ids = info ? Object.keys(info.need) : [], MAX = 10;
    var pals = h ? all.filter(function (o) { return o !== p && o.hunt === h; }).map(function (o) { return o.me ? "você" : o.name; }) : [];
    var link = h === "pearl" ? "#missoes" : BY_ID[h] ? "#" + h : "#rifts";
    var img = h === "pearl" ? "assets/img/quest/hermithome.webp" : "assets/img/" + h + ".webp";
    var photo = '<span class="foto">' + charImg(p.char) + "</span>";
    return '<article class="jog' + (p.on ? "" : " off") + '">' +
      (p.me ? '<button class="troca" data-act="pick-char" aria-expanded="' + !!ui.chars + '" aria-label="Trocar de personagem">' + photo + "<small>" + (p.char ? "Trocar" : "Escolher personagem") + "</small></button>" : photo) +
      '<p class="nome"><b>' + esc(p.name) + "</b><em>" + (p.me ? "você" : p.on ? "online" : p.seen) + "</em></p>" +
      '<section class="pp">' + (h ? '<div class="alvo">' + (h === "pearl" || BY_ID[h] ? '<img src="' + img + '" alt="">' : itemImg(h)) +
        '<div><h3><a href="' + link + '">' + esc(huntName(h)) + "</a></h3><span>" + (info.sub ? esc(info.sub) + (pals.length ? ", " : "") : "") +
        (pals.length ? "junto com " + esc(plural(pals)) : info.sub ? "" : "ninguém mais ainda") + "</span></div></div>" +
        '<p class="miss' + (info.ok ? " ok-text" : "") + '">' + esc(info.text) + "</p>" +
        (ids.length ? '<div class="leva">' + ids.slice(0, MAX).map(function (i) { return slot(i, info.need[i]); }).join("") + (ids.length > MAX ? "<span>+" + (ids.length - MAX) + "</span>" : "") + "</div>" : "")
        : '<p class="vago">' + (p.me ? "O que você está buscando agora?" : "Ainda não escolheu o que buscar") + "</p>") +
      (p.me ? huntPicker() : "") + "</section></article>";
  }
  function wallHtml(all) {
    return '<section class="pp"><div class="parede">' + window.TIERS.map(function (t) {
      var list = inTier(t.id), dead = list.filter(function (b) { return peek(b.id).defeated; }).length;
      return "<h3>" + esc(t.label) + "<small>" + dead + " de " + list.length + '</small></h3><div class="fila">' + list.map(function (b) {
        var on = peek(b.id).defeated, who = on ? [] : all.filter(function (p) { return p.hunt === b.id; });
        var says = b.name + (on ? ", derrotado" : who.length ? ", " + plural(who.map(function (p) { return p.name; })) + (who.length > 1 ? " estão buscando" : " está buscando") : "");
        return '<a class="bs-q' + (on ? " ok" : who.length ? " hunt" : "") + '" href="#' + b.id + '" title="' + esc(says) + '" aria-label="' + esc(says) + '"><img src="assets/img/' + b.id + '.webp" alt="" loading="lazy">' +
          (who.length ? '<span class="cabs">' + who.slice(0, 3).map(function (p) { return '<span class="cab">' + charImg(p.char, true) + "</span>"; }).join("") + "</span>" : "") + "</a>";
      }).join("") + "</div>";
    }).join("") + "</div></section>";
  }
  function partyPage() {
    var w = world(), dead = ORDERED.filter(function (b) { return peek(b.id).defeated; }).length;
    var won = '<h3 class="sub">Já conquistado: ' + dead + " de " + ORDERED.length + "</h3>";
    if (!w.party) return '<div class="hh"><h2>Party</h2><p>Jogue com amigos e veja o que cada um está buscando</p></div>' +
      '<section class="pp entrar"><p>Todos marcam o mesmo progresso e a mesma mochila. Crie uma party com este mundo ou entre na de um amigo.</p>' +
      '<div class="act"><button class="bt" data-act="party-create">Criar party</button><button class="bt" data-act="party-join">Entrar com código</button></div></section>' + won + wallHtml([]);
    var all = players(), on = all.filter(function (p) { return p.on; }).length;
    var warn = party.status !== "online" && party.status !== "off" ? "Party: " + PARTY_STATUS[party.status] : party.plain ? "O banco da party não aceitou seu personagem e sua busca, então só você os vê aqui." : "";
    return '<div class="hh"><h2>Party</h2><p>' + (all.length === 1 ? "Só você por enquanto: mande o convite" : all.length + " jogadores, " + on + " online") + '</p><span class="cod">Código <b>' + esc(w.party) + "</b></span>" +
        '<button class="bt light" data-act="party-copy">Copiar convite</button></div>' +
      (warn ? '<p class="pp strip lock">' + warn + "</p>" : "") +
      '<h3 class="sub">Buscando agora</h3>' +
      (ui.chars ? '<section class="pp chars"><h3>Quem é você no jogo?</h3><div>' + CHARS.map(function (c) {
        return '<button data-char="' + c.id + '" aria-pressed="' + (c.id === me.char) + '">' + charImg(c.id, true) + "<b>" + c.name + "</b></button>";
      }).join("") + "</div></section>" : "") +
      '<div class="jogs">' + all.map(function (p) { return playerHtml(p, all); }).join("") + "</div>" + won + wallHtml(all) +
      '<div class="act fim"><button class="bt light" data-act="party-name">Trocar meu nome</button><button class="bt light" data-act="party-leave">Sair da party</button></div>';
  }

  /* ================= Topo e fitas da moldura ================= */
  function renderTop() {
    var w = world(), tab = ui.view === "boss" ? "home" : ui.view;
    nav.innerHTML = [["home", "./", "Bosses"], ["objetivos", "#objetivos", "Objetivos"], ["missoes", "#missoes", "Pearl"], ["rifts", "#rifts", "Rifts"]].concat(PARTY_DB ? [["party", "#party", "Party"]] : []).map(function (v) {
      return '<a href="' + (v[0] === "home" ? "#" : v[1]) + '"' + (v[0] === tab ? ' aria-current="page"' : "") + ">" + v[2] + "</a>";
    }).join("");
    worldBtn.textContent = [w.name, w.season, w.party && "Party " + w.party].filter(Boolean).join(" · ");
  }

  function ribbon(cls, on, attrs, label) {
    return "<a " + attrs + ' class="rb rb-' + cls + '"' + (on ? ' aria-current="true"' : "") + "><span>" + label + "</span></a>";
  }
  function renderRibbons() {
    var html = "";
    if (ui.view === "boss") {
      var tier = tierOf(BY_ID[ui.bossId]);
      html = window.TIERS.map(function (t) {
        var list = inTier(t.id);
        var next = list.filter(function (b) { return !peek(b.id).defeated; })[0] || list[0];
        return ribbon(t.id, t.id === tier, 'href="#' + (t.id === tier ? ui.bossId : next.id) + '"', esc(t.label));
      }).join("") + ribbon("pearl", false, 'href="#missoes"', "Pearl");
    } else if (ui.view === "home") {
      html = ribbon("todos", !ui.q && !ui.season, 'href="#" data-tab=""', "Todos") + SEASONS.map(function (s) {
        return ribbon(norm(s), !ui.q && ui.season === s, 'href="#" data-tab="' + s + '"', s);
      }).join("");
    }
    ribbons.hidden = !html;
    ribbons.innerHTML = html;
  }

  /* ================= Quadros de item ================= */
  function slot(id, n) {
    var h = Math.min(have(id), n), ok = h >= n;
    return '<span class="s ' + (ok ? "ok" : "no") + '" title="' + esc(itemName(id)) + '">' + itemImg(id) + (n > 1 || !(ok || isState(id)) ? "<u>" + h + "/" + n + "</u>" : "") + "</span>";
  }
  function slotBtn(id, n, sel) {
    var ok = have(id) >= n;
    return '<button class="sn' + (sel === id ? " sel" : "") + '" data-item="' + id + '" aria-pressed="' + (sel === id) +
      '" aria-label="' + esc(itemName(id)) + ", " + (ok ? (isState(id) ? "feito" : "completo") : isState(id) ? "ainda não" : "tem " + have(id) + " de " + n) + '">' + slot(id, n) + "<b>" + esc(itemName(id)) + "</b></button>";
  }
  function group(title, need, sel) {
    var ids = Object.keys(need || {});
    return ids.length ? "<section>" + (title ? "<h3>" + title + "</h3>" : "") + "<div>" + ids.map(function (i) { return slotBtn(i, need[i], sel); }).join("") + "</div></section>" : "";
  }
  // Como conseguir o que falta de um item
  function howHtml(id, left) {
    var g = GEAR[id];
    if (!left) return '<span class="ok-text">Já está na mochila.</span>';
    if (g && g.recipe) {
      var times = Math.ceil(left / (g.makes || 1));
      return "<span>Fazer " + times * (g.makes || 1) + ":</span>" + Object.keys(g.recipe).map(function (r) {
        return '<span class="mat">' + itemImg(r) + times * g.recipe[r] + " " + esc(itemName(r)) + "</span>";
      }).join("") + "<span>em: " + esc(g.at) + "</span>";
    }
    var text = g ? g.from : window.ITEMS[id].desc;
    return text ? "<span>" + esc(text) + "</span>" : "";
  }
  // Linha do item escolhido: contador e como conseguir
  function listHtml(steps) {
    return '<ol class="steps">' + steps.map(function (s, i) { return "<li><b>" + (i + 1) + "</b><span>" + esc(s) + "</span></li>"; }).join("") + "</ol>";
  }
  // Passo a passo do item escolhido; fecha sozinho quando ele já está na mochila
  function guideHtml(id, left) {
    var g = window.GUIDES[id], f = g && g.boss && FIGHTS[g.boss];
    if (!g) return "";
    return '<details class="guia"' + (left ? " open" : "") + "><summary>" + (isState(id) ? "Como ativar" : "Como conseguir") + "</summary>" + listHtml(g.steps) +
      (g.bring ? '<div class="how"><span>Gasta:</span>' + Object.keys(g.bring).map(function (i) {
        return '<span class="mat">' + itemImg(i) + g.bring[i] + " " + esc(itemName(i)) + "</span>";
      }).join("") + "</div>" : "") +
      (f ? '<h4>Como matar: <a href="#' + g.boss + '">' + esc(BY_ID[g.boss].name) + "</a></h4>" + listHtml(f.plan || f.tips) : "") +
      (g.more && location.hash !== g.more[0] ? '<p class="who"><a href="' + g.more[0] + '">' + esc(g.more[1]) + "</a></p>" : "") + "</details>";
  }
  function itemRow(id, all, extra) {
    var n = all[id], h = have(id), left = Math.max(0, n - h);
    if (isState(id)) return '<div class="rc"><div class="cnt"><b>' + esc(itemName(id)) + '</b><button class="bt" data-of="' + id + '" ' +
      (h ? 'data-add="-1">Desmarcar' : 'data-full="1">Já ativei') + "</button></div>" + guideHtml(id, left) + "</div>";
    return '<div class="rc"><div class="cnt"><b>' + esc(itemName(id)) + "</b>" +
      '<button class="bt sq" data-add="-1" data-of="' + id + '" aria-label="Tirar 1 da mochila"' + (h ? "" : " disabled") + ">−</button>" +
      '<output aria-live="polite">' + h + " de " + n + "</output>" +
      '<button class="bt sq" data-add="1" data-of="' + id + '" aria-label="Pôr mais 1 na mochila">+</button>' +
      '<button class="bt" data-full="' + n + '" data-of="' + id + '"' + (left ? "" : " disabled") + ">Tenho tudo</button></div>" +
      '<div class="how">' + howHtml(id, left) + "</div>" + (extra ? extra(id) : "") + guideHtml(id, left) + "</div>";
  }
  // groups: [título, itens] de cada parte do quadro. opt: { title, note, tips, stages, extra(id) }
  function bagHtml(need, groups, help, opt) {
    opt = opt || {};
    var all = Object.assign({}, need, help), miss = missing(need);
    var sel = all[ui.item] ? ui.item : miss[0] || Object.keys(all)[0];
    var text = miss.slice(0, 5).map(function (i) { return (isState(i) ? "" : need[i] - have(i) + " ") + itemName(i); });
    if (miss.length > 5) text.push("mais " + (miss.length - 5));
    return '<section class="pp tape bag"><h2>' + (opt.title || "Leve na mochila") + "</h2>" +
      (miss.length ? '<p class="miss">' + (miss.length === 1 && !isState(miss[0]) && need[miss[0]] - have(miss[0]) === 1 ? "Falta " : "Faltam ") + esc(plural(text)) + "</p>"
        : '<p class="miss ok-text">' + (opt.done || "Tudo na mochila, pode ir.") + "</p>") +
      (opt.tips ? '<div class="tips">' + opt.tips.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" : "") +
      (Object.keys(all).some(function (i) { return window.GUIDES[i]; }) ? '<p class="who">Toque em um item para ver como conseguir</p>' : "") +
      '<div class="gs' + (opt.stages ? " etapas" : "") + '">' + groups.map(function (g) { return group(g[0], g[1], sel); }).join("") + "</div>" + itemRow(sel, all, opt.extra) + (opt.note ? '<p class="who">' + opt.note + "</p>" : "") + "</section>";
  }

  // Quadro do que é preciso para o boss aparecer, separado por etapa quando são muitas
  function summonHtml(b) {
    var f = FIGHTS[b.id], groups = (f.stages || [["", f.summon]]).concat(f.bonus ? [f.bonus] : []);
    if (!Object.keys(f.summon).length) return "";
    return bagHtml(f.summon, groups, f.bonus && f.bonus[1], { title: "Para invocar", stages: groups.length > 1 || groups[0][0] });
  }

  /* ================= Tela inicial ================= */
  function cardHtml(b, hot) {
    var f = FIGHTS[b.id], dead = peek(b.id).defeated, lock = missingPrereqs(b), ids = Object.keys(f.summon), few = ids.length < 4;
    return '<article class="pp card' + (hot ? " hot" : "") + (dead ? " dead" : "") + '">' + face(b) +
      '<h2><a href="#' + b.id + '">' + esc(b.name) + "</a></h2>" + statusHtml(b) +
      '<label class="tick" title="Marcar como derrotado"><input type="checkbox" data-defeat="' + b.id + '"' + (dead ? " checked" : "") +
        ' aria-label="' + esc(b.name) + ' derrotado"><span class="box"></span></label>' +
      '<p class="spawn">' + esc(f.spawn) + (lock.length && !dead ? ' <span class="pre">Antes: ' + esc(plural(namesOf(lock))) + "</span>" : "") + "</p>" +
      '<div class="its">' + ids.map(function (i) { return few ? '<span class="it">' + slot(i, f.summon[i]) + esc(itemName(i)) + "</span>" : slot(i, f.summon[i]); }).join("") + "</div></article>";
  }
  function cards(list, hot) {
    return '<div class="gr">' + list.map(function (b) { return cardHtml(b, hot && hot(b)); }).join("") + "</div>";
  }

  function homeHtml() {
    var q = norm(ui.q.trim()), s = ui.season;
    if (q) {
      var found = ORDERED.filter(function (b) { return haystack(b).indexOf(q) >= 0; });
      return '<div class="hh"><h2>Busca</h2><p>' + (found.length === 1 ? "1 boss" : found.length + " bosses") + " com “" + esc(ui.q.trim()) + "”</p></div>" + cards(found);
    }
    if (s) {
      var seasonal = ORDERED.filter(function (b) { return seasonOf(b) === s; });
      var alive = seasonal.filter(function (b) { return !peek(b.id).defeated && !missingPrereqs(b).length; });
      // derrotado continua no lugar; só os bloqueados ficam para a aba Todos
      var rest = ORDERED.filter(function (b) { return !seasonOf(b) && (peek(b.id).defeated || !missingPrereqs(b).length); });
      return '<div class="hh"><h2>' + s + "</h2>" +
        (alive.length ? "<p>" + esc(plural(namesOf(alive.map(function (b) { return b.id; })))) + (alive.length === 1 ? " só aparece" : " só aparecem") + " nesta estação</p>" : "") +
        (world().season === s ? '<span class="now">Estação atual</span>' : '<button class="bt light" data-season="' + s + '">Estamos nesta estação</button>') + "</div>" +
        cards(seasonal, function (b) { return !peek(b.id).defeated; }) +
        (rest.length ? '<h3 class="sub">Em qualquer estação</h3>' + cards(rest) : "");
    }
    var dead = ORDERED.filter(function (b) { return peek(b.id).defeated; }).length;
    var html = '<div class="hh"><h2>Todos</h2><p>' + dead + " de " + ORDERED.length + ' derrotados</p>' +
      '<select id="cat" aria-label="Categoria">' + window.CATEGORIES.map(function (c) {
        return '<option value="' + c.id + '"' + (c.id === ui.cat ? " selected" : "") + ">" + esc(c.id === "all" ? "Todas as categorias" : c.label) + "</option>";
      }).join("") + "</select></div>";
    var body = window.TIERS.map(function (t) {
      var list = inTier(t.id).filter(function (b) {
        return ui.cat === "all" || b.category === ui.cat;
      });
      return list.length ? '<h3 class="sub">' + esc(t.label) + " <small>" + esc(t.desc) + "</small></h3>" + cards(list) : "";
    }).join("");
    return html + (body || '<p class="none">Nenhum boss nesta categoria.</p>');
  }

  /* ================= Ficha do boss ================= */
  function checkRow(b, key, text) {
    var on = !!peek(b.id).checks[key];
    return '<li><label class="ck"><input type="checkbox" data-check="' + key + '"' + (on ? " checked" : "") + '><span class="box"></span><span>' + esc(text) + "</span></label></li>";
  }

  function lockHtml(b) {
    var lock = missingPrereqs(b);
    return lock.length ? '<p class="pp strip lock">Derrote antes: ' + lock.map(function (id) { return '<a href="#' + id + '">' + esc(BY_ID[id].name) + "</a>"; }).join(", ") + "</p>" : "";
  }
  function stepsHtml(b) {
    return '<section class="pp strip ps"><h3>Como invocar</h3><ol class="steps">' + b.steps.map(function (s, i) {
      var on = !!peek(b.id).checks["s" + i];
      return '<li><label><input type="checkbox" class="visually-hidden" data-check="s' + i + '"' + (on ? " checked" : "") + "><b>" + (i + 1) + "</b><span>" + esc(s) + "</span></label></li>";
    }).join("") + "</ol></section>";
  }
  function reqsHtml(b) {
    return '<h3>Antes de ir</h3><ul class="cks">' + b.requirements.map(function (r, i) { return checkRow(b, "r" + i, r); }).join("") + "</ul>";
  }

  function bossHtml(b) {
    var f = FIGHTS[b.id], p = peek(b.id), pre = PROG[b.id].prereqs;
    var goal = goalsOf().indexOf(b.id) >= 0, full = !goal && goalsOf().length >= MAX_GOALS;
    var hp = (b.hp.match(/^[\d.]+(?: \/ [\d.]+)*(?: cada| a [\d.]+| \+ [\d.]+ \+ [\d.]+)?/) || [b.hp])[0];
    var tier = window.TIERS.find(function (t) { return t.id === tierOf(b); });

    return '<div class="bd"><div class="sheet">' +
      '<div class="t"><div class="photo">' + face(b) + '</div><div class="pp gray inf">' +
        "<h2>" + esc(b.name) + '</h2><p class="hp" title="Vida: ' + esc(b.hp) + '"><img src="assets/img/ui/vida.webp" alt="Vida" width="62" height="62"><span>' + esc(hp || b.hp) + "</span></p>" +
        '<p class="spawn">' + esc(f.spawn) + "</p>" +
        '<div class="act"><button class="bt" data-defeat="' + b.id + '" aria-pressed="' + p.defeated + '">' + (p.defeated ? "Derrotado" : "Derrotei") + "</button>" +
          (p.defeated ? '<span class="kills"><button class="bt sq" data-kill="-1" aria-label="Tirar uma vitória">−</button><output>' + p.kills + (p.kills === 1 ? " vitória" : " vitórias") +
            '</output><button class="bt sq" data-kill="1" aria-label="Somar uma vitória">+</button></span>' : "") +
          '<button class="bt" data-goal="' + b.id + '"' + (full ? ' disabled title="Você já tem ' + MAX_GOALS + ' objetivos"' : "") + ">" +
            (goal ? "Tirar dos objetivos" : "Pôr nos objetivos") + "</button>" +
          (world().party && !p.defeated ? '<button class="bt" data-hunt="' + b.id + '" aria-pressed="' + (myHunt() === b.id) + '">' + (myHunt() === b.id ? "Estou buscando" : "Buscar com a party") + "</button>" : "") + "</div>" +
        "<small>" + esc(b.where) + " · " + esc(b.when) + "</small></div></div>" +

      lockHtml(b) +

      summonHtml(b) + stepsHtml(b) +

      '<section class="pp gray req">' + reqsHtml(b) + (b.tip ? '<p class="tip">' + esc(b.tip) + "</p>" : "") + "</section>" +

      bagHtml(f.fight, [["Levar", f.fight], ["Ajuda", f.help]], f.help, { title: "Para lutar", tips: f.plan ? null : f.tips, note: "Quantidades sugeridas para 1 jogador" }) +
      (f.plan ? '<section class="pp strip ps plan"><h3>Como matar</h3>' + listHtml(f.plan) + "</section>" : "") +

      '<div class="two"><section class="pp gray"><h3>Recompensas</h3><ul class="drops">' + b.drops.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
        '<dl><dt>Reaparece</dt><dd>' + esc(b.respawn) + "</dd>" +
        (pre.length ? "<dt>Depois de</dt><dd>" + pre.map(function (id) { return '<a href="#' + id + '">' + esc(BY_ID[id].name) + "</a>"; }).join(", ") + "</dd>" : "") + "</dl></section>" +

      '<section class="pp notes"><h3><label for="notes">Anotações</label></h3><textarea id="notes" data-notes="' + b.id + '" rows="2" placeholder="Ex.: Loot Stash ao norte do pântano">' + esc(p.notes || "") + "</textarea>" +
        '<button class="bt" data-act="clear-boss">Desmarcar passos</button></section></div></div>' +

      '<nav class="li" aria-label="' + esc(tier.label) + '"><h2>' + esc(tier.label) + "</h2>" + inTier(tier.id).map(function (x) {
        return '<a href="#' + x.id + '"' + (x === b ? ' aria-current="page"' : "") + ">" + '<span class="s">' + face(x) + "</span><span>" + esc(x.name) + "</span>" + statusHtml(x) + "</a>";
      }).join("") + "</nav></div>";
  }

  /* ================= Objetivos: invocação e inventário de até 3 bosses ================= */
  function currentGoal() {
    var g = goalsOf();
    if (g.indexOf(ui.goal) >= 0) return ui.goal;
    return g.filter(function (id) { return !peek(id).defeated; })[0] || g[0] || null;
  }
  function goalStatus(id) {
    if (peek(id).defeated) return '<em class="st-derrotado">Derrotado</em>';
    var n = missing(FIGHTS[id].summon).length + missing(planned(id)).length;
    return n ? '<em class="st-faltam">' + lacks(n) + "</em>" : Object.keys(invOf(id)).length ? '<em class="st-pronto">Pronto</em>' : '<em>Sem itens</em>';
  }

  function invSlot(boss, key, left) {
    var it = readSlot(invOf(boss)[key]), cls = "s no", inner = "", label = "vazio";
    if (it) {
      // o que você já tem vai enchendo os espaços na ordem
      var h = Math.min(it.n, left[it.id] === undefined ? have(it.id) : left[it.id]);
      left[it.id] = (left[it.id] === undefined ? have(it.id) : left[it.id]) - h;
      cls = "s " + (h >= it.n ? "ok" : "no");
      inner = itemImg(it.id) + (it.n > 1 || h < it.n ? "<u>" + (h < it.n ? h + "/" : "") + it.n + "</u>" : "");
      label = itemName(it.id) + ", levar " + it.n + ", tem " + h;
    }
    var name = isEquip(key) ? EQUIP.filter(function (e) { return e[0] === key; })[0][1] : "Espaço " + (+key.slice(1) + 1);
    return '<button class="' + cls + (ui.slot === key ? " sel" : "") + '" data-slot="' + key + '" aria-pressed="' + (ui.slot === key) +
      '" aria-label="' + esc(name + ": " + label) + '">' + inner + "</button>";
  }
  // Ilha de escolha: as categorias ficam junto do espaço e as opções abrem em cima delas
  function pickerHtml(boss) {
    var has = planned(boss), only = isEquip(ui.slot), open = only ? ui.slot : ui.group;
    var cat = window.SLOTS.filter(function (c) { return c.id === open; })[0];
    return (cat ? '<section class="pp strip opts" aria-label="' + cat.label + '"><h3>' + cat.label + "</h3><div>" + cat.items.map(function (id) {
      return '<button class="sn" data-put="' + id + '"><span class="s">' + itemImg(id) + (has[id] ? '<span class="box on"></span>' : "") + "</span><b>" +
        esc(itemName(id)) + "</b>" + (GEAR[id] && GEAR[id].stat ? "<small>" + esc(GEAR[id].stat) + "</small>" : "") + "</button>";
    }).join("") + "</div></section>" : "") +
      (only ? "" : '<div class="pp strip cats">' + window.SLOTS.map(function (c) {
        return '<button data-group="' + c.id + '" aria-expanded="' + (c.id === open) + '" aria-label="' + c.label + '"><span class="s">' + c.icon.map(itemImg).join("") + "</span><b>" + c.label.replace(" slot", "") + "</b></button>";
      }).join("") + "</div>");
  }
  function slotDetail(boss, it) {
    var need = planned(boss)[it.id], h = have(it.id), g = GEAR[it.id];
    return '<section class="pp strip det"><h2>' + esc(itemName(it.id)) + "</h2>" + (g && g.stat ? '<p class="stat">' + esc(g.stat) + "</p>" : "") +
      '<div class="cnt">' + (isEquip(ui.slot) ? "" : '<span class="stp"><span>Levar</span><button class="bt sq" data-plan="-1" aria-label="Levar 1 a menos"' + (it.n > 1 ? "" : " disabled") + ">−</button><output>" + it.n +
        '</output><button class="bt sq" data-plan="1" aria-label="Levar mais 1">+</button></span>') +
        '<span class="stp"><span>Já tenho</span><button class="bt sq" data-own="-1" aria-label="Tenho 1 a menos"' + (h ? "" : " disabled") + ">−</button><output>" + h + (need > it.n ? " de " + need : "") +
        '</output><button class="bt sq" data-own="1" aria-label="Tenho mais 1">+</button></span></div>' +
      '<div class="how">' + howHtml(it.id, Math.max(0, need - h)) + "</div>" +
      '<div class="cnt"><button class="bt" data-act="inv-swap">Trocar</button><button class="bt" data-act="inv-drop">Tirar</button></div></section>';
  }
  // Põe a ilha logo acima do espaço clicado, sem sair do livro. show: rola a tela se o topo ficou escondido
  function placeIsland(show) {
    var isl = viewEl.querySelector(".isl");
    if (!isl) return;
    var el = viewEl.querySelector('[data-slot="' + ui.slot + '"]');
    var box = isl.parentNode.getBoundingClientRect(), r = (el.closest(".eq") || el).getBoundingClientRect();
    var mid = r.left + r.width / 2 - box.left;
    isl.style.bottom = box.bottom - r.top + 18 + "px";
    isl.style.left = Math.max(0, Math.min(mid - isl.offsetWidth / 2, box.width - isl.offsetWidth)) + "px";
    isl.lastChild.style.left = mid - isl.offsetLeft - 12 + "px";
    var top = isl.getBoundingClientRect().top;
    if (show && top < 8) window.scrollBy(0, top - 8);
  }
  function closeIsland() {
    var key = ui.slot;
    ui.slot = ui.group = null;
    ui.swap = false;
    renderView();
    var el = viewEl.querySelector('[data-slot="' + key + '"]');
    if (el) el.focus({ preventScroll: true });
  }
  function invHtml(b) {
    var inv = invOf(b.id), used = Object.keys(inv).length, left = {}, it = ui.slot && readSlot(inv[ui.slot]);
    var equip = EQUIP.map(function (e) { return '<div class="eq"><small>' + e[1] + "</small>" + invSlot(b.id, e[0], left) + "</div>"; }).join("");
    var row = ALL_SLOTS.slice(EQUIP.length).map(function (k) { return invSlot(b.id, k, left); }).join("");
    var island = ui.slot ? '<div class="isl">' + (it && !ui.swap ? slotDetail(b.id, it) : pickerHtml(b.id)) + "<i></i></div>" : "";
    return '<section class="inv"><div class="hh"><h2>Inventário</h2><p>' + (used ? "" : "Toque em um espaço para escolher o item") + "</p>" +
      (used ? '<button class="bt light" data-act="inv-clear">Esvaziar</button>' : '<button class="bt light" data-act="inv-suggest">Usar a sugestão do guia</button>') +
      '</div><div class="invbar"><div class="slots">' + row + '</div><div class="eqs">' + equip + "</div></div>" + island + "</section>";
  }
  function invAction(d) {
    var boss = currentGoal(), it = ui.slot && readSlot(invOf(boss)[ui.slot]);
    if (d.put) {
      // já entra com a quantidade sugerida para esse boss, se houver
      var hint = Object.assign({}, FIGHTS[boss].help, FIGHTS[boss].fight)[d.put] || 1;
      var other = (planned(boss)[d.put] || 0) - (it && it.id === d.put ? it.n : 0);
      setSlot(boss, ui.slot, d.put, Math.max(1, hint - other));
      save(); renderAll();
      return closeIsland();
    }
    else if (d.plan) setSlot(boss, ui.slot, it.id, Math.max(1, it.n + parseInt(d.plan, 10)));
    else if (d.own) return setHave(it.id, have(it.id) + parseInt(d.own, 10));
    else if (d.act === "inv-swap") {
      ui.swap = true;
      ui.group = window.SLOTS.filter(function (c) { return c.items.indexOf(it.id) >= 0; })[0].id;
      renderView(); placeIsland(true);
      return;
    }
    else if (d.act === "inv-drop") { setSlot(boss, ui.slot); save(); renderAll(); return closeIsland(); }
    else if (d.act === "inv-suggest") { suggest(boss); ui.slot = null; }
    else if (d.act === "inv-clear") {
      if (!confirm("Esvaziar o inventário de " + BY_ID[boss].name + "?")) return;
      delete world().inv[boss];
      ui.slot = null;
    }
    save(); renderAll();
  }

  function goalsHtml() {
    var goals = goalsOf(), id = currentGoal(), b = id && BY_ID[id], sum = b && summonHtml(b);
    var picker = goals.length >= MAX_GOALS ? "" : '<select id="goal-pick" aria-label="Adicionar objetivo"><option value="">Escolher um boss</option>' +
      window.TIERS.map(function (t) {
        return '<optgroup label="' + esc(t.label) + '">' + inTier(t.id).filter(function (b) { return goals.indexOf(b.id) < 0 && !peek(b.id).defeated; }).map(function (b) {
          return '<option value="' + b.id + '">' + esc(b.name) + (missingPrereqs(b).length ? " (bloqueado)" : "") + "</option>";
        }).join("") + "</optgroup>";
      }).join("") + "</select>";
    var html = '<div class="hh"><h2>Objetivos</h2><p>' + (b ? goals.length + " de " + MAX_GOALS : "Escolha até " + MAX_GOALS + " bosses para planejar a luta") + "</p>" + picker + "</div>";
    if (!b) return html;
    return '<div class="gls">' + html + '<div class="tabs">' + goals.map(function (g) {
      return '<button class="pp ' + (g === id ? "strip" : "gray") + '" data-show-goal="' + g + '" aria-pressed="' + (g === id) + '">' + face(BY_ID[g]) + "<span><b>" + esc(BY_ID[g].name) + "</b>" + goalStatus(g) + "</span></button>";
    }).join("") + "</div>" +
      '<div class="act"><a class="bt light" href="#' + id + '">Ver ficha completa</a><button class="bt light" data-defeat="' + id + '">' + (peek(id).defeated ? "Desmarcar derrotado" : "Derrotei") + "</button>" +
        '<button class="bt light" data-goal="' + id + '">Tirar dos objetivos</button></div>' +
      lockHtml(b) +
      '<div class="two' + (sum ? "" : " one") + '">' + sum +
        '<section class="pp gray">' + reqsHtml(b) + "<dl><dt>Onde</dt><dd>" + esc(b.where) + "</dd><dt>Quando</dt><dd>" + esc(b.when) + "</dd></dl></section></div>" +
      stepsHtml(b) + invHtml(b) + "</div>";
  }

  /* ================= Render geral ================= */
  var shown = ""; // a aba Party como está na tela
  function renderView() {
    // guarda o foco do teclado, porque a tela é redesenhada a cada clique
    var el = document.activeElement, sel = null, bag = -1;
    if (el && viewEl.contains(el)) {
      bag = Array.prototype.indexOf.call(viewEl.querySelectorAll(".bag"), el.closest(".bag"));
      ["item", "add", "full", "defeat", "goal", "kill", "check", "season", "showGoal", "slot", "group", "put", "plan", "own", "pick", "quest", "openQuest", "alt", "rift", "craft", "char", "act"].some(function (k) {
        if (el.dataset[k] === undefined) return false;
        sel = k === "full" ? "[data-full]" : "[data-" + k.replace(/[A-Z]/g, "-$&").toLowerCase() + '="' + el.dataset[k] + '"]';
        return true;
      });
    }
    var opts = viewEl.querySelector(".opts"), scrolled = opts && [opts.getAttribute("aria-label"), opts.lastChild.scrollTop];
    var more = !!viewEl.querySelector(".q-extra[open]");
    viewEl.innerHTML = ui.view === "boss" ? bossHtml(BY_ID[ui.bossId]) : ui.view === "objetivos" ? goalsHtml() : ui.view === "missoes" ? pearlHtml() : ui.view === "rifts" ? riftsHtml() : ui.view === "party" ? (shown = partyPage()) : homeHtml();
    if (more && viewEl.querySelector(".q-extra")) viewEl.querySelector(".q-extra").open = true;
    placeIsland();
    opts = viewEl.querySelector(".opts");
    if (scrolled && opts && opts.getAttribute("aria-label") === scrolled[0]) opts.lastChild.scrollTop = scrolled[1];
    var back = sel && (viewEl.querySelectorAll(".bag")[bag] || viewEl).querySelector(sel);
    if (back) back.focus({ preventScroll: true });
  }
  function renderAll() {
    connectParty();
    renderPanel();
    renderTop();
    renderRibbons();
    renderView();
  }

  /* ================= Missões da Pearl ================= */
  function qIcon(icon, alt) {
    return '<img src="assets/img/quest/' + icon + '.webp" alt="' + esc(alt || "") + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">';
  }
  function isMust(t) { return P.groups.some(function (g) { return g.id === t.group && g.must; }); }
  function isPicked(t) { var d = pearlPeek(); return isMust(t) || !!d.pick[t.id] || !!d.done[t.id]; }
  function questMatches(t) {
    if (!ui.q) return true;
    var names = [].concat.apply([], t.needs).concat(t.tools || []).map(function (o) { return o.name; });
    return norm([t.title, t.how, t.tip || "", t.repeat || ""].concat(names).join(" ")).indexOf(norm(ui.q)) >= 0;
  }
  // Dentro de um grupo basta um item: vale o que você escolheu, senão o que já tem, senão o primeiro
  function chosen(t, i) {
    var row = t.needs[i], alt = pearlPeek().alt[t.id + i];
    return row.filter(function (o) { return questItem(o.icon) === alt; })[0] ||
      row.filter(function (o) { return have(questItem(o.icon)) >= (o.qty || 1); })[0] || row[0];
  }
  // Itens das missões escolhidas que ainda não foram feitas
  function pearlNeeds() {
    var out = { need: {}, help: {}, use: {} }, done = pearlPeek().done;
    P.tasks.forEach(function (t) {
      if (done[t.id] || !isPicked(t)) return;
      if (t.carry !== false) t.needs.forEach(function (row, i) {
        var o = chosen(t, i), id = questItem(o.icon);
        out.need[id] = (out.need[id] || 0) + (o.qty || 1);
        (out.use[id] = out.use[id] || []).push({ task: t, row: i });
      });
      (t.tools || []).forEach(function (o) {
        var id = questItem(o.icon);
        out.help[id] = o.qty || 1;
        (out.use[id] = out.use[id] || []).push({ task: t });
      });
    });
    Object.keys(out.need).forEach(function (id) { delete out.help[id]; });
    return out;
  }
  function toggleQuest(id) {
    var p = pearl();
    if (p.done[id]) {
      delete p.done[id];
      // desfazer uma reforma desfaz as seguintes
      P.tasks.forEach(function (t) { if (t.after && !p.done[t.after]) delete p.done[t.id]; });
    } else p.done[id] = p.pick[id] = true;
    save(); renderAll();
  }

  function questDetail(t) {
    var done = !!pearlPeek().done[t.id], locked = !done && t.after && !pearlPeek().done[t.after];
    function chip(o) {
      return '<span class="q-opt">' + qIcon(o.icon) + "<span>" + esc(o.name) + (o.qty > 1 ? " <b>×" + o.qty + "</b>" : "") + "</span></span>";
    }
    // "+" liga o que é necessário junto; "ou" separa opções
    var needs = t.needs.map(function (row) {
      return '<div class="q-row">' + row.map(chip).join('<span class="q-or">ou</span>') + "</div>";
    }).join('<span class="q-plus" aria-label="e">+</span>');
    return '<div class="md"><div class="q-opts">' + needs + "</div><p>" + esc(t.how) + "</p>" +
      (t.tools ? '<div class="q-opts"><b>Ajuda:</b>' + t.tools.map(chip).join("") + "</div>" : "") +
      (t.tip ? "<p><b>Dica:</b> " + esc(t.tip) + "</p>" : "") +
      (t.once ? "" : "<p><b>Repetir:</b> " + esc(t.repeat || "Quantas vezes quiser.") + " Rende um Bundle of Thanks.</p>") +
      (locked ? '<p class="miss">Faça antes: ' + esc(QUEST_BY_ID[t.after].title) + "</p>" : "") +
      '<button class="bt" data-quest="' + t.id + '" aria-pressed="' + done + '"' + (locked ? " disabled" : "") + ">" + (done ? "Feita" : "Já fiz") + "</button></div>";
  }
  function questRow(t) {
    var done = !!pearlPeek().done[t.id], on = isPicked(t), open = ui.quest === t.id;
    var tag = done ? "Feita" : t.season || "";
    return '<li class="mr' + (on ? " on" : "") + (done ? " ft" : "") + '"><label class="tick"><input type="checkbox" data-pick="' + t.id + '"' + (on ? " checked" : "") + (done || isMust(t) ? " disabled" : "") +
        ' aria-label="Fazer: ' + esc(t.title) + '"><span class="box"></span></label>' +
      '<button data-open-quest="' + t.id + '" aria-expanded="' + open + '">' + qIcon(t.icon) + "<span>" + esc(t.title) + "</span>" + (tag ? "<em>" + tag + "</em>" : "") + "<i></i></button>" +
      (open ? questDetail(t) : "") + "</li>";
  }

  function pearlHtml() {
    var d = pearlPeek().done, count = P.tasks.filter(function (t) { return d[t.id]; }).length;
    var house = d.casa1 && d.casa2 && d.casa3, level = Math.min(10, count);
    var picked = P.tasks.filter(isPicked).length, more = 10 - picked, items = pearlNeeds();
    var next = level < 10 ? "Nível " + (level + 1) + ": " + esc(P.levels[level].text)
      : house ? "Pearl's Pearl recebida. O <a href=\"#crabking\">Crab King</a> já pode ser enfrentado."
      : "Falta terminar as reformas da Hermit Home para receber a Pearl's Pearl.";

    var list = P.groups.map(function (g) {
      var rows = P.tasks.filter(function (t) { return t.group === g.id && questMatches(t); });
      return rows.length ? "<h3>" + esc(g.label) + (g.must ? " <small>obrigatórias</small>" : "") + "</h3><ul>" + rows.map(questRow).join("") + "</ul>" : "";
    }).join("");

    var bag = Object.keys(items.need).length ? bagHtml(items.need, [["", items.need], ["Ajuda", items.help]], items.help, {
      title: "Leve para a ilha",
      extra: function (id) {
        var uses = items.use[id], alts = [];
        uses.forEach(function (u) {
          if (u.row === undefined) return;
          u.task.needs[u.row].forEach(function (o) {
            var other = questItem(o.icon);
            if (other !== id) alts.push('<button class="mat" data-alt="' + u.task.id + u.row + ":" + other + '">' + qIcon(o.icon) + esc(o.name) + "</button>");
          });
        });
        return '<p class="how">Para: ' + esc(plural(uses.map(function (u) { return u.task.title; }))) + "</p>" +
          (alts.length ? '<div class="how"><span>Também serve:</span>' + alts.join("") + "</div>" : "");
      }
    }) : '<section class="pp tape bag"><h2>Leve para a ilha</h2><p class="miss ok-text">Nada para levar.</p></section>';

    var dec = P.decoration;
    var decHtml = '<details class="pp q-extra"><summary>Depois do Lunar Rift: Decoração do território da Pearl</summary>' +
      "<p>" + esc(dec.intro) + "</p>" +
      '<h3>O que cada pontuação libera</h3><ul class="q-list">' + dec.rewards.map(function (r) {
        return "<li>" + qIcon(r.icon) + '<b class="pts">' + r.pts + "</b><span>" + esc(r.text) + "</span></li>";
      }).join("") + "</ul>" +
      '<h3>Principais fontes de pontos</h3><ul class="q-list">' + dec.sources.map(function (r) {
        return "<li>" + qIcon(r.icon) + '<span>' + esc(r.text) + '</span><b class="pts">+' + esc(r.pts) + "</b></li>";
      }).join("") + "</ul>" +
      "<p><b>Atenção:</b> " + esc(dec.penalties) + "</p></details>";

    return '<div class="hh"><h2>' + (level >= 8 ? "Pearl" : "Crabby Hermit") + "</h2><p>" +
        (more > 0 ? "Escolha mais " + more + (more === 1 ? " missão" : " missões") + " para chegar ao nível 10" : picked + " missões escolhidas, dá para chegar ao nível 10") + "</p></div>" +
      '<div class="p2"><section class="pp ml"><h2>Missões</h2>' + (list || "<p>Nenhuma missão com esse nome.</p>") +
        '<p class="where">' + esc(P.where) + "</p></section><div>" + bag +
      '<section class="pp gray trl"><h3>Amizade: nível ' + level + " de 10</h3><ol>" + P.levels.map(function (l) {
        return '<li class="' + (level >= l.lv ? "got" : level + 1 === l.lv ? "nx" : "") + '" title="' + esc(l.text) + '"><span class="s ' + (level >= l.lv ? "ok" : "no") + '">' + qIcon(l.icon, l.text) + "</span><b>" + l.lv + "</b></li>";
      }).join("") + "</ol><p>" + next + "</p></section></div></div>" + decHtml;
  }

  /* ================= Ações ================= */
  function toggleDefeat(id) {
    var p = bp(id);
    p.defeated = !p.defeated;
    if (p.defeated && !p.kills) p.kills = 1;
    save(); renderAll();
  }

  function download(name, data) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "mundo"; }

  function panelAction(act, btn) {
    var w = world();
    if (act.indexOf("party-") === 0) return partyAction(act, btn);
    if (act === "new") {
      var name = prompt("Nome do novo mundo:", "Mundo " + (Object.keys(store.worlds).length + 1));
      if (!name) return;
      var id = "w" + Date.now();
      store.worlds[id] = newWorld(name.trim().slice(0, 40));
      store.current = id;
    } else if (act === "rename") {
      var nn = prompt("Novo nome para o mundo:", w.name);
      if (!nn) return;
      w.name = nn.trim().slice(0, 40);
    } else if (act === "delete") {
      if (Object.keys(store.worlds).length < 2) return;
      if (!confirm('Excluir o mundo "' + w.name + '" e todo o progresso dele?' + (w.party ? " Você sai da party, mas ela continua para os outros." : ""))) return;
      if (w.party) leaveMember(w.party);
      delete store.worlds[store.current];
      store.current = Object.keys(store.worlds)[0];
    } else if (act === "reset") {
      if (!confirm('Zerar todo o progresso do mundo "' + w.name + '"?' + (w.party ? " Isso zera para todos da party." : ""))) return;
      w.bosses = {};
      w.pearl = { done: {}, pick: {}, alt: {} };
      w.rifts = {};
      w.goals = [];
      w.bag = {};
      w.inv = {};
      delete w.hunt;
      beat();
    } else if (act === "export") {
      download("dst-progresso-" + slug(w.name) + ".json", { app: "dst-boss-checklist", version: 1, world: w });
      return;
    } else if (act === "import") {
      $("import-file").click();
      return;
    }
    save(); renderAll();
  }

  function importFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        var w = data.world || data;
        if (!w || typeof w.bosses !== "object") throw new Error("formato");
        var clean = newWorld(String(w.name || "Mundo importado").slice(0, 40));
        clean.season = SEASONS.indexOf(w.season) >= 0 ? w.season : "";
        Object.keys(w.bosses).forEach(function (id) {
          if (!BY_ID[id]) return;
          var s = w.bosses[id] || {};
          var checks = {};
          Object.keys(s.checks || {}).forEach(function (k) { if (s.checks[k] === true) checks[k] = true; });
          clean.bosses[id] = { defeated: !!s.defeated, kills: Math.max(0, parseInt(s.kills, 10) || 0), checks: checks, notes: String(s.notes || "").slice(0, 2000) };
        });
        if (w.pearl && typeof w.pearl === "object") {
          var pd = {}, pt = {}, pk = {}, pa = {};
          Object.keys(w.pearl.done || {}).forEach(function (k) { if (QUEST_BY_ID[k] && w.pearl.done[k] === true) pd[k] = true; });
          Object.keys(w.pearl.trip || {}).forEach(function (k) { if (/^\d+$/.test(k) && w.pearl.trip[k] === true) pt[k] = true; });
          Object.keys(w.pearl.pick || {}).forEach(function (k) { if (QUEST_BY_ID[k] && w.pearl.pick[k] === true) pk[k] = true; });
          Object.keys(w.pearl.alt || {}).forEach(function (k) { if (KEY_OK.test(k) && known(w.pearl.alt[k])) pa[k] = w.pearl.alt[k]; });
          clean.pearl = { done: pd, pick: pk, alt: pa, trip: pt };
        }
        Object.keys(w.bag || {}).forEach(function (k) {
          var n = parseInt(w.bag[k], 10);
          if (known(k) && n > 0) clean.bag[k] = Math.min(n, MAX_ITEM);
        });
        Object.keys(w.rifts || {}).forEach(function (k) { if (craftOk(k, w.rifts[k])) (clean.rifts || (clean.rifts = {}))[k] = w.rifts[k]; });
        Object.keys(w.inv || {}).forEach(function (b) {
          Object.keys(w.inv[b] || {}).forEach(function (k) {
            if (slotOk(b, k, w.inv[b][k])) (clean.inv[b] || (clean.inv[b] = {}))[k] = w.inv[b][k];
          });
        });
        migrateItems(clean);
        if (Array.isArray(w.goals)) {
          clean.goals = w.goals.filter(function (g, i) { return BY_ID[g] && w.goals.indexOf(g) === i; }).slice(0, MAX_GOALS);
        }
        var id = "w" + Date.now();
        store.worlds[id] = clean;
        store.current = id;
        save(); renderAll();
      } catch (e) {
        alert("Não consegui ler esse arquivo. Use um arquivo exportado por este site.");
      }
    };
    reader.readAsText(file);
  }

  /* ================= Endereços: #klaus, #objetivos, #missoes, #rifts, #party ================= */
  function readHash() {
    var h = decodeURIComponent(location.hash.slice(1)), was = ui.view + ui.bossId;
    ui.view = BY_ID[h] ? "boss" : h === "objetivos" || h === "missoes" || h === "rifts" || (h === "party" && PARTY_DB) ? h : "home";
    ui.bossId = BY_ID[h] ? h : null;
    if (was !== ui.view + ui.bossId) {
      ui.item = ui.slot = ui.quest = null; ui.chars = false;
      if (ui.view !== "home") { ui.q = search.value = ""; }
    }
    document.title = (ui.bossId ? BY_ID[h].name + " – " : "") + "Don't Starve Together: Bosses";
  }
  window.addEventListener("hashchange", function () {
    readHash();
    if (worldDlg.open) worldDlg.close();
    renderAll();
    window.scrollTo(0, 0);
  });

  /* ================= Eventos ================= */
  panel.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-act]"))) return panelAction(t.dataset.act, t);
    if ((t = e.target.closest("[data-season]"))) { world().season = t.dataset.season; save(); renderAll(); return; }
    if (e.target.closest("a")) worldDlg.close();
  });
  panel.addEventListener("change", function (e) {
    if (e.target.id === "world-select") { store.current = e.target.value; ui.season = ""; save(); renderAll(); }
    if (e.target.id === "import-file" && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ""; }
  });
  worldBtn.addEventListener("click", function () { worldDlg.showModal(); });
  $("world-close").addEventListener("click", function () { worldDlg.close(); });
  worldDlg.addEventListener("click", function (e) { if (e.target === worldDlg) worldDlg.close(); });

  nav.addEventListener("click", function (e) {
    if (!e.target.closest('[href="#"]')) return;
    ui.season = "";
    ui.q = search.value = "";
    if (ui.view === "home") { e.preventDefault(); renderAll(); }
  });
  ribbons.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab]");
    if (!t) return;
    ui.season = t.dataset.tab;
    ui.q = search.value = "";
    if (ui.view === "home") { e.preventDefault(); renderAll(); }
  });
  search.addEventListener("input", function () {
    ui.q = search.value;
    if (ui.view === "missoes" || ui.view === "rifts") { renderView(); return; }
    if (ui.view !== "home") { history.pushState(null, "", location.pathname + location.search); readHash(); }
    renderTop(); renderRibbons(); renderView();
  });

  viewEl.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    var d = t.dataset;
    if (d.item) { ui.item = d.item; renderView(); }
    else if (d.add) { ui.item = d.of; setHave(d.of, have(d.of) + parseInt(d.add, 10)); }
    else if (d.full) {
      // completa o item e já mostra o próximo que falta
      var id = d.of;
      ui.item = null;
      setHave(id, Math.max(have(id), parseInt(d.full, 10)));
    }
    else if (d.defeat) toggleDefeat(d.defeat);
    else if (d.goal) toggleGoal(d.goal);
    else if (d.kill) {
      var p = bp(ui.bossId);
      p.kills = Math.max(1, (p.kills || 0) + parseInt(d.kill, 10));
      save(); renderAll();
    }
    else if (d.season) { world().season = d.season; save(); renderAll(); }
    else if (d.showGoal) { ui.goal = d.showGoal; ui.item = ui.slot = null; renderView(); }
    else if (d.slot) {
      ui.swap = false; ui.group = null;
      ui.slot = ui.slot === d.slot ? null : d.slot;
      renderView(); placeIsland(true);
    }
    else if (d.group) { ui.group = ui.group === d.group ? null : d.group; renderView(); placeIsland(true); }
    else if (d.put || d.plan || d.own || (d.act && d.act.slice(0, 4) === "inv-")) invAction(d);
    else if (d.openQuest) { ui.quest = ui.quest === d.openQuest ? null : d.openQuest; renderView(); }
    else if (d.quest) toggleQuest(d.quest);
    else if (d.rift) { ui.rift = d.rift; ui.item = ui.quest = null; ui.q = search.value = ""; renderView(); }
    else if (d.alt) { var a = d.alt.split(":"); pearl().alt[a[0]] = a[1]; ui.item = a[1]; save(); renderAll(); }
    else if (d.act === "pick-char") { ui.chars = !ui.chars; renderView(); }
    else if (d.char) { me.char = d.char; ui.chars = false; saveMe(); beat(); renderView(); }
    else if (d.hunt) setHunt(myHunt() === d.hunt ? "" : d.hunt);
    else if (d.act && d.act.slice(0, 6) === "party-") partyAction(d.act, t);
    else if (d.act === "clear-boss") { bp(ui.bossId).checks = {}; save(); renderAll(); }
  });
  viewEl.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "cat") { ui.cat = t.value; renderView(); }
    else if (t.id === "hunt") setHunt(t.value);
    else if (t.id === "goal-pick") { if (t.value) toggleGoal(t.value); }
    else if (t.dataset.defeat) toggleDefeat(t.dataset.defeat);
    else if (t.dataset.pick) {
      var pk = pearl().pick;
      if (t.checked) pk[t.dataset.pick] = true; else delete pk[t.dataset.pick];
      save(); renderAll();
    }
    else if (t.dataset.craft) {
      var rw = world();
      (rw.rifts || (rw.rifts = {}))[t.dataset.craft] = t.checked ? "on" : "off";
      save(); renderAll();
    }
    else if (t.dataset.check) {
      var p = bp(ui.bossId || currentGoal());
      if (t.checked) p.checks[t.dataset.check] = true; else delete p.checks[t.dataset.check];
      save(); renderAll();
    }
  });
  viewEl.addEventListener("input", function (e) {
    var id = e.target.dataset.notes;
    if (!id) return;
    bp(id).notes = e.target.value.slice(0, 2000);
    save();
  });

  // Fecha a ilha do inventário ao clicar fora ou apertar Esc
  document.addEventListener("click", function (e) {
    if (ui.slot && !e.target.closest(".isl, [data-slot]")) { ui.slot = ui.group = null; ui.swap = false; renderView(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ui.slot && !worldDlg.open) closeIsland(); });
  window.addEventListener("resize", function () { placeIsland(); });

  // Mantém várias abas do navegador sincronizadas
  window.addEventListener("storage", function (e) {
    if (e.key !== STORE_KEY) return;
    store = loadStore(); renderAll();
  });

  document.addEventListener("visibilitychange", function () { if (!document.hidden) beat(); });
  window.addEventListener("online", function () { if (party.code) schedulePush(); });

  readHash();
  renderAll();
  var invite = new URLSearchParams(location.search).get("party");
  if (invite) {
    history.replaceState(null, "", location.pathname + location.hash);
    if (PARTY_DB) setTimeout(function () { joinParty(invite); }, 300);
  }
})();
