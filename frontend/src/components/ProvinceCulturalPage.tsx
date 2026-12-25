import React, { useState, useMemo, useEffect, useRef } from 'react';
import { CulturalItem, CulturalCategory, PassportStamp } from '../types/heritage';
import { 
  ArrowLeft, 
  Compass, 
  Volume2, 
  VolumeX, 
  Shield, 
  Utensils, 
  Shirt, 
  Music, 
  Landmark, 
  Dices, 
  Leaf, 
  Layers, 
  BookOpen, 
  QrCode, 
  Play,
  MapPin,
  Check,
  ChevronDown,
  Footprints,
  Sparkles,
  Award,
  ExternalLink,
  Gamepad2
} from 'lucide-react';
import { CustomDropdown } from './CustomDropdown';
import { ThemeToggle } from './ThemeToggle';
import { MonasAdventureGame } from './MonasAdventureGame';
import { LatarOrnamen, PitaTumpal } from './OrnamenNusantara';
import { useTheme } from '../context/ThemeContext';
import { resolveArtifactType } from '../lib/artifactModels';
import { API_ORIGIN, ADMIN_URL } from '../lib/apiBase';

interface ProvinceCulturalPageProps {
  provinceName: string;
  items: CulturalItem[];
  onBackToMap: () => void;
  onInspectItem: (item: CulturalItem) => void;
  onOpenARScan: (item: CulturalItem) => void;
  onOpenGuideline: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  availableProvinces: { name: string; island: string }[];
  onSelectProvince: (name: string) => void;
  onUnlockStamp?: (stamp: PassportStamp) => void;
  onOpenPassport?: () => void;
  stampCount?: number;
  onOpenGameHub?: (province?: string) => void;
  onOpenGtaGame?: () => void;
  onOpenDapobud?: () => void;
  onOpenAIInsight?: (item?: CulturalItem) => void;
  onOpenCrowdsource?: () => void;
}

interface HeroAsset {
  bgImage: string;
  subtitle: string;
  culturalMotto?: string;
}

// Authentic high-resolution Indonesian cultural landscapes by island group (NEVER toy trains!)
const ISLAND_HERO_FALLBACKS: Record<string, string> = {
  Kalimantan: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85',
  Jawa: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85',
  Sumatera: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85',
  Sulawesi: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85',
  'Bali & Nusa Tenggara': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1800&auto=format&fit=crop&q=85',
  Maluku: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85',
  Papua: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85'
};

