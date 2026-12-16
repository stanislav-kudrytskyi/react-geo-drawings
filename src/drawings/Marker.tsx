import { ReactElement, useMemo } from 'react';
import { useProvider } from './MapProvider';
import uniqueId from './uniqueId';
import type { Point } from '../types';

export interface MarkerProps {
    coordinates: Point;
    draggable?: boolean;
    onChange?: (coordinates: Point) => void;
    figureId?: string;
}

const Marker = ({
    coordinates, draggable, onChange, figureId,
}: MarkerProps): ReactElement | null => {
    const { Marker: ProviderMarker } = useProvider();
    const markerId = useMemo(() => figureId || uniqueId(), []);

    if (!ProviderMarker) {
        return null;
    }

    return (
        <ProviderMarker
            key={markerId}
            draggable={draggable}
            coordinates={coordinates}
            onChange={onChange}
        />
    );
};

export default Marker;
