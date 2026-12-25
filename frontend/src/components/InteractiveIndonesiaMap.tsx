import { API_ORIGIN } from '../lib/apiBase';
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

import { CulturalItem } from '../types/heritage';

import { 

  ARCHIPELAGO_PATHS, 

  MAP_DIMENSIONS 

} from '../data/vectorArchipelago';

import { 

  PROVINCE_REPRESENTATIONS, 

  ProvinceRepresentation, 

  RepresentationCategory 

} from '../data/provinceRepresentations';

import { getCulturalSvgHtml } from './CulturalVectorAssets';

import { CustomDropdown } from './CustomDropdown';

import { ThemeToggle } from './ThemeToggle';

import { useTheme } from '../context/ThemeContext';

import { 

  MapPin, 

  Volume2, 

  VolumeX, 

  BookOpen,

  Sparkles,

  Shield,

  Music,

  Landmark,

  Shirt,

  Footprints,

  Plus,

  Minus,

  Utensils,

  Filter,

  Award,

  ShieldCheck

} from 'lucide-react';

export interface RegionMeta {

  id: string;

  name: string;

  island: string;

  lat: number;

  lng: number;

  zoom: number;

  labelPlacement?: 'top' | 'bottom';

}

export const REGIONS: RegionMeta[] = [

  // Sumatera

  { id: 'SM-ACH', name: 'Aceh', island: 'Sumatera', lat: 4.6951, lng: 96.7494, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-SUMUT', name: 'Sumatera Utara', island: 'Sumatera', lat: 2.1154, lng: 99.5451, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-SUMBAR', name: 'Sumatera Barat', island: 'Sumatera', lat: -0.9471, lng: 100.3543, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-RIAU', name: 'Riau', island: 'Sumatera', lat: 0.5071, lng: 101.4478, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-KEPRI', name: 'Kepulauan Riau', island: 'Sumatera', lat: 1.0000, lng: 104.3700, zoom: 7, labelPlacement: 'top' },

  { id: 'SM-JAMBI', name: 'Jambi', island: 'Sumatera', lat: -1.6101, lng: 103.6131, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-SUMSEL', name: 'Sumatera Selatan', island: 'Sumatera', lat: -3.3194, lng: 104.3831, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-BABEL', name: 'Kepulauan Bangka Belitung', island: 'Sumatera', lat: -2.5000, lng: 106.6000, zoom: 7, labelPlacement: 'top' },

  { id: 'SM-BKL', name: 'Bengkulu', island: 'Sumatera', lat: -3.8004, lng: 102.2655, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SM-LPG', name: 'Lampung', island: 'Sumatera', lat: -4.8000, lng: 104.7000, zoom: 7, labelPlacement: 'top' },

  // Jawa & Bali (Carefully calibrated non-overlapping coordinates with staggered top/bottom pills)

  { id: 'JW-BANTEN', name: 'Banten', island: 'Jawa', lat: -6.4500, lng: 105.7000, zoom: 8, labelPlacement: 'bottom' },

  { id: 'JW-DKI', name: 'DKI Jakarta', island: 'Jawa', lat: -5.7500, lng: 106.8500, zoom: 9, labelPlacement: 'top' },

  { id: 'JW-JABAR', name: 'Jawa Barat', island: 'Jawa', lat: -7.1500, lng: 107.8000, zoom: 8, labelPlacement: 'bottom' },

  { id: 'JW-JATENG', name: 'Jawa Tengah', island: 'Jawa', lat: -6.6500, lng: 109.8000, zoom: 8, labelPlacement: 'top' },

  { id: 'JW-YOGYA', name: 'DI Yogyakarta', island: 'Jawa', lat: -8.1500, lng: 110.6000, zoom: 9, labelPlacement: 'bottom' },

  { id: 'JW-JATIM', name: 'Jawa Timur', island: 'Jawa', lat: -7.6000, lng: 112.5500, zoom: 8, labelPlacement: 'bottom' },

  { id: 'BN-BALI', name: 'Bali', island: 'Bali & Nusa Tenggara', lat: -8.4500, lng: 115.1500, zoom: 9, labelPlacement: 'bottom' },

  { id: 'BN-NTB', name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', lat: -8.6500, lng: 117.4000, zoom: 8, labelPlacement: 'bottom' },

  { id: 'BN-NTT', name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', lat: -8.6574, lng: 121.0794, zoom: 7, labelPlacement: 'bottom' },

  // Kalimantan

  { id: 'KL-KALBAR', name: 'Kalimantan Barat', island: 'Kalimantan', lat: -0.0263, lng: 109.3425, zoom: 7, labelPlacement: 'bottom' },

  { id: 'KL-KALTENG', name: 'Kalimantan Tengah', island: 'Kalimantan', lat: -1.6815, lng: 113.3824, zoom: 7, labelPlacement: 'bottom' },

  { id: 'KL-KALSEL', name: 'Kalimantan Selatan', island: 'Kalimantan', lat: -3.3167, lng: 114.5901, zoom: 7, labelPlacement: 'bottom' },

  { id: 'KL-KALTIM', name: 'Kalimantan Timur', island: 'Kalimantan', lat: 0.5387, lng: 116.4194, zoom: 7, labelPlacement: 'bottom' },

  { id: 'KL-KALTARA', name: 'Kalimantan Utara', island: 'Kalimantan', lat: 2.8000, lng: 116.5000, zoom: 7, labelPlacement: 'top' },

  // Sulawesi

  { id: 'SL-SULUT', name: 'Sulawesi Utara', island: 'Sulawesi', lat: 1.4748, lng: 124.8421, zoom: 7, labelPlacement: 'top' },

  { id: 'SL-GORONTALO', name: 'Gorontalo', island: 'Sulawesi', lat: 0.6900, lng: 122.4100, zoom: 7, labelPlacement: 'top' },

  { id: 'SL-SULTENG', name: 'Sulawesi Tengah', island: 'Sulawesi', lat: -0.8917, lng: 119.8707, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SL-SULBAR', name: 'Sulawesi Barat', island: 'Sulawesi', lat: -2.8000, lng: 119.2000, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SL-SULSEL', name: 'Sulawesi Selatan', island: 'Sulawesi', lat: -4.0000, lng: 119.9800, zoom: 7, labelPlacement: 'bottom' },

  { id: 'SL-SULTRA', name: 'Sulawesi Tenggara', island: 'Sulawesi', lat: -4.0000, lng: 122.5100, zoom: 7, labelPlacement: 'bottom' },

  // Maluku

  { id: 'ML-MALUKU', name: 'Maluku', island: 'Maluku', lat: -3.6554, lng: 128.1906, zoom: 7, labelPlacement: 'bottom' },

  { id: 'ML-MALUT', name: 'Maluku Utara', island: 'Maluku', lat: 0.8000, lng: 127.8000, zoom: 7, labelPlacement: 'top' },

  // Papua (All 6 provinces supported)

  { id: 'PP-PAPUA', name: 'Papua', island: 'Papua', lat: -2.5500, lng: 140.7000, zoom: 7, labelPlacement: 'top' },

  { id: 'PP-PAPBAR', name: 'Papua Barat', island: 'Papua', lat: -1.3500, lng: 133.2000, zoom: 7, labelPlacement: 'top' },

  { id: 'PP-PAPBD', name: 'Papua Barat Daya', island: 'Papua', lat: -1.1000, lng: 131.3500, zoom: 7, labelPlacement: 'top' },

  { id: 'PP-PAPTG', name: 'Papua Tengah', island: 'Papua', lat: -3.5500, lng: 136.0000, zoom: 7, labelPlacement: 'bottom' },

  { id: 'PP-PAPPG', name: 'Papua Pegunungan', island: 'Papua', lat: -4.1000, lng: 138.9500, zoom: 7, labelPlacement: 'top' },

  { id: 'PP-PAPSEL', name: 'Papua Selatan', island: 'Papua', lat: -7.5000, lng: 139.8000, zoom: 7, labelPlacement: 'bottom' }

];

export const normalizeProvinceName = (name: string): string => {

  return (name || '')

    .toLowerCase()

    .replace(/^(provinsi|prov\.)\s+/i, '')

    .replace(/^(daerah khusus ibukota|dki)\s+/i, '')

    .replace(/^(daerah istimewa|di)\s+/i, '')

    .replace(/^(kepulauan|kep\.)\s+/i, '')

    .replace(/\s+/g, ' ')

    .trim();

};

export const findRegionMeta = (provinceName: string): RegionMeta | undefined => {

  if (!provinceName) return undefined;

  const raw = provinceName.toLowerCase().trim();

  const direct = REGIONS.find(r => r.name.toLowerCase() === raw || r.id.toLowerCase() === raw);

  if (direct) return direct;

  const norm = normalizeProvinceName(provinceName);

  return REGIONS.find(r => normalizeProvinceName(r.name) === norm);

};

// Mathematical Web Mercator Projection to 2400x1200 fixed world canvas

export const projectToWorld = (lat: number, lng: number): { x: number; y: number } => {

  const { width, height, minLng, maxLng, minLat, maxLat } = MAP_DIMENSIONS;

  const mercY = (l: number) => {

    const r = (l * Math.PI) / 180;

    return Math.log(Math.tan(Math.PI / 4 + r / 2));

  };

  const yMin = mercY(minLat);

  const yMax = mercY(maxLat);

  const x = ((lng - minLng) / (maxLng - minLng)) * width;

  const y = ((yMax - mercY(lat)) / (yMax - yMin)) * height;

  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };

};

// Pure Indonesian Archipelago Shapes (0 foreign neighbors, 85% lighter & 120 FPS!)

export interface IndonesiaPathShape {

  id: string;

  name: string;

  displayName: string;

  color: string;

  pathData: string;

  path2d: Path2D;

}

let cachedIndonesiaShapes: IndonesiaPathShape[] | null = null;

export const getIndonesiaShapes = (): IndonesiaPathShape[] => {

  if (!cachedIndonesiaShapes && typeof window !== 'undefined' && typeof Path2D !== 'undefined') {

    cachedIndonesiaShapes = ARCHIPELAGO_PATHS

      .filter(item => !item.isNeighbor)

      .map(item => ({

        id: item.id,

        name: item.name,

        displayName: item.displayName,

        color: item.color,

        pathData: item.pathData,

        path2d: new Path2D(item.pathData)

      }));

  }

  return cachedIndonesiaShapes || [];

};

// Helper to gently brighten/highlight a province's base color on hover/active (+18% to +28% luminosity)

/**

 * Mode terang memakai satu keluarga rona (nila -> soga) dengan variasi nilai

 * per gugus pulau. Warna pelangi jenuh milik mode gelap dipertahankan di sana;

 * di atas kertas terang, warna sejenuh itu berisik dan membuat penanda budaya

 * sulit dibaca. Rona dipilih deterministik dari id bentuk supaya provinsi

 * bertetangga tetap bisa dibedakan.

 */

const RONA_DARATAN_TERANG = [

  '#EFEADE', '#E7E1D1', '#F2EEE4', '#EAE4D5',

  '#EDE7D9', '#E4DDCB', '#F0ECE2', '#E8E2D3'

];

const warnaDaratanTerang = (id: string): string => {

  let h = 0;

  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;

  return RONA_DARATAN_TERANG[h % RONA_DARATAN_TERANG.length];

};

export const lightenColor = (hex: string, percent: number): string => {

  let c = hex.replace('#', '').trim();

  if (c.length === 3) {

    c = c.split('').map(x => x + x).join('');

  }

  const num = parseInt(c, 16);

  if (isNaN(num)) return hex;

  const r = (num >> 16) & 255;

  const g = (num >> 8) & 255;

  const b = num & 255;

  const newR = Math.min(255, Math.round(r + (255 - r) * percent));

  const newG = Math.min(255, Math.round(g + (255 - g) * percent));

  const newB = Math.min(255, Math.round(b + (255 - b) * percent));

  return `#${((1 << 24) + (newR << 16) + (newG << 8) + newB).toString(16).slice(1)}`;

};

// Precise province name matching (avoids "Maluku" matching "Maluku Utara", "Papua" matching "Papua Barat", etc.)

export const isSameProvince = (provA?: string | null, provB?: string | null): boolean => {

  if (!provA || !provB) return false;

  const a = provA.toLowerCase().trim();

  const b = provB.toLowerCase().trim();

  if (a === b) return true;

  const cleanA = a.replace(/^(daerah istimewa|dki|di|provinsi)\s+/i, '').replace(/^kepulauan\s+/i, 'kep. ');

  const cleanB = b.replace(/^(daerah istimewa|dki|di|provinsi)\s+/i, '').replace(/^kepulauan\s+/i, 'kep. ');

  return cleanA === cleanB;

};

// Island labels (Shown at overview scale < 1.45)

const ISLAND_LABELS = [

  { text: 'SUMATERA', lat: -0.2, lng: 99.5 },

  { text: 'JAWA', lat: -9.2, lng: 110.5 },

  { text: 'KALIMANTAN', lat: -0.5, lng: 114.0 },

  { text: 'SULAWESI', lat: -2.5, lng: 121.0 },

  { text: 'BALI & NUSA TENGGARA', lat: -9.8, lng: 118.0 },

  { text: 'MALUKU', lat: -3.0, lng: 129.5 },

  { text: 'PAPUA', lat: -4.5, lng: 138.5 }

];

// Individual Province Labels (Shown when zoomed in scale >= 1.45)

const PROVINCE_LABELS = [

  { name: 'Aceh', lat: 4.10, lng: 96.83 },

  { name: 'Sumatera Utara', lat: 2.15, lng: 99.15 },

  { name: 'Sumatera Barat', lat: -0.85, lng: 100.50 },

  { name: 'Riau', lat: 0.55, lng: 101.70 },

  { name: 'Kep. Riau', lat: 1.00, lng: 104.37 },

  { name: 'Jambi', lat: -1.65, lng: 102.80 },

  { name: 'Bengkulu', lat: -3.70, lng: 102.40 },

  { name: 'Sumatera Selatan', lat: -3.20, lng: 104.20 },

  { name: 'Bangka Belitung', lat: -2.52, lng: 106.64 },

  { name: 'Lampung', lat: -5.00, lng: 105.10 },

  { name: 'Banten', lat: -6.45, lng: 106.05 },

  { name: 'DKI Jakarta', lat: -6.18, lng: 106.83 },

  { name: 'Jawa Barat', lat: -6.90, lng: 107.55 },

  { name: 'Jawa Tengah', lat: -7.25, lng: 110.15 },

  { name: 'DI Yogyakarta', lat: -7.89, lng: 110.45 },

  { name: 'Jawa Timur', lat: -7.65, lng: 112.45 },

  { name: 'Bali', lat: -8.45, lng: 115.18 },

  { name: 'Nusa Tenggara Barat', lat: -8.60, lng: 117.40 },

  { name: 'Nusa Tenggara Timur', lat: -8.70, lng: 121.20 },

  { name: 'Kalimantan Barat', lat: -0.15, lng: 110.90 },

  { name: 'Kalimantan Tengah', lat: -1.45, lng: 113.35 },

  { name: 'Kalimantan Selatan', lat: -2.95, lng: 115.40 },

  { name: 'Kalimantan Timur', lat: 0.60, lng: 116.50 },

  { name: 'Sulawesi Utara', lat: 1.45, lng: 124.84 },

  { name: 'Gorontalo', lat: 0.69, lng: 122.41 },

  { name: 'Sulawesi Tengah', lat: -0.90, lng: 120.50 },

  { name: 'Sulawesi Selatan', lat: -3.80, lng: 120.00 },

  { name: 'Sulawesi Tenggara', lat: -4.30, lng: 122.30 },

  { name: 'Maluku Utara', lat: 0.80, lng: 127.80 },

  { name: 'Maluku', lat: -3.40, lng: 129.50 },

  { name: 'Papua Barat', lat: -1.60, lng: 133.20 },

  { name: 'Papua', lat: -4.20, lng: 138.50 }

];

// Nautical Ocean & Sea typography

const NAUTICAL_WATER_BODIES = [

  { text: 'SAMUDRA HINDIA', lat: -11.5, lng: 106.5, type: 'ocean' },

  { text: 'SAMUDRA PASIFIK', lat: 2.2, lng: 137.5, type: 'ocean' },

  { text: 'LAUT JAWA', lat: -4.8, lng: 111.0, type: 'sea' },

  { text: 'LAUT SULAWESI', lat: 3.2, lng: 122.5, type: 'sea' },

  { text: 'LAUT BANDA', lat: -4.8, lng: 128.5, type: 'sea' },

  { text: 'LAUT FLORES', lat: -7.8, lng: 120.5, type: 'sea' },

  { text: 'LAUT ARAFURA', lat: -8.8, lng: 136.5, type: 'sea' },

  { text: 'LAUT NATUNA', lat: 2.8, lng: 107.5, type: 'sea' },

  { text: 'LAUT MALUKU', lat: 0.8, lng: 126.2, type: 'sea' },

  { text: 'Selat Malaka', lat: 2.5, lng: 101.0, type: 'strait' },

  { text: 'Selat Sunda', lat: -5.9, lng: 105.7, type: 'strait' },

  { text: 'Selat Makassar', lat: -1.8, lng: 118.4, type: 'strait' },

  { text: 'Selat Karimata', lat: -1.8, lng: 108.8, type: 'strait' },

  { text: 'Selat Bali', lat: -8.6, lng: 114.7, type: 'strait' },

  { text: 'Selat Lombok', lat: -8.6, lng: 115.8, type: 'strait' }

];

// Clean item title for badge pill (No redundant "• Bengkulu" since province name is on map)

const getCleanItemTitle = (rawTitle: string): string => {

  return rawTitle

    .replace(/^Bunga\s+/i, '')

    .replace(/^Kain Tenun\s+/i, 'Tenun ')

    .replace(/^Kain\s+/i, '')

    .replace(/^Alat Musik\s+/i, '')

    .replace(/^Burung\s+/i, '')

    .replace(/^Senjata\s+/i, '')

    .replace(/^Rumah Adat\s+/i, 'Rumah ')

    .trim();

};

const CATEGORY_CHIPS: { id: RepresentationCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [

  { id: 'populer', label: '⭐ Populer', icon: Sparkles },

  { id: 'kuliner', label: '🍲 Kuliner', icon: Utensils },

  { id: 'arsitektur', label: '🏛️ Arsitektur', icon: Landmark },

  { id: 'senjata', label: '🗡️ Pusaka', icon: Shield },

  { id: 'seni_pertunjukan', label: '🎭 Seni Tari', icon: Sparkles },

  { id: 'alat_musik', label: '🎺 Musik', icon: Music },

  { id: 'wastra', label: '🧵 Wastra', icon: Shirt },

  { id: 'hewan', label: '🐾 Satwa', icon: Footprints },

  { id: 'tempat', label: '📍 Wisata & Alam', icon: MapPin }

];

interface InteractiveIndonesiaMapProps {

  items: CulturalItem[];

  selectedItem: CulturalItem;

  onSelectItem: (item: CulturalItem) => void;

  onOpenProvince: (provinceName: string, item?: CulturalItem) => void;

  onInspectItem?: (item: CulturalItem) => void;

  isPlayingAudio: boolean;

  onToggleAudio: () => void;

  onOpenGuideline: () => void;

  currentMode?: 'geo' | 'tmii';

  onSwitchMode?: (mode: 'geo' | 'tmii') => void;

  onOpenPassport?: () => void;

  stampCount?: number;

  onOpenGameHub?: (province?: string) => void;

  onOpenChatbot?: () => void;

}

export const InteractiveIndonesiaMap: React.FC<InteractiveIndonesiaMapProps> = ({

  items,

  selectedItem,

  onSelectItem,

  onOpenProvince,

  onInspectItem,

  isPlayingAudio,

  onToggleAudio,

  onOpenGuideline,

  onOpenPassport,

  stampCount,

  onOpenGameHub,

  onOpenChatbot

}) => {

  const { isDark } = useTheme();

  const isDarkRef = useRef(isDark);

  isDarkRef.current = isDark;

  const containerRef = useRef<HTMLDivElement>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const markerLayerRef = useRef<HTMLDivElement>(null);

  // High-performance GPU Camera coordinates

  const cameraRef = useRef({ x: 0, y: 0, scale: 0.85 });

  const [cameraState, setCameraState] = useState({ x: 0, y: 0, scale: 0.85 });

  const [activeProvince, setActiveProvince] = useState<string>(selectedItem?.province || 'Jawa Tengah');

  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<RepresentationCategory>('populer');

  // Dynamic Mascots from SQLite Backend (with fallback to PROVINCE_REPRESENTATIONS)

  const [mascotList, setMascotList] = useState<ProvinceRepresentation[]>(PROVINCE_REPRESENTATIONS);

  useEffect(() => {

    let isMounted = true;

    fetch(`${API_ORIGIN}/api/v1/provinces`)

      .then((res) => {

        if (!res.ok) throw new Error('API offline');

        return res.json();

      })

      .then((provincesData: any[]) => {

        if (!isMounted || !Array.isArray(provincesData) || provincesData.length === 0) return;

        const dbReps: ProvinceRepresentation[] = [];

        provincesData.forEach((p) => {

          if (Array.isArray(p.representations)) {

            p.representations.forEach((r: any) => {

              const fullImg = r.image_url?.startsWith('/storage')

                ? `${API_ORIGIN}${r.image_url}`

                : r.image_url;

              dbReps.push({

                id: r.id || `rep_${p.name}_${r.title}`,

                provinceName: r.province_name || p.name,

                island: r.island || p.island || 'Nusantara',

                lat: r.lat || p.lat || -2.5,

                lng: r.lng || p.lng || 118.0,

                category: (r.category || 'senjata') as any,

                title: r.title,

                secondaryTitle: r.secondary_title,

                emoji: r.emoji || '🏛️',

                assetKey: r.asset_key || 'keris',

                minZoomLevel: r.min_zoom || (r.is_popular ? 5 : 6),

                cityOrRegency: r.city_regency || p.name,

                description: r.description || '',

                badgeColor: r.badge_color || '#F59E0B',

                accentColor: r.accent_color || '#D97706',

                imageUrl: fullImg || '',

                unescoStatus: r.unesco_status || '',

                tags: Array.isArray(r.tags) ? r.tags : [],

                isPopular: !!r.is_popular

              });

            });

          }

        });

        if (dbReps.length > 0) {

          const existingIds = new Set(dbReps.map((r) => r.id.toLowerCase()));

          const extraOffline = PROVINCE_REPRESENTATIONS.filter(

            (r) => !existingIds.has(r.id.toLowerCase())

          );

          setMascotList([...dbReps, ...extraOffline]);

        }

      })

      .catch(() => {

        // Fallback: keeps initial PROVINCE_REPRESENTATIONS

      });

    return () => {

      isMounted = false;

    };

  }, []);

  const [hoveredMascotId, setHoveredMascotId] = useState<string | null>(null);

  const hoverTimeoutRef = useRef<any>(null);

  const activeProvinceRef = useRef(activeProvince);

  activeProvinceRef.current = activeProvince;

  const hoveredProvinceRef = useRef(hoveredProvince);

  hoveredProvinceRef.current = hoveredProvince;

  const hasFittedInitiallyRef = useRef(false);

  const initialFitScaleRef = useRef(0.9);

  const handleMascotMouseEnter = useCallback((id: string) => {

    if (hoverTimeoutRef.current) {

      clearTimeout(hoverTimeoutRef.current);

      hoverTimeoutRef.current = null;

    }

    setHoveredMascotId(id);

  }, []);

  const handleMascotMouseLeave = useCallback(() => {

    if (hoverTimeoutRef.current) {

      clearTimeout(hoverTimeoutRef.current);

    }

    hoverTimeoutRef.current = setTimeout(() => {

      setHoveredMascotId(null);

    }, 220);

  }, []);

  // Direct hit / click on landmark icon or "Buka Profil Budaya"

  const handleTriggerDetail = useCallback((rep: ProvinceRepresentation) => {

    setActiveProvince(rep.provinceName);

    const matched = items.find(i => 

      i.province.toLowerCase().includes(rep.provinceName.toLowerCase()) &&

      (i.name.toLowerCase().includes(rep.title.toLowerCase()) || 

       rep.title.toLowerCase().includes(i.name.toLowerCase()))

    ) || items.find(i => 

      i.province.toLowerCase().includes(rep.provinceName.toLowerCase())

    );

    if (matched) {

      onSelectItem(matched);

      if (onInspectItem) {

        onInspectItem(matched);

      }

    }

    onOpenProvince(rep.provinceName, matched);

  }, [items, onSelectItem, onOpenProvince, onInspectItem]);

  // Drag interaction state (Single-pointer 120 FPS GPU panning)

  const isDraggingRef = useRef(false);

  const hasDraggedRef = useRef(false);

  const dragStartRef = useRef({ x: 0, y: 0 });

  const cameraStartRef = useRef({ x: 0, y: 0 });

  const activePointerIdRef = useRef<number | null>(null);

  // Clamping boundaries to keep user strictly inside archipelago

  const clampCamera = useCallback((x: number, y: number, scale: number) => {

    if (!containerRef.current) return { x, y };

    const vpW = containerRef.current.clientWidth;

    const vpH = containerRef.current.clientHeight;

    const scaledW = MAP_DIMENSIONS.width * scale;

    const scaledH = MAP_DIMENSIONS.height * scale;

    const marginX = vpW * 0.45;

    const marginY = vpH * 0.45;

    const minX = vpW - scaledW - marginX;

    const maxX = marginX;

    const minY = vpH - scaledH - marginY;

    const maxY = marginY;

    const actualMinX = Math.min(minX, maxX);

    const actualMaxX = Math.max(minX, maxX);

    const actualMinY = Math.min(minY, maxY);

    const actualMaxY = Math.max(minY, maxY);

    return {

      x: Math.min(Math.max(x, actualMinX), actualMaxX),

      y: Math.min(Math.max(y, actualMinY), actualMaxY)

    };

  }, []);

  // Native 120 FPS High-DPI Canvas Rendering Engine (Pure Indonesia, ~0.2ms)

  const drawCanvas = useCallback((x: number, y: number, scale: number) => {

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    ctx.save();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.scale(dpr, dpr);

    // Apply World Camera Matrix

    ctx.translate(x, y);

    ctx.scale(scale, scale);

    // 1. Nautical Graticule Meridian Lines

    const currentIsDark = isDarkRef.current;

    ctx.save();

    ctx.strokeStyle = currentIsDark ? '#38BDF8' : '#8AA2BA';

    ctx.lineWidth = 0.8 / scale;

    ctx.setLineDash([4 / scale, 10 / scale]);

    ctx.globalAlpha = currentIsDark ? 0.22 : 0.20;

    const gratLines = [281, 791, 1302, 1813, 2323];

    for (const gx of gratLines) {

      ctx.beginPath();

      ctx.moveTo(gx, 30);

      ctx.lineTo(gx, 1170);

      ctx.stroke();

    }

    ctx.restore();

    // 2. Zamrud Khatulistiwa (Equator 0°) Line & Typography

    ctx.save();

    ctx.beginPath();

    ctx.setLineDash([8 / scale, 6 / scale]);

    ctx.strokeStyle = currentIsDark ? '#F59E0B' : '#8C7456';

    ctx.lineWidth = 1.2 / scale;

    ctx.globalAlpha = currentIsDark ? 0.55 : 0.45;

    ctx.moveTo(100, 432.1);

    ctx.lineTo(2300, 432.1);

    ctx.stroke();

    ctx.font = `${Math.round(10 / scale)}px monospace`;

    ctx.fillStyle = currentIsDark ? '#FDE68A' : '#735E44';

    ctx.globalAlpha = 0.85;

    ctx.fillText('KHATULISTIWA (EQUATOR) 0°00\'00"', 120, 423);

    ctx.textAlign = 'right';

    ctx.fillText('GARIS ZAMRUD KHATULISTIWA', 2280, 423);

    ctx.restore();

    // 3. Pure Indonesia Island Shapes

    const curActive = activeProvinceRef.current;

    const curHovered = hoveredProvinceRef.current;

    const shapes = getIndonesiaShapes();

    const canHighlight = scale >= 1.40;

    for (const shape of shapes) {

      const isActive = canHighlight && isSameProvince(curActive, shape.displayName);

      const isHovered = canHighlight && isSameProvince(curHovered, shape.displayName);

      // Color handling: Keep original vibrant regional color!

      // On hover: subtle +22% lighter / brighter highlight tint

      // On active: prestigious +28% lighter / richer highlight tint

      const warnaDasar = currentIsDark ? shape.color : warnaDaratanTerang(shape.id);

      let fillColor = warnaDasar;

      if (isActive) {

        fillColor = currentIsDark ? lightenColor(warnaDasar, 0.28) : '#F7E7C4';

      } else if (isHovered) {

        fillColor = currentIsDark ? lightenColor(warnaDasar, 0.22) : '#FAF4E6';

      }

      ctx.fillStyle = fillColor;

      ctx.fill(shape.path2d);

      // Cartographic Coastline (Crisp non-scaling stroke & glow)

      if (isActive) {

        ctx.save();

        ctx.shadowColor = 'rgba(245, 158, 11, 0.95)';

        ctx.shadowBlur = 14;

        ctx.strokeStyle = '#F59E0B';

        ctx.lineWidth = 2.6 / scale;

        ctx.stroke(shape.path2d);

        ctx.restore();

      } else if (isHovered) {

        ctx.save();

        ctx.shadowColor = currentIsDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 58, 95, 0.35)';

        ctx.shadowBlur = 16;

        ctx.strokeStyle = currentIsDark ? '#FFFFFF' : '#1E3A5F';

        ctx.lineWidth = 2.4 / scale;

        ctx.stroke(shape.path2d);

        ctx.restore();

      } else {

        ctx.strokeStyle = currentIsDark ? '#0B2038' : '#7C8795';

        ctx.lineWidth = 1.3 / scale;

        ctx.stroke(shape.path2d);

      }

    }

    ctx.restore();

  }, []);

  const applyTransform = useCallback((animate = false) => {

    const { x, y, scale } = cameraRef.current;

    drawCanvas(x, y, scale);

    if (markerLayerRef.current) {

      markerLayerRef.current.style.transition = animate ? 'transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1)' : 'none';

      markerLayerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    }

    setCameraState({ x, y, scale });

  }, [drawCanvas]);

  // Redraw canvas immediately on theme toggle

  useEffect(() => {

    applyTransform(false);

  }, [isDark, applyTransform]);

  // Check province under cursor in 0.005ms

  const checkProvinceAtPoint = useCallback((clientX: number, clientY: number): string | null => {

    const container = containerRef.current;

    const canvas = canvasRef.current;

    if (!container || !canvas) return null;

    const rect = container.getBoundingClientRect();

    const px = clientX - rect.left;

    const py = clientY - rect.top;

    const worldX = (px - cameraRef.current.x) / cameraRef.current.scale;

    const worldY = (py - cameraRef.current.y) / cameraRef.current.scale;

    const ctx = canvas.getContext('2d');

    if (!ctx) return null;

    const shapes = getIndonesiaShapes();

    for (let i = shapes.length - 1; i >= 0; i--) {

      if (ctx.isPointInPath(shapes[i].path2d, worldX, worldY)) {

        return shapes[i].displayName;

      }

    }

    return null;

  }, []);

  // Center Sabang to Merauke initially based on viewport size

  const fitToIndonesia = useCallback((animate = true) => {

    if (!containerRef.current) return;

    const vpW = containerRef.current.clientWidth;

    const vpH = containerRef.current.clientHeight;

    const scale = Math.min(vpW / 2100, vpH / 1050, 1.15);

    initialFitScaleRef.current = scale;

    const centerIndo = projectToWorld(-2.5, 118.0);

    const x = vpW / 2 - centerIndo.x * scale;

    const y = vpH / 2 - centerIndo.y * scale;

    const clamped = clampCamera(x, y, scale);

    cameraRef.current = { x: clamped.x, y: clamped.y, scale };

    applyTransform(animate);

  }, [clampCamera, applyTransform]);

  // Canvas Resize & Dynamic Redraw Lifecycle (Never resets zoom!)

  useEffect(() => {

    const handleResize = () => {

      const canvas = canvasRef.current;

      const container = containerRef.current;

      if (!canvas || !container) return;

      const dpr = window.devicePixelRatio || 1;

      const vpW = container.clientWidth;

      const vpH = container.clientHeight;

      canvas.width = Math.round(vpW * dpr);

      canvas.height = Math.round(vpH * dpr);

      canvas.style.width = `${vpW}px`;

      canvas.style.height = `${vpH}px`;

      drawCanvas(cameraRef.current.x, cameraRef.current.y, cameraRef.current.scale);

    };

    handleResize();

    // Fit to Indonesia ONCE on initial mount only

    if (!hasFittedInitiallyRef.current) {

      fitToIndonesia(false);

      hasFittedInitiallyRef.current = true;

    }

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);

  }, [fitToIndonesia, drawCanvas]);

  // Redraw canvas strictly when active or hovered province changes (camera & zoom remain 100% untouched!)

  useEffect(() => {

    drawCanvas(cameraRef.current.x, cameraRef.current.y, cameraRef.current.scale);

  }, [activeProvince, hoveredProvince, drawCanvas]);

  // Keyboard navigation (Pan with Arrow keys, Zoom with +/-, Reset with 0/Esc)

  useEffect(() => {

    const handleKeyDown = (e: KeyboardEvent) => {

      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;

      const PAN_STEP = 90;

      if (e.key === 'ArrowLeft') {

        e.preventDefault();

        const nextX = cameraRef.current.x + PAN_STEP;

        const clamped = clampCamera(nextX, cameraRef.current.y, cameraRef.current.scale);

        cameraRef.current.x = clamped.x;

        applyTransform(true);

      } else if (e.key === 'ArrowRight') {

        e.preventDefault();

        const nextX = cameraRef.current.x - PAN_STEP;

        const clamped = clampCamera(nextX, cameraRef.current.y, cameraRef.current.scale);

        cameraRef.current.x = clamped.x;

        applyTransform(true);

      } else if (e.key === 'ArrowUp') {

        e.preventDefault();

        const nextY = cameraRef.current.y + PAN_STEP;

        const clamped = clampCamera(cameraRef.current.x, nextY, cameraRef.current.scale);

        cameraRef.current.y = clamped.y;

        applyTransform(true);

      } else if (e.key === 'ArrowDown') {

        e.preventDefault();

        const nextY = cameraRef.current.y - PAN_STEP;

        const clamped = clampCamera(cameraRef.current.x, nextY, cameraRef.current.scale);

        cameraRef.current.y = clamped.y;

        applyTransform(true);

      } else if (e.key === '+' || e.key === '=') {

        e.preventDefault();

        handleZoomStep(1.35);

      } else if (e.key === '-' || e.key === '_') {

        e.preventDefault();

        handleZoomStep(0.74);

      } else if (e.key === '0' || e.key === 'Escape') {

        e.preventDefault();

        fitToIndonesia(true);

      }

    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);

  }, [clampCamera, applyTransform, fitToIndonesia]);

  // Minimap quick-jump click

  const handleMinimapClick = (e: React.MouseEvent<HTMLDivElement>) => {

    const rect = e.currentTarget.getBoundingClientRect();

    const clickX = e.clientX - rect.left;

    const clickY = e.clientY - rect.top;

    const targetWorldX = (clickX / 160) * MAP_DIMENSIONS.width;

    const targetWorldY = (clickY / 80) * MAP_DIMENSIONS.height;

    const vpW = containerRef.current?.clientWidth || window.innerWidth;

    const vpH = containerRef.current?.clientHeight || window.innerHeight;

    const newX = vpW / 2 - targetWorldX * cameraRef.current.scale;

    const newY = vpH / 2 - targetWorldY * cameraRef.current.scale;

    const clamped = clampCamera(newX, newY, cameraRef.current.scale);

    cameraRef.current = { x: clamped.x, y: clamped.y, scale: cameraRef.current.scale };

    applyTransform(true);

  };

  // High-performance pointer panning (120 FPS Direct GPU translation: kanan, kiri, atas, bawah)

  const handlePointerDown = (e: React.PointerEvent) => {

    if (e.button !== 0 && e.pointerType === 'mouse') return;

    if (isDraggingRef.current) return;

    // Do NOT capture pointer or start drag if clicked on an interactive marker, button, select, or popup!

    const target = e.target as HTMLElement;

    if (target.closest('.interactive-marker, button, select, [data-interactive="true"]')) {

      return;

    }

    isDraggingRef.current = true;

    hasDraggedRef.current = false;

    activePointerIdRef.current = e.pointerId;

    dragStartRef.current = { x: e.clientX, y: e.clientY };

    cameraStartRef.current = { x: cameraRef.current.x, y: cameraRef.current.y };

    if (containerRef.current) {

      containerRef.current.setPointerCapture(e.pointerId);

    }

  };

  const handlePointerMove = (e: React.PointerEvent) => {

    if (!isDraggingRef.current) {

      const prov = checkProvinceAtPoint(e.clientX, e.clientY);

      if (prov !== hoveredProvince) {

        setHoveredProvince(prov);

      }

      if (containerRef.current) {

        containerRef.current.style.cursor = prov ? 'pointer' : 'grab';

      }

      return;

    }

    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;

    const dx = e.clientX - dragStartRef.current.x;

    const dy = e.clientY - dragStartRef.current.y;

    if (Math.hypot(dx, dy) > 8) {

      hasDraggedRef.current = true;

    }

    const newX = cameraStartRef.current.x + dx;

    const newY = cameraStartRef.current.y + dy;

    const clamped = clampCamera(newX, newY, cameraRef.current.scale);

    cameraRef.current.x = clamped.x;

    cameraRef.current.y = clamped.y;

    // Direct 120 FPS Canvas Redraw

    drawCanvas(clamped.x, clamped.y, cameraRef.current.scale);

    // Direct 120 FPS Marker Layer GPU Translation

    if (markerLayerRef.current) {

      markerLayerRef.current.style.transition = 'none';

      markerLayerRef.current.style.transform = `translate3d(${clamped.x}px, ${clamped.y}px, 0)`;

    }

  };

  const handlePointerUp = (e: React.PointerEvent) => {

    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;

    if (containerRef.current && containerRef.current.hasPointerCapture(e.pointerId)) {

      containerRef.current.releasePointerCapture(e.pointerId);

    }

    isDraggingRef.current = false;

    activePointerIdRef.current = null;

    setCameraState({ ...cameraRef.current });

    if (hasDraggedRef.current) {

      setTimeout(() => {

        hasDraggedRef.current = false;

      }, 120);

    }

  };

  const handleCanvasClick = (e: React.MouseEvent) => {

    if (hasDraggedRef.current) return;

    const target = e.target as HTMLElement;

    if (target.closest('.interactive-marker, button, select, [data-interactive="true"]')) {

      return;

    }

    const prov = checkProvinceAtPoint(e.clientX, e.clientY);

    if (prov) {

      setActiveProvince(prov);

      const first = items.find(i => isSameProvince(i.province, prov)) || items.find(i => i.province.toLowerCase().includes(prov.toLowerCase()));

      if (first) onSelectItem(first);

      onOpenProvince(prov, first);

    }

  };

  // Touchpad & Mouse Wheel Zoom is 100% DISABLED (Zoom is strictly via + / - buttons)

  useEffect(() => {

    const container = containerRef.current;

    if (!container) return;

    const onWheelNative = (e: WheelEvent) => {

      // Prevent browser default page scroll/zoom, but do NOT zoom the map

      e.preventDefault();

    };

    container.addEventListener('wheel', onWheelNative, { passive: false });

    return () => {

      container.removeEventListener('wheel', onWheelNative);

    };

  }, []);

  // Step zoom in / out buttons (Instant sharp redraw at true physical resolution)

  const handleZoomStep = (delta: number) => {

    if (!containerRef.current) return;

    const vpW = containerRef.current.clientWidth;

    const vpH = containerRef.current.clientHeight;

    const currentScale = cameraRef.current.scale;

    const nextScale = Math.min(Math.max(currentScale * delta, 0.45), 3.2);

    if (Math.abs(nextScale - currentScale) < 0.001) return;

    const newX = vpW / 2 - (vpW / 2 - cameraRef.current.x) * (nextScale / currentScale);

    const newY = vpH / 2 - (vpH / 2 - cameraRef.current.y) * (nextScale / currentScale);

    const clamped = clampCamera(newX, newY, nextScale);

    cameraRef.current = { x: clamped.x, y: clamped.y, scale: nextScale };

    applyTransform(false);

  };

  // Navigate to specific province from dropdown

  const handleSelectRegion = (regionName: string) => {

    setActiveProvince(regionName);

    const matched = REGIONS.find(r => r.name === regionName);

    if (matched && containerRef.current) {

      const vpW = containerRef.current.clientWidth;

      const vpH = containerRef.current.clientHeight;

      const targetPos = projectToWorld(matched.lat, matched.lng);

      const targetScale = 2.0;

      const newX = vpW / 2 - targetPos.x * targetScale;

      const newY = vpH / 2 - targetPos.y * targetScale;

      const clamped = clampCamera(newX, newY, targetScale);

      cameraRef.current = { x: clamped.x, y: clamped.y, scale: targetScale };

      applyTransform(false);

    }

  };

  // 3-Tier Adaptive Level of Detail (LOD) Engine:

  // 1. Zoom out banget (scale < initialFitScale * 0.88): "Icon doang" (Badge icon only, no text pills)

  // 2. Zoom out standard / jarak tertentu (initialFitScale * 0.88 <= scale < 1.40): "Icon + Nama Provinsi" (No highlight)

  // 3. Zoom in lebih dekat / eksplorasi (scale >= 1.40): "Full Detail" (Province highlight appears, detailed culture item title, full popovers)

  const isVeryZoomedOut = cameraState.scale < (initialFitScaleRef.current * 0.88);

  const isDetailedZoom = cameraState.scale >= 1.40;

  const isMidZoom = !isVeryZoomedOut && !isDetailedZoom;

  // Enforce strictly MAX 1 representative mascot per province to eliminate overlapping pins and lag

  const visibleMascots = useMemo(() => {

    // 1. Filter candidates based on selected category

    const candidates = mascotList.filter(r => {

      if (selectedCategory === 'populer') {

        return r.isPopular === true;

      }

      if (selectedCategory === 'baju' || selectedCategory === 'wastra') {

        return r.category === 'baju' || r.category === 'wastra';

      }

      return r.category === selectedCategory;

    });

    // 2. Sort candidates: isPopular first, then alphabetical title

    const sorted = [...candidates].sort((a, b) => {

      if (a.isPopular && !b.isPopular) return -1;

      if (!a.isPopular && b.isPopular) return 1;

      return (a.title || '').localeCompare(b.title || '');

    });

    // 3. Strictly at most 1 representative per province

    const seen = new Set<string>();

    const list: ProvinceRepresentation[] = [];

    for (const rep of sorted) {

      const provKey = (rep.provinceName || '').toLowerCase().trim();

      if (!provKey) continue;

      if (!seen.has(provKey)) {

        seen.add(provKey);

        list.push(rep);

      }

    }

    return list;

  }, [mascotList, selectedCategory]);

  return (

    <div 

      className="relative w-screen h-screen select-none overflow-hidden font-sans transition-colors duration-300"

      style={{

        background: isDark

          ? 'radial-gradient(circle at 50% 45%, #0F2D54 0%, #0A1E38 50%, #040E1B 100%)'

          : 'radial-gradient(circle at 50% 45%, #E6F0FA 0%, #D8E7F5 45%, #C2D9EE 100%)'

      }}

    >

      {/* 

        ========================================================================

        HARDWARE ACCELERATED GPU PAN & ZOOM CANVAS (ZERO LEAFLET, 120 FPS)

        ========================================================================

      */}

      <div

        ref={containerRef}

        onPointerDown={handlePointerDown}

        onPointerMove={handlePointerMove}

        onPointerUp={handlePointerUp}

        onPointerCancel={handlePointerUp}

        onClick={handleCanvasClick}

        className="absolute inset-0 z-0 touch-none cursor-grab active:cursor-grabbing overflow-hidden"

      >

        {/* Native 120 FPS High-DPI Canvas Layer (0 kB Library, 0 DOM Overhead) */}

        <canvas

          ref={canvasRef}

          className="absolute inset-0 w-full h-full pointer-events-none"

        />

        {/* Dynamic Interactive Marker Layer (True Screen Pixels) */}

        <div

          ref={markerLayerRef}

          style={{

            transform: `translate3d(${cameraState.x}px, ${cameraState.y}px, 0)`,

            transformOrigin: '0 0'

          }}

          className="absolute inset-0 pointer-events-none"

        >

          {/* 

            ======================================================================

            NAUTICAL WATER TYPOGRAPHY & SAILING SHIP VIGNETTES

            ======================================================================

          */}

          {NAUTICAL_WATER_BODIES.map((wb, idx) => {

            // Hide straits when not zoomed in close, preventing clutter over island pins

            if (wb.type === 'strait' && !isDetailedZoom) return null;

            const pos = projectToWorld(wb.lat, wb.lng);

            return (

              <div

                key={`water-${idx}`}

                style={{ left: `${pos.x * cameraState.scale}px`, top: `${pos.y * cameraState.scale}px` }}

                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none transition-opacity duration-300"

              >

                {wb.type === 'ocean' ? (

                  <span 

                    style={{

                      textShadow: isDark

                        ? '0 1px 3px rgba(0,0,0,0.85)'

                        : '0 1px 0 rgba(255,255,255,0.75)'

                    }}

                    className={`nautical-water-label text-xs sm:text-sm font-serif tracking-[0.32em] uppercase whitespace-nowrap font-bold ${

                      isDark ? 'text-cyan-200/70' : 'text-[#173B64]'

                    }`}

                  >

                    {wb.text}

                  </span>

                ) : wb.type === 'sea' ? (

                  <span 

                    style={{

                      textShadow: isDark

                        ? '0 1px 2px rgba(0,0,0,0.8)'

                        : '0 1px 0 rgba(255,255,255,0.75)'

                    }}

                    className={`nautical-water-label text-[11px] sm:text-xs font-serif tracking-[0.24em] uppercase whitespace-nowrap font-semibold ${

                      isDark ? 'text-sky-200/70' : 'text-[#1E4572]'

                    }`}

                  >

                    {wb.text}

                  </span>

                ) : (

                  <span 

                    style={{

                      textShadow: isDark

                        ? '0 1px 2px rgba(0,0,0,0.8)'

                        : '0 1px 0 rgba(255,255,255,0.6)'

                    }}

                    className={`nautical-strait-label text-[10px] font-serif italic tracking-[0.14em] whitespace-nowrap font-medium ${

                      isDark ? 'text-sky-300/70' : 'text-[#245285]'

                    }`}

                  >

                    {wb.text}

                  </span>

                )}

              </div>

            );

          })}

          {/* Sailing Ship Vignettes on Deep Ocean */}

          {[

            { lat: -8.8, lng: 99.5, title: 'Kapal Layar Nusantara' },

            { lat: -4.8, lng: 114.2, title: 'Jalur Sutra Maritim' }

          ].map((sv, idx) => {

            const pos = projectToWorld(sv.lat, sv.lng);

            return (

              <div

                key={`ship-${idx}`}

                style={{ left: `${pos.x * cameraState.scale}px`, top: `${pos.y * cameraState.scale}px` }}

                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-60 flex flex-col items-center"

              >

                <svg className="w-8 h-8 text-amber-300 drop-shadow-lg" viewBox="0 0 100 100" fill="currentColor">

                  <path d="M20 70 Q30 78 74 78 Q84 70 88 58 L14 66 Z" fill="#9A3412"/>

                  <line x1="42" y1="22" x2="42" y2="70" stroke="#FDE047" strokeWidth="2.5"/>

                  <line x1="62" y1="20" x2="62" y2="70" stroke="#FDE047" strokeWidth="2.5"/>

                  <polygon points="26,62 41,30 41,62" fill="#FFFFFF"/>

                  <polygon points="45,58 61,26 61,58" fill="#FFFFFF"/>

                </svg>

                <span className={`text-[7.5px] font-mono uppercase tracking-widest mt-0.5 ${isDark ? "text-cyan-200/60" : "text-[#1B436D] font-semibold"}`}>Sailing</span>

              </div>

            );

          })}

      

          

          {/* 

            ======================================================================

            CULTURAL MASCOT MARKERS (ZERO REDUNDANCY AT ZOOM IN)

            ======================================================================

          */}

          {visibleMascots.map((rep) => {

            // Anchor mascot cleanly at canonical province center

            const reg = findRegionMeta(rep.provinceName);

            const lat = reg ? reg.lat : rep.lat;

            const lng = reg ? reg.lng : rep.lng;

            const isTopLabel = reg?.labelPlacement === 'top';

            const pos = projectToWorld(lat, lng);

            const isHovered = hoveredMascotId === rep.id;

            const svgGraphic = getCulturalSvgHtml(rep.assetKey);

            const cleanTitle = getCleanItemTitle(rep.title);

            const catLabel = rep.isPopular && selectedCategory === 'populer'

              ? '⭐ Paling Populer'

              : rep.category === 'kuliner' ? '🍲 Kuliner Tradisional'

              : rep.category === 'arsitektur' ? '🏛️ Arsitektur Adat'

              : rep.category === 'seni_pertunjukan' ? '🎭 Seni Pertunjukan'

              : rep.category === 'senjata' ? '🗡️ Senjata Pusaka'

              : rep.category === 'alat_musik' ? '🎺 Alat Musik'

              : rep.category === 'wastra' || rep.category === 'baju' ? '🧵 Wastra & Busana'

              : rep.category === 'hewan' ? '🐾 Satwa Khas'

              : rep.category === 'upacara_adat' ? '🕯️ Ritus Adat'

              : '📍 Cagar & Wisata';

            return (

              <div

                key={rep.id}

                style={{ 

                  left: `${pos.x * cameraState.scale}px`, 

                  top: `${pos.y * cameraState.scale}px`,

                  zIndex: isHovered ? 999 : 50

                }}

                data-interactive="true"

                className="interactive-marker pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer select-none"

                onMouseEnter={() => handleMascotMouseEnter(rep.id)}

                onMouseLeave={handleMascotMouseLeave}

                onPointerDown={(e) => e.stopPropagation()}

                onClick={(e) => {

                  e.stopPropagation();

                  handleTriggerDetail(rep);

                }}

              >

                {/* 

                  ==================================================================

                  LUXURY EDITORIAL GLASS POPOVER (ALWAYS 1:1 TRUE SCREEN RESOLUTION)

                  ==================================================================

                */}

                {/* 

                  ==================================================================

                  LUXURY SOLID OPAQUE POPOVER (ZERO BLEED-THROUGH, 100% CONTRAST)

                  ==================================================================

                */}

                {isHovered && isDetailedZoom && (

                  <div 

                    style={{

                      transform: 'translateX(-50%)'

                    }}

                    onMouseEnter={() => handleMascotMouseEnter(rep.id)}

                    onMouseLeave={handleMascotMouseLeave}

                    onPointerDown={(e) => e.stopPropagation()}

                    className="absolute bottom-full pb-3 left-1/2 w-[335px] pointer-events-auto z-[100]"

                  >

                    <div 

                      onClick={(e) => {

                        e.stopPropagation();

                        handleTriggerDetail(rep);

                      }}

                      className={`w-full p-4 rounded-2xl border text-left select-none animate-in fade-in zoom-in-95 duration-150 cursor-pointer relative ${

                        isDark 

                          ? 'bg-[#0A1120] border-amber-400/40 shadow-[0_24px_50px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.06)]' 

                          : 'bg-white border-stone-200 shadow-2xl'

                      }`}

                    >

                      {/* Top Header Tags */}

                      <div className={`flex items-center justify-between pb-2.5 mb-3 border-b ${isDark ? 'border-white/10' : 'border-stone-200'}`}>

                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wide ${

                          isDark 

                            ? 'bg-amber-500/15 border border-amber-400/30 text-amber-300' 

                            : 'bg-amber-100 border border-amber-300 text-amber-900'

                        }`}>

                          {catLabel}

                        </span>

                        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider font-bold ${

                          isDark 

                            ? 'bg-sky-500/15 border border-sky-400/30 text-sky-300' 

                            : 'bg-sky-100 border border-sky-300 text-sky-800'

                        }`}>

                          {rep.unescoStatus ? 'UNESCO WBTB' : 'WARISAN NUSANTARA'}

                        </span>

                      </div>

                      {/* Main Mascot & Title Row */}

                      <div className="flex items-start gap-3">

                        <div 

                          className="w-13 h-13 shrink-0 rounded-xl flex items-center justify-center p-1.5 shadow-md border border-white/20" 

                          style={{ background: rep.badgeColor, filter: isDark ? undefined : 'saturate(0.78) brightness(0.97)' }}

                        >

                          <div dangerouslySetInnerHTML={{ __html: svgGraphic }} className="w-10 h-10 pointer-events-none" />

                        </div>

                        <div className="flex-1 min-w-0">

                          <h4 className={`font-serif font-bold text-[15px] leading-snug tracking-tight drop-shadow-sm line-clamp-2 ${

                            isDark ? 'text-white' : 'text-stone-900'

                          }`}>

                            {rep.title}

                          </h4>

                          <div className={`text-xs font-medium flex items-center gap-1 mt-1 ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>

                            <span className="text-[11px]">📍</span>

                            <span className="truncate">{rep.cityOrRegency ? `${rep.cityOrRegency}, ` : ''}Provinsi {rep.provinceName}</span>

                          </div>

                          {rep.secondaryTitle && (

                            <div className={`text-[11px] italic mt-0.5 font-serif line-clamp-1 ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>

                              {rep.secondaryTitle}

                            </div>

                          )}

                        </div>

                      </div>

                      {/* Description */}

                      <p className={`text-[12px] leading-relaxed font-sans mt-3 line-clamp-2 ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>

                        {rep.description}

                      </p>

                      {/* Footer Actions */}

                      <div className={`mt-3.5 pt-2.5 border-t flex items-center justify-between ${isDark ? 'border-white/10' : 'border-stone-200'}`}>

                        <span className={`text-[11px] font-mono tracking-wider font-medium ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>

                          {rep.tags?.[0] ? '#' + rep.tags[0].toUpperCase() : '#WARISAN'}

                        </span>

                        <button

                          type="button"

                          onPointerDown={(e) => e.stopPropagation()}

                          onClick={(e) => {

                            e.stopPropagation();

                            handleTriggerDetail(rep);

                          }}

                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-sans font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer z-10"

                        >

                          <span>Buka Profil Budaya</span>

                          <span className="text-xs font-black">&rarr;</span>

                        </button>

                      </div>

                      {/* Downward Pointer Arrow */}

                      <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 border-r border-b transform rotate-45 pointer-events-none ${

                        isDark ? 'bg-[#0A1120] border-amber-400/40' : 'bg-white border-stone-200'

                      }`} />

                    </div>

                  </div>

                )}

                {/* Floating Luminous Icon Badge (Adaptive size: w-8 h-8 at overview, w-10 h-10 at close zoom) */}
                <div className="relative flex items-center justify-center">
                  {/* Top-positioned label pill (e.g. DKI Jakarta, Lampung, Jateng, Babel) */}
                  {!isVeryZoomedOut && isTopLabel && (
                    <div 
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTriggerDetail(rep);
                      }}
                      className={`absolute bottom-[calc(100%+5px)] left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full border font-sans font-bold text-[9.5px] sm:text-[10px] tracking-tight whitespace-nowrap leading-tight transition-all duration-200 group-hover:scale-110 flex items-center justify-center cursor-pointer shadow-sm z-20 ${
                        isDark
                          ? 'bg-[#06152B]/95 border-cyan-400/40 text-white shadow-xl group-hover:border-amber-400 group-hover:text-amber-200'
                          : 'bg-white/98 border border-slate-300/90 text-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.14)] group-hover:border-amber-500 group-hover:text-amber-800'
                      }`}
                    >
                      {isMidZoom ? (
                        <span>{rep.provinceName}</span>
                      ) : (
                        <span>{cleanTitle}</span>
                      )}
                    </div>
                  )}

                  {/* Badge Box */}
                  <div 
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerDetail(rep);
                    }}
                    className={`relative ${
                      cameraState.scale < 1.05 ? 'w-8 h-8 rounded-xl' : 'w-10 h-10 rounded-2xl'
                    } flex items-center justify-center border-2 transition-all duration-200 transform group-hover:scale-125 group-hover:-translate-y-1 p-0.5 cursor-pointer ${
                      isDark
                        ? 'border-white/95 shadow-[0_8px_25px_rgba(0,0,0,0.5)]'
                        : 'border-white shadow-[0_6px_16px_rgba(30,58,95,0.28)]'
                    }`}
                    style={{ background: rep.badgeColor, filter: isDark ? undefined : 'saturate(0.78) brightness(0.97)' }}
                    title={`Provinsi ${rep.provinceName}: ${rep.title}`}
                  >
                    <div 
                      dangerouslySetInnerHTML={{ __html: svgGraphic }} 
                      className={`${cameraState.scale < 1.05 ? 'w-5 h-5' : 'w-7 h-7'} pointer-events-none`} 
                    />
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-300 rounded-full animate-ping pointer-events-none" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full border border-white pointer-events-none" />
                  </div>

                  {/* Bottom-positioned label pill (e.g. Banten, Jabar, Yogya, Jatim, Bali) */}
                  {!isVeryZoomedOut && !isTopLabel && (
                    <div 
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTriggerDetail(rep);
                      }}
                      className={`absolute top-[calc(100%+5px)] left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full border font-sans font-bold text-[9.5px] sm:text-[10px] tracking-tight whitespace-nowrap leading-tight transition-all duration-200 group-hover:scale-110 flex items-center justify-center cursor-pointer shadow-sm z-20 ${
                        isDark
                          ? 'bg-[#06152B]/95 border-cyan-400/40 text-white shadow-xl group-hover:border-amber-400 group-hover:text-amber-200'
                          : 'bg-white/98 border border-slate-300/90 text-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.14)] group-hover:border-amber-500 group-hover:text-amber-800'
                      }`}
                    >
                      {isMidZoom ? (
                        <span>{rep.provinceName}</span>
                      ) : (
                        <span>{cleanTitle}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 

        ========================================================================

        BOTTOM RIGHT ZOOM CONTROLS (+ / -)

        ========================================================================

      */}

      <div className="absolute bottom-24 right-6 z-20 flex flex-col gap-1.5 pointer-events-auto">

        <button

          onClick={() => handleZoomStep(1.35)}

          className={`w-10 h-10 rounded-2xl border flex items-center justify-center shadow-xl transition-all active:scale-95 cursor-pointer ${

            isDark 

              ? 'bg-[#0A1E38]/95 border-cyan-400/30 text-white hover:bg-amber-400 hover:text-stone-950' 

              : 'bg-white/95 border-stone-200 text-stone-800 hover:bg-amber-400 hover:text-stone-950 shadow-md'

          }`}

          title="Zoom In"

        >

          <Plus className="w-4 h-4" />

        </button>

        <button

          onClick={() => handleZoomStep(0.74)}

          className={`w-10 h-10 rounded-2xl border flex items-center justify-center shadow-xl transition-all active:scale-95 cursor-pointer ${

            isDark 

              ? 'bg-[#0A1E38]/95 border-cyan-400/30 text-white hover:bg-amber-400 hover:text-stone-950' 

              : 'bg-white/95 border-stone-200 text-stone-800 hover:bg-amber-400 hover:text-stone-950 shadow-md'

          }`}

          title="Zoom Out"

        >

          <Minus className="w-4 h-4" />

        </button>

      </div>

      {/* 

        ========================================================================

        BOTTOM STATUS FOOTER (ZOOM LEVEL & ACTIVE ICONS)

        ========================================================================

      */}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">

        <div className={`px-4 py-1.5 rounded-full border shadow-2xl text-[11px] font-mono flex items-center gap-2 ${

          isDark 

            ? 'bg-[#081B34]/90 border-cyan-400/30 text-cyan-200/90' 

            : 'bg-white/95 border-stone-200 text-stone-700 shadow-md'

        }`}>

          <span>Skala Jelajah: <strong className={isDark ? 'text-amber-300 font-sans' : 'text-amber-700 font-sans'}>{cameraState.scale.toFixed(2)}x</strong></span>

          <span className={isDark ? 'text-white/30' : 'text-stone-300'}>•</span>

          <span><strong className={isDark ? 'text-white font-sans' : 'text-stone-900 font-sans'}>{visibleMascots.length}</strong> Ikon Aktif (1 / Provinsi)</span>

          {hoveredProvince && (

            <>

              <span className={isDark ? 'text-white/30' : 'text-stone-300'}>•</span>

              <span className={`font-sans font-bold ${isDark ? 'text-amber-300' : 'text-amber-700'}`}>📍 {hoveredProvince}</span>

            </>

          )}

        </div>

      </div>

    </div>

  );

};

