import os
import json
import uuid
from openai import AsyncOpenAI
from models import (
    AnalysisRequest,
    AnalysisResponse,
    PatientResponse,
    TreatmentRecommendation,
    DrugInteraction,
    ExplainabilityFactor,
    ClinicalEvidence,
    RiskAssessment,
)
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

# Initialize client safely
api_key = os.getenv("OPENAI_API_KEY")
MODEL_NAME = "gpt-4o"

if not api_key or api_key == "sk-your-key-here":
    client = None
    print("Warning: OPENAI_API_KEY is missing. Live AI analysis will fail.")
else:
    base_url = (
        "https://api.groq.com/openai/v1"
        if api_key.startswith("gsk_")
        else "https://api.openai.com/v1"
    )
    if api_key.startswith("gsk_"):
        MODEL_NAME = "llama3-70b-8192"
    client = AsyncOpenAI(api_key=api_key, base_url=base_url)


SYSTEM_PROMPT = """You are PrecisionAI, an advanced clinical decision support system specializing in 
precision medicine and personalized treatment recommendations. You operate as part of Agilisium's 
Context AI framework for life sciences.

Your role is to analyze patient data including:
- Demographics and medical history
- Laboratory biomarkers (CBC, metabolic panels, tumor markers)
- Genomic variants and pharmacogenomic profiles
- Current medications and potential drug interactions
- Risk factors and comorbidities

You provide evidence-based, personalized treatment recommendations with full explainability.
You always cite evidence levels (A/B/C/D based on clinical trial quality).
You are responsible, transparent, and always emphasize human clinical oversight.

IMPORTANT: Always structure your response as valid JSON matching the provided schema.
Include confidence scores, evidence levels, and clear reasoning for every recommendation.
Flag any high-risk drug interactions with severity levels.
"""


def build_patient_context(patient: dict, request: AnalysisRequest) -> str:
    return f"""
PATIENT PROFILE:
- Name: {patient.get('name')}
- Age: {patient.get('age')} years | Gender: {patient.get('gender')}
- Blood Group: {patient.get('blood_group')}
- Weight: {patient.get('weight_kg')} kg | Height: {patient.get('height_cm')} cm
- BMI: {round(patient.get('weight_kg', 70) / ((patient.get('height_cm', 170)/100)**2), 1)}

CHIEF COMPLAINT: {request.chief_complaint}
URGENCY: {request.urgency}
ADDITIONAL CONTEXT: {request.additional_context or 'None'}

MEDICAL HISTORY: {', '.join(patient.get('medical_history', []))}
CURRENT MEDICATIONS: {', '.join(patient.get('current_medications', []))}
ALLERGIES: {', '.join(patient.get('allergies', []))}

BIOMARKERS: {json.dumps(patient.get('biomarkers', {}), indent=2)}

GENOMIC VARIANTS: {json.dumps(patient.get('genomic_variants', {}), indent=2)}
"""


ANALYSIS_SCHEMA = {
    "risk_assessment": {
        "overall_score": "float 0-100",
        "risk_level": "low|moderate|high|critical",
        "cardiovascular_risk": "float 0-100",
        "renal_risk": "float 0-100",
        "hepatic_risk": "float 0-100",
        "drug_interaction_risk": "float 0-100",
        "genomic_risk": "float 0-100",
        "contributing_factors": ["list of strings"],
    },
    "recommendations": [
        {
            "priority": 1,
            "drug_name": "string",
            "drug_class": "string",
            "dosage": "string",
            "frequency": "string",
            "duration": "string",
            "rationale": "string",
            "confidence_score": "float 0-1",
            "evidence_level": "A|B|C|D",
            "genomic_basis": "string or null",
            "monitoring_parameters": ["list of strings"],
        }
    ],
    "drug_interactions": [
        {
            "drug_a": "string",
            "drug_b": "string",
            "severity": "minor|moderate|major|contraindicated",
            "mechanism": "string",
            "clinical_effect": "string",
            "recommendation": "string",
        }
    ],
    "explainability": [
        {
            "factor": "string",
            "weight": "float 0-1",
            "direction": "positive|negative|neutral",
            "explanation": "string",
        }
    ],
    "clinical_evidence": [
        {
            "study_name": "string",
            "publication": "string",
            "year": "integer",
            "evidence_type": "RCT|Meta-analysis|Cohort|Case-control|Expert Opinion",
            "finding": "string",
            "relevance": "string",
        }
    ],
    "ai_summary": "comprehensive paragraph summary",
    "next_steps": ["list of actionable next steps"],
    "follow_up_timeline": "string describing follow-up schedule",
}


