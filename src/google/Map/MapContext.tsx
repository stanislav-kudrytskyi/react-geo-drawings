import { createContext, useContext, useReducer } from 'react';
import { Status, Wrapper } from '@googlemaps/react-wrapper';
import Map from './Map';
import DrawingManager from './DrawingManager';
import ControlBoard from './ControlBoard';
import { ContextMenu, contextMenuOverlayFactory } from '../Menu/ContextMenuOverlayView';
import type { AdapterMapProps } from '../../drawings/adapter';
import type { GoogleDrawingManager } from './drawingLibrary';

interface GoogleMapState {
    map?: google.maps.Map;
    drawingManager?: GoogleDrawingManager;
    contextMenu?: ContextMenu;
}
type Action = {
    type: 'setMap';
    data: google.maps.Map;
} | {
    type: 'setDrawingManager';
    data: GoogleDrawingManager;
};
const GoogleMapContext = createContext<GoogleMapState | undefined>(undefined);

const mapReducer = (state: GoogleMapState, action: Action): GoogleMapState => {
    const { type, data } = action;
    switch (type) {
        case 'setMap':
            return {
                ...state,
                map: data,
                contextMenu: contextMenuOverlayFactory(data),
            };
        case 'setDrawingManager':
            return { ...state, drawingManager: data };
        default:
            throw new Error(`Unhandled action type: ${type}`);
    }
};

const render = (status: Status) => <h1>{status}</h1>;

export const GoogleMapProvider = ({
    children, apiKey, containerRef, center, minZoom, addedPolygonDisplaySettings, zoom, onZoomChange, modes,
}: AdapterMapProps) => {
    const [state, dispatch] = useReducer(mapReducer, { map: undefined });
    return (
        <GoogleMapContext.Provider value={state}>
            <Wrapper apiKey={apiKey} render={render}>
                <Map
                    containerRef={containerRef}
                    onInit={(map) => dispatch({ type: 'setMap', data: map })}
                    center={center}
                    minZoom={minZoom}
                    zoom={zoom}
                    onZoomChange={onZoomChange}
                />
                <DrawingManager
                    modes={modes}
                    onInit={(drawingManager) => dispatch({ type: 'setDrawingManager', data: drawingManager })}
                />
                {children || null}
            </Wrapper>
            <ControlBoard addedPolygonDisplaySettings={addedPolygonDisplaySettings} />
        </GoogleMapContext.Provider>
    );
};

export const useContextMenu = (): ContextMenu | undefined => {
    const context = useContext(GoogleMapContext);

    if (context === undefined) {
        throw new Error('useContextMenu must be used within a MapProvider');
    }

    return context.contextMenu;
};

export const useGoogleMap = (): google.maps.Map | undefined => {
    const context = useContext(GoogleMapContext);

    if (context === undefined) {
        throw new Error('useMap must be used within a GeoMap component');
    }

    return context.map;
};

export const useDrawingManger = (): GoogleDrawingManager | undefined => {
    const context = useContext(GoogleMapContext);

    if (context === undefined) {
        throw new Error('useMap must be used within a MapProvider');
    }

    return context.drawingManager;
};
