import type { MapAdapter } from '../drawings/adapter';
import MapboxProvider from './Map/MapContext';
import MapboxMarker from './Map/MapboxMarker';

/**
 * Requires the optional peer dependency `mapbox-gl` to be installed.
 * mapbox-gl and its stylesheet are loaded lazily, on first render of a Mapbox map.
 */
export const mapboxProvider: MapAdapter = {
    name: 'mapbox',
    Map: MapboxProvider,
    Marker: MapboxMarker,
};

export default mapboxProvider;
