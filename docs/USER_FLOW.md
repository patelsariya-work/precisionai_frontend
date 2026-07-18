# PrecisionAI — User Flow & Walkthrough

> A simplified guide for **non-technical stakeholders** explaining how PrecisionAI works, what each screen shows, and how the AI generates its recommendations.

---

## User Flow Diagram

```mermaid
flowchart TD
    START((" Open App")):::start
    DASH[" Dashboard"]
    AIPAGE[" AI Analysis Page"]
    SELECT[" Select Patient"]
    CONTEXT[" Enter Clinical Context"]
    RUN[" Run AI Analysis"]
    LOADING[" Loading Screen"]
    RESULTS[" Results Page"]

    subgraph RESULT_TABS["Results — 5 Tabs"]
        TAB1[" Tab 1: Treatment Recommendations"]
        TAB2[" Tab 2: Drug Interactions"]
        TAB3[" Tab 3: Explainable AI"]
        TAB4[" Tab 4: Clinical Evidence"]
        TAB5[" Tab 5: Next Steps"]
    end

    PDF[" Download PDF Report"]

    START --> DASH
    DASH -->|"View population stats,\nrisk charts, AI alerts"| AIPAGE
    AIPAGE -->|"Click 'AI Analysis'"| SELECT
    SELECT -->|"Choose from patient list"| CONTEXT
    CONTEXT -->|"Add focus area,\nspecific questions"| RUN
    RUN -->|"Click 'Run AI Analysis'"| LOADING
    LOADING -->|"Genomic processing\nanimation (3-5 sec)"| RESULTS
    RESULTS --> TAB1
    RESULTS --> TAB2
    RESULTS --> TAB3
    RESULTS --> TAB4
    RESULTS --> TAB5
    RESULTS -->|"Click 'Download Report'"| PDF

    classDef start fill:#f9a825,stroke:#f57f17,color:#000,stroke-width:2px
```

---

## Screen-by-Screen Walkthrough

### Screen 1: Dashboard

| Element                     | What You See                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| **Population Overview**     | Total patients, active analyses count, and alert indicators                                         |
| **Risk Distribution Chart** | Pie or bar chart showing how many patients fall into Low / Medium / High / Critical risk categories |
| **Recent AI Alerts**        | Cards highlighting patients with newly flagged drug interactions or elevated risk scores            |
| **Quick Actions**           | Buttons to jump directly to "New Analysis" or "View Patients"                                       |

> **Purpose:** The dashboard gives you a bird's-eye view of your entire patient population and surfaces the most urgent clinical insights immediately.

---

### Screen 2: Patient List

| Element                 | What You See                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Patient Cards**       | Each patient displayed as a card with name, age, primary conditions, and a risk badge (color-coded)            |
| **Search & Filter**     | Filter by condition, risk level, or genomic variant status                                                     |
| **Patient Detail View** | Clicking a card opens the full profile: demographics, medication list, biomarker history, and genomic variants |

> **Purpose:** Browse and manage your patient roster. Each card gives you an at-a-glance summary before diving into detailed analysis.

---

### Screen 3: AI Analysis — Input

| Element                    | What You See                                                                                                            |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Patient Selector**       | Dropdown or card-based selection of the patient to analyze                                                              |
| **Clinical Context Field** | Free-text area where you can specify the clinical question (e.g., "Optimize antiplatelet therapy given CYP2C19 status") |
| **Analysis Type**          | Options such as "Full Analysis," "Drug Interaction Check," or "Treatment Optimization"                                  |
| **Run Button**             | A prominent "Run AI Analysis" button to initiate processing                                                             |

> **Purpose:** This is where you tell the AI _what_ to focus on. The more specific your clinical context, the more targeted the recommendations.

---

### Screen 4: Loading / Processing

| Element                          | What You See                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Genomic Processing Animation** | A visual animation showing data flowing through the analysis pipeline                                       |
| **Progress Indicators**          | Steps like "Parsing genomic variants…", "Cross-referencing CPIC guidelines…", "Generating recommendations…" |
| **Estimated Time**               | Typically 3–5 seconds for a complete analysis                                                               |

> **Purpose:** Provides visual feedback that the AI is actively processing the patient's data through multiple analytical stages.

---

### Screen 5: Results — Tab 1: Treatment Recommendations

| Column               | What It Shows                                                                   |
| -------------------- | ------------------------------------------------------------------------------- |
| **Drug Name**        | The recommended medication (e.g., Ticagrelor, Empagliflozin)                    |
| **Recommended Dose** | Specific dosage with adjustments based on the patient's genomic profile         |
| **Confidence Score** | A percentage (0–100%) indicating how strongly the AI recommends this treatment  |
| **Evidence Level**   | Graded A through D — Level A means strong evidence from large clinical trials   |
| **Rationale**        | A brief explanation of _why_ this drug is recommended for this specific patient |

> **Example:** _"Ticagrelor 90 mg twice daily — Recommended over clopidogrel due to CYP2C19 intermediate metabolizer status. Confidence: 92%. Evidence Level: A (PLATO trial)."_

