import type { ReactElement } from 'react';
import { useEffect, useMemo } from 'react';
import { useGoogleMap } from './MapContext';
import { DrawingMode } from '../../drawings/constants';
import {
    createDrawingManager, DrawingManagerOptions, GoogleDrawingManager, OverlayType,
} from './drawingLibrary';

interface DrawingManagerProps {
    onInit: (drawingManager: GoogleDrawingManager) => void;
    modes?: DrawingMode[];
}

const DrawingManager = ({ onInit, modes }: DrawingManagerProps): ReactElement | null => {
    const map = useGoogleMap();
    const drawingManager = useMemo(() => {
        const manager = createDrawingManager({ drawingMode: null });
        if (!manager && modes?.some((mode) => mode !== DrawingMode.NONE)) {
            console.warn('react-geo-drawings: Google Maps DrawingManager is not available in this '
                + 'Maps JavaScript API version, drawing modes are disabled. '
                + 'See https://developers.google.com/maps/deprecations');
        }
        return manager;
    }, []);

    const defaultDrawingControlOptions = useMemo<DrawingManagerOptions['drawingControlOptions'] | null>(() => {
        if (!map) {
            return null;
        }

        return {
            position: google.maps.ControlPosition.TOP_CENTER,
            drawingModes: null,
        };
    }, [map]);

    const drawingModes = useMemo(() => {
        if (!modes) {
            return null;
        }
        const modesMap = {
            [DrawingMode.NONE]: null,
            [DrawingMode.POLYGON]: 'polygon',
        };

        const mappedModes = modes
            .filter((mode) => !!mode)
            .map((mode) => modesMap[mode]);

        return mappedModes as OverlayType[];
    }, [modes]);

    useEffect(() => {
        if (!drawingManager) {
            return;
        }

        drawingManager.setOptions({
            drawingControlOptions: {
                ...defaultDrawingControlOptions,
                drawingModes,
            },
            drawingControl: !!drawingModes?.length,
        });
    }, [drawingManager, drawingModes, defaultDrawingControlOptions]);

    useEffect(() => {
        if (drawingManager && map) {
            drawingManager.setMap(map);
            onInit(drawingManager);
        }
    }, [drawingManager, map]);

    return null;
};

export default DrawingManager;
