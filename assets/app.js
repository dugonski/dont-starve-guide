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
  window.PROGRESSION.forEach(function (p, i) { PROG[p.id] = { tier: p.tier, prereqs: p.prereqs || [], season: p.season || "", order: i }; });
  // Bosses na ordem de progressão (qualquer boss sem entrada vai para o fim)
  var ORDERED = window.BOSSES.slice().sort(function (a, b) {
    return (PROG[a.id] ? PROG[a.id].order : 999) - (PROG[b.id] ? PROG[b.id].order : 999);
  });

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), tabs = $("tabs"), views = $("views"), filters = $("filters"), search = $("search");
  var count = $("count"), empty = $("empty"), sheet = $("sheet"), sheetBody = $("sheet-body"), panel = $("panel");
  var quests = $("quests"), goalsEl = $("goals");
  var hero = document.querySelector(".hero"), searchLabel = document.querySelector(".search"), mainEl = document.querySelector("main");

  var ui = { view: "progressao", cat: "all", status: "all", q: "", openId: null, animated: false, goalSel: null };

  /* ================= Armazenamento (localStorage) ================= */
  function newWorld(name) { return { name: name, season: "", bosses: {} }; }

  function loadStore() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && s.worlds && s.worlds[s.current]) return s;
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
  function pearl() {
    var w = world();
    if (!w.pearl) w.pearl = { done: {}, trip: {} };
    return w.pearl;
  }
  function pearlPeek() { return world().pearl || { done: {}, trip: {} }; }

  /* ================= Party (mundo compartilhado em tempo real) ================= */
  // Firebase Realtime Database pela API REST e streaming (sem SDK).
  // O endereço do banco fica em assets/party-config.js; vazio esconde a party.
  var PARTY_DB = String(window.PARTY_DB || "").trim().replace(/\/+$/, "");
  var CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem I, O, 0 e 1 para não confundir
  var CODE_RE = /^[A-Z2-9]{6}$/;
  var KEY_OK = /^[^.#$\[\]\/]+$/;
  var ME_KEY = "dstguide:me";
  var party = { code: null, es: null, remote: null, status: "off", timer: null, beat: null, sending: false, skew: 0 };

  var me = (function () {
    try { var m = JSON.parse(localStorage.getItem(ME_KEY)); if (m && m.id) return m; } catch (e) { /* ignora */ }
    return { id: "m" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36), name: "" };
  })();
  function askName() {
    var n = prompt("Seu nome na party:", me.name || "");
    if (!n || !n.trim()) return false;
    me.name = n.trim().slice(0, 24);
    try { localStorage.setItem(ME_KEY, JSON.stringify(me)); } catch (e) { /* ignora */ }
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
    var pl = w.pearl || {};
    ["done", "trip"].forEach(function (s) {
      Object.keys(pl[s] || {}).forEach(function (k) { if (pl[s][k] && KEY_OK.test(k)) f["pearl/" + s + "/" + k] = true; });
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
    var bosses = {}, pearlS = { done: {}, trip: {} }, goals = [], season = "";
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
      } else if (s[0] === "pearl" && (s[1] === "done" || s[1] === "trip") && s[2] && v === true) pearlS[s[1]][s[2]] = true;
    });
    w.season = season; w.bosses = bosses; w.pearl = pearlS; w.goals = goals;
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
      applyFlat(w, now);
      persist();
      if (pending) schedulePush();
      renderRemote();
    } else renderPartyBox();
  }
  function renderRemote() {
    var typing = document.activeElement && document.activeElement.id === "notes";
    renderPanel();
    renderGrid();
    if (ui.openId && sheet.open && !typing) renderSheet(ui.openId, true);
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
    send("PUT", partyUrl(party.code, "/members/" + me.id), { name: me.name || "Sem nome", seen: { ".sv": "timestamp" } }).catch(function () { /* tenta no próximo */ });
  }
  function leaveMember(code) {
    if (PARTY_DB) send("DELETE", partyUrl(code, "/members/" + me.id)).catch(function () { /* ignora */ });
  }

  function disconnectParty() {
    if (party.es) party.es.close();
    clearInterval(party.beat);
    clearTimeout(party.timer);
    party.es = null; party.code = null; party.remote = null; party.status = "off"; party.sending = false;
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
  function partyAction(act) {
    var w = world();
    if (act === "party-create") createParty();
    else if (act === "party-join") { var c = prompt("Código da party:"); if (c) joinParty(c); }
    else if (act === "party-copy") copyInvite();
    else if (act === "party-leave") {
      if (!confirm("Sair da party? O progresso continua neste navegador, mas para de sincronizar.")) return;
      leaveMember(w.party);
      delete w.party; delete w.partyBase;
      persist(); renderAll();
    }
  }
  function copyInvite() {
    var code = world().party, link = location.origin + location.pathname + "?party=" + code;
    var text = "Entra na minha party do checklist de DST: " + link + " (código " + code + ")";
    var btn = document.querySelector('[data-act="party-copy"]');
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
      var on = id === me.id || (typeof m.seen === "number" && now - m.seen < 150000);
      return '<span class="member' + (on ? " on" : "") + '" title="' + (on ? "Online" : "Offline") + '">' + esc(String(m.name || "Sem nome").slice(0, 24)) + (id === me.id ? " (você)" : "") + "</span>";
    }).join("") : "";
    return '<span class="party-label">Party</span>' +
      '<b class="party-code" title="Código da party">' + esc(w.party) + "</b>" +
      '<span class="party-status st-' + (st || "off") + '">' + (PARTY_STATUS[st] || "") + "</span>" +
      (members ? '<span class="members">' + members + "</span>" : "") +
      '<div class="world-actions"><button class="mini-btn" data-act="party-copy">Copiar convite</button>' +
      '<button class="mini-btn" data-act="party-leave">Sair da party</button></div>';
  }
  function renderPartyBox() {
    var box = $("party-box");
    if (box) box.innerHTML = partyHtml();
  }

  /* ================= Objetivos (até 3 bosses por mundo) ================= */
  var MAX_GOALS = 3;
  function goalsOf() { return (world().goals || []).filter(function (id) { return BY_ID[id]; }); }
  function toggleGoal(id) {
    var g = goalsOf(), i = g.indexOf(id);
    if (i >= 0) g.splice(i, 1);
    else if (g.length < MAX_GOALS) { g.push(id); ui.goalSel = id; }
    else return;
    world().goals = g;
    save(); renderAll();
  }
  // Botão com o marcador de livro (fita) para marcar/desmarcar um boss como objetivo
  function goalBtn(id, label) {
    var g = goalsOf(), on = g.indexOf(id) >= 0, off = !on && g.length >= MAX_GOALS;
    return '<button class="goal-btn' + (on ? " on" : "") + '" data-goal="' + id + '" aria-pressed="' + on + '"' + (off ? " disabled" : "") +
      ' title="' + (on ? "Tirar dos objetivos" : off ? "Você já tem " + MAX_GOALS + " objetivos" : "Marcar como objetivo") + '">' +
      '<svg class="mark" viewBox="0 0 14 18" aria-hidden="true"><path d="M2 2h10v14l-5-4-5 4z"/></svg>' +
      (label ? "<span>" + (on ? "Objetivo" : "Marcar como objetivo") + "</span>" : '<span class="visually-hidden">Objetivo</span>') +
      "</button>";
  }

  /* ================= Regras de progresso ================= */
  function itemsOf(b) {
    return (b.items || []).map(function (id) {
      var it = window.ITEMS[id];
      return it ? { id: id, name: it.name, desc: it.desc } : null;
    }).filter(Boolean);
  }
  function checkKeys(b) {
    return itemsOf(b).map(function (it) { return "i:" + it.id; })
      .concat(b.requirements.map(function (_, i) { return "r" + i; }))
      .concat(b.steps.map(function (_, i) { return "s" + i; }));
  }
  function progress(b) {
    var keys = checkKeys(b), p = peek(b.id), done = 0;
    keys.forEach(function (k) { if (p.checks[k]) done++; });
    if (p.defeated) done = keys.length;
    return { done: done, total: keys.length };
  }
  function missingPrereqs(b) {
    return (PROG[b.id] ? PROG[b.id].prereqs : []).filter(function (id) { return !peek(id).defeated; });
  }
  function status(b) {
    if (peek(b.id).defeated) return "derrotado";
    if (missingPrereqs(b).length) return "bloqueado";
    return progress(b).done > 0 ? "andamento" : "disponivel";
  }
  var STATUS_LABEL = { derrotado: "Derrotado", bloqueado: "Bloqueado", andamento: "Em andamento", disponivel: "Disponível" };
  function seasonOf(b) { return PROG[b.id] ? PROG[b.id].season : ""; }
  function inSeason(b) { return world().season && seasonOf(b) === world().season; }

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
  function portrait(b, big) {
    return '<figure class="portrait' + (big ? " big" : "") + '">' +
      '<img src="assets/img/' + b.id + '.webp" alt="' + esc(b.name) + '" loading="lazy" ' +
      'onerror="this.parentNode.classList.add(\'noimg\');this.remove()">' + seal(b.icon) + "</figure>";
  }
  function catLabel(id) {
    var c = window.CATEGORIES.find(function (x) { return x.id === id; });
    return c ? c.label : id;
  }
  function itemIcon(it) {
    return '<img src="assets/img/items/' + it.id + '.webp" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">';
  }
  // Lembra a largura anterior de cada barra para animar a mudança após re-renderizar.
  var lastPct = {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function bar(done, total, cls, key) {
    var pct = total ? Math.round(done / total * 100) : 0;
    var from = key && !reduceMotion ? (key in lastPct ? lastPct[key] : 0) : pct;
    if (key) lastPct[key] = pct;
    return '<span class="bar ' + (cls || "") + '" role="progressbar" aria-valuemin="0" aria-valuemax="' + total +
      '" aria-valuenow="' + done + '"><span style="width:' + from + '%"' +
      (from !== pct ? ' data-to="' + pct + '"' : "") + "></span></span>";
  }
  function animateBars(root) {
    var fills = root.querySelectorAll("[data-to]");
    if (!fills.length) return;
    void root.offsetWidth; // aplica a largura antiga antes de trocar
    requestAnimationFrame(function () {
      Array.prototype.forEach.call(fills, function (el) {
        var to = +el.dataset.to;
        var up = to > parseFloat(el.style.width);
        el.removeAttribute("data-to");
        el.style.width = to + "%";
        var b = el.parentNode;
        b.classList.remove("grow", "shrink");
        void b.offsetWidth;
        b.classList.add(up ? "grow" : "shrink");
      });
    });
  }
  function tagsHtml(b) {
    var html = '<span class="tag">' + esc(catLabel(b.category)) + "</span>";
    var s = seasonOf(b);
    if (s) html += '<span class="tag season-' + norm(s) + '">' + s + "</span>";
    if (inSeason(b) && status(b) !== "derrotado") html += '<span class="tag now-tag">Estação atual</span>';
    return html;
  }
  function namesOf(ids) { return ids.map(function (id) { return BY_ID[id] ? BY_ID[id].name : id; }); }
  function haystack(b) {
    return norm([b.name, b.hp, itemsOf(b).map(function (it) { return it.name; }).join(" "), b.where, b.when, b.summary,
      b.requirements.join(" "), b.steps.join(" "), b.drops.join(" "), catLabel(b.category), peek(b.id).notes].join(" "));
  }

  /* ================= Painel de progresso ================= */
  var prevDead = null; // bosses derrotados no render anterior (para animar os novos)
  function renderPanel() {
    var w = world();
    var total = ORDERED.length;
    var dead = ORDERED.filter(function (b) { return peek(b.id).defeated; }).length;
    var worldOpts = Object.keys(store.worlds).map(function (id) {
      return '<option value="' + id + '"' + (id === store.current ? " selected" : "") + ">" + esc(store.worlds[id].name) + "</option>";
    }).join("");
    var seasons = ['<button class="chip' + (!w.season ? " on" : "") + '" data-season="">—</button>'].concat(SEASONS.map(function (s) {
      return '<button class="chip season-' + norm(s) + (w.season === s ? " on" : "") + '" data-season="' + s + '">' + s + "</button>";
    })).join("");
    // Coleção: um retrato por boss, agrupado por fase; acende quando derrotado
    var nowDead = {};
    var tiers = window.TIERS.map(function (t) {
      var list = ORDERED.filter(function (b) { return PROG[b.id] && PROG[b.id].tier === t.id; });
      var d = list.filter(function (b) { return peek(b.id).defeated; }).length;
      var faces = list.map(function (b) {
        var dd = peek(b.id).defeated;
        if (dd) nowDead[b.id] = true;
        var fresh = dd && prevDead && !prevDead[b.id];
        return '<button class="col-face' + (dd ? " dead" : "") + (fresh ? " fresh" : "") + '" data-open="' + b.id + '" title="' + esc(b.name) + " – " + STATUS_LABEL[status(b)] + '">' +
          '<img src="assets/img/' + b.id + '.webp" alt="' + esc(b.name) + '" loading="lazy"></button>';
      }).join("");
      return '<div class="col-group"><small>' + esc(t.label) + " <i>" + d + "/" + list.length + "</i></small>" +
        '<div class="col-row">' + faces + "</div></div>";
    }).join("");
    prevDead = nowDead;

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
        '<div class="collection"><p class="col-head"><b>' + dead + "</b> de " + total + " bosses na coleção</p>" +
          '<div class="col-groups">' + tiers + "</div></div>" +
      "</div>" +
      '<div class="panel-row data-actions">' +
        '<button class="mini-btn" data-act="export">Exportar progresso</button>' +
        '<button class="mini-btn" data-act="import">Importar</button>' +
        '<button class="mini-btn danger" data-act="reset">Zerar este mundo</button>' +
        '<input type="file" id="import-file" accept="application/json,.json" hidden>' +
      "</div>";
    animateBars(panel);
  }

  /* ================= Abas e filtros ================= */
  var VIEWS = [{ id: "objetivos", label: "Objetivos" }, { id: "progressao", label: "Progressão" }, { id: "categorias", label: "Categorias" }, { id: "missoes", label: "Missões da Pearl" }];
  var HASH_VIEWS = ["objetivos", "missoes"]; // abas com endereço próprio
  var FILTERS = [{ id: "all", label: "Todos" }, { id: "disponivel", label: "Disponíveis" }, { id: "andamento", label: "Em andamento" },
    { id: "bloqueado", label: "Bloqueados" }, { id: "derrotado", label: "Derrotados" }];

  function renderControls() {
    views.innerHTML = VIEWS.map(function (v) {
      return '<button class="tab" role="tab" data-view="' + v.id + '" aria-selected="' + (v.id === ui.view) + '">' + v.label + "</button>";
    }).join("");
    var q = ui.view === "missoes", g = ui.view === "objetivos";
    tabs.hidden = ui.view !== "categorias";
    filters.hidden = count.hidden = grid.hidden = q || g;
    quests.hidden = !q;
    // Objetivos é a tela para deixar aberta: some o cabeçalho, o painel e a busca
    goalsEl.hidden = !g;
    hero.hidden = panel.hidden = searchLabel.hidden = g;
    mainEl.classList.toggle("focus", g);
    if (q || g) empty.hidden = true;
    search.placeholder = q ? "Buscar missão ou item..." : "Buscar boss, item, lugar ou anotação...";
    tabs.innerHTML = window.CATEGORIES.map(function (c) {
      return '<button class="tab small" role="tab" data-cat="' + c.id + '" aria-selected="' + (c.id === ui.cat) + '">' + esc(c.label) + "</button>";
    }).join("");
    filters.innerHTML = FILTERS.map(function (f) {
      var n = f.id === "all" ? ORDERED.length : ORDERED.filter(function (b) { return status(b) === f.id; }).length;
      return '<button class="chip status-' + f.id + (ui.status === f.id ? " on" : "") + '" data-status="' + f.id + '">' + f.label + " <b>" + n + "</b></button>";
    }).join("");
  }

  /* ================= Cards ================= */
  function cardHtml(b, i) {
    var st = status(b), p = progress(b), bpd = peek(b.id), miss = missingPrereqs(b);
    var tilt = ((i * 37) % 7 - 3) * 0.4;
    var items = itemsOf(b).map(function (it) {
      return '<span class="item-chip' + (bpd.checks["i:" + it.id] || bpd.defeated ? " got" : "") + '" title="' + esc(it.name) + '">' + itemIcon(it) + "</span>";
    }).join("");
    return (
      '<article class="card st-' + st + (inSeason(b) && st !== "derrotado" ? " now" : "") + '" data-id="' + b.id + '" tabindex="0" role="button" aria-label="Abrir checklist de ' + esc(b.name) + '"' +
        ' style="--tilt:' + tilt + "deg;--delay:" + Math.min(i * 0.03, 0.5) + 's">' +
        '<span class="ribbon">' + STATUS_LABEL[st] + (bpd.kills > 1 ? " ×" + bpd.kills : "") + "</span>" +
        portrait(b) +
        "<h2>" + esc(b.name) + '</h2><p class="pt">' + esc(b.where) + "</p>" +
        '<div class="tags">' + tagsHtml(b) + '<span class="tag hp-tag">♥ ' + esc((b.hp.match(/\d[\d.]{2,}/) || [b.hp])[0]) + "</span></div>" +
        (miss.length ? '<p class="lock-note"><b>Derrote antes:</b> ' + esc(namesOf(miss).join(", ")) + "</p>" : '<p class="sum">' + esc(b.summary) + "</p>") +
        '<div class="card-progress">' + bar(p.done, p.total, "", "card:" + b.id) + "<small>" + p.done + "/" + p.total + " do checklist</small></div>" +
        (items ? '<div class="item-strip">' + items + "</div>" : "") +
        '<div class="card-foot">' +
          '<button class="defeat-btn' + (bpd.defeated ? " on" : "") + '" data-defeat="' + b.id + '" aria-pressed="' + bpd.defeated + '">' +
            (bpd.defeated ? "Derrotado" : "Derrotei") + "</button>" +
          goalBtn(b.id, false) +
          '<span class="more">Abrir</span>' +
        "</div>" +
      "</article>"
    );
  }

  function visible(b) {
    var q = norm(ui.q.trim());
    return (ui.view !== "categorias" || ui.cat === "all" || b.category === ui.cat) &&
      (ui.status === "all" || status(b) === ui.status) &&
      (!q || haystack(b).indexOf(q) !== -1);
  }

  function renderGrid() {
    if (ui.view === "missoes") { renderQuests(); return; }
    if (ui.view === "objetivos") { renderGoals(); return; }
    var list = ORDERED.filter(visible), html = "", i = 0;
    if (ui.view === "progressao") {
      window.TIERS.forEach(function (t) {
        var all = ORDERED.filter(function (b) { return PROG[b.id] && PROG[b.id].tier === t.id; });
        var shown = list.filter(function (b) { return PROG[b.id] && PROG[b.id].tier === t.id; });
        if (!shown.length) return;
        var d = all.filter(function (b) { return peek(b.id).defeated; }).length;
        html += '<section class="tier"><header class="tier-head"><h2>' + esc(t.label) + "</h2><p>" + esc(t.desc) + "</p>" +
          '<div class="tier-progress">' + bar(d, all.length, "", "sec:" + t.id) + "<b>" + d + "/" + all.length + "</b></div></header>" +
          '<div class="grid-cards">' + shown.map(function (b) { return cardHtml(b, i++); }).join("") + "</div></section>";
      });
    } else {
      html = '<div class="grid-cards">' + list.map(function (b) { return cardHtml(b, i++); }).join("") + "</div>";
    }
    grid.innerHTML = html;
    animateBars(grid);
    grid.classList.toggle("no-anim", ui.animated);
    ui.animated = true;
    count.textContent = list.length + (list.length === 1 ? " boss" : " bosses") + " na lista";
    empty.hidden = list.length !== 0;
  }

  function renderAll() {
    connectParty();
    renderPanel();
    renderControls();
    renderGrid();
    if (ui.openId && sheet.open) renderSheet(ui.openId, true);
  }


  /* ================= Missões da Pearl ================= */
  var P = window.PEARL;
  var QUEST_BY_ID = {};
  P.tasks.forEach(function (t) { QUEST_BY_ID[t.id] = t; });

  function qIcon(icon, alt) {
    return '<img src="assets/img/quest/' + icon + '.webp" alt="' + esc(alt || "") + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">';
  }
  function pearlState() {
    var d = pearlPeek().done, n = 0;
    P.tasks.forEach(function (t) { if (d[t.id]) n++; });
    var house = !!(d.casa1 && d.casa2 && d.casa3);
    return { count: n, level: Math.min(10, n), house: house, ready: n >= 10 && house };
  }
  function questLocked(t) { return t.after && !pearlPeek().done[t.after]; }
  function questMatches(t) {
    if (!ui.q) return true;
    var names = [].concat.apply([], t.needs).concat(t.tools || []).map(function (o) { return o.name; });
    var hay = norm([t.title, t.how, t.tip || "", t.repeat || ""].concat(names).join(" "));
    return hay.indexOf(norm(ui.q)) >= 0;
  }

  function questCard(t) {
    var done = !!pearlPeek().done[t.id], locked = questLocked(t) && !done;
    var now = t.season && world().season === t.season && !done;
    function chip(o) {
      return '<span class="q-opt" title="' + esc(o.name) + '">' + qIcon(o.icon) + "<span>" + esc(o.name) +
        (o.qty > 1 ? " <b>×" + o.qty + "</b>" : "") + "</span></span>";
    }
    // grupos ligados por "+" (todos necessários); dentro do grupo, "ou" (basta um)
    var needs = t.needs.map(function (row) {
      return '<div class="q-row">' + row.map(function (o, i) { return (i ? '<span class="q-or">ou</span>' : "") + chip(o); }).join("") + "</div>";
    }).join('<span class="q-plus" aria-label="e">+</span>');
    var onlyAlts = t.needs.length === 1 && t.needs[0].length > 1;
    var tools = t.tools ? '<p class="q-mode small">Ajuda:</p><div class="q-opts tools">' + t.tools.map(chip).join("") + "</div>" : "";
    return '<article class="quest' + (done ? " done" : "") + (locked ? " locked" : "") + (now ? " now" : "") + '" data-quest-card="' + t.id + '">' +
      '<header class="q-head"><span class="q-icon">' + qIcon(t.icon, t.title) + "</span>" +
        "<div><h3>" + esc(t.title) + "</h3>" +
        '<div class="tags"><span class="tag">' + (t.once ? "Uma vez" : "Repetível") + "</span>" +
          (t.season ? '<span class="tag season-' + t.season.toLowerCase() + '">' + esc(t.season) + "</span>" : "") +
          (now ? '<span class="tag now-tag">Estação atual</span>' : "") + "</div></div>" +
        '<label class="q-check" title="' + (locked ? "Faça a etapa anterior antes" : "Marcar como feita") + '">' +
          '<input type="checkbox" data-quest="' + t.id + '"' + (done ? " checked" : "") + (locked ? " disabled" : "") + ">" +
          '<span class="box" aria-hidden="true"></span><span class="visually-hidden">Feita</span></label>' +
      "</header>" +
      (locked ? '<p class="lock-note"><b>Faça antes:</b> ' + esc(QUEST_BY_ID[t.after].title) + "</p>" : "") +
      '<p class="q-mode">' + (onlyAlts ? "Qualquer uma destas opções:" : (t.needs.length > 1 ? "Precisa de tudo:" : "Precisa de:")) + "</p>" +
      '<div class="q-opts">' + needs + "</div>" + tools +
      '<p class="q-how">' + esc(t.how) + "</p>" +
      (t.repeat ? '<p class="q-note"><b>Repetir:</b> ' + esc(t.repeat) + "</p>" : "") +
      (t.tip ? '<p class="q-tip"><b>Dica:</b> ' + esc(t.tip) + "</p>" : "") +
      "</article>";
  }

  function renderQuests() {
    var st = pearlState(), d = pearlPeek(), trip = d.trip;
    var name = st.level >= 8 ? "Pearl" : "Crabby Hermit";
    var left = Math.max(0, 10 - st.count);
    var goal;
    if (st.ready) {
      goal = '<p class="q-goal ok">' + qIcon("pearlspearl") + "<span><b>Pearl's Pearl recebida.</b> O Crab King já pode ser enfrentado. " +
        '<button class="mini-btn" data-open="crabking">Ver Crab King</button></span></p>';
    } else if (st.count >= 10) {
      goal = '<p class="q-goal warn">' + qIcon("hermithome") + "<span>Amizade no nível 10. Falta terminar as reformas da <b>Hermit Home</b> para receber a Pearl's Pearl.</span></p>";
    } else {
      goal = '<p class="q-goal">' + qIcon("pearlspearl") + "<span>Falta" + (left === 1 ? "" : "m") + " <b>" + left + "</b> tarefa" + (left === 1 ? "" : "s") +
        " para a Pearl's Pearl" + (st.house ? "." : " (incluindo as reformas da Hermit Home).") + "</span></p>";
    }

    var levels = P.levels.map(function (l) {
      return '<li class="lv' + (st.level >= l.lv ? " got" : "") + (st.level + 1 === l.lv ? " next" : "") + '">' +
        '<span class="lv-n">' + l.lv + "</span>" + qIcon(l.icon) + "<p>" + esc(l.text) + "</p></li>";
    }).join("");

    var groups = P.groups.map(function (g) {
      var all = P.tasks.filter(function (t) { return t.group === g.id; });
      var shown = all.filter(questMatches);
      if (!shown.length) return "";
      var n = all.filter(function (t) { return d.done[t.id]; }).length;
      return '<section class="tier"><header class="tier-head"><h2>' + esc(g.label) + "</h2><p>" + esc(g.desc) + "</p>" +
        '<div class="tier-progress">' + bar(n, all.length, "", "qg:" + g.id) + "<b>" + n + "/" + all.length + "</b></div></header>" +
        '<div class="quest-grid">' + shown.map(questCard).join("") + "</div></section>";
    }).join("");

    var tripN = P.trip.items.filter(function (_, i) { return trip[i]; }).length;
    var tripList = P.trip.items.map(function (it, i) {
      var on = !!trip[i];
      return '<li class="check' + (on ? " on" : "") + '"><label><input type="checkbox" data-trip="' + i + '"' + (on ? " checked" : "") + '>' +
        '<span class="box" aria-hidden="true"></span>' + qIcon(it.icon) + "<span>" + esc(it.name) + " <b>×" + it.qty + "</b></span></label></li>";
    }).join("");

    var dec = P.decoration;
    var decHtml = '<details class="q-extra"><summary>Depois do Lunar Rift: Decoração do território da Pearl</summary>' +
      "<p>" + esc(dec.intro) + "</p>" +
      '<h3>O que cada pontuação libera</h3><ul class="q-list">' + dec.rewards.map(function (r) {
        return "<li>" + qIcon(r.icon) + '<b class="pts">' + r.pts + "</b><span>" + esc(r.text) + "</span></li>";
      }).join("") + "</ul>" +
      '<h3>Principais fontes de pontos</h3><ul class="q-list">' + dec.sources.map(function (r) {
        return "<li>" + qIcon(r.icon) + '<span>' + esc(r.text) + '</span><b class="pts">+' + esc(r.pts) + "</b></li>";
      }).join("") + "</ul>" +
      '<p class="q-note"><b>Atenção:</b> ' + esc(dec.penalties) + "</p></details>";

    quests.innerHTML =
      '<section class="pearl-hero">' +
        '<figure class="portrait big">' + qIcon("pearl", "Pearl") + "</figure>" +
        '<div class="pearl-info"><h2>' + esc(name) + (name !== "Crabby Hermit" ? ' <small>(Crabby Hermit)</small>' : "") + "</h2>" +
          "<p>" + esc(P.intro) + "</p>" +
          '<div class="pearl-meter"><span>Amizade</span>' + bar(st.level, 10, "lg", "pearl") + "<b>Nível " + st.level + "/10</b></div>" +
          goal +
          '<p class="q-note"><b>Onde:</b> ' + esc(P.where) + "</p>" +
        "</div>" +
      "</section>" +
      '<section class="tier"><header class="tier-head"><h2>Recompensas por nível</h2><p>' + esc(P.levelNote) + "</p></header>" +
        '<ol class="levels">' + levels + "</ol></section>" +
      (groups || '<p class="empty">Nenhuma missão com esse nome.</p>') +
      '<section class="tier"><header class="tier-head"><h2>Lista para uma viagem</h2><p>' + esc(P.trip.desc) + "</p>" +
        '<div class="tier-progress">' + bar(tripN, P.trip.items.length, "", "trip") + "<b>" + tripN + "/" + P.trip.items.length + "</b></div></header>" +
        '<div class="trip-box"><ul class="checklist trip">' + tripList + "</ul>" +
        '<button class="mini-btn" data-act="clear-trip">Desmarcar lista</button></div></section>' +
      decHtml;
    animateBars(quests);
  }

  quests.addEventListener("change", function (e) {
    var q = e.target.closest("[data-quest]"), tr = e.target.closest("[data-trip]");
    if (q) {
      var p = pearl();
      if (q.checked) p.done[q.dataset.quest] = true;
      else {
        delete p.done[q.dataset.quest];
        // desfazer uma reforma desfaz as seguintes
        P.tasks.forEach(function (t) { if (t.after && !p.done[t.after]) delete p.done[t.id]; });
      }
    } else if (tr) {
      var pt = pearl();
      if (tr.checked) pt.trip[tr.dataset.trip] = true; else delete pt.trip[tr.dataset.trip];
    } else return;
    save(); renderQuests();
  });
  quests.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { openBoss(o.dataset.open); return; }
    if (e.target.closest('[data-act="clear-trip"]')) { pearl().trip = {}; save(); renderQuests(); }
  });

  /* ================= Objetivos: diário em forma de livro ================= */
  // Próxima coisa a fazer: primeiro item, requisito ou passo ainda não marcado
  function nextStep(b) {
    var p = peek(b.id), i;
    if (p.defeated) return "Derrotado. Pode trocar por outro objetivo.";
    var items = itemsOf(b);
    for (i = 0; i < items.length; i++) if (!p.checks["i:" + items[i].id]) return "Conseguir " + items[i].name;
    for (i = 0; i < b.requirements.length; i++) if (!p.checks["r" + i]) return b.requirements[i];
    for (i = 0; i < b.steps.length; i++) if (!p.checks["s" + i]) return b.steps[i];
    return "Tudo marcado, já pode invocar.";
  }
  function goalCheck(b, key, inner) {
    var on = !!peek(b.id).checks[key];
    return '<li class="check' + (on ? " on" : "") + '"><label><input type="checkbox" data-check="' + key + '" data-boss="' + b.id + '"' +
      (on ? " checked" : "") + '><span class="box" aria-hidden="true"></span>' + inner + "</label></li>";
  }
  function goalItem(it, note) {
    return '<span class="goal-item">' + itemIcon(it) + "<span><b>" + esc(it.name) + "</b> <small>" + esc(note) + "</small></span></span>";
  }

  function renderGoals() {
    var goals = goalsOf();
    var sel = goals.indexOf(ui.goalSel) >= 0 ? ui.goalSel : (goals[0] || null);
    ui.goalSel = sel;

    var marks = goals.map(function (id, i) {
      return '<span class="book-mark m' + i + (id === sel ? " sel" : "") + '"></span>';
    }).join("");

    var rows = goals.map(function (id, i) {
      var b = BY_ID[id], st = status(b), pr = progress(b), miss = missingPrereqs(b);
      return '<li class="goal-row st-' + st + (id === sel ? " sel" : "") + '">' +
        '<button class="goal-main" data-sel="' + id + '" aria-pressed="' + (id === sel) + '">' +
          '<span class="goal-slot-n">' + (i + 1) + "</span>" +
          '<img src="assets/img/' + id + '.webp" alt="" loading="lazy">' +
          '<span class="goal-text"><b>' + esc(b.name) + "</b>" +
            '<small class="goal-status">' + STATUS_LABEL[st] + ", " + pr.done + " de " + pr.total + "</small>" +
            bar(pr.done, pr.total, "", "goal:" + id) +
            (miss.length
              ? '<small class="goal-next lock"><b>Derrote antes:</b> ' + esc(namesOf(miss).join(", ")) + "</small>"
              : '<small class="goal-next"><b>Próximo:</b> ' + esc(nextStep(b)) + "</small>") +
          "</span></button>" +
        '<button class="goal-x" data-remove="' + id + '" title="Tirar ' + esc(b.name) + ' dos objetivos" aria-label="Tirar ' + esc(b.name) + ' dos objetivos">✕</button>' +
        "</li>";
    }).join("");

    var picker = "";
    if (goals.length < MAX_GOALS) {
      picker = '<label class="goal-picker"><span class="goal-slot-n">+</span><select class="goal-pick" aria-label="Adicionar objetivo">' +
        '<option value="">Escolher um boss para o objetivo...</option>' +
        window.TIERS.map(function (t) {
          var list = ORDERED.filter(function (b) {
            return PROG[b.id] && PROG[b.id].tier === t.id && goals.indexOf(b.id) < 0 && status(b) !== "derrotado";
          });
          if (!list.length) return "";
          return '<optgroup label="' + esc(t.label) + '">' + list.map(function (b) {
            return '<option value="' + b.id + '">' + esc(b.name) + (status(b) === "bloqueado" ? " (bloqueado)" : "") + "</option>";
          }).join("") + "</optgroup>";
        }).join("") + "</select></label>";
    }

    // Itens que faltam, somando os objetivos ainda não derrotados
    var gather = [], byItem = {};
    goals.forEach(function (id) {
      var b = BY_ID[id], p = peek(id);
      if (p.defeated) return;
      itemsOf(b).forEach(function (it) {
        if (p.checks["i:" + it.id]) return;
        if (!byItem[it.id]) gather.push(byItem[it.id] = { it: it, bosses: [] });
        byItem[it.id].bosses.push(b);
      });
    });
    var gatherHtml = gather.length ? '<h3 class="page-sub">Para coletar</h3><ul class="checklist gather">' + gather.map(function (g) {
      return '<li class="check"><label><input type="checkbox" data-gather="' + g.it.id + '" data-bosses="' + g.bosses.map(function (b) { return b.id; }).join(",") + '">' +
        '<span class="box" aria-hidden="true"></span>' + goalItem(g.it, "para " + g.bosses.map(function (b) { return b.name; }).join(", ")) + "</label></li>";
    }).join("") + "</ul>" : "";

    var right;
    if (sel) {
      var b = BY_ID[sel], p = peek(sel), st = status(b), pr = progress(b), miss = missingPrereqs(b);
      var prereqs = PROG[sel] ? PROG[sel].prereqs : [];
      var items = itemsOf(b);
      right =
        '<div class="goal-head">' + portrait(b) + "<div>" +
          "<h2>" + esc(b.name) + "</h2>" +
          '<p class="hp"><span aria-hidden="true">♥</span> ' + esc(b.hp) + " de vida</p>" +
          '<p class="status-line st-' + st + '">' + STATUS_LABEL[st] + "</p>" +
          '<button class="defeat-btn' + (p.defeated ? " on" : "") + '" data-defeat="' + sel + '" aria-pressed="' + p.defeated + '">' + (p.defeated ? "Derrotado" : "Derrotei") + "</button>" +
        "</div></div>" +
        '<dl class="goal-facts"><dt>Onde</dt><dd>' + esc(b.where) + "</dd><dt>Quando</dt><dd>" + esc(b.when) + "</dd></dl>" +
        (prereqs.length ? '<div class="prereqs' + (miss.length ? " missing" : "") + '"><b>Antes:</b> ' + prereqs.map(function (pid) {
          return '<button class="prereq' + (peek(pid).defeated ? " ok" : "") + '" data-open="' + pid + '">' + esc(BY_ID[pid].name) + "</button>";
        }).join("") + "</div>" : "") +
        '<div class="sheet-progress goal-progress"><span>Checklist</span>' + bar(pr.done, pr.total, "lg", "goald:" + sel) + "<b>" + pr.done + "/" + pr.total + "</b></div>" +
        (items.length ? '<h3>Itens</h3><ul class="checklist goal-items">' + items.map(function (it) {
          return goalCheck(b, "i:" + it.id, goalItem(it, it.desc));
        }).join("") + "</ul>" : "") +
        '<h3>Requisitos</h3><ul class="checklist">' + b.requirements.map(function (r, i) { return goalCheck(b, "r" + i, "<span>" + esc(r) + "</span>"); }).join("") + "</ul>" +
        '<h3>Como sumonar</h3><ol class="checklist steps">' + b.steps.map(function (s, i) { return goalCheck(b, "s" + i, "<span>" + esc(s) + "</span>"); }).join("") + "</ol>" +
        (b.tip ? '<p class="tip">' + esc(b.tip) + "</p>" : "") +
        '<h3>Anotações</h3><textarea class="notes" data-notes="' + sel + '" rows="3" placeholder="Ex.: Loot Stash perto da base, ao norte do pântano...">' + esc(p.notes || "") + "</textarea>" +
        '<p class="goal-more"><button class="mini-btn" data-open="' + sel + '">Abrir ficha completa</button></p>';
    } else {
      right = '<div class="page-empty"><p><em>Escolha um objetivo para ver os requisitos dele aqui.</em></p></div>';
    }

    goalsEl.innerHTML =
      '<div class="book-marks" aria-hidden="true">' + marks + "</div>" +
      '<div class="book-spread">' +
        '<section class="page page-left">' +
          '<header class="page-head"><h2>Diário de objetivos</h2><p>' + esc(world().name) + "</p></header>" +
          '<ol class="goal-list">' + rows + "</ol>" + picker +
          (goals.length ? "" : '<p class="page-hint">Escolha até três bosses que você quer enfrentar. Também dá para usar o marcador que aparece nos cards e nas fichas.</p>') +
          gatherHtml +
          '<p class="page-n">i</p>' +
        "</section>" +
        '<section class="page page-right">' + right + '<p class="page-n">ii</p></section>' +
      "</div>";
    animateBars(goalsEl);
  }

  goalsEl.addEventListener("change", function (e) {
    var t = e.target;
    if (t.classList.contains("goal-pick")) {
      if (t.value) toggleGoal(t.value);
      return;
    }
    if (t.dataset.check && t.dataset.boss) {
      var p = bp(t.dataset.boss);
      if (t.checked) p.checks[t.dataset.check] = true; else delete p.checks[t.dataset.check];
    } else if (t.dataset.gather) {
      // marca o item em todos os objetivos que precisam dele
      t.dataset.bosses.split(",").forEach(function (id) { bp(id).checks["i:" + t.dataset.gather] = true; });
    } else return;
    save(); renderAll();
  });
  goalsEl.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-sel]"))) { ui.goalSel = t.dataset.sel; renderGoals(); return; }
    if ((t = e.target.closest("[data-remove]"))) { toggleGoal(t.dataset.remove); return; }
    if ((t = e.target.closest("[data-defeat]"))) { toggleDefeat(t.dataset.defeat); return; }
    if ((t = e.target.closest("[data-open]"))) openBoss(t.dataset.open);
  });
  goalsEl.addEventListener("input", function (e) {
    var id = e.target.dataset && e.target.dataset.notes;
    if (!id) return;
    bp(id).notes = e.target.value.slice(0, 2000);
    save();
  });

  /* ================= Ficha (checklist do boss) ================= */
  function checkRow(b, key, text, extraClass) {
    var on = !!peek(b.id).checks[key];
    return '<li class="check' + (on ? " on" : "") + (extraClass ? " " + extraClass : "") + '"><label>' +
      '<input type="checkbox" data-check="' + key + '"' + (on ? " checked" : "") + '><span class="box" aria-hidden="true"></span>' +
      "<span>" + esc(text) + "</span></label></li>";
  }

  function renderSheet(id, keepScroll) {
    var b = BY_ID[id];
    if (!b) return;
    var p = peek(id), pr = progress(b), st = status(b), miss = missingPrereqs(b);
    var prereqs = PROG[id] ? PROG[id].prereqs : [];
    var scroll = sheet.scrollTop;
    var items = itemsOf(b);

    sheetBody.innerHTML =
      '<div class="sheet-head">' + portrait(b, true) +
        '<div class="sheet-title"><h2 id="sheet-title">' + esc(b.name) + "</h2>" +
          '<p class="hp"><span aria-hidden="true">♥</span> ' + esc(b.hp) + " de vida</p>" +
          '<p class="status-line st-' + st + '">' + STATUS_LABEL[st] + "</p>" +
          '<div class="defeat-row">' +
            '<button class="defeat-btn big' + (p.defeated ? " on" : "") + '" data-defeat="' + id + '" aria-pressed="' + p.defeated + '">' +
              (p.defeated ? "Derrotado" : "Marcar como derrotado") + "</button>" +
            '<span class="kills" aria-label="Vitórias">' +
              '<button class="kill-btn" data-kill="-1" aria-label="Diminuir vitórias">−</button>' +
              "<b>" + (p.kills || 0) + "</b><small>vitória" + (p.kills === 1 ? "" : "s") + "</small>" +
              '<button class="kill-btn" data-kill="1" aria-label="Somar vitória">+</button>' +
            "</span>" + goalBtn(id, true) +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="tags">' + tagsHtml(b) + "</div>" +
      "<p>" + esc(b.summary) + "</p>" +
      (prereqs.length ? '<div class="prereqs' + (miss.length ? " missing" : "") + '"><b>Pré-requisitos:</b> ' + prereqs.map(function (pid) {
        var ok = peek(pid).defeated;
        return '<button class="prereq' + (ok ? " ok" : "") + '" data-open="' + pid + '">' + esc(BY_ID[pid].name) + "</button>";
      }).join("") + "</div>" : "") +
      '<div class="facts">' +
        '<div class="fact"><b>Onde</b>' + esc(b.where) + "</div>" +
        '<div class="fact"><b>Quando</b>' + esc(b.when) + "</div>" +
        '<div class="fact"><b>Reaparece</b>' + esc(b.respawn) + "</div>" +
      "</div>" +
      '<div class="sheet-progress"><span>Checklist</span>' + bar(pr.done, pr.total, "lg", "sheet:" + b.id) + "<b>" + pr.done + "/" + pr.total + "</b>" +
        '<button class="mini-btn" data-act="clear-boss">Desmarcar tudo</button></div>' +
      (items.length ? "<h3>Itens necessários</h3><div class=\"item-grid\">" + items.map(function (it) {
        var on = !!p.checks["i:" + it.id];
        return '<label class="item-card' + (on ? " on" : "") + '"><input type="checkbox" data-check="i:' + it.id + '"' + (on ? " checked" : "") + ">" +
          '<span class="item-portrait">' + itemIcon(it) + '<span class="tick" aria-hidden="true">✔</span></span>' +
          "<div><b>" + esc(it.name) + "</b><p>" + esc(it.desc) + "</p></div></label>";
      }).join("") + "</div>" : "") +
      '<h3>Requisitos</h3><ul class="checklist">' + b.requirements.map(function (r, i) { return checkRow(b, "r" + i, r); }).join("") + "</ul>" +
      '<h3>Como sumonar</h3><ol class="checklist steps">' + b.steps.map(function (s, i) { return checkRow(b, "s" + i, s); }).join("") + "</ol>" +
      "<h3>Drops</h3><ul>" + b.drops.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      (b.tip ? '<p class="tip">' + esc(b.tip) + "</p>" : "") +
      '<h3>Minhas anotações</h3><textarea id="notes" rows="3" placeholder="Ex.: Loot Stash perto da base, ao norte do pântano...">' + esc(p.notes || "") + "</textarea>";

    if (keepScroll) sheet.scrollTop = scroll;
    animateBars(sheetBody);
  }

  function openBoss(id) {
    if (!BY_ID[id]) return;
    ui.openId = id;
    renderSheet(id);
    if (!sheet.open) {
      if (typeof sheet.showModal === "function") sheet.showModal(); else sheet.setAttribute("open", "");
    }
    sheet.scrollTop = 0;
    history.replaceState(null, "", "#" + id);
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

  function panelAction(act) {
    var w = world();
    if (act.indexOf("party-") === 0) return partyAction(act);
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
      w.pearl = { done: {}, trip: {} };
      w.goals = [];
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
          var pd = {}, pt = {};
          Object.keys(w.pearl.done || {}).forEach(function (k) { if (QUEST_BY_ID[k] && w.pearl.done[k] === true) pd[k] = true; });
          Object.keys(w.pearl.trip || {}).forEach(function (k) { if (/^\d+$/.test(k) && w.pearl.trip[k] === true) pt[k] = true; });
          clean.pearl = { done: pd, trip: pt };
        }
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

  /* ================= Eventos ================= */
  panel.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-act]"))) return panelAction(t.dataset.act);
    if ((t = e.target.closest("[data-season]"))) { world().season = t.dataset.season; save(); renderAll(); return; }
    if ((t = e.target.closest("[data-open]"))) openBoss(t.dataset.open);
  });
  panel.addEventListener("change", function (e) {
    if (e.target.id === "world-select") { store.current = e.target.value; save(); renderAll(); }
    if (e.target.id === "import-file" && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ""; }
  });

  views.addEventListener("click", function (e) {
    var t = e.target.closest("[data-view]");
    if (!t) return;
    ui.view = t.dataset.view; renderControls(); renderGrid();
    history.replaceState(null, "", location.pathname + location.search + (HASH_VIEWS.indexOf(ui.view) >= 0 ? "#" + ui.view : ""));
  });
  tabs.addEventListener("click", function (e) {
    var t = e.target.closest("[data-cat]");
    if (!t) return;
    ui.cat = t.dataset.cat; renderControls(); renderGrid();
  });
  filters.addEventListener("click", function (e) {
    var t = e.target.closest("[data-status]");
    if (!t) return;
    ui.status = t.dataset.status; renderControls(); renderGrid();
  });
  search.addEventListener("input", function () { ui.q = search.value; renderGrid(); });

  grid.addEventListener("click", function (e) {
    var gb = e.target.closest("[data-goal]");
    if (gb) { e.stopPropagation(); toggleGoal(gb.dataset.goal); return; }
    var d = e.target.closest("[data-defeat]");
    if (d) { e.stopPropagation(); toggleDefeat(d.dataset.defeat); return; }
    var c = e.target.closest(".card");
    if (c) openBoss(c.dataset.id);
  });
  grid.addEventListener("keydown", function (e) {
    var c = e.target.closest(".card");
    if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openBoss(c.dataset.id); }
  });

  sheet.addEventListener("change", function (e) {
    var key = e.target.dataset && e.target.dataset.check;
    if (!key || !ui.openId) return;
    var p = bp(ui.openId);
    if (e.target.checked) p.checks[key] = true; else delete p.checks[key];
    save(); renderAll();
  });
  sheet.addEventListener("input", function (e) {
    if (e.target.id !== "notes" || !ui.openId) return;
    bp(ui.openId).notes = e.target.value.slice(0, 2000);
    save();
  });
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet) { sheet.close(); return; }
    var t;
    if ((t = e.target.closest("[data-defeat]"))) { toggleDefeat(t.dataset.defeat); return; }
    if ((t = e.target.closest("[data-goal]"))) { toggleGoal(t.dataset.goal); return; }
    if ((t = e.target.closest("[data-kill]"))) {
      var p = bp(ui.openId);
      p.kills = Math.max(0, (p.kills || 0) + parseInt(t.dataset.kill, 10));
      if (p.kills > 0) p.defeated = true;
      save(); renderAll(); return;
    }
    if ((t = e.target.closest('[data-act="clear-boss"]'))) {
      bp(ui.openId).checks = {}; save(); renderAll(); return;
    }
    if ((t = e.target.closest("[data-open]"))) openBoss(t.dataset.open);
  });
  $("close").addEventListener("click", function () { sheet.close(); });
  sheet.addEventListener("close", function () {
    ui.openId = null;
    history.replaceState(null, "", location.pathname + location.search + (HASH_VIEWS.indexOf(ui.view) >= 0 ? "#" + ui.view : ""));
    renderGrid();
  });

  // Mantém várias abas do navegador sincronizadas
  window.addEventListener("storage", function (e) {
    if (e.key !== STORE_KEY) return;
    store = loadStore(); renderAll();
  });

  document.addEventListener("visibilitychange", function () { if (!document.hidden) beat(); });
  window.addEventListener("online", function () { if (party.code) schedulePush(); });

  renderAll();
  var invite = new URLSearchParams(location.search).get("party");
  if (invite) {
    history.replaceState(null, "", location.pathname + location.hash);
    if (PARTY_DB) setTimeout(function () { joinParty(invite); }, 300);
  }
  if (HASH_VIEWS.indexOf(location.hash.slice(1)) >= 0) { ui.view = location.hash.slice(1); renderControls(); renderGrid(); }
  else if (location.hash) openBoss(location.hash.slice(1));
})();
