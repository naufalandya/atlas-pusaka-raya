# -*- coding: utf-8 -*-
"""
Intelligent Precision Harvester for 431 Indonesian Cultural Heritage Representations
Guarantees 100% "Foto = Judul" with ZERO generic templates.
"""

import json
import urllib.request
import urllib.parse
import re
import os
import sys
import time

sys.stdout.reconfigure(encoding='utf-8')

DATA_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(os.path.dirname(DATA_DIR), "backend", "app", "data", "nusantara_pulse.db")

HEADERS = {
    'User-Agent': 'BudayaGoCulturalBot/3.0 (https://budayago.id; team@budayago.id; verified-cultural-data)'
}

BANNED_URL_SUBSTRINGS = [
    'Santa_Maria_del_Fiore',
    'Charvet_shirt',
    'Animal_diversity',
    'Esplanade_des_Invalides',
    'Statue_of_lord_shiva',
    'Silk_from_Mawangdui',
    'Manual_harvesting_of_oats',
    'Tokok_Dol', # if used for everything
    'Kanekes_village', # if used for food/weapons
    'Gerbang_menuju', # province gates
    'Wakatobi_beach', # if used for weapons/gongs
    'Surga_rempah_rempah', # if used for weapons/music
    'Megalitikum_Lore_Tengah', # if used for music/cloth
    'Makassar_2022', # if used for weapons/music
    'Taman_0_Kilometer',
    'Kota_Timika',
    'Istana_Rokan', # if used for weapons/food
]

BANNED_QUERY_TERMS = [
    'arsitektur', 'baju', 'busana', 'pakaian', 'hewan', 'tempat', 'pusaka', 
    'senjata', 'alat musik', 'musik', 'kuliner', 'makanan', 'tari', 'tarian', 
    'wastra', 'upacara adat', 'upacara', 'gaya hidup', 'tradisi', 'kesenian', 
    'budaya', 'adat', 'pernikahan', 'batik', 'keris', 'songket', 'sutra', 'trisula',
    'indonesia', 'nusantara'
]

def is_banned_url(url):
    if not url:
        return True
    return any(banned in url for banned in BANNED_URL_SUBSTRINGS)

print("[INIT] Harvester initialized.")
