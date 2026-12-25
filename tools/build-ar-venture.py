#!/usr/bin/env python3
"""Build the Arabic copies of the venture sites: <venture>/ar/index.html.

Usage: NODE_PATH=/path/to/node_modules python3 tools/build-ar-venture.py
Strings live in tools/ar_ventures.py. The English page is the source; rerun after any edit.
The English page's language link (class="vlang") is added here too if missing.
"""
import html, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import ar_ventures as AV

def janus(css):
    p = subprocess.run(['node', '-e', 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(require("cssjanus").transform(s)))'],
                       input=css, capture_output=True, text=True, check=True)
    return p.stdout

FLAG = '<img class="flag" src="%s" alt="" width="20" height="15">'
LANG_CSS = (".vlang { display: inline-flex; align-items: center; gap: 0.4rem; text-decoration: none; }"
            " .vlang .flag { width: 20px; height: 15px; border-radius: 2px; box-shadow: 0 0 0 1px rgba(0,0,0,.15); }")
AR_CSS = ('html[lang="ar"] { --display: "IBM Plex Sans Arabic", "Archivo", Arial, sans-serif; --body: "IBM Plex Sans Arabic", "Source Serif 4", Georgia, serif; --mono: "IBM Plex Sans Arabic", "IBM Plex Mono", monospace; }'
          ' html[lang="ar"] *, html[lang="ar"] *::before, html[lang="ar"] *::after { letter-spacing: 0 !important; text-transform: none !important; }'
          ' html[lang="ar"] h1, html[lang="ar"] h2, html[lang="ar"] h3 { line-height: 1.3; font-stretch: normal; }'
          ' html[lang="ar"] body { line-height: 1.75; }'
          ' html[lang="ar"] svg { direction: ltr; }')
FONTS = ''.join("@font-face{font-family:'IBM Plex Sans Arabic';font-style:normal;font-display:swap;font-weight:%d;src:url(../../fonts/plex-arabic-%d.woff2) format('woff2');}" % (w, w) for w in (400, 600, 700))

def en_link(s):
    """Add the English page's link to Arabic, once."""
    if 'class="vlang"' in s: return s
    a = '<a class="vlang" href="ar/" lang="ar" hreflang="ar">' + FLAG % '../img/flags/sa.svg' + 'عربي</a>'
    s = re.sub(r'(<nav class="nav" aria-label="Main">[\s\S]*?)(\n    </nav>)', lambda m: m.group(1) + '\n      ' + a + m.group(2), s, count=1)
    s = s.replace('</style>', LANG_CSS + '\n</style>', 1)
    s = s.replace('<link rel="canonical"', '<link rel="alternate" hreflang="ar" href="https://aalshuaibi.com/%s/ar/">\n<link rel="canonical"' % VNAME, 1)
    return s

