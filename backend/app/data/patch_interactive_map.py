import os

MAP_FILE = r"d:\Andya\Lomba\budayaHackathon\frontend\src\components\InteractiveIndonesiaMap.tsx"

with open(MAP_FILE, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Update lucide-react import
if "Utensils" not in code:
    code = code.replace("  Minus\n} from 'lucide-react';", "  Minus,\n  Utensils\n} from 'lucide-react';")
    code = code.replace("  Minus\r\n} from 'lucide-react';", "  Minus,\r\n  Utensils\r\n} from 'lucide-react';")

# 2. Update CATEGORY_CHIPS
old_chips = """const CATEGORY_CHIPS: { id: RepresentationCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'populer', label: 'Populer', icon: Sparkles },
  { id: 'hewan', label: 'Hewan Khas', icon: Footprints },
  { id: 'senjata', label: 'Senjata Pusaka', icon: Shield },
  { id: 'alat_musik', label: 'Alat Musik', icon: Music },
  { id: 'tempat', label: 'Tempat & Cagar', icon: Landmark },
  { id: 'baju', label: 'Busana / Wastra', icon: Shirt }
];"""

new_chips = """const CATEGORY_CHIPS: { id: RepresentationCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'populer', label: '⭐ Populer', icon: Sparkles },
  { id: 'kuliner', label: '🍲 Kuliner', icon: Utensils },
  { id: 'arsitektur', label: '🏛️ Arsitektur', icon: Landmark },
  { id: 'senjata', label: '🗡️ Pusaka', icon: Shield },
  { id: 'seni_pertunjukan', label: '🎭 Seni Tari', icon: Sparkles },
  { id: 'alat_musik', label: '🎺 Musik', icon: Music },
  { id: 'wastra', label: '🧵 Wastra', icon: Shirt },
  { id: 'hewan', label: '🐾 Satwa', icon: Footprints },
  { id: 'tempat', label: '📍 Wisata & Alam', icon: MapPin }
];"""

if old_chips in code:
    code = code.replace(old_chips, new_chips)
else:
    # Try with CRLF
    old_crlf = old_chips.replace("\n", "\r\n")
    if old_crlf in code:
        code = code.replace(old_crlf, new_chips)

# 3. Add dynamic mascotList state & effect
dynamic_mascots_snippet = """  // Dynamic Mascots from SQLite Backend (with fallback to PROVINCE_REPRESENTATIONS)
  const [mascotList, setMascotList] = useState<ProvinceRepresentation[]>(PROVINCE_REPRESENTATIONS);

  useEffect(() => {
    let isMounted = true;
    fetch('http://localhost:8077/api/v1/provinces')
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
                ? `http://localhost:8077${r.image_url}`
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
"""

if "mascotList" not in code:
    target_pos = "const [selectedCategory, setSelectedCategory] = useState<RepresentationCategory>('populer');"
    code = code.replace(target_pos, target_pos + "\n" + dynamic_mascots_snippet)

# 4. Update visibleMascots filter
old_filter = """  const visibleMascots = PROVINCE_REPRESENTATIONS.filter(r => {
    if (selectedCategory === 'populer') {
      return r.isPopular === true;
    }
    return r.category === selectedCategory;
  });"""

new_filter = """  const visibleMascots = mascotList.filter(r => {
    if (selectedCategory === 'populer') {
      return r.isPopular === true;
    }
    if (selectedCategory === 'baju' || selectedCategory === 'wastra') {
      return r.category === 'baju' || r.category === 'wastra';
    }
    return r.category === selectedCategory;
  });"""

if old_filter in code:
    code = code.replace(old_filter, new_filter)
else:
    old_filter_crlf = old_filter.replace("\n", "\r\n")
    if old_filter_crlf in code:
        code = code.replace(old_filter_crlf, new_filter)

# 5. Update catLabel
old_catlabel = """            const catLabel = rep.isPopular && selectedCategory === 'populer'
              ? '⭐ Paling Populer'
              : rep.category === 'hewan' ? '🐾 Satwa Khas'
              : rep.category === 'senjata' ? '🗡️ Pusaka'
              : rep.category === 'alat_musik' ? '🎵 Alat Musik'
              : rep.category === 'tempat' ? '🏛️ Cagar & Tempat'
              : '👘 Wastra Luhur';"""

new_catlabel = """            const catLabel = rep.isPopular && selectedCategory === 'populer'
              ? '⭐ Paling Populer'
              : rep.category === 'kuliner' ? '🍲 Kuliner Tradisional'
              : rep.category === 'arsitektur' ? '🏛️ Arsitektur Adat'
              : rep.category === 'seni_pertunjukan' ? '🎭 Seni Pertunjukan'
              : rep.category === 'senjata' ? '🗡️ Senjata Pusaka'
              : rep.category === 'alat_musik' ? '🎺 Alat Musik'
              : rep.category === 'wastra' || rep.category === 'baju' ? '🧵 Wastra & Busana'
              : rep.category === 'hewan' ? '🐾 Satwa Khas'
              : rep.category === 'upacara_adat' ? '🕯️ Ritus Adat'
              : '📍 Cagar & Wisata';"""

if old_catlabel in code:
    code = code.replace(old_catlabel, new_catlabel)
else:
    old_catlabel_crlf = old_catlabel.replace("\n", "\r\n")
    if old_catlabel_crlf in code:
        code = code.replace(old_catlabel_crlf, new_catlabel)

with open(MAP_FILE, "w", encoding="utf-8") as f:
    f.write(code)

print("Successfully injected dynamic mascot support into InteractiveIndonesiaMap.tsx!")
