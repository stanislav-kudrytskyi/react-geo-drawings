import { useRef, useState } from 'react';
import { GeoMap, Marker, Point } from '..';

const kyiv: Point = { lat: 50.4501, lng: 30.5234 };

const fieldStyle = { display: 'block', marginBottom: 8 };

const MarkerExample = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [markerPoint, setMarkerPoint] = useState<Point>(kyiv);
    return (
        <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
            <div style={{ width: '30%' }}>
                <label style={fieldStyle}>
                    Longitude
                    <input readOnly value={markerPoint.lng} style={fieldStyle} />
                </label>
                <label style={fieldStyle}>
                    Latitude
                    <input readOnly value={markerPoint.lat} style={fieldStyle} />
                </label>
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ height: '600px' }} ref={ref} id="map" />
                <GeoMap containerRef={ref} center={kyiv}>
                    <Marker
                        key="my-marker"
                        coordinates={markerPoint}
                        draggable
                        onChange={(point) => {
                            setMarkerPoint(point);
                        }}
                    />
                </GeoMap>
            </div>
        </div>
    );
};

export default MarkerExample;
