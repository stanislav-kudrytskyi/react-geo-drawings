import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    resolve: {
        // react-geo-drawings is symlinked from the parent folder, which has its own node_modules.
        // Dedupe so the library and the app share a single copy of React (and mapbox-gl).
        dedupe: ['react', 'react-dom', 'mapbox-gl'],
    },
    server: {
        port: 5173,
    },
});
