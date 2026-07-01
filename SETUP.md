# ⚡ PrecisionAI — Quick Setup Guide
## Get running in 10 minutes

---

## STEP 1 — Backend Setup (5 min)

Open PowerShell and run:

```powershell
# Navigate to backend
cd C:\Users\patel\.gemini\antigravity\scratch\precisionai\backend

# Create virtual environment
python -m venv venv
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env
# Then open .env and add your OpenAI API key

# Seed demo data and start server
uvicorn main:app --reload --port 8000
```

Visit http://localhost:8000/docs to see all API endpoints.

Seed demo patients:
```
POST http://localhost:8000/seed-demo
```
(Use browser or Postman)

---

## STEP 2 — Frontend Setup (5 min)

Open a NEW PowerShell window:

```powershell
# Navigate to frontend
cd C:\Users\patel\.gemini\antigravity\scratch\precisionai\frontend

# Install packages
npm install

# Create env file
copy .env.local.example .env.local
# Add your OpenAI API key to .env.local

# Start dev server
npm run dev
```

Visit http://localhost:3000

---

## STEP 3 — Demo the Platform

1. Open http://localhost:3000 — Dashboard loads
2. Click "Patients" → See patient registry
3. Click "AI Analysis" → Select demo patient → Run analysis
4. Watch the AI generate recommendations
5. Explore tabs: Recommendations, Drug Interactions, Explainability, Evidence
6. Click "Download Report" → PDF generates

---

## ⚠️ No OpenAI Key? Run Without It

The frontend works fully with mock data — no API key needed for demo.
The demo patient (Rajesh Kumar) has pre-loaded analysis results.
Backend is optional for the prototype demo.

---

## 🎥 Recording the Demo

1. Open OBS Studio or Loom
2. Set to capture entire screen at 1920×1080
3. Open Chrome with PrecisionAI at localhost:3000
4. Follow VIDEO_SCRIPT.md
5. Export as MP4

---

## 📦 Files Included

```
precisionai/
├── README.md                    ← Complete documentation
├── VIDEO_SCRIPT.md              ← Presentation script
├── SETUP.md                     ← This file
├── backend/
│   ├── main.py                  ← FastAPI app (all endpoints)
│   ├── database.py              ← SQLite + SQLAlchemy
│   ├── models.py                ← Pydantic models
│   ├── ai_service.py            ← OpenAI GPT-4o integration
│   └── requirements.txt
└── frontend/
    ├── src/app/
    │   ├── page.tsx             ← Dashboard (Chart.js charts)
    │   ├── analysis/page.tsx    ← AI Analysis (main feature)
    │   ├── patients/page.tsx    ← Patient registry
    │   └── genomics/page.tsx    ← Genomic variants
    └── src/components/
        ├── Sidebar.tsx          ← Navigation
        ├── Header.tsx           ← Top bar
        └── RiskGauge.tsx        ← Animated doughnut chart
```
