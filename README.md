# Atlas Pusaka Raya — 38-Province Cultural Heritage Explorer & Context Engine

Full-stack geospatial explorer and contextual search platform built to index and visualize Indonesian intangible cultural heritage across all **38 provinces**, combining a **Python FastAPI** backend with a **React + TypeScript + Vite** frontend.

## Core Capabilities

- **38-Province Geospatial Explorer:** Interactive map and faceted explorer indexing regional cultural heritage across the 5 UNESCO domains and 10 national cultural advancement categories.
- **Multi-Dimensional Filtering:** Filter heritage records by province, domain, conservation risk level, and official designation status.
- **Contextual Narrative Engine:** Structured API layer (`backend/app/routers/`) for generating educational summaries and thematic connections from curated heritage datasets.
- **Community Preservation Workflow:** Structured submission and moderation pipeline for regional contributors to propose undocumented local traditions.
- **Admin Console:** Dedicated moderation frontend (`admin-frontend/`) for reviewing submissions and maintaining taxonomy integrity.

## Repository Layout

```text
.
├── backend/          # Python FastAPI REST API, Pydantic v2 schemas & heritage taxonomy datasets
├── frontend/         # React + Vite + TypeScript interactive map & heritage explorer
├── admin-frontend/   # Moderation & taxonomy management web interface
├── data/             # Structured province & cultural heritage JSON datasets
├── scripts/          # Data validation and synchronization scripts
└── docs/             # Architecture notes & schema documentation
```

## Quickstart

### 1. Backend API (FastAPI)

```bash
cd backend
pip install -r requirements.txt
python run_backend.py
```

- API base URL: `http://localhost:8077`
- Interactive OpenAPI docs: `http://localhost:8077/docs`

### 2. Web Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

- Web UI: `http://localhost:5177`
