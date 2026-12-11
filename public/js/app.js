(function () {
  "use strict";
  var D = window.DALTON, S = D.SITE, T = D.I18N, PH = D.PHOTOS || { menu: [], gallery: 0 };
  var LANGS = ["en", "fr", "de"];
  var lang = "en";
  var activeCat = D.MENU[0].c;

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
      en: "Dalton Eat's in Esch-sur-Alzette: halal smash burgers, Philly's, crousty rice and sharing boxes. Menu, opening hours and directions.",
      fr: "Dalton Eat's à Esch-sur-Alzette : smash burgers halal, Philly's, riz crousty et box à partager. Carte, horaires et accès.",
      de: "Dalton Eat's in Esch-sur-Alzette: Halal Smash Burger, Philly's, Crousty Reis und Sharing-Boxen. Karte, Öffnungszeiten und Anfahrt."
    };
    var m = $('meta[name="description"]'); if (m) m.setAttribute("content", desc[lang]);
    document.title = "Dalton Eat's | " + t("hero_kicker");
  }

  /* ---------- marquee ---------- */
  function buildMarquee() {
    var track = $(".marquee-track");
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
      img.alt = it.n; img.loading = "lazy"; img.src = "img/menu/" + it.id + ".webp";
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
    var tabs = $("#tabs"), panels = $("#panels");
    tabs.textContent = ""; panels.textContent = "";
    D.MENU.forEach(function (cat) {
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
            im.alt = d[1]; im.loading = "lazy"; im.src = "img/menu/" + d[0] + ".webp";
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
    var tabs = $("#tabs");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab"); if (b) selectCat(b.dataset.cat);
    });
    tabs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = D.MENU.map(function (c) { return c.c; });
      var i = list.indexOf(activeCat);
      i = (i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
      selectCat(list[i], true);
      e.preventDefault();
    });
  }

  /* ---------- gallery (only with photos) ---------- */
  function buildGallery() {
    if (!PH.gallery) return;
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
    var dlg = $("#lightbox");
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

  function buildHours() {
    var ul = $("#hours"); ul.textContent = "";
    var today = nowInZone().day;
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var h = S.hours[d];
      var li = el("li", d === today ? "today" : "");
      li.appendChild(el("span", "day", dayName(d)));
      li.appendChild(el("span", "time", h.closed ? t("closed_day") : h.open + " – " + h.close));
      ul.appendChild(li);
    });
    updateStatus();
  }
  function updateStatus() {
    var n = nowInZone(), h = S.hours[n.day];
    var open = h && !h.closed && n.min >= toMin(h.open) && n.min < toMin(h.close);
    var box = $("#status");
    box.className = "status " + (open ? "is-open" : "is-closed");
    box.textContent = "";
    box.appendChild(el("i", "dot"));
    box.appendChild(document.createTextNode(open ? t("open_now").replace("{t}", h.close) : t("closed_now")));
  }

  function buildContact() {
    var addr = $("#addr"); addr.textContent = "";
    S.address.forEach(function (line, i) {
      if (i) addr.appendChild(document.createElement("br"));
      addr.appendChild(document.createTextNode(line));
    });
    var extra = $("#contact-extra");
    if (S.phone) {
      var p = el("p", "line"); p.appendChild(icon("i-phone"));
      var a = el("a", "", S.phone); a.href = "tel:" + S.phoneHref; p.appendChild(a); extra.appendChild(p);
      var c = $("#btn-call"); c.hidden = false; c.href = "tel:" + S.phoneHref;
    }
    if (S.email) {
      var m = el("p", "line"); m.appendChild(icon("i-mail"));
      var ma = el("a", "", S.email); ma.href = "mailto:" + S.email; m.appendChild(ma); extra.appendChild(m);
      var b = $("#btn-mail"); b.hidden = false; b.href = "mailto:" + S.email;
    }
    var q = encodeURIComponent(S.mapQuery);
    $("#btn-dir").href = "https://www.google.com/maps/search/?api=1&query=" + q;
    $("#map").src = "https://maps.google.com/maps?q=" + q + "&z=16&output=embed";
    $$(".order-link").forEach(function (a) { a.href = S.orderUrl; });
  }

  function jsonLd() {
    if (S.placeholder) return;
    var data = {
      "@context": "https://schema.org", "@type": "Restaurant", name: S.name,
      servesCuisine: ["Burgers", "American", "Tex-Mex"], priceRange: "€€",
      url: location.origin,
      address: { "@type": "PostalAddress", streetAddress: S.address[0], addressLocality: "Esch-sur-Alzette", postalCode: "L-4210", addressCountry: "LU" },
      openingHoursSpecification: Object.keys(S.hours).filter(function (d) { return !S.hours[d].closed; }).map(function (d) {
        return { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d], opens: S.hours[d].open, closes: S.hours[d].close };
      })
    };
    if (S.phone) data.telephone = S.phone;
    if (S.email) data.email = S.email;
    var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  /* ---------- language ---------- */
  function render() { applyStatic(); buildMarquee(); buildMenu(); buildHours(); }
  function setLang(l) { lang = l; store("dalton-lang", l); render(); }
  function detectLang() {
    var saved = store("dalton-lang");
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : "en";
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

  function init() {
    lang = detectLang();
    buildGallery(); buildContact(); initTabs(); initLightbox(); initHeader();
    $("#year").textContent = new Date().getFullYear();
    render(); initReveal(); jsonLd();
    setInterval(updateStatus, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
