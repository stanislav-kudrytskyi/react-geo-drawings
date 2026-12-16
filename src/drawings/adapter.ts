import type { ComponentType, ReactNode, RefObject } from 'react';
import type { Point, PolygonDisplaySettings } from '../types';
import type { DrawingMode } from './constants';
import type { Localization } from './LocalizationProvider';

export interface GeoMapProps {
    containerRef: RefObject<HTMLDivElement | null>;
    children?: ReactNode;
    center?: Point;
    modes?: DrawingMode[];
    minZoom?: number;
    zoom?: number;
    onZoomChange?: (zoom?: number) => void;
    localization?: Localization;
    addedPolygonDisplaySettings?: PolygonDisplaySettings;
}

export interface AdapterMapProps extends Omit<GeoMapProps, 'localization'> {
    apiKey: string;
}

export interface AdapterMarkerProps {
    coordinates?: Point;
    draggable?: boolean;
    onChange?: (coordinates: Point) => void;
}

export interface AdapterPolygonProps {
    coordinates?: Point[];
    editable?: boolean;
    onChange?: (points: Point[], key?: string) => void;
    onDelete?: () => void;
    displaySettings?: PolygonDisplaySettings;
    /** Provider-native polygon object, e.g. one created by a drawing tool. */
    apiObject?: unknown;
}

/**
 * A map provider integration. Adapters live in their own entry points
 * (`react-geo-drawings/google`, `react-geo-drawings/mapbox`) so that the core
 * package never pulls a provider SDK into a consumer's bundle.
 */
export interface MapAdapter {
    name: string;
    Map: ComponentType<AdapterMapProps>;
    Marker?: ComponentType<AdapterMarkerProps>;
    Polygon?: ComponentType<AdapterPolygonProps>;
}
