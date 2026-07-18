<div align="center">

# PrecisionAI

### Personalized Treatment Intelligence Platform

**AI-Powered Clinical Decision Support · Pharmacogenomics · Biomarker Analysis · GPT-4o**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?logo=openai)](https://openai.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

_Built for the **Agilisium Forward Deployment Expert** Assessment_

</div>

---

## Overview

**PrecisionAI** is an AI-powered clinical decision support platform that integrates **pharmacogenomic data**, **biomarker panels**, and **OpenAI GPT-4o** to generate personalized treatment recommendations with explainable confidence scores.

The platform demonstrates how modern AI can augment clinical decision-making by cross-referencing patient-specific genomic variants (e.g., CYP2C19, BRCA1) against established pharmacogenomic guidelines (CPIC), real clinical trial data (PLATO, EMPA-REG OUTCOME), and biomarker trends — delivering structured, evidence-graded recommendations in real time.

> [!IMPORTANT]
> This is a **demonstration prototype** built for assessment purposes. It is **not** intended for real clinical use. All patient data is synthetic.

---

## System Architecture

```mermaid
flowchart TB
    subgraph CLIENT[" Frontend — Next.js 14"]
        UI["TailwindCSS UI Layer"]
        CHARTS["Chart.js Visualizations"]
        TABS["Tabbed Results Panel"]
        PDF["PDF Report Generator"]
    end

    subgraph API[" Backend — FastAPI"]
        ROUTER["API Router"]
        PARSER["Genomic Variant Parser"]
        BIOMARKER["Biomarker Analyzer"]
        VALIDATOR["Pydantic Validator"]
        DB["SQLite Database"]
    end

    subgraph AI[" AI Engine — OpenAI GPT-4o"]
        PROMPT["Structured JSON Clinical Prompts"]
        CPIC_REF["CPIC Guideline Cross-Reference"]
        EVIDENCE["Clinical Trial Evidence Mapper"]
        SCORER["Risk Score Calculator"]
    end

    subgraph DATASOURCES[" External Data Sources"]
        OPENFDA["OpenFDA API"]
        CPIC["CPIC Guidelines"]
        CLINVAR["ClinVar Database"]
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
Patient Input → REST API → Genomic Parser + Biomarker Analyzer
    → Pydantic Validation → GPT-4o (Structured Clinical Prompt)
    → Risk Scores + Treatment Recommendations + Evidence Citations
    → Tabbed UI Display → PDF Report Download
```

---

## Key Features

| #   | Feature                          | Description                                                                                                  |
| --- | -------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | **Patient Profile Management**   | Create, view, and manage patient records with demographics, conditions, and medication history               |
| 2   | **Biomarker Analysis**           | Parse and interpret CBC, Metabolic, and Lipid panel results with trend visualization                         |
| 3   | **Genomic Variant Analysis**     | Analyze pharmacogenomic variants — CYP2C19, SLCO1B1, BRCA1, PIK3CA — for drug metabolism impact              |
| 4   | **AI Treatment Recommendations** | GPT-4o generates drug-specific recommendations with dosage adjustments and confidence scores (0–100%)        |
| 5   | **Drug Interaction Checker**     | Identifies multi-drug interactions with severity classification (Mild / Moderate / Severe / Contraindicated) |
| 6   | **Explainable AI Panel**         | Transparent display of weighted decision factors with progress bars showing contribution of each data point  |
| 7   | **Clinical Evidence References** | Linked to real clinical trials: PLATO (ticagrelor), EMPA-REG OUTCOME (empagliflozin), and more               |
| 8   | **Risk Score Prediction**        | Multi-dimensional scoring across cardiovascular, renal, genomic, and drug interaction risk axes              |
| 9   | **PDF Report Generation**        | Download a complete clinical summary as a formatted PDF report for review or records                         |

---

## Tech Stack

| Layer          | Technology                                                                                           | Purpose                              |
| -------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Frontend**   | ![Next.js](https://img.shields.io/badge/Next.js_14-000?logo=next.js&logoColor=white)                 | React framework with App Router, SSR |
| **Styling**    | ![TailwindCSS](https://img.shields.io/badge/TailwindCSS_3.4-06B6D4?logo=tailwindcss&logoColor=white) | Utility-first responsive design      |
| **Charts**     | ![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chart.js&logoColor=white)              | Biomarker trends, risk radar charts  |
| **Backend**    | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)                 | Async Python API with auto-docs      |
| **Database**   | ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)                    | Lightweight relational storage       |
| **Validation** | ![Pydantic](https://img.shields.io/badge/Pydantic_v2-E92063?logo=pydantic&logoColor=white)           | Data validation and serialization    |
| **AI Engine**  | ![OpenAI](https://img.shields.io/badge/GPT--4o-412991?logo=openai&logoColor=white)                   | Structured clinical reasoning        |
| **PDF**        | ![jsPDF](https://img.shields.io/badge/jsPDF-orange)                                                  | Client-side PDF report generation    |

---

## Quick Start

### Prerequisites

- **Node.js** ≥ 18.x and **npm** ≥ 9.x
- **Python** ≥ 3.10 (only if running the backend)
- **OpenAI API Key** (only if running the backend AI engine)

### 1. Frontend (Standalone — Recommended for Demo)

The frontend works **standalone with mock data** — no backend or API key required.

```bash
# Clone the repository
git clone https://github.com/your-username/precisionai.git
cd precisionai

# Install and run the frontend
cd frontend
npm install
npm run dev
```

Open your browser at **[http://localhost:3000](http://localhost:3000)**

### 2. Backend (Optional — For Live AI Analysis)

```bash
# From the project root
cd backend

# Create and activate a virtual environment
python -m venv venv

# Windows
.\venv\Scripts\activate

# macOS / Linux
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set your OpenAI API key
# Windows PowerShell:
$env:OPENAI_API_KEY="sk-your-key-here"
# Linux/macOS:
# export OPENAI_API_KEY="sk-your-key-here"

# Start the server
uvicorn main:app --reload --port 8000
```

API documentation available at **[http://localhost:8000/docs](http://localhost:8000/docs)** (Swagger UI)

> [!TIP]
> For the quickest demo experience, run **only the frontend**. All features — including AI analysis results, drug interactions, and risk scores — are available through built-in mock data.

---

## Demo Patients

The platform ships with two pre-loaded synthetic patients to demonstrate different clinical scenarios:

| Patient          | Age | Primary Conditions                                     | Key Genomic Variants                                              | Clinical Scenario                                                                                                  |
| ---------------- | --- | ------------------------------------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Rajesh Kumar** | 58  | Type 2 Diabetes, Coronary Artery Disease, Hypertension | CYP2C19 \*1/\*2 (Intermediate Metabolizer), SLCO1B1 rs4149056 T/C | Cardiovascular risk optimization — Clopidogrel metabolism impact, statin myopathy risk, SGLT-2 inhibitor candidacy |
| **Priya Sharma** | 45  | BRCA1+ Breast Cancer, Stage IIA                        | BRCA1 c.5266dupC (Pathogenic), PIK3CA H1047R                      | Oncology treatment selection — PARP inhibitor eligibility, CDK4/6 inhibitor options, hormonal therapy sequencing   |

---

## Data Sources

All external data sources used in PrecisionAI are **publicly available** and require **no API keys** for the demo:

| Source                                               | Type                | Usage in PrecisionAI                                              |
| ---------------------------------------------------- | ------------------- | ----------------------------------------------------------------- |
| [**OpenFDA**](https://open.fda.gov/)                 | Public API          | Drug label data, adverse event frequencies, indications           |
| [**CPIC Guidelines**](https://cpicpgx.org/)          | Clinical Guidelines | Gene-drug interaction recommendations (e.g., CYP2C19–Clopidogrel) |
| [**ClinVar**](https://www.ncbi.nlm.nih.gov/clinvar/) | Genomic Database    | Variant pathogenicity classification (e.g., BRCA1 variants)       |
| [**PharmGKB**](https://www.pharmgkb.org/)            | Pharmacogenomics KB | Drug metabolism phenotypes and dosing guidelines                  |

> [!NOTE]
> In the demo/mock mode, reference data is embedded locally. The backend optionally queries these APIs for live data enrichment.

---

## Project Structure

```
precisionai/
├── frontend/                     # Next.js 14 Application
│   ├── app/                      # App Router pages
│   │   ├── page.tsx              # Dashboard (population stats, risk overview)
│   │   ├── patients/             # Patient list and detail views
│   │   ├── analysis/             # AI analysis interface and results
│   │   └── layout.tsx            # Root layout with navigation
│   ├── components/               # Reusable UI components
│   │   ├── dashboard/            # Dashboard widgets, charts, alerts
│   │   ├── analysis/             # AI result tabs, explainability panel
│   │   ├── patients/             # Patient cards, profile forms
│   │   └── ui/                   # Base UI primitives (buttons, cards, badges)
│   ├── lib/                      # Utilities and data layer
│   │   ├── mock-data.ts          # Synthetic patient and analysis data
│   │   ├── api.ts                # API client (backend or mock fallback)
│   │   └── types.ts              # TypeScript interfaces
│   ├── public/                   # Static assets
│   ├── tailwind.config.ts        # TailwindCSS configuration
│   └── package.json
│
├── backend/                      # FastAPI Application
│   ├── main.py                   # App entry point and CORS config
│   ├── routers/                  # API route handlers
│   │   ├── patients.py           # Patient CRUD endpoints
│   │   ├── analysis.py           # AI analysis endpoint
│   │   └── drugs.py              # Drug interaction checker
│   ├── models/                   # Pydantic schemas
│   │   ├── patient.py            # Patient data models
│   │   └── analysis.py           # Analysis request/response models
│   ├── services/                 # Business logic
│   │   ├── ai_engine.py          # OpenAI GPT-4o integration
│   │   ├── genomic_parser.py     # Variant annotation and interpretation
│   │   └── biomarker_analyzer.py # Lab result processing
│   ├── database/                 # SQLite setup and seed data
│   │   └── init_db.py
│   └── requirements.txt
│
├── docs/                         # Documentation
│   └── USER_FLOW.md              # Non-technical user walkthrough
│
├── README.md                     # ← You are here
└── LICENSE                       # MIT License
```

---

## Built With AI — Vibe Coding Approach

This project was developed using a **vibe coding** methodology — an iterative, AI-augmented development process where:

1. **Architecture & Planning** — High-level system design and feature prioritization were outlined through conversational AI collaboration
2. **Code Generation** — Core modules (API routes, UI components, data models) were generated with AI assistance and then refined
3. **Clinical Accuracy** — Pharmacogenomic logic (e.g., CYP2C19 metabolizer phenotypes → dosing adjustments) was validated against CPIC guidelines
4. **Iterative Refinement** — Each feature went through cycles of generation → review → correction → enhancement
5. **Documentation** — All architecture diagrams, user flows, and technical documentation were co-authored with AI

> [!NOTE]
> While AI accelerated development velocity significantly, all clinical logic, data mappings, and output formats were **manually reviewed** for accuracy against published pharmacogenomic guidelines.

---

## Author

**Sariya Patel**

- M.Sc. Microbiology
- Advanced Diploma in Bioinformatics
- Bridging wet-lab biology and computational genomics

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**PrecisionAI** · Built with and for the Agilisium Assessment

_Pharmacogenomics × Artificial Intelligence × Clinical Decision Support_

</div>