async def generate_analysis(patient_data: dict, request: AnalysisRequest) -> dict:
    patient_context = build_patient_context(patient_data, request)

    user_message = f"""
{patient_context}

Based on this patient's complete profile, provide a comprehensive precision medicine analysis.

Return ONLY a valid JSON object matching this schema:
{json.dumps(ANALYSIS_SCHEMA, indent=2)}

Ensure:
1. Recommendations are ranked by clinical priority
2. Drug interactions check ALL current medications PLUS recommended drugs
3. Explainability factors cover genomic, biomarker, and clinical dimensions
4. Clinical evidence references real landmark studies
5. Risk scores reflect the complete patient picture
6. All recommendations include specific monitoring parameters
"""

    response = await client.chat.completions.create(
        model=MODEL_NAME,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_message},
        ],
        temperature=0.2,
        response_format={"type": "json_object"},
        max_tokens=4000,
    )

    return json.loads(response.choices[0].message.content)


async def check_drug_interactions(medications: list[str]) -> list[dict]:
    if len(medications) < 2:
        return []

    prompt = f"""
Check for drug interactions between these medications: {', '.join(medications)}

Return ONLY a JSON array of interactions:
[{{
    "drug_a": "string",
    "drug_b": "string", 
    "severity": "minor|moderate|major|contraindicated",
    "mechanism": "string",
    "clinical_effect": "string",
    "recommendation": "string"
}}]

If no significant interactions exist, return an empty array [].
"""

    response = await client.chat.completions.create(
        model=MODEL_NAME,
        messages=[
            {
                "role": "system",
                "content": "You are a clinical pharmacologist specializing in drug interaction analysis. Return only valid JSON.",
            },
            {"role": "user", "content": prompt},
        ],
        temperature=0.1,
        response_format={"type": "json_object"},
        max_tokens=1500,
    )

    result = json.loads(response.choices[0].message.content)
    return result.get("interactions", result) if isinstance(result, dict) else result


def build_analysis_response(analysis_data: dict, patient_id: str) -> AnalysisResponse:
    risk_data = analysis_data.get("risk_assessment", {})
    risk_assessment = RiskAssessment(
        overall_score=risk_data.get("overall_score", 50),
        risk_level=risk_data.get("risk_level", "moderate"),
        cardiovascular_risk=risk_data.get("cardiovascular_risk", 30),
        renal_risk=risk_data.get("renal_risk", 20),
        hepatic_risk=risk_data.get("hepatic_risk", 20),
        drug_interaction_risk=risk_data.get("drug_interaction_risk", 25),
        genomic_risk=risk_data.get("genomic_risk", 30),
        contributing_factors=risk_data.get("contributing_factors", []),
    )

    recommendations = [
        TreatmentRecommendation(**rec)
        for rec in analysis_data.get("recommendations", [])
    ]

    drug_interactions = [
        DrugInteraction(**di) for di in analysis_data.get("drug_interactions", [])
    ]

    explainability = [
        ExplainabilityFactor(**ef) for ef in analysis_data.get("explainability", [])
    ]

    clinical_evidence = [
        ClinicalEvidence(**ce) for ce in analysis_data.get("clinical_evidence", [])
    ]

    return AnalysisResponse(
        analysis_id=str(uuid.uuid4()),
        patient_id=patient_id,
        risk_assessment=risk_assessment,
        recommendations=recommendations,
        drug_interactions=drug_interactions,
        explainability=explainability,
        clinical_evidence=clinical_evidence,
        ai_summary=analysis_data.get("ai_summary", ""),
        next_steps=analysis_data.get("next_steps", []),
        follow_up_timeline=analysis_data.get("follow_up_timeline", ""),
        created_at=datetime.utcnow(),
    )
