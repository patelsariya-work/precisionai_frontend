import json
import os
from database import SessionLocal, init_db, PatientDB, AnalysisDB
from datetime import datetime
import uuid

# ─── MOCK PATIENTS ────────────────────────────────────────────────────────────

RAJESH = {
    "patient_id": "PAT-DEMO001",
    "name": "Rajesh Kumar",
    "age": 58,
    "gender": "Male",
    "dob": "1968-05-12",
    "blood_group": "B+",
    "weight_kg": 78,
    "height_cm": 172,
    "medical_history": ["Type 2 Diabetes", "Hypertension", "Coronary Artery Disease"],
    "current_medications": [
        "Metformin 1000mg",
        "Amlodipine 5mg",
        "Aspirin 75mg",
        "Clopidogrel 75mg",
    ],
    "allergies": ["Penicillin", "Sulfonamides"],
    "biomarkers": {
        "cbc": [
            {
                "name": "Hemoglobin",
                "value": 11.2,
                "unit": "g/dL",
                "reference_range": "13.5-17.5",
                "status": "low",
            }
        ],
        "metabolic": [
            {
                "name": "HbA1c",
                "value": 8.9,
                "unit": "%",
                "reference_range": "< 7.0",
                "status": "high",
            },
            {
                "name": "Creatinine",
                "value": 1.4,
                "unit": "mg/dL",
                "reference_range": "0.7-1.2",
                "status": "high",
            },
            {
                "name": "eGFR",
                "value": 52,
                "unit": "mL/min",
                "reference_range": "> 60",
                "status": "low",
            },
        ],
        "lipid": [
            {
                "name": "LDL Cholesterol",
                "value": 142,
                "unit": "mg/dL",
                "reference_range": "< 100",
                "status": "high",
            },
            {
                "name": "HDL Cholesterol",
                "value": 38,
                "unit": "mg/dL",
                "reference_range": "> 40",
                "status": "low",
            },
        ],
    },
    "genomic_variants": {
        "variants": [
            {
                "gene": "CYP2C19",
                "variant": "*2/*2",
                "type": "SNP",
                "clinical_significance": "Poor Metabolizer",
                "drug_response": "Decreased activation of Clopidogrel",
                "source": "CPIC",
            }
        ],
        "pharmacogenomics": [],
    },
}

PRIYA = {
    "patient_id": "PAT-DEMO002",
    "name": "Priya Sharma",
    "age": 42,
    "gender": "Female",
    "dob": "1984-09-22",
    "blood_group": "O+",
    "weight_kg": 62,
    "height_cm": 165,
    "medical_history": ["Breast Cancer (Stage IIA)", "Hypothyroidism"],
    "current_medications": ["Levothyroxine 50mcg"],
    "allergies": ["No known allergies"],
    "biomarkers": {
        "tumor_markers": [
            {
                "name": "CA 15-3",
                "value": 45,
                "unit": "U/mL",
                "reference_range": "< 30",
                "status": "high",
            },
            {
                "name": "CEA",
                "value": 6.2,
                "unit": "ng/mL",
                "reference_range": "< 5.0",
                "status": "high",
            },
        ]
    },
    "genomic_variants": {
        "variants": [
            {
                "gene": "BRCA1",
                "variant": "c.5266dupC",
                "type": "Insertion",
                "clinical_significance": "Pathogenic",
                "drug_response": "PARP inhibitor sensitive",
                "source": "ClinVar VCV000017661",
            },
            {
                "gene": "PIK3CA",
                "variant": "H1047R",
                "type": "SNP",
                "clinical_significance": "Pathogenic",
                "drug_response": "Alpelisib sensitive",
                "source": "OncoKB",
            },
            {
                "gene": "TP53",
                "variant": "R248W",
                "type": "SNP",
                "clinical_significance": "Pathogenic",
                "drug_response": "Poor prognosis factor",
                "source": "COSMIC",
            },
        ]
    },
}

LIAM = {
    "patient_id": "PAT-DEMO003",
    "name": "Liam Chen",
    "age": 62,
    "gender": "Male",
    "dob": "1964-03-15",
    "blood_group": "A-",
    "weight_kg": 70,
    "height_cm": 175,
    "medical_history": ["Advanced Non-Small Cell Lung Cancer (NSCLC)"],
    "current_medications": ["Ondansetron 8mg"],
    "allergies": [],
    "biomarkers": {
        "tumor_markers": [
            {
                "name": "CEA",
                "value": 15.4,
                "unit": "ng/mL",
                "reference_range": "< 3.0",
                "status": "high",
            }
        ]
    },
    "genomic_variants": {
        "variants": [
            {
                "gene": "KRAS",
                "variant": "G12C",
                "type": "SNP",
                "clinical_significance": "Pathogenic",
                "drug_response": "Sotorasib sensitive",
                "source": "ClinVar VCV000037107",
            },
            {
                "gene": "EGFR",
                "variant": "Wild-type",
                "type": "Wild-type",
                "clinical_significance": "Benign",
                "drug_response": "TKI resistant",
                "source": "Standard Panel",
            },
        ]
    },
}

