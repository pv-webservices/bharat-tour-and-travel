/** Regenerates every favicon from the logo master. Run with `npm run icons`. */
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const MASTER = 'source-files/brand/website-logo.png';
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };
// The "B" road mark, to the left of the wordmark in the master file.
const MARK_AREA = { left: 40, top: 100, width: 610, height: 530 };

const cropped = await sharp(MASTER).extract(MARK_AREA).flatten({ background: WHITE }).toBuffer();
const mark = await sharp(cropped).trim({ threshold: 20 }).toBuffer();

/** Square PNG on solid white, with a margin given as a share of the side. */
async function square(size, margin = 0.06) {
  const inner = size - 2 * Math.round(size * margin);
  const art = await sharp(mark).resize(inner, inner, { fit: 'contain', background: WHITE }).toBuffer();
  const meta = { create: { width: size, height: size, channels: 4, background: WHITE } };
  return sharp(meta).composite([{ input: art, gravity: 'centre' }]).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
}

/** An .ico file holding a single PNG image. */
function ico(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18);
  return Buffer.concat([header, png]);
}

const files = { 'favicon-48x48': 48, 'favicon-96x96': 96, 'icon-192': 192, 'icon-512': 512 };
for (const [name, size] of Object.entries(files)) writeFileSync(`public/${name}.png`, await square(size));
writeFileSync('public/apple-touch-icon.png', await square(180, 0.1));
writeFileSync('public/favicon.ico', ico(await square(48, 0.03), 48));
const embedded = (await square(96, 0.04)).toString('base64');
writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><image width="96" height="96" href="data:image/png;base64,${embedded}"/></svg>\n`);