---

### Screen 5: Results — Tab 2: Drug Interactions

| Column              | What It Shows                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| **Drug Pair**       | The two medications that interact (e.g., Clopidogrel + Omeprazole)                                 |
| **Severity**        | Color-coded badge: Mild · Moderate · Severe · Contraindicated                                      |
| **Mechanism**       | How the interaction occurs (e.g., "CYP2C19 competitive inhibition reduces clopidogrel activation") |
| **Clinical Impact** | What could happen if the interaction is ignored                                                    |
| **Recommendation**  | Suggested action — substitute, adjust dose, or monitor closely                                     |

---

### Screen 5: Results — Tab 3: Explainable AI

| Element               | What It Shows                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------------- |
| **Decision Factors**  | A list of every data point the AI considered in its analysis                                  |
| **Weight Bars**       | Horizontal progress bars showing how much each factor contributed to the final recommendation |
| **Factor Categories** | Grouped by type: Genomic Variants, Biomarkers, Current Medications, Clinical History          |

> **Purpose:** This is the "show your work" tab. It makes the AI's reasoning **transparent and auditable** — you can see exactly _why_ the AI made each recommendation and how much each factor influenced the outcome.

```mermaid
flowchart LR
    subgraph FACTORS["Decision Factors"]
        G[" CYP2C19 *1/*2 Status"]
        B[" HbA1c = 7.8%"]
        M[" Current: Metformin 1000mg"]
        H[" CAD History, 2 Stents"]
    end

    subgraph WEIGHTS["Contribution Weights"]
        GW["████████░░ 35%"]
        BW["██████░░░░ 25%"]
        MW["████░░░░░░ 20%"]
        HW["████░░░░░░ 20%"]
    end

    G --> GW
    B --> BW
    M --> MW
    H --> HW

    WEIGHTS --> REC[" Final Recommendation"]
```

---

### Screen 5: Results — Tab 4: Clinical Evidence

| Column                | What It Shows                                                                    |
| --------------------- | -------------------------------------------------------------------------------- |
| **Trial Name**        | The clinical trial supporting the recommendation (e.g., PLATO, EMPA-REG OUTCOME) |
| **Publication**       | Journal and year (e.g., _NEJM, 2009_)                                            |
| **Key Finding**       | One-line summary of the trial's relevant finding                                 |
| **Patient Relevance** | How this trial's population matches your patient's profile                       |
| **Evidence Grade**    | A / B / C / D classification per CPIC standards                                  |

> **Key Trials Referenced:**
>
> - **PLATO** — Ticagrelor vs. Clopidogrel in acute coronary syndromes
> - **EMPA-REG OUTCOME** — Empagliflozin cardiovascular outcomes in T2D
> - **OlympiAD** — Olaparib in BRCA-mutated metastatic breast cancer
> - **SOLAR-1** — Alpelisib in PIK3CA-mutated breast cancer

---

### Screen 5: Results — Tab 5: Next Steps

| Element                | What It Shows                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------------- |
| **Action Timeline**    | A chronological action plan: Immediate (today), Short-term (1–2 weeks), Medium-term (1–3 months)      |
| **Specific Actions**   | Concrete steps like "Order CYP2C19 genotype confirmation test" or "Schedule cardiology follow-up"     |
| **Monitoring Plan**    | What biomarkers to recheck and when                                                                   |
| **Follow-up Triggers** | Conditions that should prompt earlier review (e.g., "If eGFR drops below 45, reassess SGLT-2 dosing") |

---

### Screen 6: PDF Report

| Element             | What It Shows                                                                            |
| ------------------- | ---------------------------------------------------------------------------------------- |
| **Header**          | Patient name, date of analysis, treating physician (placeholder)                         |
| **Summary Section** | Overall risk assessment and top-priority recommendations                                 |
| **Full Details**    | All five tabs' content compiled into a printable, shareable document                     |
| **Disclaimer**      | Standard notice that this is an AI-assisted tool, not a substitute for clinical judgment |

---

## How the AI Works — Simplified

```mermaid
flowchart LR
    subgraph INPUT[" What Goes In"]
        A["Patient Demographics\n(age, weight, conditions)"]
        B["Genomic Variants\n(CYP2C19, BRCA1, etc.)"]
        C["Biomarker Results\n(HbA1c, eGFR, lipids)"]
        D["Current Medications\n(drug names, doses)"]
    end

    subgraph AIPROCESS[" What the AI Does"]
        E["Cross-references CPIC\npharmacogenomic guidelines"]
        F["Matches patient profile\nto clinical trial populations"]
        G["Checks for drug-drug\nand drug-gene interactions"]
        H["Calculates multi-dimensional\nrisk scores"]
    end

    subgraph OUTPUT[" What Comes Out"]
        I["Treatment Recommendations\nwith confidence scores"]
        J["Drug Interaction Alerts\nwith severity levels"]
        K["Explainable AI Factors\nshowing decision reasoning"]
        L["Evidence Citations\nfrom real clinical trials"]
    end

    INPUT --> AIPROCESS
    AIPROCESS --> OUTPUT
```

