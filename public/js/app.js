(function () {
  "use strict";
  var D = window.DALTON, S = D.SITE, T = D.I18N, PH = D.PHOTOS || { menu: [], gallery: 0 };
  var LANGS = ["en", "fr", "de"];
  var lang = "en";
  var menuKey = store("dalton-menu");
  if (!menuKey || !D.MENUS[menuKey]) menuKey = D.SITE.locations[0].id;
  function curMenu() { return D.MENUS[menuKey]; }
  var activeCat = curMenu()[0].c;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(k) { var v = T[k]; return v ? (v[LANGS.indexOf(lang)] || v[0]) : k; }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {}
    return null;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function icon(id, cls) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", cls || "icon");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + id);
    svg.appendChild(use);
    return svg;
  }
  function money(n) {
    try { return new Intl.NumberFormat(lang, { style: "currency", currency: "EUR" }).format(n); }
    catch (e) { return n.toFixed(2) + " €"; }
  }

  /* ---------- static texts ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    $$("[data-i18n-label]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-label"))); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"); });
    var desc = {
      en: "Dalton Eat's in Esch-sur-Alzette and Luxembourg City: halal smash burgers, Philly's, crousty rice and sharing boxes. Menu, opening hours and directions.",
      fr: "Dalton Eat's à Esch-sur-Alzette et Luxembourg-Ville : smash burgers halal, Philly's, riz crousty et box à partager. Carte, horaires et accès.",
      de: "Dalton Eat's in Esch-sur-Alzette und Luxemburg-Stadt: Halal Smash Burger, Philly's, Crousty Reis und Sharing-Boxen. Karte, Öffnungszeiten und Anfahrt."
    };
    var m = $('meta[name="description"]'); if (m) m.setAttribute("content", desc[lang]);
    var pg = document.body.getAttribute("data-page");
    var tk = { menu: "nav_menu", points: "nav_points", visit: "nav_visit" }[pg];
    document.title = tk ? t(tk) + " | Dalton Eat's" : "Dalton Eat's | " + t("hero_kicker");
  }

  /* ---------- marquee ---------- */
  function buildMarquee() {
    var track = $(".marquee-track"); if (!track) return;
    track.textContent = "";
    for (var copy = 0; copy < 2; copy++) {
      var group = el("div", "marquee-group");
      if (copy) group.setAttribute("aria-hidden", "true");
      ["m1", "m2", "m3", "m4", "m5"].forEach(function (k) {
        group.appendChild(el("span", "", t(k)));
        group.appendChild(icon("i-star", "icon star"));
      });
      track.appendChild(group);
    }
  }

  /* ---------- menu ---------- */
  function dishCard(it) {
    var li = el("li", "dish");
    if (PH.menu.indexOf(it.id) > -1) {
      var wrap = el("div", "dish-photo-wrap");
      var img = el("img", "dish-photo");
      img.alt = it.n; img.loading = "lazy"; img.src = "img/menu/" + it.id + ".jpg";
      img.onerror = function () { wrap.remove(); li.classList.remove("has-photo"); };
      wrap.appendChild(img);
      li.classList.add("has-photo"); li.appendChild(wrap);
    }
    var body = el("div", "dish-body");
    var row = el("div", "dish-row");
    row.appendChild(el("h3", "dish-name", it.n));
    var prices = el("div", "dish-prices");
    prices.appendChild(el("span", "dish-price", money(it.p)));
    if (it.pm) prices.appendChild(el("span", "dish-price menu", t("menu_word") + " " + money(it.pm)));
    row.appendChild(prices);
    body.appendChild(row);
    if (it.d) body.appendChild(el("p", "dish-desc", it.d[LANGS.indexOf(lang)]));
    if (it.t && it.t.length) {
      var tags = el("div", "tags");
      it.t.forEach(function (tg) { tags.appendChild(el("span", "tag tag-" + tg, t("tag_" + tg))); });
      body.appendChild(tags);
    }
    li.appendChild(body);
    return li;
  }
  function buildMenu() {
    var tabs = $("#tabs"), panels = $("#panels"); if (!tabs || !panels) return;
    tabs.textContent = ""; panels.textContent = "";
    if (!curMenu().some(function (c) { return c.c === activeCat; })) activeCat = curMenu()[0].c;
    var sw = $("#menu-switch"); sw.textContent = "";
    sw.appendChild(el("span", "menu-switch-label", t("menu_for")));
    var grp = el("div", "menu-switch-btns");
    D.SITE.locations.forEach(function (l) {
      var on = l.id === menuKey;
      var b = el("button", "loc-tab" + (on ? " active" : ""), L(l.name)); b.type = "button";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.addEventListener("click", function () { if (menuKey === l.id) return; menuKey = l.id; store("dalton-menu", l.id); buildMenu(); });
      grp.appendChild(b);
    });
    sw.appendChild(grp);
    curMenu().forEach(function (cat) {
      var on = cat.c === activeCat;
      var b = el("button", "tab" + (on ? " active" : ""), t("cat_" + cat.c));
      b.type = "button"; b.id = "tab-" + cat.c;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.setAttribute("aria-controls", "panel-" + cat.c);
      b.tabIndex = on ? 0 : -1;
      b.dataset.cat = cat.c;
      tabs.appendChild(b);

      var p = el("div", "panel" + (on ? " active" : ""));
      p.id = "panel-" + cat.c;
      p.setAttribute("role", "tabpanel");
      p.setAttribute("aria-labelledby", "tab-" + cat.c);
      if (cat.drinks) {
        var wrap = el("ul", "drinks");
        cat.drinks.forEach(function (d) {
          var li = el("li", "drink");
          if (PH.menu.indexOf(d[0]) > -1) {
            var im = el("img", "drink-photo");
            im.alt = d[1]; im.loading = "lazy"; im.src = "img/menu/" + d[0] + ".jpg";
            im.onerror = function () { im.remove(); };
            li.appendChild(im);
          }
          li.appendChild(el("span", "drink-name", d[1]));
          li.appendChild(el("span", "drink-price", money(d[2])));
          wrap.appendChild(li);
        });
        p.appendChild(wrap);
      } else {
        if (cat.note) p.appendChild(el("p", "panel-note", t(cat.note)));
        var list = el("ul", "dishes");
        cat.items.forEach(function (it) { list.appendChild(dishCard(it)); });
        p.appendChild(list);
      }
      panels.appendChild(p);
    });
  }
  function selectCat(c, focus) {
    activeCat = c;
    $$(".tab").forEach(function (b) {
      var on = b.dataset.cat === c;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
      if (on) { try { b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); } catch (e) {} }
    });
    $$(".panel").forEach(function (p) { p.classList.toggle("active", p.id === "panel-" + c); });
  }
  function initTabs() {
    var tabs = $("#tabs"); if (!tabs) return;
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab"); if (b) selectCat(b.dataset.cat);
    });
    tabs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = curMenu().map(function (c) { return c.c; });
      var i = list.indexOf(activeCat);
      i = (i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
      selectCat(list[i], true);
      e.preventDefault();
    });
  }

  /* ---------- gallery (only with photos) ---------- */
  function buildGallery() {
    if (!PH.gallery || !$("#gallery")) return;
    var grid = $("#gallery-grid");
    $("#gallery").hidden = false; $("#nav-gallery").hidden = false;
    var visit = $("#visit"); visit.classList.remove("saw-cream"); visit.classList.add("saw-deep");
    for (var i = 1; i <= PH.gallery; i++) {
      var fig = el("figure", "tile");
      var img = el("img"); img.src = "img/gallery/" + i + ".jpg"; img.alt = "Dalton Eat's"; img.loading = "lazy";
      fig.appendChild(img);
      (function (src) { fig.addEventListener("click", function () { openLightbox(src); }); })(img.src);
      grid.appendChild(fig);
    }
  }
  function openLightbox(src) {
    var dlg = $("#lightbox");
    $("img", dlg).src = src;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function initLightbox() {
    var dlg = $("#lightbox"); if (!dlg) return;
    dlg.addEventListener("click", function () { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); });
  }

  /* ---------- hours, status, contact ---------- */
  function dayName(d) {
    var ref = new Date(Date.UTC(2023, 0, 1 + d)); // 2023-01-01 is a Sunday
    try { return new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" }).format(ref); }
    catch (e) { return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d]; }
  }
  function nowInZone() {
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: S.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      return { day: map[o.weekday], min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  function toMin(s) { var a = s.split(":"); return parseInt(a[0], 10) * 60 + parseInt(a[1], 10); }

  var LOCS = S.locations, loc = 0;
  function L(v) { return Array.isArray(v) ? v[LANGS.indexOf(lang)] : v; }
  function activeSlot(h, min) {
    for (var i = 0; h && !h.closed && i < h.length; i++) if (min >= toMin(h[i][0]) && min < (toMin(h[i][1]) || 1440)) return h[i];
    return null;
  }
  function fmtSlots(h) { return !h || h.closed ? t("closed_day") : h.map(function (s) { return s[0] + "–" + s[1]; }).join(", "); }

  function buildHours() {
    var ul = $("#hours"); if (!ul) return; ul.textContent = "";
    var today = nowInZone().day, hours = LOCS[loc].hours;
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var li = el("li", d === today ? "today" : "");
      li.appendChild(el("span", "day", dayName(d)));
      li.appendChild(el("span", "time", fmtSlots(hours[d])));
      ul.appendChild(li);
    });
    updateStatus();
  }
  function updateStatus() {
    var n = nowInZone(), slot = activeSlot(LOCS[loc].hours[n.day], n.min);
    var box = $("#status"); if (!box) return;
    box.className = "status " + (slot ? "is-open" : "is-closed");
    box.textContent = "";
    box.appendChild(el("i", "dot"));
    box.appendChild(document.createTextNode(slot ? t("open_now").replace("{t}", slot[1]) : t("closed_now")));
  }

  function mapUrl(q) { return "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=16&output=embed"; }
  function setLoc(i) {
    loc = i;
    $$("#loc-tabs .loc-tab").forEach(function (b, k) { b.classList.toggle("active", k === i); b.setAttribute("aria-selected", k === i ? "true" : "false"); });
    $$(".location").forEach(function (b, k) { b.classList.toggle("active", k === i); });
    var src = mapUrl(LOCS[i].mapQuery);
    if ($("#map").getAttribute("src") !== src) $("#map").src = src;
    buildHours();
  }

  function orderButtons(host) {
    if (!host) return;
    host.textContent = "";
    S.orders.forEach(function (o) {
      var card = el("div", "order-card " + o.cls);
      var br = el("img", "order-logo");
      br.src = "img/" + (o.cls === "uber" ? "ubereats" : "wolt") + "-logo.png"; br.alt = o.label;
      card.appendChild(br);
      var row = el("div", "order-links");
      o.links.forEach(function (lk) {
        var l = LOCS.filter(function (x) { return x.id === lk.loc; })[0];
        var a = el("a", "order-pill", L(l.name));
        a.href = lk.url; a.target = "_blank"; a.rel = "noopener";
        row.appendChild(a);
      });
      card.appendChild(row);
      host.appendChild(card);
    });
  }

  function buildContact() {
    var tabs = $("#loc-tabs"); if (!tabs) return; tabs.textContent = "";
    var host = $("#locations"); host.textContent = "";
    LOCS.forEach(function (l, i) {
      var tb = el("button", "loc-tab", L(l.name)); tb.type = "button"; tb.setAttribute("role", "tab");
      tb.addEventListener("click", function () { setLoc(i); });
      tabs.appendChild(tb);

      var box = el("div", "location");
      box.appendChild(el("h4", "loc-name", L(l.name)));
      var p = el("p", "line"); p.appendChild(icon("i-pin"));
      var sp = el("span"); l.address.forEach(function (line, k) { if (k) sp.appendChild(document.createElement("br")); sp.appendChild(document.createTextNode(line)); });
      p.appendChild(sp); box.appendChild(p);
      if (l.phone) {
        var ph = el("p", "line"); ph.appendChild(icon("i-phone"));
        var pa = el("a", "", l.phone); pa.href = "tel:" + l.phoneHref; ph.appendChild(pa); box.appendChild(ph);
      }
      var act = el("div", "actions");
      var d = el("a", "btn small ghost-light", t("btn_dir")); d.target = "_blank"; d.rel = "noopener";
      d.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(l.mapQuery); act.appendChild(d);
      if (l.phone) { var c = el("a", "btn small ghost-light", t("btn_call")); c.href = "tel:" + l.phoneHref; act.appendChild(c); }
      var m = el("button", "btn small ghost-light", t("btn_map")); m.type = "button"; m.addEventListener("click", function () { setLoc(i); $("#map").scrollIntoView({ behavior: "smooth", block: "center" }); });
      act.appendChild(m);
      box.appendChild(act);
      host.appendChild(box);
    });
    if (S.email) {
      var e = el("p", "line"); e.appendChild(icon("i-mail"));
      var ea = el("a", "", S.email); ea.href = "mailto:" + S.email; e.appendChild(ea); host.appendChild(e);
    }
    setLoc(loc);
  }

  function jsonLd() {
    if (S.placeholder || !$("#locations")) return;
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var graph = LOCS.map(function (l) {
      var spec = [];
      Object.keys(l.hours).forEach(function (d) {
        (l.hours[d].closed ? [] : l.hours[d]).forEach(function (s) { spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: days[d], opens: s[0], closes: s[1] }); });
      });
      var o = {
        "@type": "Restaurant", name: S.name + " " + l.city, servesCuisine: ["Burgers", "American", "Tex-Mex"], priceRange: "€€",
        address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: l.city, postalCode: l.postalCode, addressCountry: "LU" },
        openingHoursSpecification: spec
      };
      if (l.phone) o.telephone = l.phone;
      return o;
    });
    var s = document.createElement("script"); s.type = "application/ld+json";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    document.head.appendChild(s);
  }

  /* ---------- language ---------- */
  function render() { applyStatic(); buildMarquee(); buildMenu(); orderButtons($("#order-buttons")); buildContact(); buildRewards(); if (lastPts) showPts(lastPts); }
  function setLang(l) { lang = l; store("dalton-lang", l); render(); }
  function detectLang() {
    var saved = store("dalton-lang");
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    return "fr"; // French by default; visitors can switch to English or German
  }

  /* ---------- page behaviour ---------- */
  function initHeader() {
    var header = $(".site-header"), btn = $(".nav-toggle");
    function onScroll() { header.classList.toggle("scrolled", window.scrollY > 30); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    btn.addEventListener("click", function () {
      var o = header.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", o ? "true" : "false");
    });
    $$(".nav a").forEach(function (a) { a.addEventListener("click", function () {
      header.classList.remove("nav-open"); btn.setAttribute("aria-expanded", "false");
    }); });
    $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
  }
  function initReveal() {
    var items = $$(".reveal");
    var showAll = function () { items.forEach(function (i) { i.classList.add("in"); }); };
    setTimeout(showAll, 2500);
    if (!("IntersectionObserver" in window)) { items.forEach(function (i) { i.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.documentElement.classList.add("reveal-on");
    items.forEach(function (i) { io.observe(i); });
  }

  function initJump() {
    $$('a[href="#order"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = $("#order"); if (!t || !t.scrollIntoView) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth", block: "center" });
        var nav = $(".site-header"); if (nav) nav.classList.remove("nav-open");
      });
    });
  }


  /* ---------- my points ---------- */
  var lastPts = null;
  function fmt(str, o) { return str.replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function buildRewards() {
    var ul = $("#rewards-list"); if (!ul) return; ul.textContent = "";
    var have = lastPts && lastPts.found ? lastPts.points : -1;
    (S.rewards || []).forEach(function (r) {
      var li = el("li", have >= r.pts ? "got" : "");
      li.appendChild(el("b", "", r.pts + " " + t("pts_unit")));
      li.appendChild(el("span", "", L(r.t).replace(/^./, function (c) { return c.toUpperCase(); })));
      ul.appendChild(li);
    });
  }
  function normalizePhone(cc, raw) {
    raw = String(raw || "").trim();
    var digits = raw.replace(/\D/g, "");
    if (raw.charAt(0) === "+") return "+" + digits;
    if (digits.indexOf("00") === 0) return "+" + digits.slice(2);
    return cc + digits.replace(/^0+/, "");
  }
  function showPts(data, err) {
    var box = $("#pts-result"); box.hidden = false; box.textContent = ""; box.className = "pts-result";
    if (err) { box.classList.add("error"); box.textContent = t(err); return; }
    if (!data.found) { box.classList.add("error"); box.textContent = t("pts_notfound"); return; }
    if (data.demo) box.appendChild(el("div", "pts-demo", t("pts_demo")));
    box.appendChild(el("div", "pts-hello", fmt(t("pts_welcome"), { n: data.name })));
    var c = el("div", "pts-count");
    if (data.points === 1) c.textContent = t("pts_have1");
    else { c.appendChild(el("b", "", String(data.points))); c.appendChild(document.createTextNode(" " + t("pts_unit"))); }
    box.appendChild(c);
    var rewards = (S.rewards || []).slice().sort(function (a, b) { return a.pts - b.pts; });
    var next = rewards.filter(function (r) { return r.pts > data.points; })[0];
    var can = rewards.filter(function (r) { return r.pts <= data.points; }).pop();
    var top = rewards.length ? rewards[rewards.length - 1].pts : 0;
    if (top) {
      var bar = el("div", "pts-bar"); var fill = el("i"); fill.style.width = Math.min(100, Math.round(data.points / top * 100)) + "%"; bar.appendChild(fill); box.appendChild(bar);
    }
    if (can) box.appendChild(el("p", "pts-hint", fmt(t("pts_can"), { r: L(can.t) })));
    if (next) box.appendChild(el("p", "pts-hint", fmt(t("pts_next"), { d: next.pts - data.points, r: L(next.t) })));
  }
  /* Example data (until the real points system is connected): same number, same result */
  function demoPoints(phone) {
    var h = 0; for (var i = 0; i < phone.length; i++) h = (h * 31 + phone.charCodeAt(i)) >>> 0;
    var names = ["Karim", "Sofia", "Lucas", "Amira", "Noah", "Lina", "Yanis", "Mia"];
    return { found: true, demo: true, name: names[h % names.length], points: 20 + (h >>> 3) % 300 };
  }
  function initPoints() {
    var form = $("#pts-form"); if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var phone = normalizePhone($("#pts-cc").value, $("#pts-number").value);
      if (!/^\+\d{8,15}$/.test(phone)) { lastPts = null; showPts(null, "pts_badphone"); buildRewards(); return; }
      if (S.pointsDemo) { lastPts = demoPoints(phone); showPts(lastPts); buildRewards(); return; }
      var btn = $("#pts-btn"); btn.disabled = true;
      fetch("/api/points", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ phone: phone }) })
        .then(function (r) { return r.json().then(function (d) { return { s: r.status, d: d }; }); })
        .then(function (x) {
          btn.disabled = false;
          if (x.s === 429) { showPts(null, "pts_toomany"); return; }
          if (x.s !== 200) { showPts(null, x.s === 400 ? "pts_badphone" : "pts_error"); return; }
          lastPts = x.d; showPts(x.d); buildRewards();
        })
        .catch(function () { btn.disabled = false; showPts(null, "pts_error"); });
    });
    $("#pts-number").addEventListener("input", function () { var r = $("#pts-result"); if (r) r.hidden = true; });
  }

  /* in-page links without leaving "#something" in the address bar */
  function initAnchors() {
    $$('a[href^="#"]').forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      if (!id || id === "order") return;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
        else { var t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }
        var nav = $(".site-header"); if (nav) nav.classList.remove("nav-open");
        try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
      });
    });
  }

  function init() {
    lang = detectLang();
    buildGallery(); initTabs(); initLightbox(); initHeader();
    $("#year").textContent = new Date().getFullYear();
    render(); initReveal(); jsonLd(); initJump(); initAnchors(); initPoints();
    setInterval(updateStatus, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
