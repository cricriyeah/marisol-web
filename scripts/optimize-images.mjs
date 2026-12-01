// Convierte las fotos de contenido/fotos a WebP en public/img (ancho original hasta 1920 y una versión de 640).
// Las fotos mejoradas que mandó el dueño (2026-12-01) traen otro nombre; NOMBRES las lleva al nombre que usa el sitio.
// Uso: node scripts/optimize-images.mjs
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'contenido/fotos';
const OUT = 'public/img';
await mkdir(OUT, { recursive: true });
const anchos = {};
const NOMBRES = {
  'Bright Minimalist Bedroom Retreat': 'cortinas-de-tela',
  'Minimalist Living Room with City Views': 'panel-japones',
  'Minimalist Office with Dark Roller Blinds': 'oficina-enrollable',
  'Scandinavian Light and Shadow Interior': 'persianas-de-aluminio',
  'Scandinavian Living Room with Zebra Blinds': 'sheer-elegance-traslucida',
  'Sunlit Bedroom with Roman Shades': 'romanas',
  'Sunlit Minimalist Reading Nook': 'cortinas-wave',
  'Sunlit Modern Living Room Retreat': 'hero-cortinas',
};

for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const base = path.parse(file).name;
  const name = NOMBRES[base] ?? base;
  const img = sharp(path.join(SRC, file)).rotate();
  const { width, height } = await img.metadata();
  const full = Math.min(width, 1920);
  await img.clone().resize({ width: full }).webp({ quality: 78 }).toFile(path.join(OUT, `${name}.webp`));
  await img.clone().resize({ width: Math.min(640, full) }).webp({ quality: 74 }).toFile(path.join(OUT, `${name}-640.webp`));
  anchos[name] = { w: full, w640: Math.min(640, full) };
  console.log(`${name}: ${width}x${height} -> ${full}w y 640w`);
}
await writeFile('src/data/fotos.json', JSON.stringify(anchos, null, 2));
