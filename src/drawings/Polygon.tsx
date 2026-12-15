import { ReactElement, useCallback, useMemo } from 'react';
import { useProvider } from './MapProvider';
import { useDispatchPolygonDeleted, useDispatchPolygonUpdated } from './PolygonBoard';
import { usePolygonDisplaySettings } from './DisplaySettingsProvider';
import uniqueId from './uniqueId';
import type { Point, PolygonDisplaySettings } from '../types';

export type { PolygonDisplaySettings };

export interface PolygonProps {
    coordinates?: Point[];
    editable?: boolean;
    removable?: boolean;
    onChange?: (points: Point[], key?: string) => void;
    figureId?: string;
    displaySettings?: PolygonDisplaySettings;
    apiObject?: unknown;
}

const Polygon = ({
    coordinates, editable, removable, onChange, figureId, displaySettings, apiObject,
}: PolygonProps): ReactElement | null => {
    const { Polygon: ProviderPolygon } = useProvider();
    const dispatchPolygonUpdate = useDispatchPolygonUpdated();
    const dispatchPolygonDeleted = useDispatchPolygonDeleted();
    const polygonId = useMemo(() => figureId || uniqueId(), []);
    const defaultDisplaySettings = usePolygonDisplaySettings();

    const polygonOnChange = useCallback((points: Point[], key?: string) => {
        dispatchPolygonUpdate({
            polygonId,
            points,
        });
        if (!onChange) {
            return;
        }
        onChange(points, key);
    }, [polygonId, onChange, dispatchPolygonUpdate]);

    const polygonOnDelete = useCallback(() => {
        dispatchPolygonDeleted({ polygonId, points: [] });
    }, [dispatchPolygonDeleted, polygonId]);

    if (!ProviderPolygon) {
        return null;
    }

    return (
        <ProviderPolygon
            key={polygonId}
            coordinates={coordinates}
            editable={editable}
            onChange={polygonOnChange}
            onDelete={removable ? polygonOnDelete : undefined}
            displaySettings={{ ...defaultDisplaySettings, ...displaySettings }}
            apiObject={apiObject}
        />
    );
};

export default Polygon;
