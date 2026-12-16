import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapProvider } from '..';
import { googleProvider } from '../google';
import MultiplePolygonExample from './MultiplePolygonsExample';
import { GOOGLE_MAPS_API_KEY } from './apiKeys';

const meta = {
    title: 'GeoDrawing/Polygon/Multiple',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const PolygonDemo: StoryObj<typeof meta> = {
    render: () => (
        <MapProvider provider={googleProvider} apiKey={GOOGLE_MAPS_API_KEY}>
            <MultiplePolygonExample />
        </MapProvider>
    ),
};
