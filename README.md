# React Geo Drawings library

react-geo-drawings library provides the unified interface to deal with different map providers

## Supported Integrations and features
| API Provider                                                                        | Marker             | Polygon            | Circle | Rectangle | Route |
|-------------------------------------------------------------------------------------|--------------------|--------------------|--------|-----------|-------|
| [Google maps](https://developers.google.com/maps/documentation/javascript/overview) | :white_check_mark: | :white_check_mark: | TBA    | TBA       | TBA   |
| [MapBox](https://docs.mapbox.com/mapbox-gl-js/api/)                                 | :white_check_mark: | TBA                | TBA    | TBA       | TBA   |
| OpenStreatMap                                                                       | TBA                | TBA                | TBA    | TBA       | TBA   |

> Drawing new polygons on Google Maps (`modes={[DrawingMode.POLYGON]}`) relied on Google's DrawingManager,
> which [Google removed](https://developers.google.com/maps/deprecations) in Maps JavaScript API v3.65.
> Drawing modes are currently disabled with a console warning; displaying and editing polygons still works.

## Installation

```sh
npm install react-geo-drawings
# only if you use the Mapbox provider:
npm install mapbox-gl
```

## Usage

Each map provider is a separate entry point. Only the providers you import end up in your bundle,
so `mapbox-gl` is never required unless you import `react-geo-drawings/mapbox`.

```tsx
import { useRef } from 'react';
import { GeoMap, MapProvider, Marker } from 'react-geo-drawings';
import { googleProvider } from 'react-geo-drawings/google';
// or: import { mapboxProvider } from 'react-geo-drawings/mapbox';

const App = () => {
    const ref = useRef<HTMLDivElement>(null);
    return (
        <MapProvider provider={googleProvider} apiKey="YOUR_API_KEY">
            <div ref={ref} style={{ height: 600 }} />
            <GeoMap containerRef={ref} center={{ lat: 50.45, lng: 30.52 }}>
                <Marker coordinates={{ lat: 50.45, lng: 30.52 }} draggable />
            </GeoMap>
        </MapProvider>
    );
};
```

`mapbox-gl` and its stylesheet are loaded lazily the first time a Mapbox map renders.

### Migrating from 0.0.x

`provider` now takes a provider object instead of a string:

```diff
- <MapProvider provider="google" apiKey="...">
+ import { googleProvider } from 'react-geo-drawings/google';
+ <MapProvider provider={googleProvider} apiKey="...">
```

`DrawingMode` and `Terms` are now exported from the package root. The package is ESM-only.

## Development

Requires Node.js 22 (see `.nvmrc`).

| Script                    | Description                                                       |
|---------------------------|-------------------------------------------------------------------|
| `npm run build`           | Build the library into `dist` (Vite library mode + `tsc` types)   |
| `npm run storybook`       | Launch Storybook on port 4800                                     |
| `npm run build-storybook` | Build static Storybook into `storybook-static`                    |
| `npm run lint`            | Lint with ESLint (`npm run lint:fix` to autofix)                  |
| `npm run typecheck`       | Type-check sources, stories and configs                           |

Storybook reads API keys from `.env.local`:

```
STORYBOOK_GOOGLE_MAPS_API_KEY=...
STORYBOOK_MAPBOX_ACCESS_TOKEN=...
```

## License
react-geo-drawings is licensed under the terms of the MIT license.
