import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef } from 'react';
import { GeoMap, GeoMapProps, MapProvider, Point } from '..';
import { googleProvider } from '../google';
import { GOOGLE_MAPS_API_KEY } from './apiKeys';

const kyiv: Point = { lat: 50.4501, lng: 30.5234 };

type StoryArgs = Pick<GeoMapProps, 'center' | 'zoom' | 'minZoom'>;

const WarmedGeoMap = (args: StoryArgs) => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <MapProvider provider={googleProvider} apiKey={GOOGLE_MAPS_API_KEY}>
            <div style={{ height: '600px' }} ref={ref} id="map" />
            <GeoMap {...args} containerRef={ref} />
        </MapProvider>
    );
};

const meta = {
    title: 'GeoDrawing/GeoMap',
    component: WarmedGeoMap,
    args: {
        center: kyiv,
    },
} satisfies Meta<typeof WarmedGeoMap>;

export default meta;

export const GeoMapStory: StoryObj<typeof meta> = {};