# ─── MOCK ANALYSES ────────────────────────────────────────────────────────────

MOCK_RAJESH_ANALYSIS = {
    "risk_score": 85,
    "risk_level": "critical",
    "recommendations": [
        {
            "drug": "Ticagrelor",
            "dosage": "90mg BID",
            "reasoning": "Patient is a CYP2C19 *2/*2 poor metabolizer. Clopidogrel will not be fully activated, significantly increasing the risk of major adverse cardiovascular events (MACE) such as stent thrombosis. Ticagrelor is not dependent on CYP2C19 for activation.",
            "confidence": 0.98,
            "evidence_level": "A",
        },
        {
            "drug": "Empagliflozin",
            "dosage": "10mg QD",
            "reasoning": "Patient has uncontrolled Type 2 Diabetes (HbA1c 8.9%) with established coronary artery disease and declining renal function (eGFR 52). SGLT-2 inhibitors reduce cardiovascular mortality and slow kidney disease progression.",
            "confidence": 0.95,
            "evidence_level": "A",
        },
    ],
    "drug_interactions": [
        {
            "drug_a": "Clopidogrel",
            "drug_b": "Genotype (CYP2C19 *2/*2)",
            "severity": "critical",
            "mechanism": "Loss-of-function alleles (*2/*2) result in poor metabolism of clopidogrel to its active form, severely reducing antiplatelet effect.",
            "recommendation": "FDA BLACK BOX WARNING: Consider use of another platelet P2Y12 inhibitor (e.g., prasugrel, ticagrelor).",
        }
    ],
    "explainability": {
        "factors": [
            {"factor": "Genomic Variant: CYP2C19 *2/*2", "weight": 0.45},
            {"factor": "HbA1c: 8.9% (Uncontrolled T2DM)", "weight": 0.25},
            {"factor": "eGFR: 52 mL/min (CKD Stage 3a)", "weight": 0.20},
            {"factor": "LDL Cholesterol: 142 mg/dL", "weight": 0.10},
        ]
    },
    "clinical_evidence": [
        {
            "title": "CPIC Guideline for Clopidogrel and CYP2C19",
            "summary": "Recommends avoiding clopidogrel in poor metabolizers due to increased risk of cardiovascular events.",
            "url": "https://cpicpgx.org/guidelines/",
        },
        {
            "title": "EMPA-REG OUTCOME Trial",
            "summary": "Empagliflozin significantly reduced cardiovascular death in patients with type 2 diabetes and high cardiovascular risk.",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26378978/",
        },
    ],
    "ai_reasoning": "The patient presents with poorly controlled T2DM and CAD. Crucially, pharmacogenomic testing reveals CYP2C19 *2/*2 status, meaning the current Clopidogrel therapy is ineffective (FDA Black Box Warning). Immediate switch to Ticagrelor is required. Addition of an SGLT-2 inhibitor is recommended for dual cardioprotection and nephroprotection.",
}

