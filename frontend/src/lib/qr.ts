import qrcode from 'qrcode-generator';

export type QrErrorCorrection = 'L' | 'M' | 'Q' | 'H';

export interface QrRender {
  /** Single SVG path containing every dark module. */
  path: string;
  /** Module count of the generated symbol (e.g. 29 for version 3). */
  moduleCount: number;
  /** viewBox size = moduleCount + 2 * margin. */
  viewBoxSize: number;
  /** Quiet-zone width in modules. */
  margin: number;
  /** The exact string encoded in the symbol. */
  text: string;
}

interface QrOptions {
  ecc?: QrErrorCorrection;
  /** Quiet zone in modules. The spec asks for 4, 2 still scans on screens. */
  margin?: number;
}

const CACHE_VERSION = 'v1';
const STORAGE_PREFIX = `apn.qr.${CACHE_VERSION}:`;
const MEMORY_CACHE = new Map<string, QrRender>();

const cacheKey = (text: string, ecc: QrErrorCorrection, margin: number) =>
  `${ecc}|${margin}|${text}`;

const readStorage = (key: string): QrRender | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as QrRender;
    if (!parsed?.path || !parsed.viewBoxSize) return null;
    return parsed;
  } catch {
    // Private mode / quota / disabled storage: cache is a bonus, never required.
    return null;
  }
};

const writeStorage = (key: string, value: QrRender) => {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};

const buildPath = (qr: ReturnType<typeof qrcode>, moduleCount: number, margin: number) => {
  const segments: string[] = [];
  for (let row = 0; row < moduleCount; row++) {
    let runStart = -1;
    for (let col = 0; col <= moduleCount; col++) {
      const dark = col < moduleCount && qr.isDark(row, col);
      if (dark && runStart === -1) runStart = col;
      if (!dark && runStart !== -1) {
        // Merge horizontal runs into one rect: far fewer path commands.
        segments.push(`M${runStart + margin} ${row + margin}h${col - runStart}v1h-${col - runStart}z`);
        runStart = -1;
      }
    }
  }
  return segments.join('');
};

/**
 * Encodes `text` into a real, scannable QR symbol and caches the result.
 *
 * Two cache layers: an in-memory Map (same session, instant re-open) and
 * localStorage (survives reloads). Both are keyed by the encoded text, so the
 * moment the deploy domain changes the key changes too and a fresh symbol is
 * generated automatically — no stale QR pointing at the old host.
 */
export const getQrCode = (text: string, options: QrOptions = {}): QrRender => {
  const ecc = options.ecc ?? 'M';
  const margin = options.margin ?? 2;
  const key = cacheKey(text, ecc, margin);

  const inMemory = MEMORY_CACHE.get(key);
  if (inMemory) return inMemory;

  const stored = readStorage(key);
  if (stored) {
    MEMORY_CACHE.set(key, stored);
    return stored;
  }

  // typeNumber 0 = pick the smallest version that fits the payload.
  const qr = qrcode(0, ecc);
  qr.addData(text, 'Byte');
  qr.make();

  const moduleCount = qr.getModuleCount();
  const render: QrRender = {
    path: buildPath(qr, moduleCount, margin),
    moduleCount,
    viewBoxSize: moduleCount + margin * 2,
    margin,
    text
  };

  MEMORY_CACHE.set(key, render);
  writeStorage(key, render);
  return render;
};

/** Drops every cached symbol (used when the AR host override changes). */
export const clearQrCache = () => {
  MEMORY_CACHE.clear();
  try {
    const stale: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key?.startsWith(STORAGE_PREFIX)) stale.push(key);
    }
    stale.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    /* ignore */
  }
};
