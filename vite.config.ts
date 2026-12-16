import { defineConfig } from 'vite';
import pkg from './package.json' with { type: 'json' };

// Runtime dependencies and peers are never bundled: consumers resolve them themselves.
// This is what keeps `mapbox-gl` (and its CSS) out of builds that don't import `react-geo-drawings/mapbox`.
const externalPackages = [
    ...Object.keys(pkg.dependencies),
    ...Object.keys(pkg.peerDependencies),
];
const isExternal = (id: string): boolean => externalPackages.some(
    (dep) => id === dep || id.startsWith(`${dep}/`),
);

export default defineConfig({
    publicDir: false,
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        sourcemap: true,
        minify: false,
        lib: {
            entry: {
                'index': 'src/index.ts',
                'google/index': 'src/google/index.ts',
                'mapbox/index': 'src/mapbox/index.ts',
            },
            formats: ['es'],
        },
        rolldownOptions: {
            external: isExternal,
            output: {
                preserveModules: true,
                preserveModulesRoot: 'src',
                entryFileNames: '[name].js',
            },
        },
    },
});
