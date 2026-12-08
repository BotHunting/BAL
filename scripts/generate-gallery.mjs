#!/usr/bin/env node
/**
 * Generate window.GALLERY_DATA dari folder img/ dan menyuntikkannya ke index.html.
 *
 * Sumber data per gambar (opsional) ada di src/gallery.json:
 * {
 *   "1.jpg": { "category": "kanopi", "title": "Kanopi minimalis selesai" }
 * }
 *
 * Jika entri tidak ada, kategori ditebak dari prefix nama file
 * (mis. "kanopi-1.jpg" -> kanopi). Default: "lainnya".
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const IMG_DIR = join(root, 'img');
const HTML_PATH = join(root, 'index.html');
const MANIFEST_PATH = join(root, 'src', 'gallery.json');

const VALID_CATEGORIES = new Set([
    'kanopi', 'pagar', 'railing', 'balkon', 'plafon', 'kitchen', 'aktivitas', 'lainnya',
]);

const PREFIX_MAP = {
    kanopi: 'kanopi',
    pagar: 'pagar',
    railing: 'railing',
    balkon: 'balkon',
    plafon: 'plafon',
    pvc: 'plafon',
    kitchen: 'kitchen',
    dapur: 'kitchen',
    workshop: 'aktivitas',
    bengkel: 'aktivitas',
    lainnya: 'lainnya',
};

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const START_MARKER = '<!-- GENERATED:GALLERY_DATA_START -->';
const END_MARKER = '<!-- GENERATED:GALLERY_DATA_END -->';

const naturalKey = (name) =>
    name.replace(/\d+/g, (m) => m.padStart(10, '0'));

function categoryFromFilename(filename) {
    const base = filename.replace(/\.[^.]+$/, '');
    const prefix = base.split(/[-_.\s]/)[0].toLowerCase();
    return PREFIX_MAP[prefix] ?? 'lainnya';
}

const files = readdirSync(IMG_DIR)
    .filter((f) => IMAGE_EXT.has(f.slice(f.lastIndexOf('.')).toLowerCase()))
    .sort((a, b) => naturalKey(a).localeCompare(naturalKey(b)));

if (files.length === 0) {
    console.error('generate-gallery: tidak ada gambar di img/');
    process.exit(1);
}

const manifest = existsSync(MANIFEST_PATH)
    ? JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'))
    : {};

const data = files.map((file) => {
    const entry = manifest[file] ?? {};
    let category = entry.category ?? categoryFromFilename(file);
    if (!VALID_CATEGORIES.has(category)) {
        console.warn(`generate-gallery: kategori tidak dikenal "${category}" untuk ${file}, fallback ke "lainnya"`);
        category = 'lainnya';
    }
    return {
        src: `img/${file}`,
        category,
        title: typeof entry.title === 'string' ? entry.title : '',
    };
});

const injected = `${START_MARKER}\n    <script>window.GALLERY_DATA = ${JSON.stringify(data)};</script>\n    ${END_MARKER}`;

let html = readFileSync(HTML_PATH, 'utf8');
const start = html.indexOf(START_MARKER);
const end = html.indexOf(END_MARKER);
if (start === -1 || end === -1 || end < start) {
    console.error('generate-gallery: marker GENERATED:GALLERY_DATA tidak ditemukan di index.html');
    process.exit(1);
}

html = html.slice(0, start) + injected + html.slice(end + END_MARKER.length);
writeFileSync(HTML_PATH, html);

const counts = {};
for (const item of data) counts[item.category] = (counts[item.category] ?? 0) + 1;
console.log(`generate-gallery: ${data.length} gambar -> ${JSON.stringify(counts)}`);
