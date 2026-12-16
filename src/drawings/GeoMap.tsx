import { ReactElement } from 'react';
import { useApiKey, useProvider } from './MapProvider';
import { LocalizationProvider } from './LocalizationProvider';
import type { GeoMapProps } from './adapter';

export type { GeoMapProps };

const GeoMap = ({ localization, ...props }: GeoMapProps): ReactElement => {
    const { Map: ProviderMap } = useProvider();
    const apiKey = useApiKey();

    return (
        <LocalizationProvider localization={localization}>
            <ProviderMap {...props} apiKey={apiKey} />
        </LocalizationProvider>
    );
};

export default GeoMap;