for VNAME, D in AV.V.items():
    path = os.path.join(ROOT, VNAME, 'index.html')
    src = open(path, encoding='utf-8').read()
    src2 = en_link(src)
    if src2 != src: open(path, 'w', encoding='utf-8').write(src2); print(VNAME, ': English language link added')
    src = src2
    TEXT = dict(AV.COMMON); TEXT.update(D['TEXT'])
    ATTR = dict(AV.COMMON); ATTR.update(D['ATTR']); ATTR[TEXT.get(VNAME, '')] = ''
    missing, used = [], set()

    def fix_attrs(tag):
        def path_(m):
            k, v = m.group(1), m.group(2)
            if v.startswith('../'): v = '../' + v
            elif v == '/': v = '/ar/'
            elif v == 'ar/': v = './'
            return '%s="%s"' % (k, v)
        tag = re.sub(r'\b(src|href)="([^"]*)"', path_, tag)
        def tr(m):
            k, v = m.group(1), m.group(2)
            key = ' '.join(html.unescape(v).split())
            if key in ATTR and ATTR[key]: return '%s="%s"' % (k, html.escape(ATTR[key]))
            if re.search(r'[A-Za-z]{3} [A-Za-z]', key) and key not in AV.COMMON_KEEP and not key.startswith('http'):
                missing.append('@%s: %s' % (k, key))
            return m.group(0)
        return re.sub(r'\b(aria-label|title|placeholder|alt|content)="([^"]*)"', tr, tag)

    def fix_text(t):
        key = ' '.join(html.unescape(t).split())
        if not key: return t
        if key in TEXT:
            lead = t[:len(t) - len(t.lstrip())]; trail = t[len(t.rstrip()):]
            return lead + html.escape(TEXT[key], quote=False) + trail
        if re.search(r'[A-Za-z]{2}', key) and key not in AV.COMMON_KEEP: missing.append(key)
        return t

    def markup(chunk):
        out, pos = [], 0
        for m in re.finditer(r'<[^>]+>', chunk):
            out.append(fix_text(chunk[pos:m.start()])); out.append(fix_attrs(m.group(0))); pos = m.end()
        out.append(fix_text(chunk[pos:]))
        return ''.join(out)

    JS = AV.COMMON_JS + D['JS']
    def script(body):
        body = re.sub(r'var titles = \{[^}]*\}', 'var titles = ' + D['titles'], body, count=1) if 'var titles' in body else body
        for a, b in JS:
            if a in body: body = body.replace(a, b); used.add(a)
        return body

    s = src.replace('CO<sub>2</sub>', 'CO₂').replace('H<sub>2</sub>O', 'H₂O')
    s = s.replace('<html lang="en">', '<html lang="ar" dir="rtl">', 1)
    base = 'https://aalshuaibi.com/%s/' % VNAME
    s = s.replace('<link rel="canonical" href="%s">' % base, '<link rel="canonical" href="%sar/">' % base, 1)
    s = s.replace('<link rel="alternate" hreflang="ar" href="%sar/">' % base, '<link rel="alternate" hreflang="en" href="%s">' % base, 1)
    s = s.replace('<meta property="og:url" content="%s">' % base, '<meta property="og:url" content="%sar/">\n<meta property="og:locale" content="ar_SA">' % base, 1)
    # language link: Arabic page points back to English
    s = re.sub(r'<a class="vlang" href="ar/" lang="ar" hreflang="ar">.*?</a>',
               '<a class="vlang" href="\x01EN\x01" lang="en" hreflang="en">' + FLAG.replace('src="%s"', 'src="\x02USFLAG\x02"') + 'English</a>', s, count=1)

    parts, pos = [], 0
    for m in re.finditer(r'(<style[^>]*>)([\s\S]*?)(</style>)|(<script[^>]*>)([\s\S]*?)(</script>)', s):
        parts.append(markup(s[pos:m.start()]))
        if m.group(1):
            parts.append(m.group(1) + janus(m.group(2)) + FONTS + AR_CSS + m.group(3))
        else:
            ot = fix_attrs(m.group(4)); body = m.group(5)
            if 'application/ld+json' not in ot: body = script(body)
            parts.append(ot + body + m.group(6))
        pos = m.end()
    parts.append(markup(s[pos:]))
    out = ''.join(parts).replace('\x01EN\x01', '../').replace('\x02USFLAG\x02', '../../img/flags/us.svg')
    os.makedirs(os.path.join(ROOT, VNAME, 'ar'), exist_ok=True)
    open(os.path.join(ROOT, VNAME, 'ar', 'index.html'), 'w', encoding='utf-8').write(out)
    miss = sorted(set(missing)); nf = [a for a, b in JS if a not in used]
    print('%s/ar/index.html written, %d KB; untranslated %d; script pairs not found %d' % (VNAME, len(out) // 1024, len(miss), len(nf)))
    for x in miss: print('   -', x[:140])
    for x in nf: print('   js-', x[:140])
