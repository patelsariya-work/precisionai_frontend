from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# ─── Biomarker Models ────────────────────────────────────────────────────────


class Biomarker(BaseModel):
    name: str
    value: float
    unit: str
    reference_range: str
    status: str  # normal | high | low | critical


class BiomarkerPanel(BaseModel):
    cbc: Optional[List[Biomarker]] = []
    metabolic: Optional[List[Biomarker]] = []
    lipid: Optional[List[Biomarker]] = []
    tumor_markers: Optional[List[Biomarker]] = []
    inflammatory: Optional[List[Biomarker]] = []


# ─── Genomic Models ──────────────────────────────────────────────────────────


class GenomicVariant(BaseModel):
    gene: str
    variant: str
    type: str  # SNP | CNV | Fusion | Indel
    clinical_significance: str  # Pathogenic | Likely Pathogenic | VUS | Benign
    drug_response: Optional[str] = None
    frequency: Optional[float] = None


class GenomicProfile(BaseModel):
    variants: List[GenomicVariant] = []
    pharmacogenomics: Optional[List[Dict[str, Any]]] = []
    mutation_burden: Optional[float] = None
    microsatellite_status: Optional[str] = None


# ─── Patient Models ───────────────────────────────────────────────────────────


class PatientCreate(BaseModel):
    name: str
    age: int
    gender: str
    dob: str
    blood_group: Optional[str] = None
    weight_kg: Optional[float] = None
    height_cm: Optional[float] = None
    contact: Optional[str] = None
    email: Optional[str] = None
    medical_history: Optional[List[str]] = []
    current_medications: Optional[List[str]] = []
    allergies: Optional[List[str]] = []
    biomarkers: Optional[BiomarkerPanel] = None
    genomic_variants: Optional[GenomicProfile] = None


class PatientResponse(PatientCreate):
    id: int
    patient_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ─── Analysis Models ──────────────────────────────────────────────────────────


class AnalysisRequest(BaseModel):
    patient_id: str
    chief_complaint: str
    additional_context: Optional[str] = None
    urgency: Optional[str] = "routine"  # routine | urgent | emergency


class DrugInteraction(BaseModel):
    drug_a: str
    drug_b: str
    severity: str  # minor | moderate | major | contraindicated
    mechanism: str
    clinical_effect: str
    recommendation: str


class TreatmentRecommendation(BaseModel):
    priority: int
    drug_name: str
    drug_class: str
    dosage: str
    frequency: str
    duration: str
    rationale: str
    confidence_score: float
    evidence_level: str  # A | B | C | D
    genomic_basis: Optional[str] = None
    monitoring_parameters: List[str] = []


class ExplainabilityFactor(BaseModel):
    factor: str
    weight: float
    direction: str  # positive | negative | neutral
    explanation: str


class ClinicalEvidence(BaseModel):
    study_name: str
    publication: str
    year: int
    evidence_type: str
    finding: str
    relevance: str


class RiskAssessment(BaseModel):
    overall_score: float  # 0-100
    risk_level: str  # low | moderate | high | critical
    cardiovascular_risk: float
    renal_risk: float
    hepatic_risk: float
    drug_interaction_risk: float
    genomic_risk: float
    contributing_factors: List[str]


class AnalysisResponse(BaseModel):
    analysis_id: str
    patient_id: str
    risk_assessment: RiskAssessment
    recommendations: List[TreatmentRecommendation]
    drug_interactions: List[DrugInteraction]
    explainability: List[ExplainabilityFactor]
    clinical_evidence: List[ClinicalEvidence]
    ai_summary: str
    next_steps: List[str]
    follow_up_timeline: str
    created_at: datetime


# ─── Dashboard Models ─────────────────────────────────────────────────────────


class DashboardStats(BaseModel):
    total_patients: int
    analyses_today: int
    high_risk_patients: int
    avg_risk_score: float
    top_conditions: List[Dict[str, Any]]
    risk_distribution: Dict[str, int]
    recent_activity: List[Dict[str, Any]]
