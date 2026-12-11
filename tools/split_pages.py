"""One-off helper: splits the single-page public/index.html into index/menu/points/visit.html.
(The generated HTML files are committed; there is no build step on deploy.)"""
import re, sys
src = open("public/index.html", encoding="utf-8").read()

def between(a, b):
    i = src.index(a); j = src.index(b, i)
    return src[i:j]

head_end = src.index("<main id=\"main\">") + len("<main id=\"main\">")
top = src[:head_end]
hero = between("<!-- ============ HERO", "<div class=\"marquee\">")
marquee = '<div class="marquee"><div class="marquee-track"></div></div>\n\n'
about = between("<!-- ============ ABOUT", "<!-- ============ MENU")
menu = between("<!-- ============ MENU", "<!-- ============ GALLERY")
points = between("<!-- ============ MY POINTS", "<!-- ============ VISIT")
visit = between("<!-- ============ VISIT", "</main>")
tail = src[src.index("</main>"):]

BAND = '''    <div class="order-band" id="order">
      <div><strong data-i18n="menu_more">Hungry? Order online</strong></div>
      <div class="order-buttons" id="order-buttons"></div>
    </div>
'''
# the band stays in the menu section; the other pages get their own copy at the end of the last container
menu_band_re = re.compile(r'    <div class="order-band" id="order">.*?</div>\n    </div>\n', re.S)
assert menu_band_re.search(menu)

def add_band(html):
    k = html.rindex("  </div>\n</section>")
    return html[:k] + BAND + html[k:]

hero = hero.replace('href="#menu"', 'href="/menu"')
pages = {
  "index.html":  ("Dalton Eat's | Cuisine western halal à Esch-sur-Alzette", "/", hero + marquee + add_band(about)),
  "menu.html":   ("La carte | Dalton Eat's", "/menu", menu),
  "points.html": ("Mes points | Dalton Eat's", "/points", add_band(points)),
  "visit.html":  ("Venez nous voir | Dalton Eat's", "/visit", add_band(visit)),
}
for fn, (title, path, body) in pages.items():
    t = top
    t = re.sub(r"<title>.*?</title>", "<title>%s</title>" % title.replace("&", "&amp;"), t)
    t = re.sub(r'(<meta property="og:title" content=")[^"]*', r"\g<1>" + title, t)
    t = t.replace('<a class="brand" href="#top"', '<a class="brand" href="/"')
    for h, p in (("#menu", "/menu"), ("#points", "/points"), ("#visit", "/visit")):
        cur = ' aria-current="page"' if p == path else ""
        t = t.replace('<a href="%s" data-i18n' % h, '<a href="%s"%s data-i18n' % (p, cur))
    if path != "/":
        t = t.replace('<body>', '<body class="sub" data-page="%s">' % path.strip('/'))
    html = t + "\n\n" + body + "\n" + tail
    open("public/" + fn, "w", encoding="utf-8").write(html)
    print(fn, len(html))
