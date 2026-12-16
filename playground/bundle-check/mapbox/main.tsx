// A consumer that only uses Mapbox: mapbox-gl is expected here, Google code is not.
import { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GeoMap, MapProvider, Marker } from 'react-geo-drawings';
import { mapboxProvider } from 'react-geo-drawings/mapbox';

// Read at runtime (env var baked at build time, or ?token=... in the URL), so the bundler
// can't treat the map as dead code when no token was set during the build.
const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || new URLSearchParams(location.search).get('token') || '';

const App = () => {
    const ref = useRef<HTMLDivElement>(null);
    if (!token) {
        return <p style={{ padding: 16 }}>Set VITE_MAPBOX_ACCESS_TOKEN in playground/.env.local and rebuild, or open with ?token=...</p>;
    }
    return (
        <MapProvider provider={mapboxProvider} apiKey={token}>
            <div ref={ref} style={{ height: '100vh' }} />
            <GeoMap containerRef={ref} center={{ lat: 50.45, lng: 30.52 }}>
                <Marker coordinates={{ lat: 50.45, lng: 30.52 }} draggable />
            </GeoMap>
        </MapProvider>
    );
};

createRoot(document.getElementById('root')!).render(<App />);
