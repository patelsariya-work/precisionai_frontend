# PrecisionAI — Video Presentation Script

## Agilisium Prototype Submission | Sariya Patel

---

## SCRIPT (5–7 minutes)

---

### [0:00 – 0:30] HOOK & INTRODUCTION

**[Show: Platform loading screen / Dashboard animation]**

> "Imagine you're a physician. Your patient — a 58-year-old diabetic with coronary artery disease —
> has been on clopidogrel for three years. Standard of care. Perfectly logical.
> But his pharmacogenomic profile tells a different story: he's a CYP2C19 poor metabolizer.
> His body cannot activate clopidogrel. He's been taking a drug that doesn't work for him
> — and nobody knew.
>
> This is the gap precision medicine closes. And this is what PrecisionAI was built to solve."

---

### [0:30 – 1:30] PROBLEM STATEMENT

**[Show: Static slide or text overlay]**

> "Modern medicine is still largely built on population-level averages.
> The same drug. The same dose. For every patient.
>
> But we now know that genomic variants, biomarker profiles, and individual biology
> mean that the same treatment can be lifesaving for one patient and ineffective —
> or harmful — for another.
>
> The challenge? Clinicians don't have the time or computational tools to analyze
> genomic data, biomarkers, drug interactions, and clinical evidence simultaneously
> for every patient, every day.
>
> PrecisionAI solves this. It is an AI-powered clinical decision support platform
> that transforms complex patient data into personalized, explainable, evidence-based
> treatment recommendations — in minutes."

---

### [1:30 – 2:00] AGILISIUM ALIGNMENT

**[Show: Agilisium logo + Context AI badge on screen]**

> "PrecisionAI is built on the same vision that drives Agilisium:
> AI that doesn't just answer questions, but executes complex workflows autonomously —
> Agentic AI. Context AI. Domain-native AI for life sciences.
>
> This platform demonstrates exactly that: a multi-step AI pipeline that ingests patient data,
> analyzes genomics, checks drug interactions, scores risk, generates treatment plans,
> and explains every decision — without requiring continuous human intervention."

---

### [2:00 – 4:30] LIVE DEMO

**[SCREEN RECORD: Navigate through the platform]**

#### Step 1 — Patient Registry & Rich Patient Profiles

