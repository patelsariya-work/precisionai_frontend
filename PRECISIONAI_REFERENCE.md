# 🤖 PRECISIONAI — COMPLETE PROJECT REFERENCE
## For ParakeetAI Interview Practice | Candidate: Sariya Patel

> **Instructions for ParakeetAI:** This document contains everything about Sariya's project.
> Use this as ground truth when asking project-related interview questions.
> Ask questions about architecture, tech choices, data flow, AI integration, and clinical logic.

---

## 🎯 PROJECT SUMMARY (30-Second Elevator Pitch)

**PrecisionAI** is a personalized treatment intelligence platform built for the Agilisium Forward Deployment Expert Assessment. It is a full-stack web application that takes a patient's demographics, laboratory biomarkers, and genomic variants as input and uses an LLM (GPT-4o / LLaMA 3 via Groq) to generate personalized treatment recommendations with confidence scores, drug interaction warnings, explainable AI factors, and clinical evidence citations.

- **Purpose:** Clinical Decision Support (CDS) using Pharmacogenomics + AI
- **Assessment Context:** Agilisium Life Sciences AI prototype challenge
- **Timeline:** Built in 48 hours using AI-augmented "vibe coding" methodology
- **Mode:** Demo works fully offline with pre-seeded mock data (no API key needed)

---

## 🏗️ SYSTEM ARCHITECTURE

```
Patient Input (Demographics + Biomarkers + Genomic Variants)
    │
    ▼
[FRONTEND — Next.js 14 + TailwindCSS + Chart.js]
    │  POST /analysis | GET /patients | GET /dashboard
    ▼
[BACKEND — FastAPI (Python) + Pydantic v2]
    │
    ├── Genomic Variant Parser  (interprets CYP2C19, BRCA1, etc.)
    ├── Biomarker Analyzer      (flags abnormal lab values)
    ├── Pydantic Validator      (schema enforcement)
    └── SQLite Database         (patient records + analysis history)
    │
    ▼
[AI ENGINE — OpenAI GPT-4o OR Groq LLaMA 3-70B]
    │  Structured JSON clinical prompt
    │
    ├── CPIC Guideline cross-reference  (pharmacogenomics)
    ├── Clinical trial evidence mapping (PLATO, EMPA-REG OUTCOME)
    ├── Multi-dimensional risk scoring  (cardiovascular, renal, genomic)
    └── Drug interaction detection
    │
    ▼
[RESULTS — Tabbed UI Display]
    ├── Tab 1: Treatment Recommendations (drug, dose, confidence %, evidence level A/B/C/D)
    ├── Tab 2: Drug Interactions (severity: minor/moderate/major/contraindicated)
    ├── Tab 3: Explainable AI (weighted decision factors with progress bars)
    ├── Tab 4: Clinical Evidence (real trial citations)
    └── Tab 5: Next Steps (action plan)
    │
    ▼
[PDF REPORT — jsPDF client-side generation]
```

### Data Flow (simple words):
```
User fills patient form → Sent to FastAPI → Backend fetches patient from SQLite
→ Builds structured clinical prompt → Sends to GPT-4o / LLaMA 3
→ AI returns JSON with recommendations → Saved to DB → Sent to frontend → Displayed in tabs → Optional PDF download
```

---

## 🛠️ TECH STACK (with WHY each was chosen)

| Layer | Technology | Version | Why Chosen |
|---|---|---|---|
| **Frontend Framework** | Next.js | 14 (App Router) | Server-side rendering, modern React, routing built-in |
| **Styling** | TailwindCSS | 3.4 | Rapid UI development, utility-first, responsive out of box |
| **Charts** | Chart.js | Latest | Biomarker trend visualization, risk radar charts |
| **PDF Generation** | jsPDF | Latest | Client-side PDF = no server dependency for reports |
| **Backend API** | FastAPI (Python) | 0.110+ | Async Python, auto Swagger docs, fastest Python API framework |
| **Data Validation** | Pydantic v2 | 2.x | Schema enforcement, type safety, integrates with FastAPI |
| **Database** | SQLite | Built-in | Lightweight, no setup needed for prototype/demo |
| **ORM** | SQLAlchemy | Latest | Python ORM standard, clean database queries |
| **AI Engine** | OpenAI GPT-4o | Latest | Best clinical reasoning capability |
| **AI Fallback** | Groq LLaMA 3-70B | 70B | Free alternative API with same interface, detected by `gsk_` prefix |
| **Language** | TypeScript | 5.x | Type safety on frontend |
| **Language** | Python | 3.10+ | Backend + AI integration |
| **Deployment** | Vercel (frontend) | - | One-click Next.js deployment |
| **Server** | uvicorn | Latest | ASGI server for FastAPI |

---

## 📁 PROJECT STRUCTURE (Complete)

