import os
import uuid
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import get_db, init_db, PatientDB, AnalysisDB
from models import (
    PatientCreate,
    PatientResponse,
    AnalysisRequest,
    AnalysisResponse,
    DashboardStats,
)
from ai_service import generate_analysis, build_analysis_response
import json
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="PrecisionAI API",
    description="Personalized Treatment Intelligence Platform — Agilisium Prototype",
    version="1.0.0",
    docs_url="/docs",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "*"
    ],  # Allow all origins for local development to prevent port mismatch issues
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    init_db()


# ─── Health Check ─────────────────────────────────────────────────────────────


@app.get("/health")
def health():
    return {"status": "healthy", "service": "PrecisionAI API", "version": "1.0.0"}


# ─── Dashboard ────────────────────────────────────────────────────────────────


@app.get("/dashboard", response_model=DashboardStats)
def get_dashboard(db: Session = Depends(get_db)):
    patients = db.query(PatientDB).all()
    analyses = db.query(AnalysisDB).all()

    risk_distribution = {"low": 0, "moderate": 0, "high": 0, "critical": 0}
    total_risk = 0

    for a in analyses:
        level = a.risk_level or "moderate"
        if level in risk_distribution:
            risk_distribution[level] += 1
        total_risk += a.risk_score or 50

    avg_risk = round(total_risk / len(analyses), 1) if analyses else 0
    high_risk = risk_distribution["high"] + risk_distribution["critical"]

    condition_counts = {}
    for p in patients:
        for condition in p.medical_history or []:
            condition_counts[condition] = condition_counts.get(condition, 0) + 1

    top_conditions = sorted(
        [{"condition": k, "count": v} for k, v in condition_counts.items()],
        key=lambda x: x["count"],
        reverse=True,
    )[:5]

    recent_activity = [
        {
            "type": "analysis",
            "patient_id": a.patient_id,
            "risk_level": a.risk_level,
            "timestamp": a.created_at.isoformat() if a.created_at else None,
        }
        for a in sorted(
            analyses, key=lambda x: x.created_at or datetime.min, reverse=True
        )[:5]
    ]

    return DashboardStats(
        total_patients=len(patients),
        analyses_today=len(analyses),
        high_risk_patients=high_risk,
        avg_risk_score=avg_risk,
        top_conditions=top_conditions,
        risk_distribution=risk_distribution,
        recent_activity=recent_activity,
    )


# ─── Patients ─────────────────────────────────────────────────────────────────


@app.post("/patients", response_model=dict, status_code=201)
def create_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    patient_id = f"PAT-{str(uuid.uuid4())[:8].upper()}"
    db_patient = PatientDB(
        patient_id=patient_id,
        **{
            k: (v.model_dump() if hasattr(v, "model_dump") else v)
            for k, v in patient.model_dump().items()
        },
    )
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)
    return {"patient_id": patient_id, "message": "Patient created successfully"}


