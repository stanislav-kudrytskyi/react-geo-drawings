import { fileURLToPath } from 'node:url';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Builds one consumer app (BUNDLE=google-only | mapbox) as a production bundle: a single classic
// (IIFE) script instead of an ES module, so index.html also works when opened directly from disk.
const bundle = process.env.BUNDLE;
if (bundle !== 'google-only' && bundle !== 'mapbox') {
    throw new Error('Set BUNDLE=google-only or BUNDLE=mapbox');
}
const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Browsers refuse to load <script type="module"> from file:// (CORS, null origin), but classic
// scripts are fine. Vite always emits a module tag, so turn it into a classic deferred one.
// `defer` keeps the module behaviour of running after the document (and #root) is parsed.
const classicScript = (): Plugin => ({
    name: 'classic-script',
    apply: 'build',
    transformIndexHtml: {
        order: 'post',
        handler: (html) => html.replace(/<script type="module" crossorigin src=/g, '<script defer src='),
    },
});

export default defineConfig({
    root: here(`./${bundle}`),
    envDir: here('..'),
    base: './',
    plugins: [react(), classicScript()],
    resolve: {
        dedupe: ['react', 'react-dom', 'mapbox-gl'],
    },
    build: {
        outDir: here(`../bundle-dist/${bundle}`),
        emptyOutDir: true,
        chunkSizeWarningLimit: 4000,
        rolldownOptions: {
            // Vite's dynamic-import preload helper references import.meta, which IIFE output replaces
            // with {}. Harmless here (everything is in one file, nothing to preload), so silence it.
            onLog: (level, log, handler) => {
                if (log.code !== 'EMPTY_IMPORT_META') {
                    handler(level, log);
                }
            },
            output: {
                format: 'iife',
                codeSplitting: false,
            },
        },
    },
});
