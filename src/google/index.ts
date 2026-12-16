import type { MapAdapter } from '../drawings/adapter';
import { GoogleMapProvider } from './Map/MapContext';
import GoogleMarker from './Map/GoogleMarker';
import GooglePolygon from './Map/GooglePolygon';

export const googleProvider: MapAdapter = {
    name: 'google',
    Map: GoogleMapProvider,
    Marker: GoogleMarker,
    Polygon: GooglePolygon,
};

export default googleProvider;