MOCK_PRIYA_ANALYSIS = {
    "risk_score": 75,
    "risk_level": "high",
    "recommendations": [
        {
            "drug": "Olaparib",
            "dosage": "300mg BID",
            "reasoning": "Patient harbors a pathogenic germline BRCA1 mutation (c.5266dupC). PARP inhibitors like Olaparib show significant progression-free survival benefits in BRCA-mutated breast cancer.",
            "confidence": 0.96,
            "evidence_level": "A",
        },
        {
            "drug": "Alpelisib + Fulvestrant",
            "dosage": "300mg QD (Alpelisib)",
            "reasoning": "Presence of PIK3CA H1047R mutation indicates likely benefit from PI3K inhibition if the tumor is HR-positive/HER2-negative, following progression on endocrine therapy.",
            "confidence": 0.88,
            "evidence_level": "B",
        },
    ],
    "drug_interactions": [
        {
            "drug_a": "Olaparib",
            "drug_b": "CYP3A Inhibitors/Inducers",
            "severity": "moderate",
            "mechanism": "Olaparib is primarily metabolized by CYP3A. Concomitant use with strong CYP3A inhibitors/inducers should be avoided.",
            "recommendation": "Monitor current and future medications for CYP3A4 pathway overlap.",
        }
    ],
    "explainability": {
        "factors": [
            {"factor": "Genomic Variant: BRCA1 Pathogenic", "weight": 0.50},
            {"factor": "Genomic Variant: PIK3CA H1047R", "weight": 0.30},
            {"factor": "Elevated CA 15-3 (45 U/mL)", "weight": 0.15},
            {"factor": "Elevated CEA (6.2 ng/mL)", "weight": 0.05},
        ]
    },
    "clinical_evidence": [
        {
            "title": "OlympiAD Trial (Olaparib)",
            "summary": "Olaparib provided a significant benefit over standard therapy in patients with HER2-negative metastatic breast cancer and a germline BRCA mutation.",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28581900/",
        },
        {
            "title": "SOLAR-1 Trial (Alpelisib)",
            "summary": "Alpelisib-fulvestrant prolonged progression-free survival among patients with PIK3CA-mutated, HR-positive, HER2-negative advanced breast cancer.",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31166679/",
        },
    ],
    "ai_reasoning": "The patient has Stage IIA Breast Cancer with two highly actionable driver mutations. The BRCA1 mutation strongly supports the use of PARP inhibitors (Olaparib) for targeted synthetic lethality. Furthermore, the PIK3CA mutation opens a secondary targeted pathway (Alpelisib) depending on HR/HER2 status. Tumor markers indicate active disease requiring targeted systemic intervention.",
}

MOCK_LIAM_ANALYSIS = {
    "risk_score": 90,
    "risk_level": "critical",
    "recommendations": [
        {
            "drug": "Sotorasib",
            "dosage": "960mg QD",
            "reasoning": "Patient harbors a KRAS G12C mutation in advanced NSCLC. Sotorasib is a targeted KRAS G12C inhibitor that shows strong efficacy in this specific molecular subset.",
            "confidence": 0.94,
            "evidence_level": "A",
        }
    ],
    "drug_interactions": [],
    "explainability": {
        "factors": [
            {"factor": "Genomic Variant: KRAS G12C", "weight": 0.70},
            {"factor": "Genomic Variant: EGFR Wild-type", "weight": 0.20},
            {"factor": "Elevated CEA (15.4 ng/mL)", "weight": 0.10},
        ]
    },
    "clinical_evidence": [
        {
            "title": "CodeBreaK 100 Trial (Sotorasib)",
            "summary": "Sotorasib demonstrated a durable objective response rate in patients with heavily pretreated KRAS p.G12C-mutated NSCLC.",
            "url": "https://pubmed.ncbi.nlm.nih.gov/34081841/",
        }
    ],
    "ai_reasoning": "The patient has advanced NSCLC driven by a KRAS G12C mutation. Since EGFR is wild-type, EGFR TKIs are not indicated. The KRAS G12C mutation specifically warrants targeted therapy with Sotorasib. No significant drug interactions were found with current medications.",
}


def seed_db():
    print("Initializing Database...")
    init_db()
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(PatientDB).count() > 0:
            print("Database already contains patients. Dropping and re-seeding...")
            db.query(PatientDB).delete()
            db.query(AnalysisDB).delete()
            db.commit()

        # Seed Patients
        print("Seeding patients...")
        p1 = PatientDB(**RAJESH)
        p1.contact = "555-0100"
        p1.email = "rajesh.kumar@example.com"

        p2 = PatientDB(**PRIYA)
        p2.contact = "555-0101"
        p2.email = "priya.sharma@example.com"

        db.add(p1)
        db.add(p2)
        p3 = PatientDB(**LIAM)
        p3.contact = "555-0102"
        p3.email = "liam.chen@example.com"
        db.add(p3)
        db.commit()

        # Seed Analyses
        print("Seeding analyses...")
        a1 = AnalysisDB(
            analysis_id=str(uuid.uuid4()),
            patient_id="PAT-DEMO001",
            **MOCK_RAJESH_ANALYSIS,
        )

        a2 = AnalysisDB(
            analysis_id=str(uuid.uuid4()),
            patient_id="PAT-DEMO002",
            **MOCK_PRIYA_ANALYSIS,
        )

        db.add(a1)
        db.add(a2)
        a3 = AnalysisDB(
            analysis_id=str(uuid.uuid4()),
            patient_id="PAT-DEMO003",
            **MOCK_LIAM_ANALYSIS,
        )
        db.add(a3)
        db.commit()

        print("Successfully seeded the database!")

    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    seed_db()
