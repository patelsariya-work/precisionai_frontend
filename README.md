<div align="center">

# PrecisionAI

### Personalized Treatment Intelligence Platform

**AI-Powered Clinical Decision Support · Pharmacogenomics · Biomarker Analysis · GPT-4o**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python)](https://python.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?logo=openai)](https://openai.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

_Built for the **Agilisium Forward Deployment Expert** Assessment — Vibe Coding Prototype Round_

</div>

---

## Overview

**PrecisionAI** is an AI-powered clinical decision support platform that integrates **pharmacogenomic data**, **patient biomarker panels**, and **OpenAI GPT-4o** to generate personalized, evidence-graded treatment recommendations with full explainability.

The platform demonstrates how modern AI can augment clinical decision-making by cross-referencing patient-specific genomic variants (e.g., CYP2C19 *2/*2, BRCA1 c.5266dupC) against established pharmacogenomic guidelines (CPIC Level A), real peer-reviewed clinical trial data (PLATO, OlympiAD, SOLAR-1, EMPA-REG), and live biomarker trends — delivering structured, confidence-scored recommendations at the point of care.

> [!IMPORTANT]
> This is a **demonstration prototype** built for assessment purposes. It is **not** intended for real clinical use. All patient data is synthetic and based on real-world clinical archetypes.

> [!TIP]
> **Frontend runs fully standalone** with high-fidelity mock data — no backend or API key required for the demo experience.

---

## Live Endpoints

| Service | URL | Description |
|---|---|---|
| **Frontend** | http://localhost:3000 | Next.js clinical UI |
| **Backend API** | http://localhost:8000 | FastAPI REST server |
| **API Docs** | http://localhost:8000/docs | Swagger UI (auto-generated) |
| **ReDoc** | http://localhost:8000/redoc | Alternative API documentation |

---

## System Architecture

```mermaid
flowchart TB
    subgraph CLIENT[" Frontend — Next.js 14"]
        UI["TailwindCSS UI Layer"]
        CHARTS["Chart.js Visualizations"]
        TABS["5-Tab Results Panel"]
        PDF["jsPDF Report Generator"]
    end

    subgraph API[" Backend — FastAPI + Python 3.13"]
        ROUTER["API Router"]
        PARSER["Genomic Variant Parser"]
        BIOMARKER["Biomarker Analyzer"]
        VALIDATOR["Pydantic v2 Validator"]
        DB["SQLite Database"]
    end

    subgraph AI[" AI Engine — OpenAI GPT-4o"]
        PROMPT["Structured JSON Clinical Prompts"]
        CPIC_REF["CPIC Guideline Cross-Reference"]
        EVIDENCE["Clinical Trial Evidence Mapper"]
        SCORER["Multi-Dimensional Risk Calculator"]
    end

    subgraph DATASOURCES[" Public Data Sources (No API Key)"]
        OPENFDA["OpenFDA Drug Labels API"]
        CPIC["CPIC Guidelines"]
        CLINVAR["ClinVar / NCBI"]
        PHARMGKB["PharmGKB"]
    end

    PATIENT((" Patient Input")):::input

    PATIENT -->|"Demographics, Genomics, Biomarkers"| UI
    UI --> ROUTER
    ROUTER --> PARSER
    ROUTER --> BIOMARKER
    PARSER --> VALIDATOR
    BIOMARKER --> VALIDATOR
    VALIDATOR --> DB
    VALIDATOR -->|"Structured Patient Context"| PROMPT
    PROMPT --> CPIC_REF
    CPIC_REF --> EVIDENCE
    EVIDENCE --> SCORER
    DATASOURCES -.->|"Reference Data"| AI
    SCORER -->|"Risk Scores + Recommendations"| ROUTER
    ROUTER -->|"JSON Response"| TABS
    TABS --> CHARTS
    TABS --> PDF

    classDef input fill:#f9a825,stroke:#f57f17,color:#000,stroke-width:2px
```

### Data Flow Summary

```
Patient Input → REST API → Genomic Variant Parser + Biomarker Analyzer
    → Pydantic v2 Validation → SQLite Storage
    → GPT-4o (Structured Clinical Prompt with CPIC/ClinVar context)
    → Risk Scores + Prioritised Recommendations + Evidence Citations
    → 5-Tab Results UI → PDF Download
```

---

## Key Features

| # | Feature | Description |
|---|---|---|
| 1 | **Patient Profile Management** | Full patient registry with demographics, conditions, medications, and genomic variants |
| 2 | **Biomarker Analysis** | CBC, Metabolic panel, Lipid panel, Oncology markers (CA 15-3, TSH) with status classification |
| 3 | **Genomic Variant Analysis** | CYP2C19, SLCO1B1, APOE, BRCA1, PIK3CA, TP53 — ClinVar/CPIC cross-referenced |
| 4 | **AI Treatment Recommendations** | GPT-4o recommendations with dosage, rationale, confidence % (0–100), and Evidence Level A/B/C |
| 5 | **Drug Interaction Checker** | Multi-drug interaction detection with severity (Minor/Moderate/Major/Contraindicated) and mechanism |
| 6 | **Explainable AI Panel** | Weighted decision factor bars — fully auditable, transparent AI reasoning |
| 7 | **Clinical Evidence References** | Real RCTs: PLATO (2009), EMPA-REG (2015), OlympiAD (2017), SOLAR-1 (2019), KEYNOTE-522 (2020) |
| 8 | **Multi-Dimensional Risk Scoring** | Cardiovascular, Renal, Genomic, Drug Interaction — 4 independent risk dimensions per patient |
| 9 | **Per-Patient Alert Banners** | FDA Black Box Warning (OpenFDA) for Rajesh; ClinVar Pathogenic Alert (NCBI) for Priya |
| 10 | **PDF Report Generation** | One-click downloadable physician report with full analysis summary |

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 14 (App Router) | React SSR framework |
| **Styling** | TailwindCSS 3.4 + Custom CSS | Dark theme, glassmorphism UI |
| **Charts** | Chart.js + react-chartjs-2 | Risk distribution, trend analysis |
| **PDF** | jsPDF | Client-side physician report generation |
| **Backend** | FastAPI + Python 3.13 | Async REST API with auto-generated Swagger docs |
| **Database** | SQLite + SQLAlchemy | Lightweight relational storage |
| **Validation** | Pydantic v2 | Type-safe request/response models |
| **AI Engine** | OpenAI GPT-4o | Structured clinical reasoning |

---

## Quick Start

### Prerequisites

- **Node.js** >= 18.x and **npm** >= 9.x
- **Python** >= 3.10 (project uses 3.13)
- **Git**

---

### Option 1 — One-Click Windows Start (Recommended)

```cmd
cd D:\precisionai
start_all.bat
```
Opens two terminal windows — backend on :8000, frontend on :3000.  
Then open: **http://localhost:3000**

---

### Option 2 — Manual Start (Two Terminals)

**Terminal 1 — Backend (FastAPI)**

```powershell
cd D:\precisionai\backend

# First time only — install dependencies
.\venv\Scripts\activate
pip install -r requirements.txt

# Configure environment
copy .env.example .env
# Edit .env — add your OpenAI key (optional, mock mode works without it)

# Start the server
.\venv\Scripts\uvicorn.exe main:app --reload --port 8000
```

**Terminal 2 — Frontend (Next.js)**

```powershell
cd D:\precisionai\frontend

# First time only
npm install

# Start the dev server
npm run dev
```

**That's it.** Visit **http://localhost:3000** and **http://localhost:8000/docs**

---

### Option 3 — Frontend Only (Fastest Demo)

```powershell
cd D:\precisionai\frontend
npm run dev
```

The frontend runs fully standalone with embedded mock data — all AI analysis results, drug interactions, genomic data, and risk scores work without a backend or API key.

---

### Environment Configuration (`backend/.env`)

```env
# Required if using live AI (optional — mock mode works without it)
OPENAI_API_KEY=sk-your-openai-key-here

# Database (default: SQLite)
DATABASE_URL=sqlite:///./precisionai.db

# CORS — must match frontend URL
CORS_ORIGINS=http://localhost:3000
```

---

## Demo Patients

Two pre-loaded clinical scenarios demonstrating different precision medicine use cases:

| Patient | Age | Conditions | Key Genomic Variants | AI Outcome |
|---|---|---|---|---|
| **Rajesh Kumar** | 58M | Type 2 Diabetes · Hypertension · CAD | CYP2C19 *2/*2 (Poor Metabolizer) · SLCO1B1 c.521T>C · APOE ε4/ε3 | Switch clopidogrel → **Ticagrelor** (94% confidence, PLATO trial) |
| **Priya Sharma** | 42F | Breast Cancer Stage IIA · Hypothyroidism · BRCA1 | BRCA1 c.5266dupC (Pathogenic) · PIK3CA H1047R · TP53 R248W | Initiate **Olaparib** PARP inhibitor (96% confidence, OlympiAD trial) |

### Clinical Trial Anchors

| Trial | Year | Finding | Relevant Patient |
|---|---|---|---|
| **PLATO** | NEJM 2009 | Ticagrelor > Clopidogrel in CYP2C19 poor metabolizers | Rajesh |
| **EMPA-REG OUTCOME** | NEJM 2015 | Empagliflozin → CV death ↓38%, nephroprotection | Rajesh |
| **OlympiAD** | NEJM 2017 | Olaparib PFS 7.0 vs 4.2mo in BRCA1/2 breast cancer | Priya |
| **SOLAR-1** | NEJM 2019 | Alpelisib PFS 11.0 vs 5.7mo in PIK3CA breast cancer | Priya |
| **KEYNOTE-522** | NEJM 2020 | Pembrolizumab pCR 64.8% in TNBC | Priya |

---

## Data Sources

All external data sources are **publicly available** and require **no API keys** for the demo:

| Source | Type | Usage |
|---|---|---|
| [**OpenFDA**](https://open.fda.gov/) | Public REST API | Drug label warnings, FDA Black Box alerts |
| [**CPIC Guidelines**](https://cpicpgx.org/) | Clinical Guidelines | CYP2C19–Clopidogrel Level A recommendation |
| [**ClinVar (NCBI)**](https://www.ncbi.nlm.nih.gov/clinvar/) | Genomic Database | BRCA1 c.5266dupC pathogenicity (VCV000017661) |
| [**PharmGKB**](https://www.pharmgkb.org/) | Pharmacogenomics KB | Drug metabolism phenotypes and dosing guidelines |

---

## Project Structure

```
precisionai/
├── frontend/                          # Next.js 14 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx               # Dashboard — population KPIs, risk charts
│   │   │   ├── analysis/page.tsx      # AI Analysis — core demo screen ⭐
│   │   │   ├── patients/page.tsx      # Patient registry with risk scoring
│   │   │   ├── genomics/page.tsx      # Genomic variant registry
│   │   │   ├── drugs/page.tsx         # Drug checker (integrated into AI engine)
│   │   │   ├── analytics/page.tsx     # Population analytics (Phase 2 roadmap)
│   │   │   ├── reports/page.tsx       # Batch reporting (PDF from analysis page)
│   │   │   ├── compliance/page.tsx    # HIPAA / 21 CFR Part 11 (admin only)
│   │   │   ├── globals.css            # Global styles + glass-card theme
│   │   │   └── layout.tsx             # Root layout — Sidebar + Header
│   │   └── components/
│   │       ├── RiskGauge.tsx          # Circular SVG risk dial
│   │       ├── Sidebar.tsx            # Navigation sidebar
│   │       └── Header.tsx             # Top header bar
│   ├── tailwind.config.ts             # Custom colors: navy, electric, accent
│   └── package.json
│
├── backend/                           # FastAPI Application
│   ├── main.py                        # App entry + all API routes + CORS
│   ├── ai_service.py                  # OpenAI GPT-4o integration layer
│   ├── database.py                    # SQLAlchemy + SQLite setup
│   ├── models.py                      # Pydantic data models
│   ├── seed_data.py                   # Demo patient seeding script
│   ├── precisionai.db                 # SQLite database (auto-created)
│   ├── requirements.txt               # Python dependencies
│   ├── .env                           # Environment variables (git-ignored)
│   └── .env.example                   # Environment variable template
│
├── docs/
│   └── USER_FLOW.md                   # Non-technical stakeholder walkthrough
│
├── start_all.bat                      # One-click Windows startup script
├── start_all.ps1                      # PowerShell startup script
├── README.md                          # This file
└── LICENSE                            # MIT License
```

---

## Application Screens

| Screen | Route | Status | Description |
|---|---|---|---|
| Dashboard | `/` | ✅ Live | Population KPIs, risk charts, activity feed |
| Patients | `/patients` | ✅ Live | Full patient registry with risk scoring |
| AI Analysis | `/analysis` | ✅ Live | Core demo — genomic-driven recommendations |
| Genomics | `/genomics` | ✅ Live | Variant registry across all patients |
| Drug Checker | `/drugs` | ✅ Integrated | Merged into AI Analysis engine |
| Analytics | `/analytics` | 🚧 Phase 2 | Population cohort analytics roadmap |
| Reports | `/reports` | 🚧 Phase 2 | Batch PDF generation (individual PDF live) |
| Compliance | `/compliance` | 🔒 Admin | HIPAA + 21 CFR Part 11 audit logs |

---

## Built With AI — Vibe Coding Approach

This project was developed using a **vibe coding** methodology — an iterative, AI-augmented development workflow:

1. **Architecture & Planning** — System design and feature prioritisation through conversational AI collaboration
2. **Code Generation** — Core modules (API routes, UI components, data models) generated with AI and manually refined
3. **Clinical Accuracy** — Pharmacogenomic logic validated against CPIC Level A guidelines and published RCTs
4. **Iterative Refinement** — Each feature cycled through generation → clinical review → correction → enhancement
5. **Documentation** — Architecture diagrams, user flows, and technical docs co-authored with AI

> [!NOTE]
> While AI accelerated development velocity significantly, all clinical logic, data mappings, genomic variant classifications, and trial evidence were **manually reviewed** for accuracy against published pharmacogenomic guidelines (CPIC, ACMG, OncoKB).

---

## Author

**Sariya Patel**

- M.Sc. Microbiology
- Advanced Diploma in Bioinformatics
- Bridging wet-lab biology with computational genomics and clinical AI

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**PrecisionAI** · Built for the Agilisium Assessment

_Pharmacogenomics × Artificial Intelligence × Clinical Decision Support_

_CYP2C19 · BRCA1 · PIK3CA · OpenFDA · CPIC · ClinVar · PharmGKB_

</div>
