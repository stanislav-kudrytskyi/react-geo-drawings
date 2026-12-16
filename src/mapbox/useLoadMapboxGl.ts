import { useEffect, useState } from 'react';
import { MapboxGl } from './types';

const useLoadMapboxGl = (apiKey: string): MapboxGl | undefined => {
    const [mapboxGl, setMapboxGl] = useState<MapboxGl>();

    useEffect(() => {
        const load = async () => Promise.all([
            import('mapbox-gl'),
            // Left as an external import so the consumer's bundler handles the stylesheet.
            import('mapbox-gl/dist/mapbox-gl.css'),
        ]).then(([lib]) => {
            const loaded = lib.default as unknown as MapboxGl;
            loaded.accessToken = apiKey;
            setMapboxGl(loaded);
        });
        load().catch(() => {
            throw new Error('mapbox-gl library is not installed. Please check installation instructions:'
                + ' https://docs.mapbox.com/mapbox-gl-js/guides/install/');
        });
    }, []);

    return mapboxGl;
};

export default useLoadMapboxGl;
