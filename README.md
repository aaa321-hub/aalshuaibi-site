# aalshuaibi.com

Personal website of Abdullah AlShuaibi. Static site served by GitHub Pages.

- Text that changes often (news, projects, publications, tables) lives in `content.js`.
- Photos live in `img/`.
- Venture pages: `nanocapture/`, `energetech/`, `aquapurge/`.
- Fonts are self-hosted in `fonts/` (no Google Fonts calls).
- `AlShuaibi.vcf` is the Save contact card; `img/qr-site.svg` is the QR code.
- Home map: places text is in `content.js` (`places`); coordinates are in `tools/places.json`.
  After adding a place, run `npm i d3-geo topojson-client topojson-simplify us-atlas world-atlas`
  in a scratch folder, then `NODE_PATH=<scratch>/node_modules node tools/build-map.mjs` to rebuild `map-data.js`.
  Map shapes: us-atlas and world-atlas (ISC license; US Census Bureau and Natural Earth data).