### Step-by-Step (Plain Language)

1. **Data Collection** — The platform gathers the patient's medical profile: their age, conditions, current medications, lab results (biomarkers), and any genomic test results.

2. **Guideline Cross-Reference** — The AI checks the patient's genomic variants against **CPIC pharmacogenomic guidelines** — these are internationally recognized rules that say things like _"If a patient has CYP2C19 \*1/\*2, they are an intermediate metabolizer of clopidogrel and should be switched to ticagrelor."_

3. **Trial Matching** — The AI identifies which published clinical trials are most relevant to this patient's profile and uses their findings to support its recommendations.

4. **Structured Output** — Instead of free-text paragraphs, the AI returns a **structured JSON response** — think of it like a form with clearly labeled fields for each drug recommendation, its confidence score, evidence level, and explanation.

5. **Transparency** — Every single recommendation includes:
   - **What** is recommended (drug + dose)
   - **Why** it's recommended (the specific patient factors that led to this)
   - **How confident** the AI is (percentage score)
   - **What evidence** supports it (specific trial name and grade)

> [!IMPORTANT]
> The AI does **not** make decisions autonomously. It provides recommendations that a clinician reviews, validates, and acts upon. Every output includes a disclaimer reinforcing this.

---

## Data Sources Explained

| Source                                               | What It Is                                                                                           | How PrecisionAI Uses It                                                                                                                   |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **[OpenFDA](https://open.fda.gov/)**                 | The U.S. FDA's public database of drug labels, adverse events, and recalls                           | Retrieves drug indication data, known side effects, and contraindication information                                                      |
| **[CPIC Guidelines](https://cpicpgx.org/)**          | Clinical Pharmacogenetics Implementation Consortium — expert-reviewed guidelines for gene-drug pairs | The primary source for translating a patient's genomic variant into a dosing recommendation (e.g., CYP2C19 status → clopidogrel response) |
| **[ClinVar](https://www.ncbi.nlm.nih.gov/clinvar/)** | NIH-maintained database of genomic variant classifications                                           | Used to determine whether a variant like BRCA1 c.5266dupC is classified as Pathogenic, Benign, or Uncertain Significance                  |
| **[PharmGKB](https://www.pharmgkb.org/)**            | Pharmacogenomics Knowledge Base curated by Stanford University                                       | Provides additional drug metabolism phenotype information and evidence summaries for gene-drug associations                               |

> [!NOTE]
> All of these sources are **publicly accessible**, **peer-reviewed**, and **widely used** in clinical and research settings. No API keys are required for the demo mode.

---

## Glossary

| Term                         | Definition                                                                                                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pharmacogenomics (PGx)**   | The study of how a person's genes affect their response to medications. It enables "the right drug, at the right dose, for the right patient."                                          |
| **CYP2C19**                  | A liver enzyme gene responsible for metabolizing many common drugs, including clopidogrel (Plavix). Variants like \*2 and \*3 reduce enzyme activity, making some drugs less effective. |
| **SLCO1B1**                  | A gene encoding a liver transporter protein. Certain variants (e.g., rs4149056 T/C) increase the risk of statin-induced muscle damage (myopathy).                                       |
| **BRCA1**                    | A tumor suppressor gene. Pathogenic mutations significantly increase the risk of breast and ovarian cancer and make patients eligible for targeted therapies like PARP inhibitors.      |
| **PIK3CA**                   | An oncogene frequently mutated in breast cancer. The H1047R mutation can make tumors responsive to PI3K inhibitors like alpelisib.                                                      |
| **Biomarker**                | A measurable biological indicator used to assess health status. Examples include HbA1c (diabetes control), eGFR (kidney function), and LDL cholesterol (cardiovascular risk).           |
| **SGLT-2 Inhibitor**         | A class of diabetes medication (e.g., empagliflozin, dapagliflozin) that also provides cardiovascular and kidney protection. Proven beneficial in the EMPA-REG OUTCOME trial.           |
| **PARP Inhibitor**           | A targeted cancer therapy (e.g., olaparib) that exploits DNA repair deficiencies in BRCA-mutated tumors.                                                                                |
| **Explainable AI (XAI)**     | AI systems that show _how_ and _why_ they reached a particular conclusion, rather than acting as a "black box." PrecisionAI displays weighted decision factors for full transparency.   |
| **Evidence Level (A/B/C/D)** | A grading system for clinical evidence strength. **A** = strong evidence from large, well-designed trials. **D** = limited evidence, expert opinion only.                               |
| **CPIC**                     | Clinical Pharmacogenetics Implementation Consortium — the leading body that publishes evidence-based guidelines for how genomic variants should influence drug prescribing.             |
| **Confidence Score**         | A percentage (0–100%) generated by the AI indicating how strongly a recommendation is supported by the patient's specific data and available evidence.                                  |

---

<div align="center">

_This guide is intended for assessment reviewers and non-technical stakeholders._
_For technical details, see the main [README.md](../README.md)._

**PrecisionAI** · Personalized Treatment Intelligence Platform

</div>
