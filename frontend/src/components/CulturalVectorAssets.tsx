// High-Contrast Luminous Cultural Vector Assets (One Piece / Animated Movie Style)
// Bright, recognizable, cell-shaded vector badges that POP against the deep ocean!

export const CULTURAL_SVG_MAP: Record<string, string> = {
  // 1. KOMODO SANG NAGA PURBA (NTT)
  komodo: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#F0FDF4" stroke="#15803D" stroke-width="3"/>
      <!-- Komodo Body & Head -->
      <path d="M22 68 Q36 50 52 46 Q68 42 82 38 Q86 44 80 52 Q64 56 48 64 Q32 72 22 68 Z" fill="#16A34A" stroke="#14532D" stroke-width="1.5"/>
      <!-- Snout & Jaw -->
      <path d="M72 40 Q88 34 94 42 Q86 52 74 50 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/>
      <!-- Eye -->
      <circle cx="82" cy="40" r="3.5" fill="#FACC15"/>
      <circle cx="83" cy="40" r="1.8" fill="#000000"/>
      <!-- Forked Tongue -->
      <path d="M93 44 Q100 46 104 42 M100 45 Q103 50 102 54" stroke="#DC2626" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Foreleg & Claws -->
      <path d="M50 52 Q54 68 60 76 M57 76 L63 77 M60 75 L65 74" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Back Ridge Scales -->
      <path d="M30 62 Q50 48 72 42" stroke="#FDE047" stroke-width="2.5" stroke-dasharray="2,3" fill="none"/>
    </svg>
  `,

  // 2. KERIS LUK 7 EMPU KERATON (Jawa Tengah)
  keris: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <defs>
        <linearGradient id="goldKeris" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
      </defs>
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>
      <!-- Undulating Wavy Luk Blade -->
      <path d="M50 10 Q56 20 46 28 Q56 38 46 48 Q56 58 48 68 L44 68 Q40 58 48 48 Q40 38 48 28 Q42 20 48 10 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2"/>
      <!-- Pamor Shimmer lines -->
      <path d="M49 14 Q53 24 48 34 Q53 44 49 54" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" fill="none"/>
      <!-- Golden Gonjo (Base) -->
      <path d="M36 68 L64 68 L58 73 L42 73 Z" fill="url(#goldKeris)" stroke="#78350F" stroke-width="1.5"/>
      <!-- Ruby Mendak Ring -->
      <circle cx="50" cy="74" r="3.5" fill="#EF4444" stroke="#991B1B" stroke-width="1"/>
      <!-- Carved Wooden Handle (Deder) -->
      <path d="M50 76 Q56 82 54 92 Q46 94 44 86 Q46 80 49 76 Z" fill="#78350F" stroke="#FDE047" stroke-width="1.5"/>
    </svg>
  `,

  // 3. ANGKLUNG BAMBU SUNDA (Jawa Barat)
  angklung: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FEFCE8" stroke="#CA8A04" stroke-width="3"/>
      <!-- Outer Bamboo Frame -->
      <rect x="24" y="16" width="6" height="68" rx="3" fill="#CA8A04" stroke="#713F12" stroke-width="1.2"/>
      <rect x="70" y="16" width="6" height="68" rx="3" fill="#CA8A04" stroke="#713F12" stroke-width="1.2"/>
      <rect x="18" y="24" width="64" height="6" rx="3" fill="#A16207" stroke="#713F12" stroke-width="1.2"/>
      <rect x="18" y="76" width="64" height="6" rx="3" fill="#A16207" stroke="#713F12" stroke-width="1.2"/>
      <!-- Tall Resonator Tube (Golden Bamboo) -->
      <rect x="34" y="32" width="13" height="46" rx="3" fill="#EAB308" stroke="#713F12" stroke-width="1.5"/>
      <path d="M34 32 L47 42 L47 78 L34 78 Z" fill="#FEF08A" opacity="0.4"/>
      <!-- Medium Resonator Tube -->
      <rect x="53" y="44" width="13" height="34" rx="3" fill="#F59E0B" stroke="#713F12" stroke-width="1.5"/>
      <path d="M53 44 L66 52 L66 78 L53 78 Z" fill="#FEF08A" opacity="0.4"/>
      <!-- Bamboo Node Lines -->
      <line x1="34" y1="56" x2="47" y2="56" stroke="#713F12" stroke-width="2"/>
      <line x1="53" y1="62" x2="66" y2="62" stroke="#713F12" stroke-width="2"/>
    </svg>
  `,

  // 4. RUMAH GADANG GONJONG (Sumatera Barat)
  gadang: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFF7ED" stroke="#EA580C" stroke-width="3"/>
      <!-- Main House Body with Carvings -->
      <polygon points="24,62 76,62 80,82 20,82" fill="#C2410C" stroke="#7C2D12" stroke-width="2"/>
      <rect x="44" y="68" width="12" height="14" fill="#78350F" stroke="#FDE047" stroke-width="1"/>
      <!-- Yellow Windows -->
      <rect x="28" y="68" width="8" height="7" rx="1" fill="#FEF08A" stroke="#78350F" stroke-width="1"/>
      <rect x="64" y="68" width="8" height="7" rx="1" fill="#FEF08A" stroke="#78350F" stroke-width="1"/>
      <!-- Sweeping 4 Horn Curved Roof (Gonjong) -->
      <path d="M8 34 Q22 56 34 58 Q42 60 50 56 Q58 60 66 58 Q78 56 92 34 Q82 52 68 54 Q58 56 50 52 Q42 56 32 54 Q18 52 8 34 Z" fill="#EA580C" stroke="#7C2D12" stroke-width="2"/>
      <!-- Center Spire Peaks -->
      <path d="M34 54 Q38 32 40 22 Q41 34 44 50" stroke="#F59E0B" stroke-width="2.5" fill="none"/>
      <path d="M66 54 Q62 32 60 22 Q59 34 56 50" stroke="#F59E0B" stroke-width="2.5" fill="none"/>
    </svg>
  `,

  // 5. BURUNG CENDRAWASIH (Papua)
  cendrawasih: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FDF2F8" stroke="#DB2777" stroke-width="3"/>
      <!-- Golden Sweeping Tail Plumes (Radiant Wing Fan) -->
      <path d="M42 56 Q20 68 8 76 Q30 72 44 62" fill="#FBBF24" stroke="#D97706" stroke-width="1.5"/>
      <path d="M40 58 Q14 82 6 92 Q30 82 42 64" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <!-- Ruby Body -->
      <path d="M40 42 Q52 34 62 38 Q68 46 62 58 Q52 66 42 60 Z" fill="#DC2626" stroke="#991B1B" stroke-width="1.5"/>
      <!-- Emerald Neck -->
      <circle cx="60" cy="38" r="8" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
      <!-- Eye & Beak -->
      <circle cx="61" cy="36" r="2" fill="#FEF08A"/>
      <circle cx="61.5" cy="36" r="1" fill="#000000"/>
      <polygon points="66,35 76,38 66,41" fill="#FDE047" stroke="#CA8A04" stroke-width="1"/>
      <!-- Twin Golden Wire Filaments -->
      <path d="M42 64 Q30 86 36 96" stroke="#F59E0B" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M42 64 Q22 88 28 98" stroke="#DB2777" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  `,

  // 6. BADAK JAWA CULA SATU (Banten)
  badak: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#F8FAFC" stroke="#475569" stroke-width="3"/>
      <!-- Sturdy Armored Body -->
      <path d="M28 66 Q22 48 38 40 Q54 36 68 40 Q78 46 86 56 L82 70 Q64 76 42 74 Z" fill="#64748B" stroke="#334155" stroke-width="2"/>
      <!-- Golden Horn (Cula Satu) -->
      <path d="M80 44 Q90 28 88 20 Q82 32 74 42 Z" fill="#FBBF24" stroke="#B45309" stroke-width="1.5"/>
      <!-- Eye & Ear -->
      <circle cx="64" cy="46" r="3" fill="#FDE047"/>
      <circle cx="64.5" cy="46" r="1.5" fill="#000000"/>
      <polygon points="48,36 52,26 56,36" fill="#475569" stroke="#1E293B" stroke-width="1.2"/>
      <!-- Armor Skin Plate Folds -->
      <path d="M48 40 Q54 58 48 72" stroke="#334155" stroke-width="3" fill="none"/>
      <path d="M64 42 Q68 58 64 72" stroke="#334155" stroke-width="3" fill="none"/>
    </svg>
  `,

  // 7. KAPAL LAYAR PHINISI (Sulawesi Selatan)
  phinisi: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#F0FDFA" stroke="#0D9488" stroke-width="3"/>
      <!-- Ocean Wave Crests -->
      <path d="M12 76 Q26 70 40 76 Q54 82 68 76 Q82 70 90 76 L90 88 L12 88 Z" fill="#0284C7"/>
      <!-- Stately Wooden Hull -->
      <path d="M20 66 Q30 76 76 76 Q84 68 88 56 L16 64 Z" fill="#9A3412" stroke="#7C2D12" stroke-width="1.8"/>
      <!-- Double Masts -->
      <line x1="42" y1="20" x2="42" y2="68" stroke="#451A03" stroke-width="2.5"/>
      <line x1="64" y1="18" x2="64" y2="68" stroke="#451A03" stroke-width="2.5"/>
      <!-- Billowing White Sails -->
      <polygon points="26,60 41,28 41,60" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
      <polygon points="45,56 63,22 63,56" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
      <polygon points="66,52 82,30 66,30" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
      <!-- Bowsprit Sail (Layar Cucur) -->
      <polygon points="76,62 90,54 76,54" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
    </svg>
  `,

  // 8. WAYANG KULIT GUNUNGAN (DI Yogyakarta)
  wayang: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFF1F2" stroke="#E11D48" stroke-width="3"/>
      <!-- Ornate Gunungan Kayon -->
      <path d="M50 14 Q70 32 74 56 Q76 76 66 84 L34 84 Q24 76 26 56 Q30 32 50 14 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
      <!-- Temple Gate in Center -->
      <rect x="40" y="58" width="20" height="24" fill="#991B1B" stroke="#FEF08A" stroke-width="1.2"/>
      <path d="M36 58 L50 46 L64 58 Z" fill="#FDE047" stroke="#92400E" stroke-width="1.5"/>
      <!-- Sacred Tree Spire (Pohon Hayat) -->
      <line x1="50" y1="18" x2="50" y2="46" stroke="#FEF08A" stroke-width="2.5"/>
      <circle cx="50" cy="30" r="3.5" fill="#DC2626"/>
      <!-- Handle (Gapit) -->
      <rect x="48" y="84" width="4" height="12" fill="#1C1917"/>
    </svg>
  `,

  // 9. TOPENG REOG PONOROGO (Jawa Timur)
  reog: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFF7ED" stroke="#EA580C" stroke-width="3"/>
      <!-- Peacock Feather Crown (Dadak Merak) -->
      <path d="M18 56 Q16 18 50 14 Q84 18 82 56 Q72 66 50 64 Q28 66 18 56 Z" fill="#059669" stroke="#065F46" stroke-width="2"/>
      <!-- Eye spots on feathers -->
      <circle cx="32" cy="30" r="4.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1"/>
      <circle cx="50" cy="24" r="4.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1"/>
      <circle cx="68" cy="30" r="4.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1"/>
      <!-- Ferocious Tiger Head (Barongan) -->
      <circle cx="50" cy="62" r="16" fill="#F97316" stroke="#9A3412" stroke-width="2"/>
      <!-- Fierce Yellow Eyes -->
      <circle cx="43" cy="58" r="3" fill="#FACC15"/>
      <circle cx="43" cy="58" r="1.5" fill="#000000"/>
      <circle cx="57" cy="58" r="3" fill="#FACC15"/>
      <circle cx="57" cy="58" r="1.5" fill="#000000"/>
      <!-- White Fangs -->
      <polygon points="44,66 46,74 48,66" fill="#FFFFFF"/>
      <polygon points="52,66 54,74 56,66" fill="#FFFFFF"/>
    </svg>
  `,

  // 10. ALAT MUSIK SASANDO (NTT)
  sasando: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#ECFEFF" stroke="#0891B2" stroke-width="3"/>
      <!-- Fan Palm Leaf Resonator (Haik Lontar) -->
      <path d="M20 68 Q16 30 50 20 Q84 30 80 68 Q68 86 50 84 Q32 86 20 68 Z" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
      <!-- Central Bamboo Tube -->
      <rect x="45" y="22" width="10" height="58" rx="4" fill="#92400E" stroke="#FDE047" stroke-width="1.5"/>
      <!-- Strings -->
      <line x1="42" y1="26" x2="42" y2="76" stroke="#1E293B" stroke-width="1.2"/>
      <line x1="58" y1="26" x2="58" y2="76" stroke="#1E293B" stroke-width="1.2"/>
      <!-- Bridges -->
      <circle cx="50" cy="38" r="2" fill="#FFFFFF" stroke="#000000" stroke-width="0.8"/>
      <circle cx="50" cy="50" r="2" fill="#FFFFFF" stroke="#000000" stroke-width="0.8"/>
      <circle cx="50" cy="62" r="2" fill="#FFFFFF" stroke="#000000" stroke-width="0.8"/>
    </svg>
  `,

  // 11. ORANGUTAN BORNEO (Kalimantan)
  orangutan: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>
      <!-- Fluffy Orange Fur Head -->
      <circle cx="50" cy="50" r="30" fill="#EA580C" stroke="#9A3412" stroke-width="2"/>
      <!-- Cheek Flanges -->
      <path d="M22 50 Q26 68 36 70 Q34 50 30 38 Z" fill="#C2410C"/>
      <path d="M78 50 Q74 68 64 70 Q66 50 70 38 Z" fill="#C2410C"/>
      <!-- Face Mask -->
      <ellipse cx="50" cy="52" rx="16" ry="18" fill="#78350F"/>
      <!-- Kind Eyes -->
      <circle cx="43" cy="46" r="3" fill="#000000"/>
      <circle cx="44" cy="45" r="1.2" fill="#FFFFFF"/>
      <circle cx="57" cy="46" r="3" fill="#000000"/>
      <circle cx="58" cy="45" r="1.2" fill="#FFFFFF"/>
      <!-- Broad Nose & Gentle Smile -->
      <ellipse cx="50" cy="55" rx="4.5" ry="2.5" fill="#451A03"/>
      <path d="M43 64 Q50 68 57 64" stroke="#FDE047" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  `,

  // 12. CANDI AGUNG BOROBUDUR (Jawa Tengah)
  borobudur: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#F0F9FF" stroke="#0284C7" stroke-width="3"/>
      <!-- Stone Terraces -->
      <rect x="16" y="76" width="68" height="8" rx="2" fill="#64748B" stroke="#334155" stroke-width="1.2"/>
      <rect x="22" y="68" width="56" height="8" rx="2" fill="#94A3B8" stroke="#334155" stroke-width="1.2"/>
      <rect x="28" y="60" width="44" height="8" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      <!-- Central Grand Stupa -->
      <path d="M34 60 Q32 38 50 34 Q68 38 66 60 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
      <!-- Stupa Diamond Holes -->
      <polygon points="50,42 54,47 50,52 46,47" fill="#1E293B"/>
      <!-- Crown Yashti Spire -->
      <rect x="48" y="20" width="4" height="14" fill="#FACC15" stroke="#B45309" stroke-width="1"/>
      <circle cx="50" cy="18" r="3.5" fill="#FDE047" stroke="#B45309" stroke-width="1"/>
    </svg>
  `,

  // 13. RUMAH HONAI (Papua)
  honai: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFF1F2" stroke="#E11D48" stroke-width="3"/>
      <!-- Wooden Cylinder Base -->
      <rect x="28" y="58" width="44" height="24" rx="2" fill="#78350F" stroke="#451A03" stroke-width="2"/>
      <!-- Low Doorway -->
      <rect x="44" y="66" width="12" height="16" rx="2" fill="#1C1917"/>
      <!-- Conical Thatched Mushroom Dome (Atap Ilalang Emas) -->
      <path d="M16 60 Q12 24 50 18 Q88 24 84 60 Z" fill="#EAB308" stroke="#854D0E" stroke-width="2"/>
      <!-- Thatch Texture Lines -->
      <path d="M26 52 Q50 32 74 52" stroke="#FEF08A" stroke-width="2" stroke-dasharray="2,3" fill="none"/>
    </svg>
  `,

  // 14. BUNGA RAFFLESIA ARNOLDII (Bengkulu)
  rafflesia: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FFF1F2" stroke="#BE123C" stroke-width="3"/>
      <!-- 5 Massive Crimson Petals -->
      <circle cx="50" cy="26" r="17" fill="#E11D48" stroke="#9F1239" stroke-width="1.5"/>
      <circle cx="73" cy="42" r="17" fill="#E11D48" stroke="#9F1239" stroke-width="1.5"/>
      <circle cx="64" cy="70" r="17" fill="#E11D48" stroke="#9F1239" stroke-width="1.5"/>
      <circle cx="36" cy="70" r="17" fill="#E11D48" stroke="#9F1239" stroke-width="1.5"/>
      <circle cx="27" cy="42" r="17" fill="#E11D48" stroke="#9F1239" stroke-width="1.5"/>
      <!-- Raised White Polka Dot Warts -->
      <circle cx="50" cy="24" r="3.5" fill="#FFFFFF"/>
      <circle cx="72" cy="41" r="3.5" fill="#FFFFFF"/>
      <circle cx="63" cy="69" r="3.5" fill="#FFFFFF"/>
      <circle cx="37" cy="69" r="3.5" fill="#FFFFFF"/>
      <circle cx="28" cy="41" r="3.5" fill="#FFFFFF"/>
      <!-- Deep Center Bowl -->
      <circle cx="50" cy="50" r="15" fill="#881337" stroke="#FDE047" stroke-width="2"/>
      <circle cx="50" cy="50" r="6" fill="#1C1917"/>
    </svg>
  `,

  // 15. GAJAH SUMATERA (Lampung)
  gajah: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/>
      <!-- Elephant Head & Flapping Ear -->
      <ellipse cx="50" cy="46" rx="23" ry="21" fill="#64748B" stroke="#334155" stroke-width="1.8"/>
      <path d="M24 34 Q16 46 26 66 Q38 70 40 54 Z" fill="#475569" stroke="#334155" stroke-width="1.5"/>
      <!-- Long Trunk -->
      <path d="M52 52 Q56 74 72 78 Q78 78 76 72 Q68 68 60 52" fill="#64748B" stroke="#334155" stroke-width="1.8"/>
      <!-- Curved Ivory Tusk -->
      <path d="M54 58 Q66 70 80 66 Q70 60 58 54 Z" fill="#FFFBEB" stroke="#CA8A04" stroke-width="1.2"/>
      <!-- Friendly Eye -->
      <circle cx="45" cy="42" r="3" fill="#FDE047"/>
      <circle cx="45.5" cy="42" r="1.5" fill="#000000"/>
    </svg>
  `,

  // 16. KUJANG PAJAJARAN (Jawa Barat)
  kujang: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#F7FEE7" stroke="#65A30D" stroke-width="3"/>
      <!-- Curved Sickle Blade -->
      <path d="M48 14 Q34 26 32 46 Q30 66 54 72 L52 76 L40 76 Q22 66 24 42 Q26 22 48 14 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2"/>
      <!-- 3 Sacred Eye Holes -->
      <circle cx="38" cy="38" r="3" fill="#65A30D" stroke="#365314" stroke-width="1"/>
      <circle cx="40" cy="48" r="3" fill="#65A30D" stroke="#365314" stroke-width="1"/>
      <circle cx="44" cy="58" r="3" fill="#65A30D" stroke="#365314" stroke-width="1"/>
      <!-- Wooden Handle (Ciung) -->
      <path d="M52 76 Q58 86 56 92 Q48 96 46 88 L48 76 Z" fill="#78350F" stroke="#FACC15" stroke-width="1.5"/>
    </svg>
  `,

  // 17. TONGKONAN TORAJA (Sulawesi Selatan)
  tongkonan: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#F0FDFA" stroke="#0D9488" stroke-width="3"/>
      <!-- Stilt Base -->
      <rect x="34" y="58" width="32" height="24" fill="#9A3412" stroke="#7C2D12" stroke-width="1.5"/>
      <line x1="36" y1="82" x2="36" y2="60" stroke="#F59E0B" stroke-width="2"/>
      <line x1="50" y1="82" x2="50" y2="60" stroke="#F59E0B" stroke-width="2"/>
      <line x1="64" y1="82" x2="64" y2="60" stroke="#F59E0B" stroke-width="2"/>
      <!-- Soaring Boat Saddle Roof -->
      <path d="M10 26 Q26 56 50 54 Q74 56 90 26 Q70 44 50 42 Q30 44 10 26 Z" fill="#D97706" stroke="#78350F" stroke-width="2"/>
      <!-- Horns Column -->
      <line x1="50" y1="42" x2="50" y2="58" stroke="#FFFFFF" stroke-width="2.5"/>
    </svg>
  `,

  // 18. JALAK BALI (Bali)
  jalak_bali: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <!-- Luminous Badge Base -->
      <circle cx="50" cy="50" r="46" fill="#FDF2F8" stroke="#DB2777" stroke-width="3"/>
      <!-- Snow White Bird Body -->
      <ellipse cx="46" cy="54" rx="21" ry="17" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <circle cx="62" cy="42" r="12" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <!-- Vivid Sky-Blue Eye Mask (Kulit Biru) -->
      <path d="M58 38 Q68 36 72 44 Q66 50 58 48 Z" fill="#0284C7" stroke="#0369A1" stroke-width="1"/>
      <circle cx="65" cy="43" r="2.5" fill="#000000"/>
      <!-- Bright Yellow Beak -->
      <polygon points="72,42 84,45 72,48" fill="#FACC15" stroke="#B45309" stroke-width="1"/>
      <!-- Black Tail -->
      <polygon points="26,52 14,66 24,68" fill="#0F172A"/>
      <!-- Elegant White Crest (Jambul) -->
      <path d="M56 32 Q58 16 68 14 Q62 24 62 32" stroke="#CBD5E1" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>
  `,

  // 19. KAIN WASTRA & TENUN NUSANTARA
  wastra: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <circle cx="50" cy="50" r="46" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>
      <!-- Folded Sacred Fabric -->
      <path d="M25 35 L75 35 L80 70 L20 70 Z" fill="#B45309" stroke="#78350F" stroke-width="2"/>
      <path d="M30 40 L70 40 L74 65 L26 65 Z" fill="#F59E0B"/>
      <!-- Golden Embroidery Patterns -->
      <polygon points="50,44 56,52 50,60 44,52" fill="#FEF08A"/>
      <polygon points="36,46 40,52 36,58 32,52" fill="#FEF08A"/>
      <polygon points="64,46 68,52 64,58 60,52" fill="#FEF08A"/>
      <!-- Golden Fringe / Rumbai -->
      <line x1="22" y1="70" x2="22" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="30" y1="70" x2="30" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="38" y1="70" x2="38" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="46" y1="70" x2="46" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="54" y1="70" x2="54" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="62" y1="70" x2="62" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="70" y1="70" x2="70" y2="76" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="78" y1="70" x2="78" y2="76" stroke="#FDE047" stroke-width="2.5"/>
    </svg>
  `,

  // 20. TIFA & GENDANG NUSANTARA
  tifa: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <circle cx="50" cy="50" r="46" fill="#F0FDF4" stroke="#16A34A" stroke-width="3"/>
      <!-- Hourglass Shaped Tifa Body -->
      <path d="M36 24 L64 24 Q56 50 62 76 L38 76 Q44 50 36 24 Z" fill="#92400E" stroke="#451A03" stroke-width="2"/>
      <!-- Skin Head -->
      <ellipse cx="50" cy="24" rx="14" ry="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
      <!-- Rattan Bindings & Carvings -->
      <line x1="39" y1="34" x2="61" y2="34" stroke="#FDE047" stroke-width="2"/>
      <line x1="42" y1="50" x2="58" y2="50" stroke="#FDE047" stroke-width="2"/>
      <line x1="40" y1="66" x2="60" y2="66" stroke="#FDE047" stroke-width="2"/>
      <polygon points="50,44 54,50 50,56 46,50" fill="#DC2626"/>
    </svg>
  `,

  // 21. MONAS & TUGU AGUNG
  monas: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <circle cx="50" cy="50" r="46" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/>
      <!-- Base Cawan -->
      <polygon points="26,76 74,76 68,66 32,66" fill="#E2E8F0" stroke="#475569" stroke-width="1.5"/>
      <!-- Obelisk Tower -->
      <polygon points="46,66 54,66 52,26 48,26" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
      <!-- Golden Flame of Independence -->
      <path d="M50 14 Q56 20 50 26 Q44 20 50 14 Z" fill="#F59E0B" stroke="#B45309" stroke-width="1"/>
      <circle cx="50" cy="20" r="2.5" fill="#FEF08A"/>
    </svg>
  `,

  // 22. KULINER TRADISIONAL NUSANTARA
  kuliner: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <circle cx="50" cy="50" r="46" fill="#FFF7ED" stroke="#EA580C" stroke-width="3"/>
      <!-- Steaming Clay Bowl -->
      <path d="M22 52 Q50 50 78 52 Q74 80 50 82 Q26 80 22 52 Z" fill="#C2410C" stroke="#7C2D12" stroke-width="2"/>
      <!-- Soup Surface & Meat Pieces -->
      <ellipse cx="50" cy="52" rx="27" ry="9" fill="#F97316"/>
      <circle cx="42" cy="52" r="4" fill="#78350F"/>
      <circle cx="56" cy="54" r="5" fill="#9A3412"/>
      <circle cx="50" cy="49" r="3.5" fill="#78350F"/>
      <!-- Green Herb Garnish (Daun Bawang / Seledri) -->
      <circle cx="37" cy="51" r="2" fill="#22C55E"/>
      <circle cx="62" cy="53" r="2.2" fill="#22C55E"/>
      <circle cx="48" cy="55" r="1.8" fill="#22C55E"/>
      <!-- Aromatic Steam Swirls -->
      <path d="M38 42 Q40 32 44 24" stroke="#FB923C" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M50 40 Q52 30 48 20" stroke="#FDBA74" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M62 42 Q60 32 64 24" stroke="#FB923C" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>
  `,

  // 23. SENI TARI & PERTUNJUKAN
  tari: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <circle cx="50" cy="50" r="46" fill="#FDF4FF" stroke="#C026D3" stroke-width="3"/>
      <!-- Traditional Crown / Suntiang / Gelang Mas -->
      <path d="M42 22 L50 14 L58 22 L62 18 L58 28 L42 28 L38 18 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.2"/>
      <!-- Dancer Head & Face Profile -->
      <ellipse cx="50" cy="33" rx="7" ry="8" fill="#FDE047" stroke="#713F12" stroke-width="1"/>
      <ellipse cx="50" cy="46" rx="9" ry="12" fill="#E11D48"/>
      <!-- Silk Dance Fan (Kipas Sutra) -->
      <path d="M60 40 Q78 28 86 42 Q78 54 62 48 Z" fill="#F43F5E" stroke="#9F1239" stroke-width="1.5"/>
      <line x1="60" y1="45" x2="80" y2="34" stroke="#FDE047" stroke-width="1"/>
      <line x1="60" y1="45" x2="84" y2="42" stroke="#FDE047" stroke-width="1"/>
      <line x1="60" y1="45" x2="76" y2="50" stroke="#FDE047" stroke-width="1"/>
      <!-- Flowing Selendang Scarf -->
      <path d="M40 44 Q24 50 16 66 Q28 62 38 56" fill="#A855F7" stroke="#7E22CE" stroke-width="1.5"/>
      <!-- Golden Belt -->
      <rect x="42" y="55" width="16" height="4" rx="1" fill="#FBBF24"/>
      <!-- Sarong Skirt with Gold Embroidery -->
      <polygon points="41,59 59,59 66,82 34,82" fill="#4338CA" stroke="#312E81" stroke-width="1.5"/>
      <line x1="37" y1="72" x2="63" y2="72" stroke="#FDE047" stroke-width="1.5" stroke-dasharray="2,2"/>
    </svg>
  `,

  // 24. PERAHU PINISI BULUKUMBA
  pinisi: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <circle cx="50" cy="50" r="46" fill="#EFF6FF" stroke="#0284C7" stroke-width="3"/>
      <!-- Ocean Wave Ripple -->
      <path d="M12 76 Q30 72 50 76 Q70 80 88 76 Q92 84 84 86 Q50 90 14 86 Z" fill="#0284C7"/>
      <!-- Wooden Schooner Hull -->
      <path d="M16 64 Q32 76 68 76 Q84 72 88 56 L12 60 Z" fill="#92400E" stroke="#451A03" stroke-width="1.8"/>
      <!-- Twin Masts -->
      <line x1="42" y1="20" x2="42" y2="64" stroke="#78350F" stroke-width="2.5"/>
      <line x1="64" y1="26" x2="64" y2="64" stroke="#78350F" stroke-width="2.5"/>
      <!-- Bowsprit Bow Timber -->
      <line x1="72" y1="62" x2="94" y2="48" stroke="#78350F" stroke-width="2"/>
      <!-- White Billowing Sails (Layor) -->
      <polygon points="26,58 41,26 41,58" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
      <polygon points="45,54 63,30 63,54" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
      <polygon points="67,52 86,38 78,56" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
    </svg>
  `
};

export const getCulturalSvgHtml = (key: string): string => {
  if (CULTURAL_SVG_MAP[key]) return CULTURAL_SVG_MAP[key];
  if (!key) return CULTURAL_SVG_MAP.komodo;

  const lKey = key.toLowerCase();
  if (
    lKey.includes('kuliner') || lKey.includes('coto') || lKey.includes('mie') ||
    lKey.includes('rawon') || lKey.includes('rendang') || lKey.includes('soto') ||
    lKey.includes('makan') || lKey.includes('beulangong') || lKey.includes('ayam') ||
    lKey.includes('ikan') || lKey.includes('papeda') || lKey.includes('tinutuan')
  ) {
    return CULTURAL_SVG_MAP.kuliner;
  }
  if (
    lKey.includes('rumah') || lKey.includes('arsitektur') || lKey.includes('tongkonan') ||
    lKey.includes('gadang') || lKey.includes('honai') || lKey.includes('joglo') ||
    lKey.includes('baileo') || lKey.includes('kebaya') || lKey.includes('krong')
  ) {
    return CULTURAL_SVG_MAP.gadang;
  }
  if (
    lKey.includes('senjata') || lKey.includes('keris') || lKey.includes('rencong') ||
    lKey.includes('badik') || lKey.includes('mandau') || lKey.includes('parang') ||
    lKey.includes('kujang') || lKey.includes('belati') || lKey.includes('pusaka')
  ) {
    return CULTURAL_SVG_MAP.keris;
  }
  if (
    lKey.includes('tari') || lKey.includes('saman') || lKey.includes('kecak') ||
    lKey.includes('reog') || lKey.includes('jaipong') || lKey.includes('seni') ||
    lKey.includes('pertunjukan') || lKey.includes('topeng')
  ) {
    return CULTURAL_SVG_MAP.tari;
  }
  if (
    lKey.includes('musik') || lKey.includes('angklung') || lKey.includes('sasando') ||
    lKey.includes('tifa') || lKey.includes('gamelan') || lKey.includes('kolintang') ||
    lKey.includes('serune') || lKey.includes('rapai') || lKey.includes('gong')
  ) {
    return CULTURAL_SVG_MAP.tifa || CULTURAL_SVG_MAP.angklung;
  }
  if (
    lKey.includes('kapal') || lKey.includes('pinisi') || lKey.includes('perahu') ||
    lKey.includes('bahari') || lKey.includes('layar')
  ) {
    return CULTURAL_SVG_MAP.pinisi;
  }
  if (
    lKey.includes('tenun') || lKey.includes('batik') || lKey.includes('songket') ||
    lKey.includes('ulos') || lKey.includes('wastra') || lKey.includes('baju') ||
    lKey.includes('bodo') || lKey.includes('kain')
  ) {
    return CULTURAL_SVG_MAP.komodo; // Or fallback
  }

  return CULTURAL_SVG_MAP.komodo;
};
