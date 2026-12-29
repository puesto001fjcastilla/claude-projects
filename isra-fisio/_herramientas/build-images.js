// Genera imágenes optimizadas (AVIF/WebP/JPG responsive), favicons e imagen social.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const pngToIco = require('png-to-ico');

const site = process.argv[2];
const src = path.join(site, 'assets');
const out = path.join(site, 'img');
fs.mkdirSync(out, { recursive: true });

const PHOTO = path.join(src, 'fisio-img.jpeg');
const LOGO = path.join(src, 'isra-fisio-logo-3.jpeg');
const MARK = path.join(src, 'isra-fisio-logo-2.jpeg');

async function variants(input, base, widths, pipeline) {
  for (const w of widths) {
    const img = () => pipeline(sharp(input), w);
    await img().avif({ quality: 52, effort: 6 }).toFile(path.join(out, `${base}-${w}.avif`));
    await img().webp({ quality: 78, effort: 6 }).toFile(path.join(out, `${base}-${w}.webp`));
    await img().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(path.join(out, `${base}-${w}.jpg`));
  }
}

const markSvg = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${bg ? `<rect width="100" height="100" rx="${bg === 'round' ? 22 : 0}" fill="#070b18"/>` : ''}
<path d="M22 86 L42 14 h13 L35 86 Z" fill="#fff"/>
<path d="M47 86 L65 14 h28 l-4 9 H72 l-5 17 h20 l-4 9 H64 L54 86 Z" fill="#1f56ff"/>
<g fill="#1f56ff"><circle cx="60" cy="21" r="1.2"/><circle cx="58.6" cy="27" r="1.7"/><circle cx="56.8" cy="33.5" r="2.2"/><circle cx="54.8" cy="40.5" r="2.6"/><circle cx="52.8" cy="48" r="2.9"/><circle cx="50.8" cy="55.5" r="2.9"/><circle cx="48.8" cy="63" r="2.6"/><circle cx="46.8" cy="70" r="2.2"/><circle cx="44.8" cy="76.5" r="1.7"/><circle cx="43" cy="82" r="1.2"/></g></svg>`;

(async () => {
  // Foto de Isra recortada a 4:5 (como se muestra en la web)
  await variants(PHOTO, 'isra-fisioterapeuta-granada', [400, 640, 960], (s, w) =>
    s.extract({ left: 160, top: 0, width: 1280, height: 1600 }).resize(w, Math.round(w * 1.25)));

  // Logotipo completo (cuadrado)
  await variants(LOGO, 'logo-isra-fisio-fisioterapia-rendimiento-salud', [400, 720], (s, w) => s.resize(w, w));

  // Monograma IF para avatares (cuadrado pequeño)
  for (const w of [96, 192]) {
    await sharp(MARK).resize(w, w).webp({ quality: 85 }).toFile(path.join(out, `isra-fisio-avatar-${w}.webp`));
  }
  await sharp(MARK).resize(192, 192).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, 'isra-fisio-avatar-192.jpg'));

  // Favicons
  fs.writeFileSync(path.join(site, 'favicon.svg'), markSvg('round'));
  const sq = Buffer.from(markSvg('square'));
  const rnd = Buffer.from(markSvg('round'));
  for (const s of [16, 32, 48]) await sharp(rnd, { density: 400 }).resize(s, s).png().toFile(path.join(out, `fav-${s}.png`));
  fs.writeFileSync(path.join(site, 'favicon.ico'), await pngToIco([16, 32, 48].map(s => path.join(out, `fav-${s}.png`))));
  [16, 32, 48].forEach(s => fs.unlinkSync(path.join(out, `fav-${s}.png`)));
  await sharp(sq, { density: 600 }).resize(180, 180).png().toFile(path.join(site, 'apple-touch-icon.png'));
  await sharp(rnd, { density: 600 }).resize(192, 192).png().toFile(path.join(out, 'icon-192.png'));
  await sharp(rnd, { density: 900 }).resize(512, 512).png().toFile(path.join(out, 'icon-512.png'));
  // Maskable: monograma con margen de seguridad (80%)
  const inner = await sharp(Buffer.from(markSvg(false)), { density: 900 }).resize(360, 360).png().toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 4, background: '#070b18' } })
    .composite([{ input: inner, gravity: 'center' }]).png().toFile(path.join(out, 'icon-maskable-512.png'));

  // Imagen para redes sociales (Open Graph 1200x630)
  const photo = await sharp(PHOTO).extract({ left: 260, top: 0, width: 1080, height: 1300 }).resize(523, 630).toBuffer();
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><radialGradient id="g" cx="75%" cy="30%" r="70%"><stop offset="0" stop-color="#1f56ff" stop-opacity=".55"/><stop offset="1" stop-color="#070b18" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#070b18"/><rect width="1200" height="630" fill="url(#g)"/>
  <g transform="translate(60,56) scale(.9)">${markSvg(false).replace(/<\/?svg[^>]*>/g, '')}</g>
  <text x="160" y="112" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="38" fill="#fff" letter-spacing="3">ISRA <tspan fill="#7ea0ff">FISIO</tspan></text>
  <text x="60" y="250" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="62" fill="#fff">FISIOTERAPEUTA</text>
  <text x="60" y="325" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="62" fill="#1f56ff">EN GRANADA</text>
  <text x="60" y="395" font-family="Arial, sans-serif" font-size="28" fill="#c9d2f0">Fisioterapia deportiva · Fuerza · Artes marciales</text>
  <rect x="60" y="460" rx="30" width="400" height="60" fill="#1f56ff"/>
  <text x="260" y="499" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">Pide tu cita por WhatsApp</text>
  <text x="60" y="580" font-family="Arial, sans-serif" font-size="22" fill="#8b93b3">@isra_fisio_</text>
  </svg>`;
  await sharp(Buffer.from(ogSvg)).composite([{ input: photo, left: 677, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(out, 'og-isra-fisio-fisioterapeuta-granada.jpg'));

  for (const f of fs.readdirSync(out)) console.log(f.padEnd(60), (fs.statSync(path.join(out, f)).size / 1024).toFixed(1) + ' KB');
})().catch(e => { console.error(e); process.exit(1); });
