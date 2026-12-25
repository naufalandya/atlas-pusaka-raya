export type CulturalCategory =
  | 'semua'
  | 'senjata'
  | 'kuliner'
  | 'pakaian'
  | 'seni_pertunjukan'
  | 'arsitektur'
  | 'permainan'
  | 'gaya_hidup';

export interface AksaraDetail {
  script_name: string;
  original_script: string;
  transliteration: string;
  meaning: string;
}

export interface FolkloreDetail {
  title: string;
  myth_origin: string;
  moral_lesson: string;
}

export interface WorkshopExperience {
  title: string;
  host_sanggar: string;
  duration: string;
  price_idr: number;
  location: string;
  rating: number;
  reviews_count: number;
  highlight: string;
}

export interface CulturalItem {
  id: string;
  name: string;
  category: 'senjata' | 'kuliner' | 'pakaian' | 'seni_pertunjukan' | 'arsitektur' | 'permainan' | 'gaya_hidup';
  province: string;
  island_group: string;
  domain: string;
  category_opk: string;
  decree_year: number;
  decree_number?: string;
  is_unesco: boolean;
  unesco_year?: number | null;
  is_endangered: boolean;
  tagline: string;
  description: string;
  philosophical_meaning: string;
  latitude: number;
  longitude: number;
  media_thumbnail: string;
  tags: string[];

  // Multimodal Experience
  video_url?: string;
  video_title?: string;
  audio_ambience?: string;
  audio_type?: string;
  has_3d_model?: boolean;
  model_3d_url?: string;
  artifact_3d_type?:
    | 'keris_pusaka'
    | 'rencong_aceh'
    | 'stupa_candi'
    | 'rumah_gadang'
    | 'honai_papua'
    | 'topeng_barong'
    | 'reog_barong'
    | 'angklung_bambu'
    | 'sasando_rote'
    | 'perahu_phinisi'
    | 'gasing_tradisional'
    | 'kendil_jamu'
    | string;
  gallery_photos: string[];
  aksara?: AksaraDetail;
  folklore?: FolkloreDetail;

  // Lifestyle & Economy
  traditional_attire_info?: string;
  culinary_taste_profile?: string;
  culinary_pairing?: string;
  workshop_experience?: WorkshopExperience;
}

export interface PassportStamp {
  id: string;
  item_id: string;
  item_name: string;
  province: string;
  category: CulturalCategory;
  stamp_color: string;
  unlocked_at: string;
  icon: string;
}

export interface DapobudStats {
  total_records: number;
  total_provinces: number;
  total_unesco: number;
  total_endangered: number;
  domain_breakdown: Record<string, number>;
  island_breakdown: Record<string, number>;
}

export interface CrowdsourceItem {
  id: string;
  title: string;
  province: string;
  city_district: string;
  category: CulturalCategory;
  domain: string;
  description: string;
  submitter_name: string;
  submitter_organization?: string;
  upvotes: number;
  status: 'pending_curation' | 'verified_community' | 'recommended_dapobud';
  created_at: string;
}
