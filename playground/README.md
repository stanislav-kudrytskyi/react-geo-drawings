# Playground

A scratch app that consumes the **compiled** library (`../dist`) exactly like a real user would:
imports go through the package name and its `exports` map, not through `src/`.

```sh
# from the repo root
npm run build            # or: npm run build:watch (rebuilds dist/ on change)

cd playground
npm install              # first time only; links react-geo-drawings -> ..
cp .env.example .env.local   # optional: API keys
npm run dev              # http://localhost:5173
```

With `build:watch` running in one terminal and `npm run dev` in another, edits in `src/` are
rebuilt into `dist/` and the playground reloads.

Polygons are only implemented for the Google provider; on Mapbox they render nothing.

## Bundle check: is mapbox-gl only included when used?

`bundle-check/` holds two minimal consumer apps, built as production bundles. Each app's JavaScript
(and CSS) is a single classic script file you can inspect:

```sh
npm run build              # repo root: compile the library first
cd playground
npm run bundles            # builds bundle-dist/google-only and bundle-dist/mapbox, then reports
```

```
google-only
  google-only/assets/index-….js    232.0 KB
   no  mapbox-gl
   no  mapbox-gl CSS
  YES  Google Maps loader
mapbox
  mapbox/assets/index-….js        2132.5 KB
  YES  mapbox-gl
  YES  mapbox-gl CSS
   no  Google Maps loader
```

No server needed: open `bundle-dist/google-only/index.html` or `bundle-dist/mapbox/index.html` directly
(for Mapbox, append `?token=YOUR_MAPBOX_TOKEN` or set `VITE_MAPBOX_ACCESS_TOKEN` before building).

This works because the bundle is built as a classic IIFE script (`<script defer src>`) rather than an
ES module: browsers refuse to load `<script type="module">` from `file://`. Note that `file://` pages
send no referrer, so API keys restricted by HTTP referrer won't work there.
