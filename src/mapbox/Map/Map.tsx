import { RefObject, useEffect, useRef } from 'react';
import type { Point } from '../../types';
import { useMapboxGl } from './MapContext';
import { MapboxMap, MapboxMapOptions } from '../types';

interface MapProps {
    container: RefObject<HTMLElement | null>;
    center?: Point;
    onInit?: (map: MapboxMap) => void;
}

const DEFAULT_ZOOM = 9;

const Map = ({ container, center, onInit }: MapProps): null => {
    const mapRef = useRef<MapboxMap | null>(null);
    const mapboxgl = useMapboxGl();
    useEffect(() => {
        if (mapRef.current || !mapboxgl) {
            return;
        }
        const options: MapboxMapOptions = {
            container: container.current || '',
            style: 'mapbox://styles/mapbox/streets-v12',
            zoom: DEFAULT_ZOOM,
        } as MapboxMapOptions;

        if (center) {
            options.center = [center.lng, center.lat];
        }
        mapRef.current = new mapboxgl.Map(options);
        if (onInit) {
            onInit(mapRef.current as MapboxMap);
        }
    });

    return null;
};

export default Map;
