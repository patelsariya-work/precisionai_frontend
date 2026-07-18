# -*- coding: utf-8 -*-
with open('backend/seed_data.py', 'r', encoding='utf-8') as f:
    content = f.read()

LIAM = '''LIAM = {
    "patient_id": "PAT-DEMO003",
    "name": "Liam Chen",
    "age": 62,
    "gender": "Male",
    "dob": "1964-03-15",
    "blood_group": "A-",
    "weight_kg": 70,
    "height_cm": 175,
    "medical_history": [
        "Advanced Non-Small Cell Lung Cancer (NSCLC)"
    ],
    "current_medications": [
        "Ondansetron 8mg"
    ],
    "allergies": [],
    "biomarkers": {
        "tumor_markers": [
            {"name": "CEA", "value": 15.4, "unit": "ng/mL", "reference_range": "< 3.0", "status": "high"}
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
                "source": "ClinVar VCV000037107"
            },
            {
                "gene": "EGFR",
                "variant": "Wild-type",
                "type": "Wild-type",
                "clinical_significance": "Benign",
                "drug_response": "TKI resistant",
                "source": "Standard Panel"
            }
        ]
    }
}'''

MOCK_LIAM_ANALYSIS = '''MOCK_LIAM_ANALYSIS = {
    "risk_score": 90,
    "risk_level": "critical",
    "recommendations": [
        {
            "drug": "Sotorasib",
            "dosage": "960mg QD",
            "reasoning": "Patient harbors a KRAS G12C mutation in advanced NSCLC. Sotorasib is a targeted KRAS G12C inhibitor that shows strong efficacy in this specific molecular subset.",
            "confidence": 0.94,
            "evidence_level": "A"
        }
    ],
    "drug_interactions": [],
    "explainability": {
        "factors": [
            {"factor": "Genomic Variant: KRAS G12C", "weight": 0.70},
            {"factor": "Genomic Variant: EGFR Wild-type", "weight": 0.20},
            {"factor": "Elevated CEA (15.4 ng/mL)", "weight": 0.10}
        ]
    },
    "clinical_evidence": [
        {
            "title": "CodeBreaK 100 Trial (Sotorasib)",
            "summary": "Sotorasib demonstrated a durable objective response rate in patients with heavily pretreated KRAS p.G12C-mutated NSCLC.",
            "url": "https://pubmed.ncbi.nlm.nih.gov/34081841/"
        }
    ],
    "ai_reasoning": "The patient has advanced NSCLC driven by a KRAS G12C mutation. Since EGFR is wild-type, EGFR TKIs are not indicated. The KRAS G12C mutation specifically warrants targeted therapy with Sotorasib. No significant drug interactions were found with current medications."
}'''

content = content.replace('# ─── MOCK ANALYSES ────────────────────────────────────────────────────────────', LIAM + '\n\n# ─── MOCK ANALYSES ────────────────────────────────────────────────────────────')
content = content.replace('def seed_db():', MOCK_LIAM_ANALYSIS + '\n\ndef seed_db():')
content = content.replace('db.add(p2)', 'db.add(p2)\n        p3 = PatientDB(**LIAM)\n        p3.contact = "555-0102"\n        p3.email = "liam.chen@example.com"\n        db.add(p3)')
content = content.replace('db.add(a2)', 'db.add(a2)\n        a3 = AnalysisDB(analysis_id=str(uuid.uuid4()), patient_id="PAT-DEMO003", **MOCK_LIAM_ANALYSIS)\n        db.add(a3)')

with open('backend/seed_data.py', 'w', encoding='utf-8') as f:
    f.write(content)

print("seed_data.py updated.")
