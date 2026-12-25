import json
import os
from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query
from app.models.schemas import CulturalHeritageItem, DapobudStats, ProvinceSummary

router = APIRouter(prefix="/dapobud", tags=["DAPOBUD Data Explorer"])

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
SEED_FILE = os.path.join(DATA_DIR, "seed_dapobud.json")
OPK_FILE = os.path.join(DATA_DIR, "opk_taxonomy.json")

def load_items() -> List[dict]:
    with open(SEED_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def load_opk() -> List[dict]:
    with open(OPK_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

@router.get("/items", response_model=List[CulturalHeritageItem])
def get_heritage_items(
    q: Optional[str] = Query(None, description="Pencarian nama budaya, filosofi, atau tag"),
    province: Optional[str] = Query(None, description="Filter berdasarkan provinsi asal"),
    domain: Optional[str] = Query(None, description="Filter berdasarkan 5 Domain UNESCO"),
    island: Optional[str] = Query(None, description="Filter berdasarkan gugus kepulauan"),
    unesco_only: bool = Query(False, description="Hanya tampilkan warisan yang diakui UNESCO"),
    endangered_only: bool = Query(False, description="Hanya tampilkan yang berstatus terancam punah")
):
    items = load_items()
    filtered = items

    if q:
        query_str = q.lower()
        filtered = [
            i for i in filtered
            if query_str in i["name"].lower()
            or query_str in i["description"].lower()
            or query_str in i["philosophical_meaning"].lower()
            or any(query_str in t.lower() for t in i.get("tags", []))
        ]

    if province:
        filtered = [i for i in filtered if i["province"].lower() == province.lower()]

    if domain:
        filtered = [i for i in filtered if i["domain"].lower() == domain.lower()]

    if island:
        filtered = [i for i in filtered if i["island_group"].lower() == island.lower()]

    if unesco_only:
        filtered = [i for i in filtered if i.get("is_unesco") is True]

    if endangered_only:
        filtered = [i for i in filtered if i.get("is_endangered") is True]

    return filtered

@router.get("/items/{item_id}", response_model=CulturalHeritageItem)
def get_heritage_detail(item_id: str):
    items = load_items()
    for item in items:
        if item["id"].lower() == item_id.lower():
            return item
    raise HTTPException(status_code=404, detail="Warisan budaya tidak ditemukan di DAPOBUD")

@router.get("/stats", response_model=DapobudStats)
def get_dapobud_stats():
    items = load_items()
    provinces = set(i["province"] for i in items)
    unesco_count = sum(1 for i in items if i.get("is_unesco"))
    endangered_count = sum(1 for i in items if i.get("is_endangered"))

    domain_counts = {}
    island_counts = {}

    for i in items:
        dom = i["domain"]
        domain_counts[dom] = domain_counts.get(dom, 0) + 1
        isl = i["island_group"]
        island_counts[isl] = island_counts.get(isl, 0) + 1

    return DapobudStats(
        total_records=len(items),
        total_provinces=len(provinces),
        total_unesco=unesco_count,
        total_endangered=endangered_count,
        domain_breakdown=domain_counts,
        island_breakdown=island_counts
    )

@router.get("/provinces", response_model=List[ProvinceSummary])
def get_provinces_summary():
    items = load_items()
    prov_map = {}

    for i in items:
        p_name = i["province"]
        if p_name not in prov_map:
            prov_map[p_name] = {
                "name": p_name,
                "island_group": i["island_group"],
                "total_wbtb": 0,
                "unesco_count": 0,
                "endangered_count": 0,
                "latitude": i["latitude"],
                "longitude": i["longitude"]
            }
        prov_map[p_name]["total_wbtb"] += 1
        if i.get("is_unesco"):
            prov_map[p_name]["unesco_count"] += 1
        if i.get("is_endangered"):
            prov_map[p_name]["endangered_count"] += 1

    return list(prov_map.values())

@router.get("/opk")
def get_opk_taxonomy():
    return load_opk()