@app.get("/patients", response_model=list)
def list_patients(skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    patients = db.query(PatientDB).offset(skip).limit(limit).all()
    return [
        {
            "id": p.id,
            "patient_id": p.patient_id,
            "name": p.name,
            "age": p.age,
            "gender": p.gender,
            "dob": p.dob,
            "blood_group": p.blood_group,
            "weight_kg": p.weight_kg,
            "height_cm": p.height_cm,
            "contact": p.contact,
            "email": p.email,
            "medical_history": p.medical_history or [],
            "current_medications": p.current_medications or [],
            "allergies": p.allergies or [],
            "biomarkers": p.biomarkers or {},
            "genomic_variants": p.genomic_variants or {},
            "created_at": p.created_at.isoformat() if p.created_at else None,
        }
        for p in patients
    ]


@app.get("/patients/{patient_id}")
def get_patient(patient_id: str, db: Session = Depends(get_db)):
    patient = db.query(PatientDB).filter(PatientDB.patient_id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return {
        "id": patient.id,
        "patient_id": patient.patient_id,
        "name": patient.name,
        "age": patient.age,
        "gender": patient.gender,
        "dob": patient.dob,
        "blood_group": patient.blood_group,
        "weight_kg": patient.weight_kg,
        "height_cm": patient.height_cm,
        "contact": patient.contact,
        "email": patient.email,
        "medical_history": patient.medical_history or [],
        "current_medications": patient.current_medications or [],
        "allergies": patient.allergies or [],
        "biomarkers": patient.biomarkers or {},
        "genomic_variants": patient.genomic_variants or {},
        "created_at": patient.created_at.isoformat() if patient.created_at else None,
    }


@app.delete("/patients/{patient_id}")
def delete_patient(patient_id: str, db: Session = Depends(get_db)):
    patient = db.query(PatientDB).filter(PatientDB.patient_id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    db.delete(patient)
    db.commit()
    return {"message": "Patient deleted"}


# ─── Analysis ─────────────────────────────────────────────────────────────────


@app.post("/analysis", response_model=dict)
async def run_analysis(request: AnalysisRequest, db: Session = Depends(get_db)):
    patient = (
        db.query(PatientDB).filter(PatientDB.patient_id == request.patient_id).first()
    )
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    patient_dict = {
        "name": patient.name,
        "age": patient.age,
        "gender": patient.gender,
        "blood_group": patient.blood_group,
        "weight_kg": patient.weight_kg,
        "height_cm": patient.height_cm,
        "medical_history": patient.medical_history or [],
        "current_medications": patient.current_medications or [],
        "allergies": patient.allergies or [],
        "biomarkers": patient.biomarkers or {},
        "genomic_variants": patient.genomic_variants or {},
    }

    try:
        # Check if OpenAI key exists
        if (
            not os.getenv("OPENAI_API_KEY")
            or os.getenv("OPENAI_API_KEY") == "sk-your-key-here"
        ):
            print(
                "No valid OpenAI key found. Falling back to pre-computed mock analysis from database."
            )
            # Fetch the latest analysis from DB for this patient
            db_analysis = (
                db.query(AnalysisDB)
                .filter(AnalysisDB.patient_id == request.patient_id)
                .order_by(AnalysisDB.created_at.desc())
                .first()
            )
            if not db_analysis:
                raise Exception(
                    "No mock analysis found in database. Run seed_data.py first."
                )

            return {
                "analysis_id": db_analysis.analysis_id,
                "patient_id": db_analysis.patient_id,
                "risk_assessment": {
                    "overall_score": db_analysis.risk_score,
                    "risk_level": db_analysis.risk_level,
                },
                "recommendations": db_analysis.recommendations,
                "drug_interactions": db_analysis.drug_interactions,
                "explainability": db_analysis.explainability,
                "clinical_evidence": db_analysis.clinical_evidence,
                "ai_summary": db_analysis.ai_reasoning,
            }

        # Otherwise run live AI
        analysis_data = await generate_analysis(patient_dict, request)
        analysis_response = build_analysis_response(analysis_data, request.patient_id)

        db_analysis = AnalysisDB(
            analysis_id=analysis_response.analysis_id,
            patient_id=request.patient_id,
            risk_score=analysis_response.risk_assessment.overall_score,
            risk_level=analysis_response.risk_assessment.risk_level,
            recommendations=[r.model_dump() for r in analysis_response.recommendations],
            drug_interactions=[
                d.model_dump() for d in analysis_response.drug_interactions
            ],
            explainability=[e.model_dump() for e in analysis_response.explainability],
            clinical_evidence=[
                c.model_dump() for c in analysis_response.clinical_evidence
            ],
            ai_reasoning=analysis_response.ai_summary,
        )
        db.add(db_analysis)
        db.commit()

        return analysis_response.model_dump()

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@app.get("/analysis/{patient_id}/history")
def get_analysis_history(patient_id: str, db: Session = Depends(get_db)):
    analyses = (
        db.query(AnalysisDB)
        .filter(AnalysisDB.patient_id == patient_id)
        .order_by(AnalysisDB.created_at.desc())
        .all()
    )

    return [
        {
            "analysis_id": a.analysis_id,
            "risk_score": a.risk_score,
            "risk_level": a.risk_level,
            "created_at": a.created_at.isoformat() if a.created_at else None,
        }
        for a in analyses
    ]


# ─── Demo Data Seeder ─────────────────────────────────────────────────────────


@app.post("/seed-demo")
def seed_demo_data(db: Session = Depends(get_db)):
    """Seed demo patients for prototype demonstration"""
    demo_patients = [
        {
            "patient_id": "PAT-DEMO001",
            "name": "Rajesh Kumar",
            "age": 58,
            "gender": "Male",
            "dob": "1966-03-15",
            "blood_group": "B+",
            "weight_kg": 78,
            "height_cm": 172,
            "medical_history": [
                "Type 2 Diabetes",
                "Hypertension",
                "Coronary Artery Disease",
            ],
            "current_medications": [
                "Metformin 1000mg",
                "Amlodipine 5mg",
                "Aspirin 75mg",
                "Atorvastatin 40mg",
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
                    },
                    {
                        "name": "WBC",
                        "value": 8.4,
                        "unit": "×10³/μL",
                        "reference_range": "4.5-11.0",
                        "status": "normal",
                    },
                    {
                        "name": "Platelets",
                        "value": 245,
                        "unit": "×10³/μL",
                        "reference_range": "150-400",
                        "status": "normal",
                    },
                ],
                "metabolic": [
                    {
                        "name": "HbA1c",
                        "value": 8.9,
                        "unit": "%",
                        "reference_range": "<7.0",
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
                        "unit": "mL/min/1.73m²",
                        "reference_range": ">60",
                        "status": "low",
                    },
                ],
                "lipid": [
                    {
                        "name": "LDL Cholesterol",
                        "value": 142,
                        "unit": "mg/dL",
                        "reference_range": "<100",
                        "status": "high",
                    },
                    {
                        "name": "HDL Cholesterol",
                        "value": 38,
                        "unit": "mg/dL",
                        "reference_range": ">40",
                        "status": "low",
                    },
                    {
                        "name": "Triglycerides",
                        "value": 210,
                        "unit": "mg/dL",
                        "reference_range": "<150",
                        "status": "high",
                    },
                ],
            },
            "genomic_variants": {
                "variants": [
                    {
                        "gene": "CYP2C19",
                        "variant": "*2/*2",
                        "type": "SNP",
                        "clinical_significance": "Pathogenic",
                        "drug_response": "Poor metabolizer of clopidogrel",
                    },
                    {
                        "gene": "SLCO1B1",
                        "variant": "c.521T>C",
                        "type": "SNP",
                        "clinical_significance": "Likely Pathogenic",
                        "drug_response": "Increased statin myopathy risk",
                    },
                    {
                        "gene": "APOE",
                        "variant": "ε4/ε3",
                        "type": "SNP",
                        "clinical_significance": "VUS",
                        "drug_response": "Elevated cardiovascular risk",
                    },
                ],
                "pharmacogenomics": [
                    {
                        "gene": "CYP2C19",
                        "phenotype": "Poor Metabolizer",
                        "implication": "Avoid clopidogrel, use prasugrel or ticagrelor",
                    },
                    {
                        "gene": "SLCO1B1",
                        "phenotype": "Intermediate Function",
                        "implication": "Start with low-dose statin, monitor for myopathy",
                    },
                ],
                "mutation_burden": 2.3,
                "microsatellite_status": "MSS",
            },
        },
        {
            "patient_id": "PAT-DEMO002",
            "name": "Priya Sharma",
            "age": 42,
            "gender": "Female",
            "dob": "1982-07-22",
            "blood_group": "O+",
            "weight_kg": 65,
            "height_cm": 158,
            "medical_history": [
                "Breast Cancer Stage II",
                "Hypothyroidism",
                "BRCA1 Mutation",
            ],
            "current_medications": [
                "Levothyroxine 75mcg",
                "Tamoxifen 20mg",
                "Calcium + Vitamin D",
            ],
            "allergies": ["Latex"],
            "biomarkers": {
                "tumor_markers": [
                    {
                        "name": "CA 15-3",
                        "value": 48.2,
                        "unit": "U/mL",
                        "reference_range": "<30",
                        "status": "high",
                    },
                    {
                        "name": "CEA",
                        "value": 6.8,
                        "unit": "ng/mL",
                        "reference_range": "<5",
                        "status": "high",
                    },
                    {
                        "name": "CA 125",
                        "value": 18.4,
                        "unit": "U/mL",
                        "reference_range": "<35",
                        "status": "normal",
                    },
                ],
                "metabolic": [
                    {
                        "name": "TSH",
                        "value": 0.8,
                        "unit": "mIU/L",
                        "reference_range": "0.4-4.0",
                        "status": "normal",
                    },
                    {
                        "name": "ALT",
                        "value": 28,
                        "unit": "U/L",
                        "reference_range": "7-40",
                        "status": "normal",
                    },
                    {
                        "name": "Vitamin D",
                        "value": 22,
                        "unit": "ng/mL",
                        "reference_range": "30-100",
                        "status": "low",
                    },
                ],
            },
            "genomic_variants": {
                "variants": [
                    {
                        "gene": "BRCA1",
                        "variant": "c.5266dupC",
                        "type": "Indel",
                        "clinical_significance": "Pathogenic",
                        "drug_response": "PARP inhibitor sensitive",
                    },
                    {
                        "gene": "PIK3CA",
                        "variant": "H1047R",
                        "type": "SNP",
                        "clinical_significance": "Pathogenic",
                        "drug_response": "Alpelisib potentially beneficial",
                    },
                    {
                        "gene": "ESR1",
                        "variant": "WT",
                        "type": "SNP",
                        "clinical_significance": "Benign",
                        "drug_response": "ER positive, tamoxifen responsive",
                    },
                ],
                "pharmacogenomics": [
                    {
                        "gene": "BRCA1",
                        "phenotype": "Pathogenic",
                        "implication": "PARP inhibitor (Olaparib) eligible",
                    },
                    {
                        "gene": "PIK3CA",
                        "phenotype": "Activating Mutation",
                        "implication": "Consider alpelisib + fulvestrant",
                    },
                ],
                "mutation_burden": 8.7,
                "microsatellite_status": "MSS",
            },
        },
    ]

    for pd in demo_patients:
        existing = (
            db.query(PatientDB).filter(PatientDB.patient_id == pd["patient_id"]).first()
        )
        if not existing:
            db_patient = PatientDB(**pd)
            db.add(db_patient)

    db.commit()
    return {
        "message": "Demo data seeded successfully",
        "patients": [p["patient_id"] for p in demo_patients],
    }
