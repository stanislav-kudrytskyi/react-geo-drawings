import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { useCallback, useRef } from 'react';
import {
    GeoMap, MapProvider, Marker, MarkerProps, Point,
} from '..';
import { googleProvider } from '../google';
import MarkerExample from './MarkerExample';
import { GOOGLE_MAPS_API_KEY } from './apiKeys';

const kyiv: Point = { lat: 50.4501, lng: 30.5234 };

const meta = {
    title: 'GeoDrawing/Marker',
    component: Marker,
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta<typeof Marker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const GoogleMarker: Story = {
    name: 'google marker',
    args: {
        draggable: true,
        coordinates: kyiv,
    },
    // Storybook's useArgs must be called directly in the render function, not in a nested component.
    render: function Render(args) {
        const ref = useRef<HTMLDivElement>(null);
        const [, updateArgs] = useArgs<MarkerProps>();

        const onCoordinatesChange = useCallback((point: Point) => {
            updateArgs({ coordinates: point });
        }, [updateArgs]);

        return (
            <MapProvider provider={googleProvider} apiKey={GOOGLE_MAPS_API_KEY}>
                <div style={{ height: '600px' }} ref={ref} id="map" />
                <GeoMap containerRef={ref} center={kyiv}>
                    <Marker {...args} onChange={onCoordinatesChange} />
                </GeoMap>
            </MapProvider>
        );
    },
};

export const MarkerDemo: Story = {
    args: {
        coordinates: kyiv,
    },
    render: () => (
        <MapProvider provider={googleProvider} apiKey={GOOGLE_MAPS_API_KEY}>
            <MarkerExample />
        </MapProvider>
    ),
};
