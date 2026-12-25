#!/usr/bin/env python3
"""Builds ar/index.html (the full Arabic site) from index.html.

  python3 tools/build-ar.py

Needs node with the cssjanus package (npm i cssjanus) to mirror the styles
right to left; set NODE_PATH to its node_modules folder.
Text comes from tools/ar_strings.py, list content from content.ar.js.
The script prints any English text it could not translate, so new English
lines are easy to spot.
"""
import html, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import ar_strings as A

src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
missing, unused_js = [], []

def janus(css):
    p = subprocess.run(['node', '-e', 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(require("cssjanus").transform(s)))'],
                       input=css, capture_output=True, text=True, check=True)
    return p.stdout

LOCAL = re.compile(r'^(img/|fonts/|content\.js|map-data\.js|bib\.js|favicon|apple-touch|AlShuaibi|nanocapture/|energetech/|aquapurge/)')

def fix_attrs(tag):
    # local paths get ../ ; translatable attributes get Arabic
    def path(m):
        k, v = m.group(1), m.group(2)
        if LOCAL.match(v): v = '../' + v
        if re.match(r'^\.\./(nanocapture|aquapurge|energetech)/$', v): v += 'ar/'
        return '%s="%s"' % (k, v)
    tag = re.sub(r'\b(src|href|data-full)="([^"]*)"', path, tag)
    def tr(m):
        k, v = m.group(1), m.group(2)
        key = ' '.join(html.unescape(v).split())
        if key in A.ATTR: return '%s="%s"' % (k, html.escape(A.ATTR[key]))
        if re.search(r'[A-Za-z]{3}', key) and key not in A.KEEP and not key.startswith('http') and k != 'content':
            missing.append('@%s: %s' % (k, key))
        if k == 'content' and key and re.search(r'[A-Za-z]{3} [A-Za-z]', key) and key not in A.KEEP and key not in A.ATTR:
            missing.append('@content: %s' % key)
        return m.group(0)
    return re.sub(r'\b(aria-label|title|placeholder|alt|content)="([^"]*)"', tr, tag)

def fix_text(t):
    key = ' '.join(html.unescape(t).split())
    if not key: return t
    if key in A.TEXT:
        lead = t[:len(t) - len(t.lstrip())]; trail = t[len(t.rstrip()):]
        v = A.TEXT[key]
        v = v[5:] if v.startswith('html:') else html.escape(v, quote=False)
        return lead + v + trail
    if re.search(r'[A-Za-z]{2}', key) and key not in A.KEEP:
        missing.append(key)
    return t

def markup(chunk):
    out, pos = [], 0
    for m in re.finditer(r'<[^>]+>', chunk):
        out.append(fix_text(chunk[pos:m.start()]))
        out.append(fix_attrs(m.group(0)))
        pos = m.end()
    out.append(fix_text(chunk[pos:]))
    return ''.join(out)

used_js = set()
def script(body):
    for a, b in A.JS:
        if a in body: body = body.replace(a, b); used_js.add(a)
    return body

# RAW, page-level changes
EN_MENU = re.search(r'<details class="lang-menu lang-btn">.*?</details>', src).group(0)
AR_MENU = ('<details class="lang-menu lang-btn"><summary class="theme-btn" aria-label="اللغة: العربية. اختر اللغة">'
           '<img class="flag" src="../img/flags/sa.svg" alt="" width="20" height="15"><span class="caret" aria-hidden="true">▾</span></summary>'
           '<ul><li><a href="../" lang="en" hreflang="en"><img class="flag" src="../img/flags/us.svg" alt="" width="20" height="15">English</a></li>'
           '<li><a href="./" lang="ar" hreflang="ar" aria-current="page"><img class="flag" src="../img/flags/sa.svg" alt="" width="20" height="15">عربي</a></li></ul></details>')
s = src.replace(EN_MENU, '\x00MENU\x00')
for a, b in getattr(A, 'RAW', []):
    if a not in s: print('RAW not found:', a[:80])
    s = s.replace(a, b)
s = s.replace('<html lang="en">', '<html lang="ar" dir="rtl">', 1)
s = s.replace('<link rel="canonical" href="https://aalshuaibi.com/">', '<link rel="canonical" href="https://aalshuaibi.com/ar/">', 1)
s = s.replace('<meta property="og:url" content="https://aalshuaibi.com/">', '<meta property="og:url" content="https://aalshuaibi.com/ar/">\n<meta property="og:locale" content="ar_SA">', 1)
s = re.sub(r'<script src="content\.js\?v=([^"]+)"></script>', r'<script src="../content.js?v=\1"></script>\n<script src="../content.ar.js?v=\1"></script>', s, count=1)
s = re.sub(r'var PD = \[.*?\];', lambda m: A.PD_AR, s, count=1, flags=re.S)

# walk the document: style, script, markup
parts, pos = [], 0
for m in re.finditer(r'(<style[^>]*>)([\s\S]*?)(</style>)|(<script[^>]*>)([\s\S]*?)(</script>)', s):
    parts.append(markup(s[pos:m.start()]))
    if m.group(1):
        css = janus(m.group(2)).replace('url(fonts/', 'url(../fonts/').replace('url("fonts/', 'url("../fonts/')
        parts.append(m.group(1) + css + m.group(3))
    else:
        open_tag = fix_attrs(m.group(4))
        body = m.group(5)
        if 'application/ld+json' not in open_tag: body = script(body)
        parts.append(open_tag + body + m.group(6))
    pos = m.end()
parts.append(markup(s[pos:]))
out = ''.join(parts).replace('\x00MENU\x00', AR_MENU)

FONTS = ("@font-face{font-family:'IBM Plex Sans Arabic';font-style:normal;font-display:swap;font-weight:400;src:url(../fonts/plex-arabic-400.woff2) format('woff2');}"
         "@font-face{font-family:'IBM Plex Sans Arabic';font-style:normal;font-display:swap;font-weight:600;src:url(../fonts/plex-arabic-600.woff2) format('woff2');}"
         "@font-face{font-family:'IBM Plex Sans Arabic';font-style:normal;font-display:swap;font-weight:700;src:url(../fonts/plex-arabic-700.woff2) format('woff2');}")
i = max((m.end(2) for m in re.finditer(r'(<style>)([\s\S]*?)</style>', out) if '<noscript>' not in out[max(0, m.start() - 12):m.start()]),
        key=lambda e: e)
out = out[:i] + FONTS + A.CSS_AR + out[i:]
open(os.path.join(ROOT, 'ar', 'index.html'), 'w', encoding='utf-8').write(out)

m = sorted(set(x for x in missing if 'MENU' not in x))
unused_js = [a for a, b in A.JS if a not in used_js]
print('ar/index.html written,', len(out) // 1024, 'KB')
print('untranslated text (%d):' % len(m)); [print('  -', x[:120]) for x in m]; open('/tmp/ar_missing.json','w').write(json.dumps(m, ensure_ascii=False))
print('script replacements not found (%d):' % len(unused_js)); [print('  -', x[:120]) for x in unused_js]
