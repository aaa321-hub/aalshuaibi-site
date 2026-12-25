#!/usr/bin/env python3
"""Site checks, run by GitHub Actions on every change (and by hand: python3 tools/check.py).

1. Every local link and file reference in every page points to a file that exists.
2. Every JSON-LD block, the sitemap and content.js parse.
3. No banned words from the site rules (metrology, KFUPM, DARPA) appear on any page.
4. With --a11y: loads the main pages in a headless browser, runs axe, and fails on any
   accessibility violation or script error. Needs: pip install playwright; playwright install chromium;
   npm i axe-core (looked up in ./node_modules or $AXE_PATH).
"""
import glob, html, json, os, re, subprocess, sys, xml.dom.minidom
from urllib.parse import urlsplit, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
problems = []
pages = [p for p in glob.glob('**/*.html', recursive=True) if not p.startswith(('node_modules/', 'tools/'))]

# 1. local references
for page in pages:
    s = open(page, encoding='utf-8').read()
    base = os.path.dirname(page)
    for attr, url in re.findall(r'\b(href|src|data-full)="([^"]+)"', s):
        url = html.unescape(url)
        if re.match(r'^(https?:|mailto:|tel:|data:|#|javascript:)', url): continue
        path = unquote(urlsplit(url).path)
        if not path: continue
        target = os.path.normpath(path.lstrip('/')) if path.startswith('/') else os.path.normpath(os.path.join(base, path))
        if target.endswith('/') or os.path.isdir(target): target = os.path.join(target, 'index.html')
        if target == '.': target = 'index.html'
        if not os.path.exists(target): problems.append('%s: broken %s="%s"' % (page, attr, url))

# 1b. images named in the data files (news photos are opened as "img/" + name, thumbnails as img/t/<name>.webp)
for js in ['content.js', 'content.ar.js']:
    for n in set(re.findall(r'"([A-Za-z0-9_-]+\.(?:jpg|jpeg|png|webp))"', open(js, encoding='utf-8').read())):
        if not os.path.exists('img/' + n): problems.append('%s: image img/%s is missing' % (js, n))
        t = 'img/t/' + re.sub(r'\.(jpg|jpeg|png)$', '.webp', n)
        if not os.path.exists(t): problems.append('%s: thumbnail %s is missing' % (js, t))

# 2. structured data
for page in pages:
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', open(page, encoding='utf-8').read(), re.S):
        try: json.loads(block)
        except Exception as e: problems.append('%s: JSON-LD does not parse (%s)' % (page, e))
try: xml.dom.minidom.parse('sitemap.xml')
except Exception as e: problems.append('sitemap.xml does not parse (%s)' % e)
for js in ['content.js', 'content.ar.js', 'bib.js', 'map-data.js']:
    if os.path.exists(js):
        r = subprocess.run(['node', '--check', js], capture_output=True, text=True)
        if r.returncode: problems.append('%s: %s' % (js, r.stderr.strip()[:200]))

# 3. site rules
BANNED = re.compile(r'\b(metrology|KFUPM|DARPA)\b', re.I)
for f in pages + ['content.js', 'content.ar.js']:
    text = open(f, encoding='utf-8').read()
    text = re.sub(r'<script type="application/ld\+json">.*?</script>', '', text, flags=re.S)
    for m in BANNED.finditer(text):
        problems.append('%s: banned word "%s"' % (f, m.group(0)))

# 4. accessibility and script errors
if '--a11y' in sys.argv:
    import http.server, threading, functools
    from playwright.sync_api import sync_playwright
    axe_path = os.environ.get('AXE_PATH', 'node_modules/axe-core/axe.min.js')
    axe = open(axe_path).read()
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8799), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    views = ['#home', '#research', '#lab', '#projects', '#contact']
    with sync_playwright() as p:
        b = p.chromium.launch()
        for u in ['/', '/ar/', '/nanocapture/', '/nanocapture/ar/', '/aquapurge/', '/aquapurge/ar/', '/energetech/', '/energetech/ar/', '/404.html', '/privacy/']:
            pg = b.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.route(re.compile(r'goatcounter|gc\.zgo\.at'), lambda r: r.abort())
            pg.goto('http://127.0.0.1:8799' + u); pg.wait_for_timeout(500)
            for theme in ['dark', 'light']:
                pg.emulate_media(color_scheme=theme, reduced_motion='reduce')
                for v in (views if u in ('/', '/ar/') else ['#home', '#contact']):
                    pg.evaluate("location.hash = %r" % v); pg.wait_for_timeout(450)
                    pg.add_script_tag(content=axe)
                    for vio in pg.evaluate("async () => (await axe.run(document, {resultTypes: ['violations']})).violations.map(v => v.id + ' x' + v.nodes.length)"):
                        problems.append('%s %s %s: accessibility %s' % (u, theme, v, vio))
            for w in [320, 1440]:
                pg.set_viewport_size({'width': w, 'height': 800})
                if pg.evaluate("document.documentElement.scrollWidth - innerWidth") > 0:
                    problems.append('%s: sideways scroll at %d px' % (u, w))
            problems += ['%s: script error %s' % (u, e) for e in errs]
            pg.close()
        b.close()
    srv.shutdown()

print('%d pages checked' % len(pages))
if problems:
    print('PROBLEMS (%d):' % len(problems)); [print(' -', x) for x in sorted(set(problems))]
    sys.exit(1)
print('All checks passed.')
