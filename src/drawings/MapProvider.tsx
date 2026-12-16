import {
    createContext, ReactElement, ReactNode, useContext, useState,
} from 'react';
import { PolygonBoard } from './PolygonBoard';
import { DisplaySettingsProvider } from './DisplaySettingsProvider';
import type { MapAdapter } from './adapter';

export interface MapProviderProps {
    provider: MapAdapter;
    apiKey?: string;
    children?: ReactNode;
}

type MapState = {
    provider: MapAdapter;
    apiKey?: string;
};

const MapContext = createContext<MapState | undefined>(undefined);

export const MapProvider = ({
    provider, apiKey, children,
}: MapProviderProps): ReactElement => {
    const [mapState] = useState<MapState>({ provider, apiKey });
    if (!provider || typeof provider !== 'object' || !provider.Map) {
        throw new Error(
            `Unsupported map provider: ${String(provider)}. Pass a provider adapter, e.g. `
            + '`import { googleProvider } from \'react-geo-drawings/google\'` '
            + 'or `import { mapboxProvider } from \'react-geo-drawings/mapbox\'`.',
        );
    }
    return (
        <MapContext.Provider value={mapState}>
            <DisplaySettingsProvider>
                <PolygonBoard>
                    {children}
                </PolygonBoard>
            </DisplaySettingsProvider>
        </MapContext.Provider>
    );
};

export const useProvider = (): MapAdapter => {
    const context = useContext(MapContext);
    if (!context?.provider) {
        throw new Error(
            'Value for MapProvider value hasn\'t been provided! Please put wrap your component with MapProvider',
        );
    }
    return context.provider;
};

export const useApiKey = (): string => {
    const context = useContext(MapContext);
    return context?.apiKey || '';
};
