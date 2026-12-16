// A consumer that only uses Google Maps: mapbox-gl must NOT end up in this bundle.
import { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GeoMap, MapProvider, Marker } from 'react-geo-drawings';
import { googleProvider } from 'react-geo-drawings/google';

const App = () => {
    const ref = useRef<HTMLDivElement>(null);
    return (
        <MapProvider provider={googleProvider} apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''}>
            <div ref={ref} style={{ height: '100vh' }} />
            <GeoMap containerRef={ref} center={{ lat: 50.45, lng: 30.52 }}>
                <Marker coordinates={{ lat: 50.45, lng: 30.52 }} draggable />
            </GeoMap>
        </MapProvider>
    );
};

createRoot(document.getElementById('root')!).render(<App />);
