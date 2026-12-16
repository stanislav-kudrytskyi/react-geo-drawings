import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapProvider } from '..';
import { mapboxProvider } from '../mapbox';
import MarkerExample from './MarkerExample';
import { MAPBOX_ACCESS_TOKEN } from './apiKeys';

const meta = {
    title: 'GeoDrawing/Marker/Mapbox',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const Mapbox: StoryObj<typeof meta> = {
    render: () => (MAPBOX_ACCESS_TOKEN
        ? (
                <MapProvider provider={mapboxProvider} apiKey={MAPBOX_ACCESS_TOKEN}>
                    <MarkerExample />
                </MapProvider>
            )
        : (
                <p style={{ padding: 16, fontFamily: 'sans-serif' }}>
                    Mapbox requires an access token. Set
                    {' '}
                    <code>STORYBOOK_MAPBOX_ACCESS_TOKEN</code>
                    {' '}
                    in
                    {' '}
                    <code>.env.local</code>
                    {' '}
                    and restart Storybook.
                </p>
            )),
};
