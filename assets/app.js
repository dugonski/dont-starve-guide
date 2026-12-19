(function () {
  "use strict";

  // Ícones desenhados à mão (traço claro sobre o selo escuro)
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

  var SEASONS = ["Inverno", "Primavera", "Verão", "Outono"];

  var grid = document.getElementById("grid");
  var tabs = document.getElementById("tabs");
  var search = document.getElementById("search");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var sheet = document.getElementById("sheet");
  var sheetBody = document.getElementById("sheet-body");

  var state = { cat: "all", q: "" };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function seal(icon) {
    return '<span class="seal" aria-hidden="true"><svg viewBox="0 0 64 64">' + (ICONS[icon] || ICONS.eye) + "</svg></span>";
  }

  function portrait(b, big) {
    return '<figure class="portrait' + (big ? " big" : "") + '">' +
      '<img src="assets/img/' + b.id + '.webp" alt="' + esc(b.name) + '" loading="lazy" ' +
      'onerror="this.parentNode.classList.add(\'noimg\');this.remove()">' +
      seal(b.icon) +
    "</figure>";
  }

  function catLabel(id) {
    var c = window.CATEGORIES.find(function (x) { return x.id === id; });
    return c ? c.label : id;
  }

  function tagsHtml(b) {
    var html = '<span class="tag">' + esc(catLabel(b.category)) + "</span>";
    SEASONS.forEach(function (s) {
      if (b.when.indexOf(s) === 0) html += '<span class="tag season-' + s.toLowerCase() + '">' + s + "</span>";
    });
    return html;
  }

  function itemsOf(b) {
    return (b.items || []).map(function (id) {
      var it = window.ITEMS[id];
      return it ? { id: id, name: it.name, desc: it.desc } : null;
    }).filter(Boolean);
  }

  function itemIcon(it) {
    return '<img src="assets/img/items/' + it.id + '.webp" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">';
  }

  // Fileira de ícones pequenos no cartão
  function itemStrip(b) {
    var list = itemsOf(b);
    if (!list.length) return "";
    return '<div class="item-strip" aria-label="Itens necessários">' + list.map(function (it) {
      return '<span class="item-chip" title="' + esc(it.name) + '">' + itemIcon(it) + "</span>";
    }).join("") + "</div>";
  }

  // Retratos com nome e descrição na ficha do boss
  function itemCards(b) {
    var list = itemsOf(b);
    if (!list.length) return "";
    return "<h3>Itens necessários</h3><div class=\"item-grid\">" + list.map(function (it) {
      return '<div class="item-card"><span class="item-portrait">' + itemIcon(it) + "</span>" +
        "<div><b>" + esc(it.name) + "</b><p>" + esc(it.desc) + "</p></div></div>";
    }).join("") + "</div>";
  }

  function haystack(b) {
    return norm([b.name, b.hp, itemsOf(b).map(function (it) { return it.name; }).join(" "), b.where, b.when, b.summary, b.requirements.join(" "), b.steps.join(" "), b.drops.join(" "), catLabel(b.category)].join(" "));
  }

  function renderTabs() {
    tabs.innerHTML = window.CATEGORIES.map(function (c) {
      return '<button class="tab" role="tab" data-cat="' + c.id + '" aria-selected="' + (c.id === state.cat) + '">' + esc(c.label) + "</button>";
    }).join("");
  }

  function render() {
    var q = norm(state.q.trim());
    var list = window.BOSSES.filter(function (b) {
      return (state.cat === "all" || b.category === state.cat) && (!q || haystack(b).indexOf(q) !== -1);
    });

    grid.innerHTML = list.map(function (b, i) {
      var tilt = ((i * 37) % 7 - 3) * 0.4;
      var reqs = b.requirements.slice(0, 3).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
      if (b.requirements.length > 3) reqs += "<li><em>e mais " + (b.requirements.length - 3) + "...</em></li>";
      return (
        '<button class="card" data-id="' + b.id + '" style="--tilt:' + tilt + "deg;--delay:" + Math.min(i * 0.04, 0.6) + 's">' +
          portrait(b) +
          "<h2>" + esc(b.name) + '</h2><p class="pt">' + esc(b.where) + "</p>" +
          '<div class="tags">' + tagsHtml(b) + '<span class="tag hp-tag">♥ ' + esc((b.hp.match(/\d[\d.]{2,}/) || [b.hp])[0]) + "</span></div>" +
          '<p class="sum">' + esc(b.summary) + "</p>" +
          '<div class="need"><strong>Para sumonar:</strong><ul>' + reqs + "</ul>" + itemStrip(b) + "</div>" +
          '<span class="more">Ver passo a passo →</span>' +
        "</button>"
      );
    }).join("");

    count.textContent = list.length + (list.length === 1 ? " boss encontrado" : " bosses encontrados");
    empty.hidden = list.length !== 0;
  }

  function openBoss(id) {
    var b = window.BOSSES.find(function (x) { return x.id === id; });
    if (!b) return;
    sheetBody.innerHTML =
      '<div class="sheet-head">' + portrait(b, true) +
        '<div><h2 id="sheet-title">' + esc(b.name) + '</h2>' +
        '<p class="hp"><span aria-hidden="true">♥</span> ' + esc(b.hp) + " de vida</p></div>" +
      "</div>" +
      '<div class="tags">' + tagsHtml(b) + "</div>" +
      "<p>" + esc(b.summary) + "</p>" +
      '<div class="facts">' +
        '<div class="fact"><b>Onde</b>' + esc(b.where) + "</div>" +
        '<div class="fact"><b>Quando</b>' + esc(b.when) + "</div>" +
        '<div class="fact"><b>Reaparece</b>' + esc(b.respawn) + "</div>" +
      "</div>" +
      itemCards(b) +
      "<h3>Requisitos</h3><ul>" + b.requirements.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
      "<h3>Como sumonar</h3><ol>" + b.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
      "<h3>Drops</h3><ul>" + b.drops.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      (b.tip ? '<p class="tip">' + esc(b.tip) + "</p>" : "");
    if (typeof sheet.showModal === "function") sheet.showModal();
    else sheet.setAttribute("open", "");
    history.replaceState(null, "", "#" + b.id);
  }

  function closeSheet() {
    if (sheet.open) sheet.close();
  }

  tabs.addEventListener("click", function (e) {
    var t = e.target.closest(".tab");
    if (!t) return;
    state.cat = t.dataset.cat;
    renderTabs();
    render();
  });

  search.addEventListener("input", function () {
    state.q = search.value;
    render();
  });

  grid.addEventListener("click", function (e) {
    var c = e.target.closest(".card");
    if (c) openBoss(c.dataset.id);
  });

  document.getElementById("close").addEventListener("click", closeSheet);
  sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("close", function () { history.replaceState(null, "", location.pathname + location.search); });

  renderTabs();
  render();
  if (location.hash) openBoss(location.hash.slice(1));
})();
