// Google removed DrawingManager from the Maps JavaScript API (v3.65) and from @types/google.maps.
// These minimal typings cover what we use, and the library is feature-detected at runtime.
// See https://developers.google.com/maps/deprecations

export type OverlayType = 'polygon';

export interface DrawingManagerOptions {
    drawingMode?: OverlayType | null;
    drawingControl?: boolean;
    drawingControlOptions?: {
        position?: google.maps.ControlPosition;
        drawingModes?: OverlayType[] | null;
    };
}

export interface GoogleDrawingManager extends google.maps.MVCObject {
    setOptions(options: DrawingManagerOptions): void;
    setMap(map: google.maps.Map | null): void;
}

interface DrawingLibrary {
    DrawingManager: new (options?: DrawingManagerOptions) => GoogleDrawingManager;
}

/**
 * Returns undefined when the Drawing library is unavailable. Current Maps API versions still expose
 * `google.maps.drawing.DrawingManager`, but its constructor throws, so construction is guarded as well.
 */
export const createDrawingManager = (options?: DrawingManagerOptions): GoogleDrawingManager | undefined => {
    const drawing = (google.maps as unknown as { drawing?: DrawingLibrary }).drawing;
    if (!drawing?.DrawingManager) {
        return undefined;
    }
    try {
        return new drawing.DrawingManager(options);
    } catch {
        return undefined;
    }
};