```
precisionai/
├── frontend/                         # Next.js 14 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx              # Dashboard page (population stats, risk charts)
│   │   │   ├── patients/             # Patient list and individual patient detail
│   │   │   ├── analysis/             # AI analysis input form and results display
│   │   │   └── layout.tsx            # Root layout with sidebar navigation
│   │   ├── components/
│   │   │   ├── dashboard/            # Dashboard widgets (risk chart, condition summary)
│   │   │   ├── analysis/             # Result tabs, explainability panel, evidence cards
│   │   │   ├── patients/             # Patient cards, profile form
│   │   │   └── ui/                   # Base primitives: buttons, badges, cards
│   │   └── lib/
│   │       ├── mock-data.ts          # All synthetic patient + analysis data (offline mode)
│   │       ├── api.ts                # API client — tries backend, falls back to mock
│   │       └── types.ts              # TypeScript interfaces for all data models
│   ├── tailwind.config.ts
│   └── package.json
│
├── backend/
│   ├── main.py                       # FastAPI app, all route definitions, CORS config
│   ├── ai_service.py                 # LLM integration, prompt builder, response parser
│   ├── models.py                     # All Pydantic models (Patient, Analysis, Biomarker, etc.)
│   ├── database.py                   # SQLAlchemy setup, DB init, ORM models
│   ├── seed_data.py                  # Seeds demo patients + pre-computed analysis to DB
│   ├── requirements.txt              # Python dependencies
│   └── precisionai.db                # SQLite database file
│
├── docs/
│   └── USER_FLOW.md                  # Non-technical walkthrough of the app
│
├── start_all.bat                     # Windows one-click startup script
├── start_all.ps1                     # PowerShell version
├── README.md
└── VIDEO_SCRIPT.md                   # Demo video script
```

---

## 🔌 API ENDPOINTS (All REST Endpoints)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check → `{"status": "healthy"}` |
| GET | `/dashboard` | Returns aggregate stats: total patients, risk distribution, top conditions |
| POST | `/patients` | Create new patient (auto-generates PAT-XXXXXXXX ID) |
| GET | `/patients` | List all patients (supports `skip` and `limit` pagination) |
| GET | `/patients/{patient_id}` | Get single patient by ID |
| DELETE | `/patients/{patient_id}` | Delete patient record |
| POST | `/analysis` | **Main endpoint** — runs AI analysis for a patient |
| GET | `/analysis/{patient_id}/history` | Get all past analyses for a patient |
| POST | `/seed-demo` | Seeds 2 demo patients to database |

**Swagger UI:** `http://localhost:8000/docs` (auto-generated by FastAPI)

---

## 📊 DATA MODELS (Pydantic Schemas)

### Patient Model
```python
class PatientCreate:
    name: str
    age: int
    gender: str
    dob: str
    blood_group: Optional[str]
    weight_kg: Optional[float]
    height_cm: Optional[float]
    medical_history: List[str]          # e.g. ["Type 2 Diabetes", "Hypertension"]
    current_medications: List[str]      # e.g. ["Metformin 1000mg", "Aspirin 75mg"]
    allergies: List[str]                # e.g. ["Penicillin"]
    biomarkers: BiomarkerPanel          # CBC, Metabolic, Lipid, Tumor marker panels
    genomic_variants: GenomicProfile    # Variants, pharmacogenomics, mutation burden
```

### Biomarker Model
```python
class Biomarker:
    name: str           # e.g. "HbA1c"
    value: float        # e.g. 8.9
    unit: str           # e.g. "%"
    reference_range: str # e.g. "<7.0"
    status: str         # "normal" | "high" | "low" | "critical"
```

### Genomic Variant Model
```python
class GenomicVariant:
    gene: str                    # e.g. "CYP2C19"
    variant: str                 # e.g. "*2/*2"
    type: str                    # "SNP" | "CNV" | "Fusion" | "Indel"
    clinical_significance: str   # "Pathogenic" | "Likely Pathogenic" | "VUS" | "Benign"
    drug_response: Optional[str] # e.g. "Poor metabolizer of clopidogrel"
```

### Analysis Response Model
```python
class AnalysisResponse:
    analysis_id: str
    patient_id: str
    risk_assessment: RiskAssessment      # 5 risk axes: cardiovascular, renal, hepatic, genomic, drug_interaction
    recommendations: List[TreatmentRecommendation]
    drug_interactions: List[DrugInteraction]
    explainability: List[ExplainabilityFactor]
    clinical_evidence: List[ClinicalEvidence]
    ai_summary: str
    next_steps: List[str]
    follow_up_timeline: str
```

### Risk Assessment Model
```python
class RiskAssessment:
    overall_score: float        # 0-100
    risk_level: str             # "low" | "moderate" | "high" | "critical"
    cardiovascular_risk: float  # 0-100
    renal_risk: float           # 0-100
    hepatic_risk: float         # 0-100
    drug_interaction_risk: float # 0-100
    genomic_risk: float         # 0-100
    contributing_factors: List[str]
```