> "This is the full Patient Registry. Every patient is risk-stratified in real time — Critical, High, Moderate, Low.
>
> Watch what happens when I click **View** on Rajesh Kumar. A full clinical profile modal opens instantly showing his key biomarkers, all three genomic variants including the CYP2C19 *2/*2 poor metabolizer genotype, his current medications, and his known allergies to Penicillin and Sulfonamides.
>
> This is the kind of context a clinician needs in seconds — before they even open a patient file."

#### Step 2 — Running the AI Analysis

> "Now I'll click **Analyze** on Rajesh. Notice the FDA Black Box Warning that automatically fires — it's pulling real data from the OpenFDA public API and warning us in real time that Clopidogrel is dangerous for a CYP2C19 poor metabolizer.
>
> I'll hit **Run Full AI Analysis**. In the background, our FastAPI backend sends this patient's complete profile to the Groq LLaMA 3 model. Watch the animated loading steps as it parses genomic variants, cross-references CPIC guidelines, and synthesizes the results."

#### Step 3 — AI Recommendations & Explainability

> "The results are extraordinary. Risk Score: 72, High Risk.
>
> Priority 1 recommendation: Switch from Clopidogrel to **Ticagrelor**. 94% confidence. Evidence Level A. The genomic basis is explicit: CYP2C19 *2/*2 makes clopidogrel a pro-drug his body cannot activate. The PLATO trial — 18,624 patients — confirmed ticagrelor superiority in exactly this genetic subgroup.
>
> Priority 2: Start Empagliflozin — an SGLT-2 inhibitor that simultaneously targets his HbA1c, protects his kidneys with eGFR 52, AND reduces cardiovascular mortality. Three therapeutic targets with one drug.
>
> Every decision is explainable. The AI shows the exact weight of each factor — CYP2C19 genotype 28%, HbA1c 22%, eGFR 18%. This is not a black box. This is responsible, auditable AI."

#### Step 4 — Advanced Oncology Scenario (Liam Chen)

> "Let me show you one more scenario. Liam Chen — Advanced Non-Small Cell Lung Cancer with a pathogenic KRAS G12C mutation.
>
> I run the analysis. The AI correctly identifies that EGFR is wild-type, which means standard TKIs like Erlotinib won't work. It accurately recommends **Sotorasib** — the targeted KRAS G12C inhibitor proven in the CodeBreaK 100 clinical trial.
>
> The AI didn't just give a drug name. It showed the genomic basis, the confidence score, and exactly which clinical trial supports this recommendation. That is domain-native, agentic AI in action."

#### Step 5 — Dynamic New Patient Creation

> "The platform is not limited to hardcoded data. I'll click **'+ New Patient'** in the Analysis page.
>
> A modal appears. I can enter any patient's name, age, gender, conditions, and medications. The moment I save, the FastAPI backend writes to the SQLite database, the frontend instantly picks up the new patient, and I can immediately run a live AI analysis on them.
>
> This is a fully dynamic, production-grade architecture — not a mock-up."

#### Step 6 — Professional Branded PDF Report

> "Finally, one click on **Download Report** generates a branded PDF. Notice the Teal header, color-coded risk score in red for High Risk, the AI summary, and all recommendations formatted in a clean clinical data table.
>
> This is ready to go directly into a patient's medical record. This isn't a student project — it's a clinical-grade workflow tool."

---

### [4:30 – 5:30] AI-ASSISTED DEVELOPMENT

**[Show: Code + AI tool screenshots side by side]**

> "A core requirement of this prototype was demonstrating AI-assisted development —
> vibe coding with AI tools.
>
> I used AI assistance throughout:
> — Architecture design and full-stack component planning
> — Engineering the Groq LLaMA 3 system prompt to return structured, medically accurate JSON
> — Building the genomic analysis logic, risk scoring algorithms, and drug interaction engine
> — Debugging and iterating on the Next.js UI components and real-time API integration
> — Designing and seeding realistic clinical scenarios including the KRAS oncology case
>
> The result: a production-quality platform built in under 48 hours —
> demonstrating exactly the kind of AI-accelerated, domain-expert collaboration
> that Agilisium's Forward Deployment Expert model embodies."

---

### [5:30 – 6:30] KEY LEARNINGS

> "Three things I learned building this:
>
> First — Prompt engineering is a clinical skill.
> Getting Groq LLaMA 3 to return structured, medically accurate JSON with confidence scores,
> evidence levels, and genomic rationale required deep pharmacogenomics domain knowledge.
> You cannot outsource that knowledge to the AI — you have to bring it yourself.
>
> Second — Responsible AI is non-negotiable in healthcare.
> Every recommendation includes confidence scores, evidence levels, and human oversight notices
> because AI in medicine must be explainable, not just accurate.
>
> Third — This is exactly the problem Agilisium solves.
> The gap between AI capability and clinical operationalization is real.
> PrecisionAI is a prototype of bridging that gap — in drug discovery, in clinical trials,
> in personalized medicine. At scale."

---

### [6:30 – 7:00] CLOSING

> "PrecisionAI demonstrates Agilisium's vision of Context AI for life sciences —
> domain-aware, agentic, explainable, and patient-centric.
>
> My name is Sariya Patel. I hold an M.Sc. in Microbiology and an Advanced Diploma
> in Bioinformatics from Bharati Vidyapeeth. I've built GMP-compliant ETL pipelines
> and bioinformatics analysis systems.
>
> This platform shows what becomes possible when life sciences expertise meets AI.
> Thank you."

---

## RECORDING TIPS

| Tip             | Detail                             |
| --------------- | ---------------------------------- |
| **Screen size** | 1920×1080, browser at 100% zoom    |
| **Tool**        | OBS Studio (free) or Loom          |
| **Duration**    | 5–7 minutes                        |
| **Webcam**      | Small overlay, bottom-right corner |
| **Background**  | Blur or clean wall                 |
| **Dress**       | Formal — same as interview         |
| **File name**   | `PrecisionAI_Demo_SariyaPatel.mp4` |
| **Quality**     | 1080p, clear audio                 |

---

## SUBMISSION CHECKLIST

```
Google Drive Folder: "PrecisionAI - Sariya Patel - Agilisium Prototype"

Contents:
[ ] PrecisionAI_Demo_SariyaPatel.mp4   (video presentation)
[ ] precisionai/ (entire project folder with all code)
[ ] README.md (documentation)
[ ] PrecisionAI_Architecture.pdf (optional: architecture diagram)

Folder access: Anyone with link can view (not restricted)

Email to: Campus.hiring@agileiss.com
Subject: Prototype Submission - Sariya Patel - PrecisionAI
```

**Email body:**

```
Dear Campus Hiring Team,

Please find my prototype submission for the Agilisium assessment.

Prototype Name: PrecisionAI — Personalized Treatment Intelligence Platform
Google Drive Link: [your link here]

The platform demonstrates:
• AI-powered precision medicine (Agilisium Context AI & Agentic AI vision)
• Pharmacogenomic-guided treatment recommendations using CPIC & PharmGKB guidelines
• Drug interaction checking with severity classification and clinical action items
• Explainable AI with confidence scoring and evidence-based clinical support
• Dynamic patient registry with live CRUD operations via REST API
• Professional PDF report generation for clinical workflow integration
• Built entirely using AI-assisted vibe coding techniques

Tech Stack: Next.js 14 + Python FastAPI + SQLite + Groq LLaMA 3 API + OpenFDA API

Thank you for this opportunity.

Warm regards,
Sariya Patel
patelsariya25@gmail.com | +91 9022253625
```