const PROVINCE_HERO_ASSETS: Record<string, HeroAsset> = {
  'Kalimantan Tengah': {
    bgImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Bumi Tambun Bungai dengan kearifan adat Dayak Ngaju, filosofi kerukunan Huma Betang, dan pusaka sakral Sumpit Damek Belanga.',
    culturalMotto: 'Isen Mulang (Pantang Mundur Menjaga Martabat Leluhur)'
  },
  'Kalimantan Barat': {
    bgImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Tanah Khatulistiwa bersemayam burung Enggang Gading luhur, Mandau pusaka Dayak Iban, dan wastra tenun ikat Sintang.',
    culturalMotto: 'Akcaya (Tak Kunjung Padam)'
  },
  'Kalimantan Timur': {
    bgImage: 'https://images.unsplash.com/photo-1618245318763-a15156d6b23c?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Jantung peradaban Kerajaan Kutai Martapura tertua, alunan petikan Sampe Dayak Kenyah, dan lanskap sungai Mahakam.',
    culturalMotto: 'Ruhui Rahayu (Harmoni & Kesejahteraan)'
  },
  'Kalimantan Selatan': {
    bgImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Bumi Lambung Mangkurat, tradisi pasar terapung Lok Baintan, kain Sasirangan pusaka, dan fauna Bekantan rawa.',
    culturalMotto: 'Waja Sampai Kaputing (Kukuh Berjuang Hingga Akhir)'
  },
  'Kalimantan Utara': {
    bgImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Serambi utara perbatasan nusantara, bilah Mandau Lundayeh, dan seni ukir anyaman rotan suku Dayak Sa\'ban.',
    culturalMotto: 'Benuanta (Kekayaan Tanah Kita)'
  },
  'Jawa Barat': {
    bgImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Menggali adiluhungnya kearifan bumi Pasundan, tradisi angklung bambu UNESCO, dan tata nilai luhur silih asah, silih asih, silih asuh.',
    culturalMotto: 'Gemah Ripah Repeh Rapih'
  },
  'Jawa Tengah': {
    bgImage: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Pusat peradaban adiluhung Mataram Kuno, relief agung Candi Borobudur, kearifan jamu nusantara, dan seni tempa keris empu keraton.',
    culturalMotto: 'Prasetya Ulah Sakti Bhakti Praja'
  },
  'DI Yogyakarta': {
    bgImage: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Nagari Ngayogyakarta Hadiningrat, episentrum filosofi wayang kulit purwa, batik parang barong, dan denyut seni gamelan sakral.',
    culturalMotto: 'Hamemayu Hayuning Bawana'
  },
  'Jawa Timur': {
    bgImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Bumi kejayaan kemaharajaan Majapahit, kemegahan tari Reog Ponorogo, dan kesakralan tengger di lereng Gunung Bromo.',
    culturalMotto: 'Jer Basuki Mawa Beya'
  },
  'DKI Jakarta': {
    bgImage: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Muara peradaban kosmopolitan Sunda Kelapa, ikon Monas merdeka, Ondel-ondel Betawi, dan dinamika budaya bandar nusantara.',
    culturalMotto: 'Jaya Raya'
  },
  'Banten': {
    bgImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Kesultanan bahari Banten Girang, keteguhan kearifan Kanekes Baduy, dan senjata pusaka Golok Ciomas.',
    culturalMotto: 'Iman Taqwa'
  },
  'Bali': {
    bgImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Pulau Dewata dengan harmoni Tri Hita Karana, ritus tarian sakral kecak Uluwatu, dan filosofi keris pusaka penjaga kesucian alam.',
    culturalMotto: 'Maha Mertha Ghora'
  },
  'Sumatera Barat': {
    bgImage: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Ranah Minangkabau berfilosofi Adat Basandi Syarak, seni marandang tradisi luhur, dan arsitektur tonggak Rumah Gadang bergonjong.',
    culturalMotto: 'Tuah Sakato'
  },
  'Aceh': {
    bgImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Tanah Rencong Serambi Mekkah, ritme tepuk dada Tari Saman Gayo UNESCO, dan keteguhan marwah para pahlawan pejuang nusantara.',
    culturalMotto: 'Pancacita'
  },
  'Sulawesi Selatan': {
    bgImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Tanah pelaut tangguh suku Bugis-Makassar pembuat kapal Phinisi Bulukumba UNESCO, badik pusaka, dan arsitektur Tongkonan Toraja.',
    culturalMotto: 'Toddo Puli (Teguh dalam Keyakinan)'
  },
  'Papua': {
    bgImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85',
    subtitle: 'Bumi Cendrawasih penjaga kearifan hutan sagu, tas noken rajut tradisi UNESCO, dan tetabuhan tifa sakral di tepian Danau Sentani.',
    culturalMotto: 'Karya Swabhakti'
  }
};

const CATEGORY_CONFIG: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  semua: { label: 'Semua Ragam', icon: Layers, color: 'text-amber-400' },
  hewan: { label: 'Satwa Khas', icon: Footprints, color: 'text-emerald-400' },
  senjata: { label: 'Senjata Pusaka', icon: Shield, color: 'text-amber-400' },
  alat_musik: { label: 'Alat Musik', icon: Music, color: 'text-cyan-400' },
  tempat: { label: 'Tempat & Cagar', icon: Landmark, color: 'text-sky-400' },
  baju: { label: 'Busana / Wastra', icon: Shirt, color: 'text-purple-400' },
  pakaian: { label: 'Busana Adat', icon: Shirt, color: 'text-purple-400' },
  kuliner: { label: 'Kuliner & Rasa', icon: Utensils, color: 'text-orange-400' },
  seni_pertunjukan: { label: 'Seni Pertunjukan', icon: Music, color: 'text-rose-400' },
  arsitektur: { label: 'Arsitektur', icon: Landmark, color: 'text-sky-400' },
  permainan: { label: 'Permainan Rakyat', icon: Dices, color: 'text-teal-400' },
  gaya_hidup: { label: 'Gaya Hidup & Jamu', icon: Leaf, color: 'text-lime-400' }
};

