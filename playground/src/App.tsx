import { useRef, useState } from 'react';
// Imported by package name, so this resolves through package.json "exports" to the compiled dist/.
import {
    GeoMap, MapAdapter, MapProvider, Marker, Point, Polygon, usePolygonsUpdates,
} from 'react-geo-drawings';
import { googleProvider } from 'react-geo-drawings/google';
import { mapboxProvider } from 'react-geo-drawings/mapbox';

const providers: Record<string, { adapter: MapAdapter; apiKey: string }> = {
    google: { adapter: googleProvider, apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '' },
    mapbox: { adapter: mapboxProvider, apiKey: import.meta.env.VITE_MAPBOX_ACCESS_TOKEN ?? '' },
};

const kyiv: Point = { lat: 50.4501, lng: 30.5234 };
const triangle: Point[] = [
    { lat: 51.45, lng: 29.52 },
    { lat: 49.45, lng: 29.52 },
    { lat: 49.45, lng: 31.52 },
];

const PolygonsDump = () => {
    const polygons = usePolygonsUpdates();
    return <pre style={{ fontSize: 12 }}>{JSON.stringify(polygons, null, 2)}</pre>;
};

const Playground = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [marker, setMarker] = useState<Point>(kyiv);

    return (
        <div style={{ display: 'flex', gap: 16 }}>
            <div ref={ref} style={{ flex: 1, height: 'calc(100vh - 60px)' }} />
            <aside style={{ width: 320, overflow: 'auto', height: 'calc(100vh - 60px)' }}>
                <h4>Marker</h4>
                <code>{marker.lat.toFixed(5)}, {marker.lng.toFixed(5)}</code>
                <h4>Polygons (usePolygonsUpdates)</h4>
                <PolygonsDump />
            </aside>
            <GeoMap containerRef={ref} center={kyiv} zoom={6}>
                <Marker coordinates={marker} draggable onChange={setMarker} />
                <Polygon coordinates={triangle} editable removable figureId="triangle" />
            </GeoMap>
        </div>
    );
};

const App = () => {
    const [provider, setProvider] = useState('google');
    const { adapter, apiKey } = providers[provider];

    return (
        <>
            <header style={{ padding: 12, height: 36, display: 'flex', gap: 12, alignItems: 'center' }}>
                <strong>react-geo-drawings playground</strong>
                <select value={provider} onChange={(e) => setProvider(e.target.value)}>
                    {Object.keys(providers).map((name) => <option key={name}>{name}</option>)}
                </select>
                {provider === 'mapbox' && !apiKey && (
                    <span style={{ color: 'crimson' }}>Set VITE_MAPBOX_ACCESS_TOKEN in playground/.env.local</span>
                )}
            </header>
            {(provider !== 'mapbox' || apiKey) && (
                // key: remount everything when switching providers.
                <MapProvider key={provider} provider={adapter} apiKey={apiKey}>
                    <Playground />
                </MapProvider>
            )}
        </>
    );
};

export default App;
