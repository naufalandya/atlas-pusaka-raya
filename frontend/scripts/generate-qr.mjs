#!/usr/bin/env node
/**
 * Pre-generates AR QR codes as static SVG files (for printed labels, museum
 * plaques, posters, or a nightly cron job) using the same URL format the app
 * generates at runtime.
 *
 * Usage:
 *   node scripts/generate-qr.mjs --base https://atlas-pusaka.vercel.app
 *   QR_BASE_URL=https://atlas-pusaka.id npm run qr:build
 *
 * Items are pulled from the local backend when it is reachable
 * (http://localhost:8077/api/v1/provinces); otherwise one QR per artifact type
 * is produced. Output: public/qr/<slug>.svg + public/qr/manifest.json
 */
import qrcode from 'qrcode-generator';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ARTIFACT_TYPES = [
  'keris_pusaka',
  'rencong_aceh',
  'stupa_candi',
  'rumah_gadang',
  'honai_papua',
  'topeng_barong',
  'reog_barong',
  'angklung_bambu',
  'sasando_rote',
  'perahu_phinisi',
  'gasing_tradisional',
  'kendil_jamu'
];

/** Mirror of resolveArtifactType() in src/lib/artifactModels.ts. */
const ASSET_KEY_ALIASES = {
  keris: 'keris_pusaka',
  kujang: 'keris_pusaka',
  badik: 'keris_pusaka',
  mandau: 'keris_pusaka',
  parang: 'keris_pusaka',
  golok: 'keris_pusaka',
  golok_ciomas: 'keris_pusaka',
  rencong: 'rencong_aceh',
  candi: 'stupa_candi',
  stupa: 'stupa_candi',
  borobudur: 'stupa_candi',
  prambanan: 'stupa_candi',
  gadang: 'rumah_gadang',
  tongkonan: 'rumah_gadang',
  honai: 'honai_papua',
  topeng: 'topeng_barong',
  barong: 'topeng_barong',
  wayang: 'topeng_barong',
  wayang_golek: 'topeng_barong',
  reog: 'reog_barong',
  angklung: 'angklung_bambu',
  bambu: 'angklung_bambu',
  tifa: 'angklung_bambu',
  gendang: 'angklung_bambu',
  gamelan: 'angklung_bambu',
  kolintang: 'angklung_bambu',
  sasando: 'sasando_rote',
  sasandu: 'sasando_rote',
  phinisi: 'perahu_phinisi',
  pinisi: 'perahu_phinisi',
  perahu: 'perahu_phinisi',
  gasing: 'gasing_tradisional',
  egrang: 'gasing_tradisional',
  kendil: 'kendil_jamu',
  jamu: 'kendil_jamu'
};

const CATEGORY_FALLBACKS = {
  senjata: 'keris_pusaka',
  arsitektur: 'rumah_gadang',
  seni_pertunjukan: 'topeng_barong',
  permainan: 'gasing_tradisional',
  kuliner: 'kendil_jamu',
  gaya_hidup: 'kendil_jamu',
  pakaian: 'kendil_jamu'
};

const resolveArtifactType = (assetKey, category) => {
  const key = (assetKey || '').trim().toLowerCase();
  if (ARTIFACT_TYPES.includes(key)) return key;
  if (ASSET_KEY_ALIASES[key]) return ASSET_KEY_ALIASES[key];
  return CATEGORY_FALLBACKS[(category || '').trim().toLowerCase()] || 'keris_pusaka';
};

const argOf = (flag) => {
  const index = process.argv.indexOf(flag);
  return index > -1 ? process.argv[index + 1] : undefined;
};

const baseRaw = argOf('--base') || process.env.QR_BASE_URL;
if (!baseRaw) {
  console.error('[qr] Missing target domain. Pass --base https://your-domain or set QR_BASE_URL.');
  process.exit(1);
}
const base = (/^https?:\/\//i.test(baseRaw) ? baseRaw : `https://${baseRaw}`).replace(/\/+$/, '');
const apiUrl = argOf('--api') || process.env.QR_API_URL || 'http://localhost:8077/api/v1/provinces';
const outDir = path.resolve(process.cwd(), argOf('--out') || 'public/qr');

const slugify = (value) =>
  value
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 70) || 'artefak';

const buildArUrl = ({ artifact, id, name, province }) => {
  const params = new URLSearchParams({
    a: artifact,
    id: id || '',
    n: name || '',
    p: province || ''
  });
  return `${base}/#/ar?${params.toString()}`;
};

const toSvg = (text, { cell = 8, margin = 2 } = {}) => {
  const qr = qrcode(0, 'H');
  qr.addData(text, 'Byte');
  qr.make();

  const count = qr.getModuleCount();
  const size = (count + margin * 2) * cell;
  const rects = [];
  for (let row = 0; row < count; row++) {
    let start = -1;
    for (let col = 0; col <= count; col++) {
      const dark = col < count && qr.isDark(row, col);
      if (dark && start === -1) start = col;
      if (!dark && start !== -1) {
        rects.push(
          `<rect x="${(start + margin) * cell}" y="${(row + margin) * cell}" width="${
            (col - start) * cell
          }" height="${cell}"/>`
        );
        start = -1;
      }
    }
  }

  const eye = (x, y) =>
    `<rect x="${(x + margin + 2) * cell}" y="${(y + margin + 2) * cell}" width="${3 * cell}" height="${
      3 * cell
    }" fill="#B45309"/>`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">`,
    `<title>${text.replace(/[<>&]/g, '')}</title>`,
    `<rect width="${size}" height="${size}" fill="#ffffff"/>`,
    `<g fill="#1C1917">${rects.join('')}</g>`,
    eye(0, 0),
    eye(count - 7, 0),
    eye(0, count - 7),
    '</svg>'
  ].join('');
};

const fetchItems = async () => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(apiUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const provinces = await res.json();
    const items = [];
    for (const province of Array.isArray(provinces) ? provinces : []) {
      for (const rep of province.representations || []) {
        items.push({
          artifact: resolveArtifactType(rep.asset_key, rep.category),
          id: rep.id || '',
          name: rep.title || 'Artefak Nusantara',
          province: rep.province_name || province.name || '',
          assetKey: rep.asset_key || ''
        });
      }
    }
    if (items.length) {
      console.log(`[qr] ${items.length} artefak diambil dari backend.`);
      return items;
    }
    throw new Error('no representations');
  } catch (err) {
    console.log(`[qr] Backend tidak terjangkau (${err.message}); memakai daftar tipe artefak bawaan.`);
    return ARTIFACT_TYPES.map((artifact) => ({
      artifact,
      id: artifact,
      name: artifact.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      province: ''
    }));
  }
};

const main = async () => {
  const items = await fetchItems();
  await mkdir(outDir, { recursive: true });

  const manifest = [];
  for (const item of items) {
    const url = buildArUrl(item);
    // Titles repeat across provinces, so the id keeps every file unique.
    const slug = slugify(`${item.name}-${item.province || item.artifact}`);
    const file = `${slug}--${slugify(item.id || item.artifact)}.svg`;
    await writeFile(path.join(outDir, file), toSvg(url), 'utf8');
    manifest.push({ ...item, url, file });
  }

  await writeFile(
    path.join(outDir, 'manifest.json'),
    JSON.stringify({ base, generatedAt: new Date().toISOString(), items: manifest }, null, 2),
    'utf8'
  );

  console.log(`[qr] ${manifest.length} QR tersimpan di ${outDir} (base: ${base}).`);
};

main().catch((err) => {
  console.error('[qr] Gagal:', err);
  process.exit(1);
});
