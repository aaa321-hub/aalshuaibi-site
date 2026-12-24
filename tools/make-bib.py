#!/usr/bin/env python3
"""Writes bib.js (BibTeX for each paper, keyed by DOI) from tools/bib-data.txt and the titles in content.js."""
import json, os, re, subprocess, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
site = json.loads(subprocess.run(['node', '-e', 'global.window={};require("%s/content.js");console.log(JSON.stringify(window.SITE.pubs))' % ROOT], capture_output=True, text=True, check=True).stdout)
titles = {}
for group in site.values():
    for p in group:
        m = re.search(r'doi\.org/(.+)$', p[2] or '')
        if m: titles[m.group(1)] = html.unescape(p[1])
def esc(s): return s.replace('&', r'\&').replace('%', r'\%')
out = {}
for line in open(os.path.join(ROOT, 'tools', 'bib-data.txt'), encoding='utf-8'):
    if line.startswith('#') or not line.strip(): continue
    doi, typ, year, vol, iss, pages, num, cont, pub, isbn, authors = line.rstrip('\n').split('|')
    names = [a.split(':') for a in authors.split(';') if a]
    first = re.sub(r"[^A-Za-z]", '', names[0][0]) if names else 'AlShuaibi'
    word = re.sub(r'[^A-Za-z]', '', (titles.get(doi, 'paper').split() or ['paper'])[0]).lower()
    key = '%s%s%s' % (first, year, word)
    kind = {'journal-article': 'article', 'proceedings-article': 'inproceedings', 'book-chapter': 'incollection'}[typ]
    f = [('author', ' and '.join('%s, %s' % (n[0], n[1]) for n in names)), ('title', '{%s}' % titles.get(doi, ''))]
    if kind == 'article': f.append(('journal', cont))
    else: f.append(('booktitle', cont))
    f += [('year', year), ('volume', vol), ('number', iss), ('pages', pages.replace('-', '--')), ('eid', num if not pages else ''),
          ('publisher', pub if kind != 'article' else ''), ('isbn', isbn), ('doi', doi)]
    body = ',\n'.join('  %s = {%s}' % (k, esc(v) if k != 'title' else '{' + esc(v[1:-1]) + '}') for k, v in f if v)
    out[doi] = '@%s{%s,\n%s\n}' % (kind, key, body)
out['ecommons'] = ('@phdthesis{AlShuaibi2024probing,\n  author = {AlShuaibi, Abdullah},\n'
                   '  title = {{Probing the Microstructure and Surface Chemistry of Porous Media Using Dielectric Spectroscopy and Hansen Affinity Parameters}},\n'
                   '  school = {Cornell University},\n  year = {2024},\n'
                   '  url = {https://ecommons.cornell.edu/entities/publication/e386e642-a0db-43f0-bd19-45c2fc5c8381}\n}')
open(os.path.join(ROOT, 'bib.js'), 'w', encoding='utf-8').write('window.BIB=' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
print(len(out), 'entries; missing titles:', [d for d in out if d != 'ecommons' and d not in titles])