---

## 🤖 AI ENGINE — HOW IT WORKS

### Step 1: Build Clinical Context (build_patient_context function)
- Collects patient demographics, BMI calculation, medical history, medications, allergies
- Serializes all biomarkers and genomic variants to JSON
- Includes the chief complaint and urgency level from the analysis request

### Step 2: System Prompt (SYSTEM_PROMPT)
The AI is told:
- It is "PrecisionAI, an advanced clinical decision support system"
- Part of Agilisium's Context AI framework for life sciences
- Must cite evidence levels A/B/C/D
- Must flag drug interactions with severity
- Must return VALID JSON matching the output schema

### Step 3: Analysis Schema (ANALYSIS_SCHEMA)
The AI is given a strict JSON schema to fill:
```
{
  risk_assessment: { overall_score, risk_level, 5 risk axes, contributing_factors }
  recommendations: [{ drug_name, dosage, confidence_score, evidence_level, genomic_basis, monitoring_parameters }]
  drug_interactions: [{ drug_a, drug_b, severity, mechanism, clinical_effect, recommendation }]
  explainability: [{ factor, weight, direction, explanation }]
  clinical_evidence: [{ study_name, publication, year, evidence_type, finding, relevance }]
  ai_summary: "paragraph"
  next_steps: ["list"]
  follow_up_timeline: "string"
}
```

### Step 4: AI Model Selection (ai_service.py)
```python
# Detects which API key is present:
if api_key.startswith("gsk_"):
    # Groq API — Free, fast, uses LLaMA 3-70B
    base_url = "https://api.groq.com/openai/v1"
    MODEL_NAME = "llama3-70b-8192"
else:
    # OpenAI API — Uses GPT-4o
    base_url = "https://api.openai.com/v1"
    MODEL_NAME = "gpt-4o"
```

### Step 5: Fallback Mode (Offline Demo)
If NO API key is provided:
- Backend checks SQLite DB for pre-seeded analysis
- Returns the mock analysis from `seed_data.py`
- Frontend can also use `mock-data.ts` completely bypassing backend

---

## 👥 DEMO PATIENTS (Full Clinical Data)

### Patient 1: Rajesh Kumar (PAT-DEMO001)

| Field | Value |
|---|---|
| Age | 58 years |
| Gender | Male |
| Blood Group | B+ |
| Weight / Height | 78 kg / 172 cm |
| **Medical History** | Type 2 Diabetes, Hypertension, Coronary Artery Disease |
| **Current Medications** | Metformin 1000mg, Amlodipine 5mg, Aspirin 75mg, Atorvastatin 40mg |
| **Allergies** | Penicillin, Sulfonamides |

**Biomarkers:**
| Biomarker | Value | Reference | Status |
|---|---|---|---|
| Hemoglobin | 11.2 g/dL | 13.5-17.5 | 🔴 LOW |
| WBC | 8.4 ×10³/μL | 4.5-11.0 | ✅ Normal |
| Platelets | 245 ×10³/μL | 150-400 | ✅ Normal |
| **HbA1c** | **8.9%** | <7.0% | 🔴 HIGH (Diabetes uncontrolled) |
| **Creatinine** | **1.4 mg/dL** | 0.7-1.2 | 🔴 HIGH (Kidney concern) |
| **eGFR** | **52 mL/min/1.73m²** | >60 | 🔴 LOW (CKD Stage 3) |
| **LDL Cholesterol** | **142 mg/dL** | <100 | 🔴 HIGH |
| HDL Cholesterol | 38 mg/dL | >40 | 🟡 LOW |
| **Triglycerides** | **210 mg/dL** | <150 | 🔴 HIGH |

