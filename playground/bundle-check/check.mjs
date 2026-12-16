// Reports what ended up in each built bundle (run after building them).
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../bundle-dist/', import.meta.url).pathname;
const markers = {
    'mapbox-gl': /mapboxgl-canvas|api\.mapbox\.com/,
    'mapbox-gl CSS': /\.mapboxgl-map\{/,
    'Google Maps loader': /maps\.googleapis\.com\/maps\/api\/js/,
    'react-geo-drawings core': /must be used within a|MapProvider/,
};

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

for (const bundle of fs.readdirSync(root)) {
    const files = walk(path.join(root, bundle)).filter((f) => /\.(js|css)$/.test(f));
    console.log(`\n${bundle}`);
    for (const f of files) {
        console.log(`  ${path.relative(root, f).padEnd(48)} ${(fs.statSync(f).size / 1024).toFixed(1).padStart(8)} KB`);
    }
    const all = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    for (const [name, re] of Object.entries(markers)) {
        console.log(`  ${re.test(all) ? 'YES' : ' no'}  ${name}`);
    }
}