export const ProvinceCulturalPage: React.FC<ProvinceCulturalPageProps> = ({
  provinceName,
  items,
  onBackToMap,
  onInspectItem,
  onOpenARScan,
  onOpenGuideline,
  isPlayingAudio,
  onToggleAudio,
  availableProvinces,
  onSelectProvince,
  onUnlockStamp,
  onOpenPassport,
  stampCount,
  onOpenGameHub,
  onOpenGtaGame,
  onOpenDapobud,
  onOpenAIInsight,
  onOpenCrowdsource
}) => {
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>('semua');
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [dynamicProfile, setDynamicProfile] = useState<{
    bg_image?: string;
    subtitle?: string;
    cultural_motto?: string;
    representations?: any[];
  } | null>(null);

  // Fetch dynamic province details and representations from SQLite backend
  useEffect(() => {
    let isCancelled = false;
    fetch(`${API_ORIGIN}/api/v1/provinces/${encodeURIComponent(provinceName)}`)
      .then((res) => {
        if (!res.ok) throw new Error('Province not found in db');
        return res.json();
      })
      .then((data) => {
        if (!isCancelled && data) {
          setDynamicProfile(data);
        }
      })
      .catch(() => {
        if (!isCancelled) setDynamicProfile(null);
      });
    return () => {
      isCancelled = true;
    };
  }, [provinceName]);

  // Dynamic representations from database mapped to CulturalItem
  const dynamicDbItems: CulturalItem[] = useMemo(() => {
    if (!dynamicProfile?.representations || dynamicProfile.representations.length === 0) {
      return [];
    }
    return dynamicProfile.representations.map((r: any) => {
      const fullImg = r.image_url?.startsWith('/storage')
        ? `${API_ORIGIN}${r.image_url}`
        : (r.image_url || '');

      const resolved3D = resolveArtifactType(r.asset_key, r.category, r.title);
      const hasReal3D = Boolean(
        (r.model_3d_url && r.model_3d_url.trim() !== '') ||
        resolved3D
      );

      return {
        id: r.id || `rep_${r.province_name}_${r.title}`,
        name: r.title,
        category: (r.category || 'senjata') as any,
        province: r.province_name || provinceName,
        island_group: r.island || 'Nusantara',
        domain: r.secondary_title || 'Warisan Budaya',
        category_opk: r.category || 'Objek Pemajuan Kebudayaan',
        decree_year: 2024,
        is_unesco: !!r.unesco_status,
        unesco_year: r.unesco_status ? 2021 : null,
        is_endangered: false,
        tagline: r.secondary_title || r.title,
        description: r.description || '',
        philosophical_meaning: r.description || '',
        latitude: r.lat || 0,
        longitude: r.lng || 0,
        media_thumbnail: fullImg,
        tags: r.tags || ['Budaya', r.category],
        video_url: r.video_url || r.videoUrl || '',
        video_title: r.video_title || r.videoTitle || r.title,
        artifact_3d_type: (resolved3D || '') as any,
        model_3d_url: r.model_3d_url ? (r.model_3d_url.startsWith('/storage') ? `${API_ORIGIN}${r.model_3d_url}` : r.model_3d_url) : '',
        has_3d_model: hasReal3D,
        gallery_photos: fullImg ? [fullImg] : [],
        isPopular: r.is_popular
      };
    });
  }, [dynamicProfile, provinceName]);

  // Items for this province (combining local mock + dynamic database representations)
  const provinceItems = useMemo(() => {
    // Database representations take top priority so changes from Admin CMS reflect instantly!
    if (dynamicDbItems.length > 0) {
      const dbTitles = new Set(dynamicDbItems.map(i => i.name.toLowerCase()));
      const remainingBase = items.filter(
        i => (i.province.toLowerCase().includes(provinceName.toLowerCase()) ||
             provinceName.toLowerCase().includes(i.province.toLowerCase())) &&
             !dbTitles.has(i.name.toLowerCase())
      );
      return [...dynamicDbItems, ...remainingBase];
    }
    return items.filter(
      i => i.province.toLowerCase().includes(provinceName.toLowerCase()) ||
           provinceName.toLowerCase().includes(i.province.toLowerCase())
    );
  }, [items, provinceName, dynamicDbItems]);

  const currentIsland = provinceItems[0]?.island_group || 
    availableProvinces.find(p => p.name.toLowerCase() === provinceName.toLowerCase())?.island || 
    'Nusantara';

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { semua: provinceItems.length };
    provinceItems.forEach((pi) => {
      counts[pi.category] = (counts[pi.category] || 0) + 1;
    });
    return counts;
  }, [provinceItems]);

  // Dynamically available categories list (only categories that actually have items!)
  const availableCategories = useMemo(() => {
    const cats = ['semua'];
    Object.keys(categoryCounts).forEach(c => {
      if (c !== 'semua' && categoryCounts[c] > 0) {
        cats.push(c);
      }
    });
    return cats;
  }, [categoryCounts]);

  // Filtered items
  const displayedItems = useMemo(() => {
    if (activeCategory === 'semua') return provinceItems;
    return provinceItems.filter(i => i.category === activeCategory);
  }, [provinceItems, activeCategory]);

  const unescoCount = useMemo(() => {
    return provinceItems.filter(i => i.is_unesco).length;
  }, [provinceItems]);

  const flagshipItem = useMemo(() => {
    return provinceItems.find(i => (i as any).isPopular) || provinceItems[0];
  }, [provinceItems]);

  // Reliable authentic backdrop image (backed by database with static fallback)
  const heroAsset: HeroAsset = useMemo(() => {
    if (dynamicProfile) {
      let bg = dynamicProfile.bg_image;
      if (bg) {
        if (bg.startsWith('/storage')) bg = `${API_ORIGIN}${bg}`;
      } else if (PROVINCE_HERO_ASSETS[provinceName]?.bgImage) {
        bg = PROVINCE_HERO_ASSETS[provinceName].bgImage;
      } else {
        bg = ISLAND_HERO_FALLBACKS[currentIsland] || 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85';
      }
      return {
        bgImage: bg,
        subtitle: dynamicProfile.subtitle || PROVINCE_HERO_ASSETS[provinceName]?.subtitle || `Menggali kekayaan tradisi luhur, pusaka sejarah, dan kearifan masyarakat adat ${provinceName}.`,
        culturalMotto: dynamicProfile.cultural_motto || PROVINCE_HERO_ASSETS[provinceName]?.culturalMotto || 'Adiluhung Warisan Nusantara'
      };
    }

    if (PROVINCE_HERO_ASSETS[provinceName]) {
      return PROVINCE_HERO_ASSETS[provinceName];
    }
    const islandImg = ISLAND_HERO_FALLBACKS[currentIsland] || 
      'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85';
    return {
      bgImage: islandImg,
      subtitle: `Menggali kekayaan tradisi luhur, pusaka sejarah, dan kearifan masyarakat adat ${provinceName}.`,
      culturalMotto: 'Adiluhung Warisan Nusantara'
    };
  }, [provinceName, currentIsland, dynamicProfile]);

  // Lima pewarna batik dipetakan ke kategori, jadi warna di katalog
  // mengkodekan jenis karya — bukan sekadar meriah.
  const warnaKategori = (cat: string) => {
    const dye = {
      nila:  { isi: 'bg-nila',  isiHover: 'hover:bg-nila-2',  teks: 'text-nila',  lembut: 'bg-nila-soft' },
      merah: { isi: 'bg-merah', isiHover: 'hover:bg-merah-2', teks: 'text-merah', lembut: 'bg-merah-soft' },
      soga:  { isi: 'bg-soga',  isiHover: 'hover:bg-soga-2',  teks: 'text-soga',  lembut: 'bg-soga-soft' },
      emas:  { isi: 'bg-emas',  isiHover: 'hover:bg-emas-2',  teks: 'text-emas',  lembut: 'bg-emas-soft' },
      hijau: { isi: 'bg-hijau', isiHover: 'hover:bg-hijau-2', teks: 'text-hijau', lembut: 'bg-hijau-soft' }
    };
    const peta: Record<string, keyof typeof dye> = {
      tempat: 'nila', arsitektur: 'nila',
      senjata: 'merah', permainan: 'merah',
      kuliner: 'soga', upacara_adat: 'soga', gaya_hidup: 'soga',
      pakaian: 'emas', baju: 'emas',
      seni_pertunjukan: 'hijau', alat_musik: 'hijau', hewan: 'hijau'
    };
    return dye[peta[cat] || 'nila'];
  };

  // Kunci yang belum terdaftar diformat jadi label terbaca ("upacara_adat" -> "Upacara Adat"),
  // bukan ditampilkan mentah apa adanya.
  // Bilah atas menyingkir saat pembaca menggulir turun dan kembali begitu
  // menggulir naik. Dua bilah sticky bertumpuk sebelumnya mengunci 109px
  // viewport sepanjang waktu — ruang baca habis untuk kromium.
  const [barSingkir, setBarSingkir] = useState(false);

  useEffect(() => {
    let terakhir = window.scrollY;
    const onGulir = () => {
      const y = window.scrollY;
      if (y < 140) setBarSingkir(false);
      else if (y > terakhir + 6) setBarSingkir(true);
      else if (y < terakhir - 6) setBarSingkir(false);
      terakhir = y;
    };
    window.addEventListener('scroll', onGulir, { passive: true });
    return () => window.removeEventListener('scroll', onGulir);
  }, []);

  // Deret tab kategori menggulir mendatar dan scrollbar-nya disembunyikan,
  // jadi tepinya dipudarkan HANYA ketika memang masih ada tab di luar layar.
  // Tanpa ini, tab terakhir tampak terpotong begitu saja seperti cacat render.
  const relTabRef = useRef<HTMLDivElement>(null);
  const [pudar, setPudar] = useState({ kiri: false, kanan: false });

  useEffect(() => {
    const el = relTabRef.current;
    if (!el) return;
    const perbarui = () => {
      const sisaKanan = el.scrollWidth - el.clientWidth - el.scrollLeft;
      setPudar({ kiri: el.scrollLeft > 4, kanan: sisaKanan > 4 });
    };
    perbarui();
    el.addEventListener('scroll', perbarui, { passive: true });
    window.addEventListener('resize', perbarui);
    return () => {
      el.removeEventListener('scroll', perbarui);
      window.removeEventListener('resize', perbarui);
    };
  }, [availableCategories.length]);

  const topengRel = (() => {
    if (!pudar.kiri && !pudar.kanan) return undefined;
    const awal = pudar.kiri ? 'transparent 0, #000 28px' : '#000 0';
    const akhir = pudar.kanan ? '#000 calc(100% - 28px), transparent 100%' : '#000 100%';
    return `linear-gradient(to right, ${awal}, ${akhir})`;
  })();

  const getCategoryConfig = (cat: string) => {
    if (CATEGORY_CONFIG[cat]) return CATEGORY_CONFIG[cat];
    const label = cat
      .split('_')
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    return { label: label || cat, icon: Layers, color: 'text-amber-400' };
  };

  return (
    <div className="relative min-h-screen font-sans bg-mori tekstur-kertas text-tinta selection:bg-nila-soft">
      <LatarOrnamen />
      {/*
        ========================================================================
        BILAH REGISTER — datar, bergaris, tanpa kaca buram atau bayangan.
        Tinggi dikunci 61px agar cocok dengan offset sticky bilah penyaring.
        ========================================================================
      */}
      <header
        className={`sticky top-0 z-50 w-full h-[61px] bg-kertas border-b border-garis elevasi-bilah transition-transform duration-300 ${
          barSingkir ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">

          {/* Kembali & wordmark */}
          <div className="flex items-center gap-4 min-w-0 shrink">
            <button
              onClick={onBackToMap}
              className="w-9 h-9 shrink-0 border border-garis-2 rounded-md flex items-center justify-center text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer group"
              title="Kembali ke peta Nusantara"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            </button>

            <div className="hidden md:block min-w-0">
              <span className="block font-sans text-[13px] font-bold tracking-[0.12em] uppercase text-tinta leading-none truncate">
                Atlas Pusaka Nusantara
              </span>
              <span className="block font-sans text-[10.5px] tracking-[0.14em] uppercase text-abu mt-1">
                Katalog Induk Kebudayaan
              </span>
            </div>
          </div>

          {/* Kendali */}
          <div className="flex items-center gap-2 min-w-0 overflow-x-auto scrollbar-none">
            <CustomDropdown
              value={provinceName}
              onChange={(val) => onSelectProvince(val)}
              options={availableProvinces.map((p) => ({
                value: p.name,
                label: p.name,
                group: p.island,
              }))}
              icon={<MapPin className="w-3.5 h-3.5 shrink-0 text-nila" />}
              variant="register"
              groupByGroup={true}
              searchable={true}
              searchPlaceholder="Pindah anjungan provinsi..."
              triggerClassName="h-9 text-[13px] font-sans font-medium max-w-[46vw] sm:max-w-none"
              menuClassName="w-72"
              align="right"
            />

            {onOpenPassport && (
              <button
                onClick={onOpenPassport}
                className="h-9 px-3 shrink-0 border border-garis-2 rounded-md font-sans text-[13px] font-medium text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer flex items-center gap-2"
                title="Buka Paspor Kelana Budaya"
              >
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Paspor</span>
                {typeof stampCount === 'number' && (
                  <span className="font-mono text-[11px] text-abu tabular-nums">{stampCount}</span>
                )}
              </button>
            )}

            <ThemeToggle className="shrink-0" />

            <button
              onClick={onToggleAudio}
              aria-pressed={isPlayingAudio}
              className={`h-9 px-3 shrink-0 border rounded-md font-sans text-[13px] font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                isPlayingAudio
                  ? 'border-nila text-nila'
                  : 'border-garis-2 text-tinta-2 hover:text-nila hover:border-nila'
              }`}
              title="Suasana gamelan"
            >
              {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5 shrink-0" /> : <VolumeX className="w-3.5 h-3.5 shrink-0" />}
              <span className="hidden md:inline">{isPlayingAudio ? 'Gamelan' : 'Hening'}</span>
            </button>

            <button
              onClick={onOpenGuideline}
              className="h-9 px-3 shrink-0 border border-garis-2 rounded-md font-sans text-[13px] font-medium text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer flex items-center gap-2"
              title="Panduan jelajah"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Panduan</span>
            </button>

            <a
              href={ADMIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline font-sans text-[12px] text-abu underline decoration-garis-2 decoration-1 underline-offset-4 hover:text-nila hover:decoration-nila transition-colors ml-1"
              title="Pusat kendali admin"
            >
              Admin
            </a>
          </div>
        </div>
      </header>

      {/*
        ========================================================================
        KEPALA KAIN — panggung foto penuh.
        Foto jadi sumber warna utama halaman; motif kawung disaput di atasnya
        dengan blend overlay supaya mengikuti terang-gelap foto.
        ========================================================================
      */}
      <section className="relative z-10 min-h-[520px] lg:min-h-[600px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroAsset.bgImage}
            alt={`Lanskap budaya ${provinceName}`}
            className="w-full h-full object-cover object-center"
          />
          {/* Tirai gelap: pekat di bawah tempat teks duduk, bening di atas */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A10] via-[#0B0A10]/62 to-[#0B0A10]/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A10]/80 via-[#0B0A10]/20 to-transparent" />
          <div className="absolute inset-0 selaput-batik" aria-hidden="true" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">

            <div className="max-w-3xl">
              {/* Lencana berwarna, bukan teks abu-abu */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="px-3 py-1 rounded-full bg-emas text-[#1A1206] font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                  Pulau {currentIsland}
                </span>
                <span className="px-3 py-1 rounded-full bg-merah text-white font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                  {provinceItems.length} karya budaya
                </span>
                {unescoCount > 0 && (
                  <span className="px-3 py-1 rounded-full bg-hijau text-white font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                    {unescoCount} warisan dunia
                  </span>
                )}
              </div>

              <h1 className="font-serif font-bold text-white leading-[0.92] tracking-[-0.035em] text-6xl sm:text-7xl lg:text-8xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
                {provinceName}
              </h1>

              {heroAsset.culturalMotto && (
                <p className="mt-5 font-serif italic text-xl sm:text-2xl text-emas-2 drop-shadow-lg">
                  &ldquo;{heroAsset.culturalMotto}&rdquo;
                </p>
              )}

              <p className="mt-4 font-sans text-[15px] sm:text-base leading-relaxed text-white/85 max-w-[58ch]">
                {heroAsset.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    const el = document.getElementById('katalog-pusaka');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="h-12 px-7 rounded-full bg-emas hover:bg-emas-2 text-[#1A1206] font-sans text-sm font-bold tracking-tight transition-colors cursor-pointer elevasi-tinggi"
                >
                  Jelajahi {provinceItems.length} karya budaya
                </button>

                {(() => {
                  const p = provinceName.toLowerCase();
                  const isJakarta = p.includes('jakarta');
                  let labelGame = `Main: Anjungan ${provinceName}`;
                  if (isJakarta) labelGame = 'Main: Kelana Monas';
                  else if (p.includes('jawa tengah') || p.includes('yogyakarta') || p.includes('jateng') || p.includes('diy')) labelGame = 'Main: Candi Borobudur 3D';
                  else if (p.includes('bali')) labelGame = 'Main: Pentas Tari Kecak';
                  else if (p.includes('sumatera barat') || p.includes('sumbar')) labelGame = 'Main: Master Rendang';
                  else if (p.includes('nusa tenggara timur') || p.includes('ntt')) labelGame = 'Main: Harmoni Sasando';
                  else if (p.includes('papua')) labelGame = 'Main: Irama Tifa';

                  return (
                    <>
                      <button
                        onClick={() => {
                          if (isJakarta) setIsGameOpen(true);
                          else if (onOpenGameHub) onOpenGameHub(provinceName);
                          else setIsGameOpen(true);
                        }}
                        className="h-12 px-6 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-sm border border-white/30 text-white font-sans text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Gamepad2 className="w-4 h-4 shrink-0" />
                        <span>{labelGame}</span>
                      </button>

                      {isJakarta && (
                        <button
                          onClick={() => {
                            if (onOpenGtaGame) onOpenGtaGame();
                            else if (onOpenGameHub) onOpenGameHub(provinceName);
                          }}
                          className="h-12 px-6 rounded-full bg-merah hover:bg-merah-2 text-white font-sans text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Jakarta 3D Open World
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Entri unggulan sebagai kartu kaca di atas foto */}
            {flagshipItem && (
              <button
                onClick={() => onInspectItem(flagshipItem)}
                className="shrink-0 w-full lg:w-[320px] text-left rounded-2xl bg-[#0B0A10]/70 hover:bg-[#0B0A10]/80 backdrop-blur-md border border-white/25 p-5 transition-colors cursor-pointer group"
              >
                <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-emas-2">
                  Entri unggulan
                </span>
                <span className="block mt-1.5 font-serif text-2xl font-semibold text-white leading-tight">
                  {flagshipItem.name}
                </span>
                <span className="block mt-1 font-sans text-[13px] text-white/70 line-clamp-2">
                  {flagshipItem.tagline}
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold text-emas-2">
                  Buka lembar
                  <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      <PitaTumpal className="relative z-10" />

      {/*
        ========================================================================
        PINGGIR — bilah penyaring bergaris, tab teks bergaris bawah.
        ========================================================================
      */}
      <div className="relative z-10 w-full bg-kertas border-b border-garis">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5">
          <div className="flex items-center justify-between gap-6">
            <div
              ref={relTabRef}
              className="flex-1 min-w-0 flex items-center gap-6 overflow-x-auto scrollbar-none -mb-px"
              style={{ maskImage: topengRel, WebkitMaskImage: topengRel }}
            >
              {availableCategories.map((cat) => {
                const cfg = getCategoryConfig(cat);
                const isSelected = activeCategory === cat;
                const count = categoryCounts[cat] || 0;

                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={isSelected}
                    className={`shrink-0 h-9 px-4 rounded-full flex items-center gap-2 font-sans text-[13px] transition-colors cursor-pointer border ${
                      isSelected
                        ? `${warnaKategori(cat).isi} border-transparent text-white font-bold`
                        : 'bg-kertas border-garis text-tinta-2 hover:border-garis-2 hover:text-tinta font-medium'
                    }`}
                  >
                    <span>{cfg.label}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${isSelected ? 'text-white/75' : 'text-abu'}`}>{count}</span>
                  </button>
                );
              })}
            </div>

            <span className="hidden xl:block shrink-0 pl-5 border-l border-garis font-sans text-xs text-abu tabular-nums">
              {displayedItems.length} dari {provinceItems.length} entri
            </span>
          </div>
        </div>
      </div>

      {/*
        ========================================================================
        BADAN — daftar register. Setiap entri satu baris bergaris:
        pelat, uraian, dan rel data di kanan. Bukan grid kartu.
        ========================================================================
      */}
      <section id="katalog-pusaka" className="relative z-10 scroll-mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">

          <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-soga">
                Etalase budaya
              </p>
              <h2 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-tinta">
                Karya budaya {provinceName}
              </h2>
            </div>
            <span className="font-sans text-sm text-abu tabular-nums">
              {displayedItems.length} dari {provinceItems.length} karya
            </span>
          </header>

          {displayedItems.length === 0 ? (
            <div className="bg-kertas border border-garis rounded-2xl elevasi-kartu py-20 text-center">
              <p className="font-serif text-2xl text-tinta">Belum ada karya di kategori ini.</p>
              <button
                onClick={() => setActiveCategory('semua')}
                className="mt-5 h-11 px-6 rounded-full bg-nila hover:bg-nila-2 text-white font-sans text-sm font-bold cursor-pointer"
              >
                Tampilkan semua {provinceItems.length} karya
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedItems.map((item, idx) => {
                const cfg = getCategoryConfig(item.category);
                const ItemIcon = cfg.icon;
                const w = warnaKategori(item.category);

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col rounded-2xl overflow-hidden bg-kertas border border-garis elevasi-kartu hover:elevasi-tinggi hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Foto jadi bagian terbesar kartu */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-kertas-2">
                      {item.media_thumbnail ? (
                        <img
                          src={item.media_thumbnail}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                          onError={(e) => { (e.target as HTMLElement).style.visibility = 'hidden'; }}
                        />
                      ) : (
                        <div className={`w-full h-full flex items-center justify-center ${w.lembut}`}>
                          <ItemIcon className={`w-12 h-12 ${w.teks}`} strokeWidth={1.1} />
                        </div>
                      )}

                      {/* Kode warna kategori */}
                      <span className={`absolute top-3 left-3 px-3 py-1 rounded-full ${w.isi} text-white font-sans text-[11px] font-bold uppercase tracking-[0.1em] flex items-center gap-1.5 elevasi-kartu`}>
                        <ItemIcon className="w-3.5 h-3.5 shrink-0" />
                        {cfg.label}
                      </span>

                      {item.is_unesco && item.unesco_year && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-nila font-sans text-[11px] font-bold tabular-nums elevasi-kartu">
                          UNESCO {item.unesco_year}
                        </span>
                      )}

                      <span className="absolute bottom-3 left-3 font-mono text-[11px] font-semibold text-white/90 tabular-nums drop-shadow">
                        No. {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Isi kartu */}
                    <div className="flex flex-col flex-1 p-5">
                      <h3 className="font-serif text-[22px] font-bold leading-tight tracking-[-0.02em] text-tinta">
                        {item.name}
                      </h3>

                      {item.tagline && (
                        <p className={`mt-1 font-serif italic text-[14px] ${w.teks}`}>
                          {item.tagline}
                        </p>
                      )}

                      <p className="mt-2.5 font-sans text-[13.5px] leading-relaxed text-tinta-2 line-clamp-3">
                        {item.description}
                      </p>

                      <div className="mt-auto pt-4 flex items-center gap-2">
                        <button
                          onClick={() => onInspectItem(item)}
                          className={`flex-1 h-10 rounded-full ${w.isi} ${w.isiHover} text-white font-sans text-[13px] font-bold transition-colors cursor-pointer`}
                        >
                          {item.has_3d_model ? 'Buka lembar & 3D' : 'Buka lembar'}
                        </button>

                        {item.has_3d_model && (
                          <button
                            onClick={() => onOpenARScan(item)}
                            className="w-10 h-10 shrink-0 rounded-full border border-garis-2 text-tinta-2 hover:text-nila hover:border-nila flex items-center justify-center transition-colors cursor-pointer"
                            title="Pindai AR"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>
                        )}

                        {onOpenAIInsight && (
                          <button
                            onClick={() => onOpenAIInsight(item)}
                            className="w-10 h-10 shrink-0 rounded-full border border-garis-2 text-tinta-2 hover:text-nila hover:border-nila flex items-center justify-center transition-colors cursor-pointer"
                            title="Kurasi AI"
                          >
                            <Sparkles className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* PINGGIR BAWAH — kolofon */}
      <footer className="relative z-10 bg-kertas border-t border-garis">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-sans text-[13px] font-bold tracking-[0.12em] uppercase text-tinta">
              Atlas Pusaka Nusantara
            </p>
            <p className="mt-1.5 font-serif text-[15px] text-tinta-2 max-w-[48ch]">
              Katalog induk warisan budaya Indonesia. Data penetapan bersumber dari
              pangkalan data kebudayaan nasional.
            </p>
          </div>

          <button
            onClick={onBackToMap}
            className="shrink-0 font-sans text-sm font-semibold text-nila underline decoration-1 underline-offset-[6px] hover:text-nila-2 transition-colors cursor-pointer flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke peta Nusantara</span>
          </button>
        </div>
      </footer>

      {/* MONAS ADVENTURE GAME RETRO WORLD MODAL */}
      <MonasAdventureGame
        isOpen={isGameOpen}
        onClose={() => setIsGameOpen(false)}
        onUnlockStamp={onUnlockStamp}
        onOpenPassport={onOpenPassport}
      />
    </div>
  );
};