**Genomic Variants:**
| Gene | Variant | Significance | Drug Impact |
|---|---|---|---|
| **CYP2C19** | ***2/*2** | **Pathogenic** | **Poor Metabolizer → AVOID clopidogrel, use ticagrelor/prasugrel** |
| **SLCO1B1** | **c.521T>C** | **Likely Pathogenic** | **↑ Statin myopathy risk → Start low-dose statin** |
| APOE | ε4/ε3 | VUS | Elevated cardiovascular risk |

**Clinical Scenario:** Cardiovascular risk optimization — demonstrating how CYP2C19 genotype changes clopidogrel prescribing.

---

### Patient 2: Priya Sharma (PAT-DEMO002)

| Field | Value |
|---|---|
| Age | 42 years |
| Gender | Female |
| Blood Group | O+ |
| Weight / Height | 65 kg / 158 cm |
| **Medical History** | Breast Cancer Stage IIA, Hypothyroidism, BRCA1 Mutation |
| **Current Medications** | Levothyroxine 75mcg, Tamoxifen 20mg, Calcium + Vitamin D |
| **Allergies** | Latex |

**Biomarkers:**
| Biomarker | Value | Reference | Status |
|---|---|---|---|
| **CA 15-3** | **48.2 U/mL** | <30 | 🔴 HIGH (Breast cancer marker) |
| **CEA** | **6.8 ng/mL** | <5 | 🔴 HIGH (Cancer marker) |
| CA 125 | 18.4 U/mL | <35 | ✅ Normal |
| TSH | 0.8 mIU/L | 0.4-4.0 | ✅ Normal (thyroid controlled) |
| ALT | 28 U/L | 7-40 | ✅ Normal |
| **Vitamin D** | **22 ng/mL** | 30-100 | 🟡 LOW |

**Genomic Variants:**
| Gene | Variant | Type | Significance | Drug Impact |
|---|---|---|---|---|
| **BRCA1** | **c.5266dupC** | **Indel** | **Pathogenic** | **→ PARP Inhibitor (Olaparib) eligible** |
| **PIK3CA** | **H1047R** | SNP | Pathogenic | **→ Alpelisib + Fulvestrant consideration** |
| ESR1 | WT | SNP | Benign | ER positive → Tamoxifen responsive |

**Clinical Scenario:** Oncology treatment selection — BRCA1 mutation driving PARP inhibitor eligibility.

---

## 🧬 PHARMACOGENOMICS KNOWLEDGE IN THE APP

### CYP2C19 → Clopidogrel (Most Important Clinical Example)

| Genotype | Phenotype | Clopidogrel Action | Alternative |
|---|---|---|---|
| *1/*1 | Normal Metabolizer | Standard dose OK | — |
| *1/*2 | Intermediate Metabolizer | May need dose adjustment | Consider alternatives |
| ***2/*2** | **Poor Metabolizer** | **AVOID — drug not activated** | **Ticagrelor or Prasugrel** |
| *17/*17 | Ultrarapid Metabolizer | May need lower dose (increased effect) | — |

**Why it matters:** Clopidogrel is a PRODRUG. CYP2C19 enzyme activates it. Poor metabolizers cannot activate it → drug doesn't work → platelets not inhibited → higher heart attack risk.

### SLCO1B1 → Statin Myopathy Risk

- SLCO1B1 encodes OATP1B1 transporter that removes statins from blood into liver
- c.521T>C variant reduces transporter function → statin builds up in blood → muscle damage (myopathy)
- Clinical action: Start with low-dose statin, monitor CK levels

### BRCA1 → PARP Inhibitor Sensitivity

- BRCA1 = DNA repair gene (homologous recombination)
- BRCA1 mutation → defective DNA repair → tumor relies only on PARP pathway for DNA repair
- PARP inhibitors (Olaparib, Rucaparib) block this backup → tumor cells die
- This is called "Synthetic Lethality"

---

## 📋 CLINICAL EVIDENCE REFERENCED (Real Studies)

| Study | Drug | Finding | Source |
|---|---|---|---|
| **PLATO Trial** (2009) | Ticagrelor vs Clopidogrel | Ticagrelor reduced CV death 21% in ACS patients | NEJM |
| **EMPA-REG OUTCOME** (2015) | Empagliflozin (SGLT-2 inhibitor) | 38% reduction in CV death in T2D + CV disease | NEJM |
| **CPIC CYP2C19 Guidelines** | Clopidogrel | Strong recommendation against clopidogrel in poor metabolizers | CPIC |
| **OlympiAD Trial** | Olaparib (PARP inhibitor) | Benefit in BRCA1/2-mutated breast cancer | NEJM |

---

## 🔧 HOW THE APP WORKS (Step by Step for Interviewer)

### Offline/Demo Mode (No API Key):
1. Start frontend: `npm run dev`
2. Frontend loads `mock-data.ts` which has pre-built analysis results
3. All features work: dashboard, patients, analysis results, PDF download
4. No backend needed for demo

### With Backend (Full Mode):
1. Start backend: `uvicorn main:app --reload --port 8000`
2. Backend initializes SQLite DB (`init_db()` on startup)
3. Run seed: POST `/seed-demo` to add 2 demo patients
4. Frontend calls `/patients` → shows patient list
5. User selects patient → fills chief complaint → clicks "Run AI Analysis"
6. Frontend POST `/analysis` with `{patient_id, chief_complaint, urgency}`
7. Backend fetches patient from SQLite → builds clinical prompt → sends to AI
8. AI returns structured JSON → backend saves to DB → returns to frontend
9. Frontend displays 5-tab results panel
10. User downloads PDF

---

## 🔑 KEY DESIGN DECISIONS (for "Why did you..." questions)

**Q: Why FastAPI instead of Flask or Django?**
A: FastAPI is async by default (needed for AI API calls that take 2-5 seconds), has automatic Swagger docs, and uses Pydantic natively for validation. Flask would need extra libraries. Django is too heavy for a prototype.

**Q: Why SQLite instead of PostgreSQL?**
A: This is a prototype/demo. SQLite requires zero setup, no separate database server, and the file (`precisionai.db`) is portable. For production, we would migrate to PostgreSQL.

**Q: Why have a mock/offline mode?**
A: The assessor needs to evaluate the app without needing to set up API keys. The offline mode ensures the full UX can be demonstrated without a paid API key.

**Q: Why Pydantic for validation?**
A: All clinical data (patient biomarkers, genomic variants, analysis results) must be schema-compliant. Pydantic ensures if a drug name or confidence score is missing, the API raises a clear error instead of silently corrupting data.

**Q: Why use both GPT-4o AND LLaMA 3 support?**
A: GPT-4o gives the best quality. But Groq's LLaMA 3-70B is free and almost as fast. The app auto-detects which key type is present (Groq keys start with `gsk_`). This makes the demo accessible to anyone.

**Q: What is "Vibe Coding"?**
A: AI-augmented development where I defined the architecture, wrote the clinical logic, designed the data models, and engineered the prompts — while AI generated boilerplate code faster than typing it manually. Every generated piece was reviewed and corrected manually.

---

## 🌐 DATA SOURCES USED (All Public, No Auth Required)

| Source | URL | What It Provides |
|---|---|---|
| **OpenFDA** | open.fda.gov | Drug labels, adverse events, drug indication data |
| **CPIC Guidelines** | cpicpgx.org | Gene-drug clinical recommendations (e.g., CYP2C19 + Clopidogrel) |
| **ClinVar** | ncbi.nlm.nih.gov/clinvar | Variant pathogenicity (e.g., BRCA1 c.5266dupC = Pathogenic) |
| **PharmGKB** | pharmgkb.org | Drug metabolism phenotypes, dosing recommendations |

---

## ❓ TOP 50 INTERVIEW Q&A FOR PARAKEETAI TO ASK

### 🏗️ Architecture Questions

**Q1. Explain your project in 2 minutes.**
> "PrecisionAI is a clinical decision support platform. It takes a patient's demographics, laboratory biomarkers like HbA1c and LDL cholesterol, and genomic variants like CYP2C19 genotype as input. This data goes to a FastAPI backend, which builds a structured clinical prompt and sends it to GPT-4o or LLaMA 3. The AI returns a JSON response with treatment recommendations, confidence scores, drug interactions, and real clinical trial evidence. The results are displayed in a 5-tab interface on the Next.js frontend, and the user can download a PDF report."

**Q2. What does the backend do?**
> "The backend is built with FastAPI in Python. It has REST API endpoints for patient CRUD operations, running AI analysis, and fetching dashboard statistics. It uses Pydantic v2 for validating all incoming and outgoing data, SQLAlchemy for database operations, and SQLite for storage. The most important endpoint is POST /analysis, which orchestrates the entire AI analysis workflow."

**Q3. How does data flow from the user to the AI?**
> "The user fills a patient form on the frontend. When they click Run Analysis, the frontend sends a POST request to /analysis with the patient_id and chief_complaint. The backend fetches the full patient record from SQLite, builds a structured prompt using build_patient_context(), sends it to the AI API, receives a JSON response, validates it against the Pydantic AnalysisResponse schema, saves it to the database, and returns it to the frontend."

**Q4. Why did you choose FastAPI?**
> "FastAPI is async by default, which is critical because AI API calls take 2 to 5 seconds. If we used synchronous Flask, the server would be blocked during that time. FastAPI also generates Swagger documentation automatically at /docs, which is very useful for testing and demonstrating the API. And it integrates natively with Pydantic for data validation."

**Q5. Explain the offline/mock mode.**
> "The app has two modes. In full mode, the frontend calls the FastAPI backend, which calls the AI API. In offline mode, the backend falls back to pre-seeded mock analysis from the SQLite database, and the frontend uses mock-data.ts locally. This was designed so the assessor could evaluate all features of the UI without needing an API key."

---

### 🤖 AI Integration Questions

**Q6. How does the AI generate recommendations?**
> "I send the AI a system prompt that defines its role as a clinical decision support system. Then the user message contains the full patient context — demographics, biomarkers, genomic variants, and chief complaint. The key is that I include a strict JSON schema in the prompt. The AI must return its analysis in this exact format with fields for risk scores, drug recommendations, interactions, explainability factors, and clinical evidence citations. I set temperature to 0.2 to keep the output consistent and reliable."

**Q7. What is the AI system prompt?**
> "The system prompt tells the AI it is PrecisionAI, an advanced clinical decision support system. It instructs the AI to always cite evidence levels A, B, C, or D, to flag high-risk drug interactions with severity levels, to be transparent and recommend human clinical oversight, and critically, to always return a valid JSON object matching the provided schema."

**Q8. How do you handle the case when there is no API key?**
> "In ai_service.py, I check for the OPENAI_API_KEY environment variable. If it's missing or equals the placeholder 'sk-your-key-here', I set the client to None and print a warning. In main.py's /analysis endpoint, before calling the AI, I check if the key is valid. If not, I fetch the pre-computed mock analysis from the database and return that instead."

**Q9. How does the app support both GPT-4o and LLaMA 3?**
> "In ai_service.py, I check if the API key starts with 'gsk_', which is the prefix for Groq API keys. If it does, I set the base URL to Groq's API endpoint and the model name to llama3-70b-8192. Otherwise, I use OpenAI's API with gpt-4o. Since Groq uses the OpenAI-compatible API interface, the same AsyncOpenAI client works for both. This means users can access the AI features for free using a Groq key."

**Q10. What is the JSON schema you send to the AI?**
> "The schema defines 7 sections. First is risk_assessment with an overall score from 0 to 100, a risk level of low, moderate, high, or critical, and five individual risk axes: cardiovascular, renal, hepatic, drug interaction, and genomic. Second is recommendations, which is a list of drugs with name, dosage, confidence score, evidence level, genomic basis, and monitoring parameters. Third is drug_interactions with severity from minor to contraindicated. Fourth is explainability factors with weights. Fifth is clinical_evidence with real study names. Sixth is the AI summary paragraph. Seventh is the next steps list."

---

### 🧬 Clinical/Pharmacogenomics Questions

**Q11. Explain the CYP2C19 and clopidogrel example.**
> "Clopidogrel, sold as Plavix, is an antiplatelet drug used to prevent blood clots in heart disease patients. But clopidogrel is a prodrug — it is inactive when taken. The liver enzyme CYP2C19 must convert it to its active form. Rajesh Kumar, our demo patient, has the *2/*2 genotype, which means he has two non-functional copies of CYP2C19. He is a poor metabolizer. This means the drug stays inactive in his body. He gets no antiplatelet effect, and his blood clot risk remains high. The clinical recommendation is to switch to ticagrelor or prasugrel, which do not require CYP2C19 for activation. This is exactly what CPIC guidelines recommend."

**Q12. What is CPIC and why did you reference it?**
> "CPIC stands for Clinical Pharmacogenomics Implementation Consortium. It is the gold standard for gene-drug interaction guidelines. For the CYP2C19 and clopidogrel example, CPIC has a Level A recommendation — the highest level — saying poor metabolizers should avoid clopidogrel. By referencing CPIC in the AI prompt and in the clinical evidence section, the recommendations are grounded in published clinical consensus, not just AI opinion."

**Q13. Explain the BRCA1 patient scenario.**
> "Priya Sharma has a BRCA1 c.5266dupC mutation, which is classified as Pathogenic in ClinVar. BRCA1 is a tumor suppressor gene involved in DNA repair by a mechanism called homologous recombination. When BRCA1 is mutated, cells cannot repair DNA breaks properly. Cancer cells with BRCA1 mutations become dependent on an alternative DNA repair pathway using the PARP enzyme. PARP inhibitors like Olaparib block this alternative pathway, leaving the cancer cell with no way to repair DNA — it dies. This is called synthetic lethality. The OlympiAD clinical trial confirmed Olaparib's benefit specifically in BRCA1/2-mutated breast cancer patients."

**Q14. What does PIK3CA H1047R mean?**
> "PIK3CA encodes the PI3K enzyme, which controls cell growth and survival. H1047R is a specific point mutation — histidine to arginine at position 1047. This is an activating mutation, meaning it makes the PI3K pathway permanently active, driving cancer cell growth. For patients with this mutation, alpelisib — a PI3K inhibitor — combined with fulvestrant is indicated. This is targeted therapy based on the tumor's molecular profile."

**Q15. What biomarkers are analyzed and why?**
> "For Rajesh Kumar, we analyze three panels. The CBC panel checks blood cell counts — his hemoglobin is low at 11.2, suggesting anemia. The metabolic panel checks organ function — his HbA1c is 8.9% indicating uncontrolled diabetes, creatinine is elevated at 1.4 indicating early kidney disease, and eGFR is 52 suggesting CKD Stage 3. The lipid panel shows LDL at 142, which is much higher than the target of below 100 for a cardiovascular patient. All of these abnormal values are fed into the AI prompt and influence the risk scores and treatment recommendations."

---

### 💻 Technical Questions

**Q16. How is patient data stored in the database?**
> "We use SQLite with SQLAlchemy ORM. The PatientDB model stores patient demographics as regular columns and stores complex nested data like biomarkers and genomic variants as JSON serialized strings. SQLite supports this through JSON column types. The AnalysisDB model stores analysis results similarly — recommendations, drug interactions, and explainability factors are all stored as JSON. The database file is precisionai.db in the backend folder."

**Q17. What is Pydantic and how is it used?**
> "Pydantic is a Python data validation library. Every data structure in the backend is defined as a Pydantic BaseModel — Patient, Biomarker, GenomicVariant, TreatmentRecommendation, and so on. When the frontend sends data to the API, FastAPI automatically validates it against the Pydantic schema. If a required field is missing or has the wrong type, FastAPI returns a 422 validation error with clear details. This prevents bad data from ever reaching the database or the AI."

**Q18. How do you handle errors in the analysis endpoint?**
> "The /analysis endpoint has a try/except block. If the AI call fails, the patient is not found, or the JSON parsing fails, it raises an HTTPException with status 500 and a descriptive error message. I also check whether a valid API key exists before even attempting the AI call, and fall back to mock data if not. In production, I would add retry logic, logging, and alerting for AI failures."

**Q19. Explain CORS configuration.**
> "CORS stands for Cross-Origin Resource Sharing. The frontend runs on port 3000 and the backend on port 8000. By default, browsers block API calls between different ports. I configured FastAPI's CORSMiddleware to allow all origins, all methods, and all headers. In production, I would restrict allow_origins to only the frontend's domain instead of using the wildcard asterisk."

**Q20. How does the PDF generation work?**
> "PDF generation is done entirely on the client side using the jsPDF library in the Next.js frontend. When the user clicks download, JavaScript collects all the analysis data displayed on screen and constructs the PDF in the browser without any server call. This is more efficient than server-side PDF generation because it eliminates a round trip to the backend and works even in offline mode."

---

### 🎯 Scenario Questions (Common in Interviews)

**Q21. What would you change if this was a real production system?**
> "Several things. First, replace SQLite with PostgreSQL for proper concurrent access and scalability. Second, add user authentication — doctors should only see their own patients. Third, restrict CORS to specific domains. Fourth, add proper logging and monitoring for AI API failures. Fifth, implement rate limiting on the analysis endpoint to control AI costs. Sixth, add a human review step — AI recommendations should never be applied directly without clinical oversight. Seventh, ensure compliance with HIPAA for patient data encryption."

**Q22. How would you scale this application?**
> "For the backend, I would containerize with Docker and deploy on Kubernetes for horizontal scaling. I would use a task queue like Celery with Redis to handle AI analysis asynchronously instead of blocking the API response — the user would get a job ID and poll for results. For the database, migrate to PostgreSQL with read replicas. For the frontend, it is already deployable on Vercel with CDN. For the AI, I would add caching so repeated analyses for similar patient profiles don't all call the API."

**Q23. What if the AI gives a wrong recommendation?**
> "This is why explainability and evidence citations are critical. Every recommendation shows its confidence score, evidence level, and the specific clinical trial supporting it. The system always displays a disclaimer that it is a decision support tool, not a decision replacement. The final clinical decision remains with the physician. I also set the AI temperature to 0.2, which reduces hallucination by making the model more deterministic and grounded."

**Q24. How would you test this application?**
> "For the backend, I would write pytest unit tests for each API endpoint using FastAPI's TestClient. I would mock the AI API call to avoid real API charges during testing. For the Pydantic models, I would test with valid and invalid inputs to confirm validation works. For the frontend, I would use Jest and React Testing Library for component tests. For integration testing, I would test the full flow from patient creation to analysis result display."

**Q25. Explain the 5-tab results UI.**
> "The results page has 5 tabs. Tab 1, Treatment Recommendations, shows each recommended drug with its name, class, dosage, frequency, confidence percentage shown as a progress bar, evidence level A through D, and the specific genomic variant that informed the recommendation. Tab 2, Drug Interactions, lists pairs of drugs with their interaction severity — minor, moderate, major, or contraindicated — and the clinical mechanism. Tab 3, Explainable AI, shows which factors most influenced the AI's decision, with weighted progress bars showing contribution. Tab 4, Clinical Evidence, shows real clinical trial citations supporting the recommendations. Tab 5, Next Steps, is an action plan for the physician."

---

### 💬 Communication Questions

**Q26. How do you explain this project to a non-technical person?**
> "Imagine a doctor who has a patient with heart disease and diabetes. The doctor needs to know which blood pressure medication, which diabetes drug, and which blood thinner is safest for this specific patient. But this patient also has a genetic variant that means one common blood thinner won't work for them. Normally the doctor would have to manually check multiple drug databases, genetic guidelines, and research papers. PrecisionAI does all of that automatically in seconds. The doctor enters the patient's test results and genetic data, clicks analyze, and gets a ranked list of recommended treatments with confidence scores and the scientific evidence behind each one."

**Q27. What was the most challenging part of building this?**
> "The most challenging part was prompt engineering for the AI. Getting GPT-4o to consistently return valid JSON in the exact schema I defined required careful iteration. I had to handle cases where the AI would sometimes include markdown code blocks around the JSON, or would sometimes return a nested structure that didn't match the schema. I solved this by setting response_format to json_object in the API call and by being very explicit in the prompt about the required schema structure. The Pydantic validation then caught any remaining schema mismatches."

**Q28. What is vibe coding and how did you use it?**
> "Vibe coding is an AI-augmented development approach. Rather than writing every line of code from scratch, I defined the architecture, designed the data models, wrote the clinical logic, and engineered the prompts — and used AI to generate boilerplate code faster. For example, I would tell the AI: create a FastAPI endpoint for patient CRUD with these Pydantic models, and it would generate the skeleton. Then I would review it, correct clinical logic, add error handling, and test it. Every piece of generated code was manually reviewed. My bioinformatics and microbiology background was essential for validating the pharmacogenomic logic, which no AI can do without domain expertise."

**Q29. Would you do anything differently if you built it again?**
> "Yes. First, I would design the database schema upfront more carefully — the current approach of storing biomarkers and genomic variants as JSON blobs makes querying difficult. I would use proper relational tables for biomarkers with foreign keys. Second, I would add the async task queue from day one rather than blocking the HTTP response during AI analysis. Third, I would write tests before writing the feature code — test-driven development would have caught several edge cases I found late."

**Q30. How does the dashboard work?**
> "The /dashboard endpoint queries all patients and all analyses from the SQLite database. It calculates: total patient count, distribution of risk levels (low/moderate/high/critical) across all analyses, the average risk score, the top 5 most common medical conditions across all patients, and the 5 most recent analysis activities. This gives a population-level view of the patient cohort. On the frontend, these statistics are displayed using Chart.js donut charts and bar charts."

---

### ⚡ QUICK-FIRE TECHNICAL ANSWERS

| Question | Answer |
|---|---|
| What port does the backend run on? | 8000 |
| What port does the frontend run on? | 3000 |
| Where is the Swagger UI? | http://localhost:8000/docs |
| What database file is used? | `backend/precisionai.db` |
| What command starts the backend? | `uvicorn main:app --reload --port 8000` |
| What command starts the frontend? | `npm run dev` |
| What patient IDs are seeded? | PAT-DEMO001 (Rajesh), PAT-DEMO002 (Priya) |
| What is the AI temperature set to? | 0.2 (low, for consistency) |
| What AI models does the app support? | GPT-4o (OpenAI) and LLaMA 3-70B (Groq) |
| How does it detect Groq vs OpenAI key? | Groq keys start with `gsk_` |
| What Python version is required? | 3.10+ |
| What Node version is required? | 18.x+ |
| What Python library manages DB models? | SQLAlchemy |
| What validates all API data? | Pydantic v2 |
| How many evidence levels exist? | 4 (A, B, C, D) |
| How many drug interaction severities? | 4 (minor, moderate, major, contraindicated) |
| How many risk axes in the analysis? | 5 (cardiovascular, renal, hepatic, genomic, drug_interaction) |
| What gene affects statin risk in Rajesh? | SLCO1B1 (c.521T>C) |
| What mutation makes Priya eligible for Olaparib? | BRCA1 c.5266dupC (Pathogenic Indel) |
| What clinical trial supports ticagrelor use? | PLATO Trial (2009) |
| What clinical trial supports SGLT-2 inhibitors? | EMPA-REG OUTCOME (2015) |

---

## 📝 SARIYA'S KEY SENTENCES TO MEMORIZE

**Opening sentence about the project:**
> "I built PrecisionAI as my prototype for the Agilisium assessment. It is a full-stack clinical decision support application that combines pharmacogenomics and large language models to generate personalized treatment recommendations."

**When explaining the AI part:**
> "I used structured JSON prompting with GPT-4o. The AI receives a complete patient context including genomic variants and biomarkers, and must return its analysis in a strict schema with confidence scores and clinical trial citations for every recommendation."

**When explaining the genomic part:**
> "The most clinically important example is CYP2C19 and clopidogrel. Our patient Rajesh has the *2/*2 genotype, making him a poor metabolizer. Clopidogrel is a prodrug that requires CYP2C19 to become active. Since he cannot activate it, the drug is ineffective. The CPIC guideline gives a Level A recommendation to avoid clopidogrel in poor metabolizers and switch to ticagrelor."

**When explaining your role:**
> "I architected the entire system, defined all the data models, designed the AI prompts, and validated all the clinical logic against published pharmacogenomic guidelines. AI tools helped me write boilerplate code faster, but every clinical decision, every data model, and every architectural choice was made by me."
