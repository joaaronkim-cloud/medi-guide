/**
 * Draws the PNG and ICO icons from app/icon.svg, so every icon is the same mark.
 *   node scripts/make-icons.mjs
 * The apple and Android icons sit on the paper color, because iOS fills
 * see-through corners with black.
 */
import fs from "node:fs";
import sharp from "sharp";

const svg = fs.readFileSync("app/icon.svg");
const PAPER = "#FAF6EE";

async function onPaper(size, out) {
  const mark = await sharp(svg, { density: 1200 }).resize(Math.round(size * 0.68)).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: PAPER } })
    .composite([{ input: mark, gravity: "center" }]).png().toFile(out);
}
const bare = (size) => sharp(svg, { density: 1200 }).resize(size).png().toBuffer();

await onPaper(180, "app/apple-icon.png");
await onPaper(180, "public/apple-touch-icon.png");
await onPaper(192, "public/android-chrome-192x192.png");
await onPaper(512, "public/android-chrome-512x512.png");
fs.writeFileSync("public/favicon-16x16.png", await bare(16));
fs.writeFileSync("public/favicon-32x32.png", await bare(32));

// An .ico file is a small header plus PNG images.
const pngs = [await bare(16), await bare(32), await bare(48)];
const head = Buffer.alloc(6 + 16 * pngs.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let offset = head.length;
pngs.forEach((p, i) => {
  const s = [16, 32, 48][i], o = 6 + 16 * i;
  head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(p.length, o + 8); head.writeUInt32LE(offset, o + 12); offset += p.length;
});
fs.writeFileSync("public/favicon.ico", Buffer.concat([head, ...pngs]));
console.log("Icons written.");
