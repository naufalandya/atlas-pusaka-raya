from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class AksaraDetail(BaseModel):
    script_name: str
    original_script: str
    transliteration: str
    meaning: str

class FolkloreDetail(BaseModel):
    title: str
    myth_origin: str
    moral_lesson: str

class CulturalHeritageItem(BaseModel):
    id: str
    name: str
    province: str
    island_group: str
    domain: str  # UNESCO 5 Domains
    category_opk: str  # 10 OPK UU No. 5/2017
    decree_year: int
    decree_number: Optional[str] = None
    is_unesco: bool = False
    unesco_year: Optional[int] = None
    is_endangered: bool = False
    description: str
    philosophical_meaning: str
    latitude: float
    longitude: float
    communities_count: int = 1
    media_thumbnail: str
    tags: List[str] = []

    # Multimedia & AR Fields
    video_url: Optional[str] = None
    video_title: Optional[str] = None
    audio_ambience: Optional[str] = None
    audio_type: Optional[str] = None
    artifact_3d_type: Optional[str] = "keris_pusaka"
    gallery_photos: List[str] = []
    aksara: Optional[AksaraDetail] = None
    folklore: Optional[FolkloreDetail] = None
    traditional_attire: Optional[str] = None
    culinary_pairing: Optional[str] = None

class ProvinceSummary(BaseModel):
    name: str
    island_group: str
    total_wbtb: int
    unesco_count: int
    endangered_count: int
    latitude: float
    longitude: float

class DapobudStats(BaseModel):
    total_records: int
    total_provinces: int
    total_unesco: int
    total_endangered: int
    domain_breakdown: dict
    island_breakdown: dict

class SemanticSearchRequest(BaseModel):
    query: str
    domain: Optional[str] = None
    province: Optional[str] = None
    only_unesco: bool = False
    only_endangered: bool = False

class StoryGenerateRequest(BaseModel):
    item_id: str
    target_audience: str = "gen_z"
    format_type: str = "social_narrative"

class CrowdsourceSubmission(BaseModel):
    id: Optional[str] = None
    title: str
    province: str
    city_district: str
    domain: str
    description: str
    submitter_name: str
    submitter_organization: Optional[str] = None
    upvotes: int = 1
    status: str = "pending_curation"
    created_at: Optional[str] = None
