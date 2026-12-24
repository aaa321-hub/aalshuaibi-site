// Builds map-data.js from public map data (us-atlas, world-atlas; ISC license, Natural Earth + US Census).
// Run: node tools/build-map.mjs  (needs: npm i d3-geo topojson-client topojson-simplify us-atlas world-atlas)
import { readFileSync, writeFileSync } from 'fs';
import { createRequire } from 'module';
const require = createRequire(process.env.NODE_MODS ? process.env.NODE_MODS + '/' : import.meta.url);
const d3 = require('d3-geo');
const topo = require('topojson-client');
const simp = require('topojson-simplify');
const here = new URL('..', import.meta.url).pathname;
const places = JSON.parse(readFileSync(here + 'tools/places.json', 'utf8'));
const r1 = s => s.replace(/(\d+\.\d)\d+/g, '$1');

// United States: states, Albers USA (moves Hawaii and Alaska into insets)
let us = require('us-atlas/states-10m.json');
us = simp.presimplify(us); us = simp.simplify(us, simp.quantile(us, 0.12));
const states = topo.feature(us, us.objects.states);
const W1 = 960, H1 = 560;
const pUS = d3.geoAlbersUsa().fitExtent([[10, 10], [W1 - 10, H1 - 10]], states);
const gUS = d3.geoPath(pUS);
const usPaths = states.features.map(f => r1(gUS(f) || '')).filter(Boolean).join('');
const usBorders = r1(gUS(topo.mesh(us, us.objects.states, (a, b) => a !== b)));

// Saudi Arabia and neighbors, Mercator fitted to the Arabian Peninsula
let w = require('world-atlas/countries-50m.json');
w = simp.presimplify(w); w = simp.simplify(w, simp.quantile(w, 0.25));
const countries = topo.feature(w, w.objects.countries);
const box = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[34.0, 15.5], [56.5, 32.5]] } };
const W2 = 560, H2 = 560;
const pSA = d3.geoMercator().fitExtent([[10, 10], [W2 - 10, H2 - 10]], box);
const gSA = d3.geoPath(pSA);
const clip = d3.geoPath(pSA.clipExtent([[0, 0], [W2, H2]]));
let saOthers = '', saMain = '';
for (const f of countries.features) {
  const d = clip(f); if (!d) continue;
  if (f.properties.name === 'Saudi Arabia') saMain = r1(d); else saOthers += r1(d);
}
const pts = {};
for (const p of places) {
  const xy = p.region === 'us' ? pUS([p.lon, p.lat]) : pSA([p.lon, p.lat]);
  if (!xy) throw new Error('no projection for ' + p.id);
  pts[p.id] = [p.region, p.kind, Math.round(xy[0] * 10) / 10, Math.round(xy[1] * 10) / 10];
}
const out = 'window.MAPDATA=' + JSON.stringify({
  us: { w: W1, h: H1, land: usPaths, borders: usBorders },
  sa: { w: W2, h: H2, land: saMain, near: saOthers },
  pts
}) + ';\n';
writeFileSync(here + 'map-data.js', out);
console.log('map-data.js', (out.length / 1024).toFixed(1), 'KB');
