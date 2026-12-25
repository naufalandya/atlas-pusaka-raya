import { CulturalItem } from '../types/heritage';
import { ArtifactType, normalizeArtifactType, resolveArtifactType } from './artifactModels';
import { clearQrCache, getQrCode } from './qr';

const HOST_OVERRIDE_KEY = 'apn.ar.host';

/**
 * Hash route, on purpose: a QR pointing at `https://domain/#/ar?...` works on
 * every static host (Vercel, Netlify, Pages, GitHub Pages, python -m http.server)
 * with zero rewrite/redirect configuration.
 */
export const AR_HASH_ROUTE = '#/ar';

export interface ArRouteParams {
  artifact: ArtifactType;
  id: string;
  name: string;
  province: string;
}

const stripTrailingSlash = (value: string) => value.replace(/\/+$/, '');

/** Accepts "example.com", "https://example.com/", "192.168.1.5:5177". */
export const sanitizeBaseUrl = (raw?: string | null): string => {
  const value = (raw || '').trim();
  if (!value) return '';
  const withScheme = /^https?:\/\//i.test(value) ? value : `http://${value}`;
  try {
    const url = new URL(withScheme);
    return stripTrailingSlash(`${url.protocol}//${url.host}${url.pathname}`);
  } catch {
    return '';
  }
};

export const getArHostOverride = (): string => {
  try {
    return sanitizeBaseUrl(window.localStorage.getItem(HOST_OVERRIDE_KEY));
  } catch {
    return '';
  }
};

/** Saves a manual host (LAN IP / tunnel URL) and invalidates cached symbols. */
export const setArHostOverride = (raw: string | null) => {
  const sanitized = sanitizeBaseUrl(raw);
  try {
    if (sanitized) window.localStorage.setItem(HOST_OVERRIDE_KEY, sanitized);
    else window.localStorage.removeItem(HOST_OVERRIDE_KEY);
  } catch {
    /* ignore */
  }
  clearQrCache();
  return sanitized;
};

/**
 * Where the QR should send the phone. Priority:
 *   1. manual override saved in this browser (demo over LAN / ngrok)
 *   2. VITE_PUBLIC_BASE_URL baked at build time (production deploy)
 *   3. the origin the page is currently served from (works automatically on
 *      any deploy domain, including preview URLs)
 */
export const getArBaseUrl = (): string => {
  const override = getArHostOverride();
  if (override) return override;

  const fromEnv = sanitizeBaseUrl(import.meta.env?.VITE_PUBLIC_BASE_URL as string | undefined);
  if (fromEnv) return fromEnv;

  if (typeof window === 'undefined') return '';
  const { origin, pathname } = window.location;
  // Keep any sub-path deploys (e.g. /atlas/) intact, drop the file name.
  const basePath = stripTrailingSlash(pathname.replace(/\/[^/]*$/, ''));
  return stripTrailingSlash(`${origin}${basePath}`);
};

export type ArLinkItem = Pick<CulturalItem, 'id' | 'name' | 'province'> & {
  artifact_3d_type?: string;
  category?: string;
};

export const buildArUrl = (item: ArLinkItem, baseUrl?: string): string => {
  const base = baseUrl ?? getArBaseUrl();
  const artifactType = resolveArtifactType(item.artifact_3d_type, item.category, item.name) || 'keris_pusaka';
  const params = new URLSearchParams({
    a: artifactType,
    id: item.id || '',
    n: item.name || '',
    p: item.province || ''
  });
  return `${base}/${AR_HASH_ROUTE}?${params.toString()}`;
};

/** Reads the AR target out of the current URL (hash route or /ar pathname). */
export const parseArRoute = (href?: string): ArRouteParams | null => {
  if (typeof window === 'undefined') return null;
  const url = new URL(href || window.location.href);

  let query = '';
  if (url.hash.startsWith(AR_HASH_ROUTE)) {
    query = url.hash.slice(AR_HASH_ROUTE.length).replace(/^\?/, '');
  } else if (/\/ar\/?$/i.test(url.pathname)) {
    query = url.search.replace(/^\?/, '');
  } else {
    return null;
  }

  const params = new URLSearchParams(query);
  return {
    artifact: normalizeArtifactType(params.get('a') || params.get('artifact') || undefined),
    id: params.get('id') || '',
    name: params.get('n') || params.get('name') || 'Artefak Nusantara',
    province: params.get('p') || params.get('province') || ''
  };
};

/**
 * A phone cannot resolve the developer machine's `localhost`, and browsers only
 * grant camera/WebXR access on HTTPS (localhost excepted). Both facts decide
 * whether the QR we are about to draw is actually usable from a phone.
 */
export const inspectArUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname;
    const isLoopback = host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
    const isPrivateLan = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);
    const isSecure = parsed.protocol === 'https:';
    return {
      host: parsed.host,
      isLoopback,
      isPrivateLan,
      isSecure,
      /** Phone can open the link at all. */
      reachableFromPhone: !isLoopback,
      /** Camera + WebXR will be allowed by the mobile browser. */
      cameraAllowed: isSecure || isLoopback
    };
  } catch {
    return {
      host: '',
      isLoopback: false,
      isPrivateLan: false,
      isSecure: false,
      reachableFromPhone: false,
      cameraAllowed: false
    };
  }
};

/**
 * Pre-generates and caches QR symbols for a batch of artifacts while the main
 * thread is idle, so every "Lihat AR" modal opens with the code already drawn.
 */
export const prewarmArQrCache = (items: ArLinkItem[], limit = 40) => {
  const base = getArBaseUrl();
  if (!base) return;

  const batch = items.slice(0, limit);
  const run = () => batch.forEach((item) => getQrCode(buildArUrl(item, base)));

  const idle = (window as any).requestIdleCallback as
    | ((cb: () => void, opts?: { timeout?: number }) => number)
    | undefined;

  if (idle) idle(run, { timeout: 4000 });
  else window.setTimeout(run, 1200);
};
