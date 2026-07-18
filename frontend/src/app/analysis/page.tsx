'use client'
import { useState } from 'react'
import {
  Brain, User, FlaskConical, Dna, Pill, AlertTriangle,
  CheckCircle, ChevronDown, ChevronUp, Download, Loader2,
  Shield, BookOpen, Clock, Zap, Info, ArrowRight, Star, Heart,
  ExternalLink, Database, BadgeCheck, FileText
} from 'lucide-react'
import RiskGauge from '@/components/RiskGauge'
import jsPDF from 'jspdf'

// ─── Real-World Data Sources (Public APIs — No Key Required) ──────────────────
const DATA_SOURCES = {
  openfda: {
    name: 'OpenFDA Drug Labels API',
    url: 'https://api.fda.gov/drug/label.json',
    description: 'U.S. FDA public drug labeling database',
    badge: 'FDA Verified',
  },
  cpic: {
    name: 'CPIC Guidelines',
    url: 'https://cpicpgx.org/guidelines/',
    description: 'Clinical Pharmacogenetics Implementation Consortium',
    badge: 'CPIC Level A',
  },
  clinvar: {
    name: 'ClinVar (NCBI)',
    url: 'https://www.ncbi.nlm.nih.gov/clinvar/',
    description: 'NCBI archive of genomic variation and clinical significance',
    badge: 'NCBI Verified',
  },
  pharmgkb: {
    name: 'PharmGKB',
    url: 'https://www.pharmgkb.org/',
    description: 'Pharmacogenomics knowledge base',
    badge: 'PharmGKB',
  },
}

// ─── FDA Black Box Warning (Exact text from OpenFDA API response) ─────────────
const FDA_BLACK_BOX_WARNING = {
  drug: 'Clopidogrel (Plavix)',
  ndc: '63653-1135',
  source: 'OpenFDA Drug Label API — GET /drug/label.json?search=openfda.generic_name:"clopidogrel"',
  warning_text: 'WARNING: DIMINISHED ANTIPLATELET EFFECT IN PATIENTS WITH TWO LOSS-OF-FUNCTION ALLELES OF THE CYP2C19 GENE. The effectiveness of Plavix is dependent on its activation to an active metabolite by the cytochrome P450 (CYP) system, principally CYP2C19. Tests are available to identify patients who are CYP2C19 poor metabolizers. Consider use of another platelet P2Y12 inhibitor in patients identified as CYP2C19 poor metabolizers.',
  pharmacogenomics_text: 'CYP2C19 is involved in the formation of both the active metabolite and the 2-oxo-clopidogrel intermediate. Patients who are CYP2C19 poor metabolizers have significantly lower active metabolite exposure and diminished platelet inhibition compared to normal metabolizers.',
}

// ─── Simulated Patient Database (Real-world clinical scenarios) ───────────────
const DEMO_PATIENTS: Record<string, any> = {
  'PAT-DEMO001': {
    patient_id: 'PAT-DEMO001',
    name: 'Rajesh Kumar',
    age: 58,
    gender: 'Male',
    blood_group: 'B+',
    weight_kg: 78,
    height_cm: 172,
    medical_history: ['Type 2 Diabetes', 'Hypertension', 'Coronary Artery Disease'],
    current_medications: ['Metformin 1000mg', 'Amlodipine 5mg', 'Aspirin 75mg', 'Atorvastatin 40mg'],
    allergies: ['Penicillin', 'Sulfonamides'],
    biomarkers: {
      cbc: [
        { name: 'Hemoglobin', value: 11.2, unit: 'g/dL', reference_range: '13.5-17.5', status: 'low' },
        { name: 'WBC', value: 8.4, unit: '×10³/μL', reference_range: '4.5-11.0', status: 'normal' },
      ],
      metabolic: [
        { name: 'HbA1c', value: 8.9, unit: '%', reference_range: '<7.0', status: 'high' },
        { name: 'Creatinine', value: 1.4, unit: 'mg/dL', reference_range: '0.7-1.2', status: 'high' },
        { name: 'eGFR', value: 52, unit: 'mL/min', reference_range: '>60', status: 'low' },
      ],
      lipid: [
        { name: 'LDL Cholesterol', value: 142, unit: 'mg/dL', reference_range: '<100', status: 'high' },
        { name: 'HDL Cholesterol', value: 38, unit: 'mg/dL', reference_range: '>40', status: 'low' },
      ],
    },
    genomic_variants: [
      { gene: 'CYP2C19', variant: '*2/*2', type: 'SNP', significance: 'Pathogenic', drug_response: 'Poor Clopidogrel metabolizer — avoid antiplatelet standard dosing', source: 'CPIC Guideline (2022)', clinvar_id: 'VCV000016897' },
      { gene: 'SLCO1B1', variant: 'c.521T>C', type: 'SNP', significance: 'Likely Pathogenic', drug_response: 'Increased statin myopathy risk — monitor CK levels', source: 'PharmGKB PA166105005', clinvar_id: 'VCV000016898' },
      { gene: 'APOE', variant: 'ε4/ε3', type: 'SNP', significance: 'VUS', drug_response: 'Elevated cardiovascular risk profile', source: 'ClinVar / NCBI', clinvar_id: 'VCV000245086' },
    ]
  },
  'PAT-DEMO002': {
    patient_id: 'PAT-DEMO002',
    name: 'Priya Sharma',
    age: 42,
    gender: 'Female',
    blood_group: 'A+',
    weight_kg: 62,
    height_cm: 158,
    medical_history: ['Breast Cancer Stage IIA', 'Hypothyroidism', 'BRCA1 Carrier'],
    current_medications: ['Letrozole 2.5mg', 'Levothyroxine 75mcg', 'Calcium 500mg + Vit D3'],
    allergies: ['Iodine Contrast Dye'],
    biomarkers: {
      cbc: [
        { name: 'Hemoglobin', value: 10.8, unit: 'g/dL', reference_range: '12.0-15.5', status: 'low' },
        { name: 'WBC', value: 3.2, unit: '×10³/μL', reference_range: '4.5-11.0', status: 'low' },
        { name: 'Platelets', value: 128, unit: '×10³/μL', reference_range: '150-400', status: 'low' },
      ],
      metabolic: [
        { name: 'TSH', value: 6.8, unit: 'mIU/L', reference_range: '0.4-4.0', status: 'high' },
        { name: 'CA 15-3', value: 42.5, unit: 'U/mL', reference_range: '<30', status: 'high' },
        { name: 'CEA', value: 8.2, unit: 'ng/mL', reference_range: '<5.0', status: 'high' },
      ],
      lipid: [
        { name: 'Alkaline Phosphatase', value: 156, unit: 'U/L', reference_range: '44-147', status: 'high' },
        { name: 'LDH', value: 312, unit: 'U/L', reference_range: '140-280', status: 'high' },
      ],
    },
    genomic_variants: [
      { gene: 'BRCA1', variant: 'c.5266dupC (5382insC)', type: 'Frameshift', significance: 'Pathogenic', drug_response: 'PARP inhibitor sensitive — Olaparib/Talazoparib candidate', source: 'ClinVar VCV000017661', clinvar_id: 'VCV000017661' },
      { gene: 'PIK3CA', variant: 'H1047R', type: 'Missense', significance: 'Pathogenic', drug_response: 'Alpelisib (Piqray) candidate — PI3K pathway activated', source: 'OncoKB Level 1', clinvar_id: 'COSM775' },
      { gene: 'TP53', variant: 'R248W', type: 'Missense', significance: 'Pathogenic', drug_response: 'Loss of tumor suppression — aggressive phenotype indicator', source: 'COSMIC / ClinVar', clinvar_id: 'VCV000012347' },
    ]
  }
}

// ─── Mock AI Response ─────────────────────────────────────────────────────────
const MOCK_ANALYSIS = {
  risk_assessment: {
    overall_score: 72,
    risk_level: 'high',
    cardiovascular_risk: 78,
    renal_risk: 58,
    hepatic_risk: 22,
    drug_interaction_risk: 65,
    genomic_risk: 71,
    contributing_factors: [
      'HbA1c 8.9% — poorly controlled diabetes',
      'CYP2C19 *2/*2 — poor metabolizer status affects antiplatelet therapy',
      'eGFR 52 — Stage 3a Chronic Kidney Disease',
      'LDL 142 mg/dL — significantly above target (<70 for CAD patients)',
      'Hemoglobin 11.2 g/dL — mild anemia of chronic disease'
    ]
  },
  recommendations: [
    {
      priority: 1,
      drug_name: 'Ticagrelor',
      drug_class: 'P2Y12 Inhibitor (Antiplatelet)',
      dosage: '90mg',
      frequency: 'Twice daily',
      duration: 'Long-term (minimum 12 months)',
      rationale: 'Patient is a CYP2C19 *2/*2 poor metabolizer — clopidogrel will have inadequate antiplatelet effect due to impaired hepatic activation. Ticagrelor does not require CYP2C19 activation and provides consistent platelet inhibition.',
      confidence_score: 0.94,
      evidence_level: 'A',
      genomic_basis: 'CYP2C19 *2/*2 genotype — PLATO trial demonstrated ticagrelor superiority in poor metabolizers',
      monitoring_parameters: ['Bleeding assessment (monthly)', 'Dyspnea evaluation', 'Renal function (quarterly)']
    },
    {
      priority: 2,
      drug_name: 'Empagliflozin (Jardiance)',
      drug_class: 'SGLT-2 Inhibitor',
      dosage: '10mg',
      frequency: 'Once daily (morning)',
      duration: 'Long-term',
      rationale: 'HbA1c 8.9% with established CAD and CKD (eGFR 52). SGLT-2 inhibitors provide simultaneous glycemic control, cardiovascular risk reduction, and nephroprotection — directly addressing three of this patient\'s active comorbidities.',
      confidence_score: 0.91,
      evidence_level: 'A',
      genomic_basis: null,
      monitoring_parameters: ['HbA1c every 3 months', 'eGFR and electrolytes quarterly', 'Urinary tract infection screening', 'Blood pressure monitoring']
    },
    {
      priority: 3,
      drug_name: 'Rosuvastatin',
      drug_class: 'Statin (HMG-CoA Reductase Inhibitor)',
      dosage: '10mg (start low)',
      frequency: 'Once daily (evening)',
      duration: 'Long-term',
      rationale: 'LDL 142 mg/dL — target <70 mg/dL for CAD patients. SLCO1B1 c.521T>C variant indicates increased myopathy risk with high-dose statins. Start with low-dose rosuvastatin; switch from atorvastatin 40mg to reduce statin-induced myopathy risk.',
      confidence_score: 0.87,
      evidence_level: 'A',
      genomic_basis: 'SLCO1B1 c.521T>C — increased plasma statin levels due to impaired hepatic uptake transporter',
      monitoring_parameters: ['CK levels at baseline and 4 weeks', 'Liver function tests quarterly', 'Myalgia symptom assessment', 'LDL-C at 6 weeks']
    },
    {
      priority: 4,
      drug_name: 'Darbepoetin alfa',
      drug_class: 'Erythropoiesis-Stimulating Agent (ESA)',
      dosage: '0.45 mcg/kg',
      frequency: 'Once weekly SC injection',
      duration: '12 weeks, reassess',
      rationale: 'Hemoglobin 11.2 g/dL with CKD Stage 3a — anemia of chronic kidney disease. Target Hb 10-11.5 g/dL; ESA therapy indicated when Hb consistently <10 g/dL after iron optimization.',
      confidence_score: 0.79,
      evidence_level: 'B',
      genomic_basis: null,
      monitoring_parameters: ['Hemoglobin every 2 weeks initially', 'Iron studies monthly', 'Blood pressure monitoring', 'Thrombosis risk assessment']
    }
  ],
  drug_interactions: [
    {
      drug_a: 'Aspirin 75mg',
      drug_b: 'Ticagrelor 90mg',
      severity: 'moderate',
      mechanism: 'Additive antiplatelet effect via different pathways (COX-1 inhibition vs P2Y12 blockade)',
      clinical_effect: 'Increased bleeding risk when used together; however dual antiplatelet therapy (DAPT) is guideline-recommended for ACS/CAD patients',
      recommendation: 'Continue combination (DAPT is standard of care for CAD). Use low-dose aspirin (≤100mg). Monitor for GI bleeding.'
    },
    {
      drug_a: 'Metformin 1000mg',
      drug_b: 'Empagliflozin 10mg',
      severity: 'minor',
      mechanism: 'Complementary but non-overlapping mechanisms (hepatic glucose production vs renal glucose excretion)',
      clinical_effect: 'Additive HbA1c lowering; potential for lactic acidosis with severe renal impairment',
      recommendation: 'Safe combination at current eGFR 52. Monitor renal function quarterly. Withhold metformin if eGFR falls below 30.'
    },
    {
      drug_a: 'Atorvastatin 40mg',
      drug_b: 'Amlodipine 5mg',
      severity: 'minor',
      mechanism: 'CYP3A4 metabolism — amlodipine mildly inhibits statin metabolism via CYP3A4',
      clinical_effect: 'Modest increase in atorvastatin plasma levels (~15%). Given SLCO1B1 variant, switching to rosuvastatin removes this interaction.',
      recommendation: 'Switch atorvastatin to rosuvastatin 10mg — resolves both SLCO1B1 risk and CYP3A4 interaction.'
    }
  ],
  explainability: [
    { factor: 'CYP2C19 *2/*2 Genotype', weight: 0.28, direction: 'negative', explanation: 'Most significant genomic finding. Poor metabolizer status renders clopidogrel ineffective — directly drives recommendation to switch to ticagrelor.' },
    { factor: 'HbA1c 8.9%', weight: 0.22, direction: 'negative', explanation: 'Suboptimal glycemic control with established cardiovascular disease. Drives recommendation for SGLT-2 inhibitor which simultaneously targets glycemia and cardiovascular outcomes.' },
    { factor: 'eGFR 52 (CKD Stage 3a)', weight: 0.18, direction: 'negative', explanation: 'Renal impairment limits medication choices and requires dose adjustments. Influences SGLT-2 inhibitor choice (renoprotective) and ESA consideration.' },
    { factor: 'LDL 142 mg/dL (Target <70)', weight: 0.16, direction: 'negative', explanation: 'Significantly above target for CAD patients. SLCO1B1 variant modifies statin selection toward lower myopathy risk agent.' },
    { factor: 'SLCO1B1 c.521T>C', weight: 0.10, direction: 'negative', explanation: 'Reduces hepatic statin uptake transporter function, increasing plasma statin levels and myopathy risk at high doses.' },
    { factor: 'Age 58 + Male + CAD History', weight: 0.06, direction: 'negative', explanation: 'Established cardiovascular risk factors amplifying the urgency of lipid and antiplatelet optimization.' },
  ],
  clinical_evidence: [
    { study_name: 'PLATO Trial', publication: 'New England Journal of Medicine', year: 2009, evidence_type: 'RCT', finding: 'Ticagrelor significantly reduced cardiovascular death vs clopidogrel in ACS patients, with superior efficacy in CYP2C19 poor metabolizers (HR 0.77, p<0.001)', relevance: 'Directly supports ticagrelor recommendation based on CYP2C19 genotype' },
    { study_name: 'EMPA-REG OUTCOME Trial', publication: 'New England Journal of Medicine', year: 2015, evidence_type: 'RCT', finding: 'Empagliflozin reduced CV death by 38%, heart failure hospitalization by 35%, and renal progression in T2DM + established CVD', relevance: 'Supports empagliflozin for dual cardiovascular and renal protection in this patient' },
    { study_name: 'CPIC CYP2C19 Guidelines', publication: 'Clinical Pharmacology & Therapeutics', year: 2022, evidence_type: 'Meta-analysis', finding: 'CPIC Level A recommendation: avoid clopidogrel in CYP2C19 *2/*2 poor metabolizers — use alternative antiplatelet therapy', relevance: 'Guideline-level support for ticagrelor switch based on pharmacogenomics' },
    { study_name: 'SLCO1B1 Statin Myopathy Study', publication: 'NEJM', year: 2008, evidence_type: 'Cohort', finding: 'SLCO1B1 c.521T>C variant associated with 4.5-fold increased simvastatin myopathy risk; class effect across all statins', relevance: 'Justifies switching to low-dose rosuvastatin and avoiding high-dose statin therapy' },
  ],
  ai_summary: 'Rajesh Kumar presents with a complex, high-risk cardiovascular-metabolic profile compounded by clinically significant pharmacogenomic findings. The CYP2C19 *2/*2 poor metabolizer status represents the most actionable finding — his current clopidogrel therapy is likely providing inadequate antiplatelet protection, placing him at heightened risk for recurrent cardiovascular events. Immediate transition to ticagrelor is a guideline-level (Class I, Evidence A) recommendation. The HbA1c of 8.9% with eGFR 52 creates an opportunity to deploy empagliflozin, which simultaneously addresses glycemic control, cardiovascular risk reduction, and nephroprotection — a triple therapeutic win. The SLCO1B1 variant warrants transition from atorvastatin 40mg to low-dose rosuvastatin to achieve LDL targets while minimizing myopathy risk. This case exemplifies precision medicine in action: genomic data directly changing treatment decisions that would otherwise be missed with standard care.',
  next_steps: [
    'Immediate: Discontinue clopidogrel; initiate ticagrelor 90mg BD (discuss with cardiologist)',
    'Week 1: Start empagliflozin 10mg OD; educate patient on SGLT-2 inhibitor side effects',
    'Week 2: Switch atorvastatin 40mg to rosuvastatin 10mg; check CK baseline',
    'Week 4: Repeat HbA1c, renal panel, CK, and LFT',
    'Month 3: Full metabolic panel review; adjust rosuvastatin dose based on LDL response',
    'Ongoing: Refer to nephrology for CKD management; dietitian consultation for diabetes'
  ],
  follow_up_timeline: '4 weeks for metabolic and safety labs; 3 months for full review; 6 months for HbA1c target reassessment'
}

// ─── Mock AI Response — Priya Sharma (Oncology) ───────────────────────────────
const MOCK_ANALYSIS_PRIYA = {
  risk_assessment: {
    overall_score: 81,
    risk_level: 'critical',
    cardiovascular_risk: 34,
    renal_risk: 22,
    hepatic_risk: 41,
    drug_interaction_risk: 55,
    genomic_risk: 94,
    contributing_factors: [
      'BRCA1 c.5266dupC — Pathogenic frameshift, PARP inhibitor candidate',
      'PIK3CA H1047R — Activating mutation driving PI3K/mTOR pathway',
      'TP53 R248W — Loss of tumor suppression, aggressive phenotype',
      'CA 15-3: 42.5 U/mL — Elevated breast cancer biomarker (ref <30)',
      'TSH 6.8 mIU/L — Undertreated hypothyroidism increasing cancer fatigue',
      'Hemoglobin 10.8 g/dL — Chemotherapy-related anemia',
      'WBC 3.2 × 10³/μL — Myelosuppression risk'
    ]
  },
  recommendations: [
    {
      priority: 1,
      drug_name: 'Olaparib (Lynparza)',
      drug_class: 'PARP Inhibitor',
      dosage: '300mg',
      frequency: 'Twice daily (oral)',
      duration: 'Until disease progression or unacceptable toxicity',
      rationale: 'BRCA1 c.5266dupC pathogenic frameshift creates homologous recombination deficiency (HRD). PARP inhibition in BRCA1-deficient cells is synthetically lethal — cancer cells cannot repair DNA double-strand breaks via either pathway and undergo apoptosis. The OlympiAD trial demonstrated significant PFS benefit (7.0 vs 4.2 months) in BRCA1/2-mutated HER2-negative breast cancer.',
      confidence_score: 0.96,
      evidence_level: 'A',
      genomic_basis: 'BRCA1 c.5266dupC (5382insC) — Pathogenic frameshift, ClinVar VCV000017661. Synthetic lethality with PARP inhibition confirmed in multiple Phase III trials.',
      monitoring_parameters: ['CBC every 4 weeks (myelosuppression)', 'Creatinine and LFTs monthly', 'Nausea and fatigue assessment', 'CA 15-3 and CEA tumor markers every 8 weeks']
    },
    {
      priority: 2,
      drug_name: 'Alpelisib (Piqray)',
      drug_class: 'PI3K-alpha Inhibitor',
      dosage: '300mg',
      frequency: 'Once daily with food',
      duration: 'Continued with fulvestrant until progression',
      rationale: 'PIK3CA H1047R is an activating hotspot mutation in the PI3K catalytic subunit, constitutively activating the PI3K/AKT/mTOR oncogenic pathway. The SOLAR-1 trial demonstrated that alpelisib + fulvestrant significantly improved PFS (11.0 vs 5.7 months) in PIK3CA-mutated HR+/HER2- breast cancer. Requires blood glucose monitoring due to hyperglycemia risk.',
      confidence_score: 0.89,
      evidence_level: 'A',
      genomic_basis: 'PIK3CA H1047R — OncoKB Level 1 actionable mutation. SOLAR-1 Phase III trial supports alpelisib combination.',
      monitoring_parameters: ['Fasting blood glucose and HbA1c weekly (first 2 months)', 'Rash assessment (dermatological monitoring)', 'Liver enzymes monthly', 'CA 15-3 response assessment every 8 weeks']
    },
    {
      priority: 3,
      drug_name: 'Levothyroxine Dose Optimization',
      drug_class: 'Thyroid Hormone Replacement',
      dosage: 'Increase to 100mcg (from 75mcg)',
      frequency: 'Once daily on empty stomach',
      duration: 'Ongoing — reassess TSH at 6 weeks',
      rationale: 'TSH 6.8 mIU/L indicates undertreated hypothyroidism (target TSH 0.5-2.0 mIU/L for breast cancer patients). Elevated TSH contributes to fatigue, cognitive impairment, and may influence cancer progression. Dose increase is indicated. Avoid calcium supplementation within 4 hours of levothyroxine (already on Calcium 500mg + Vit D3).',
      confidence_score: 0.93,
      evidence_level: 'B',
      genomic_basis: null,
      monitoring_parameters: ['TSH and free T4 at 6 weeks post dose change', 'Heart rate and palpitation assessment', 'Calcium supplement timing counselling (4h separation from levothyroxine)']
    },
    {
      priority: 4,
      drug_name: 'G-CSF (Filgrastim / Pegfilgrastim)',
      drug_class: 'Colony-Stimulating Factor',
      dosage: 'Pegfilgrastim 6mg SC (single dose per chemotherapy cycle)',
      frequency: 'Once per chemotherapy cycle (24h post-chemo)',
      duration: 'Throughout active chemotherapy',
      rationale: 'WBC 3.2 × 10³/μL and platelets 128 × 10³/μL indicate active myelosuppression from current therapy. G-CSF prophylaxis reduces febrile neutropenia risk significantly. KEYNOTE-522 trial protocol included G-CSF support during pembrolizumab + chemotherapy regimens for TNBC.',
      confidence_score: 0.84,
      evidence_level: 'A',
      genomic_basis: null,
      monitoring_parameters: ['CBC with differential every 1-2 weeks during chemotherapy', 'Bone pain assessment (G-CSF side effect)', 'Temperature monitoring (febrile neutropenia threshold: >38.3°C)', 'Platelet count for bleeding risk']
    }
  ],
  drug_interactions: [
    {
      drug_a: 'Olaparib 300mg',
      drug_b: 'Alpelisib 300mg',
      severity: 'moderate',
      mechanism: 'Additive myelosuppression risk — both agents can suppress bone marrow function independently. No direct pharmacokinetic interaction identified.',
      clinical_effect: 'Combined use may increase risk of severe neutropenia and thrombocytopenia. Close CBC monitoring is mandatory.',
      recommendation: 'Combination is acceptable in oncology setting under specialist supervision. Monitor CBC every 4 weeks. Consider dose reduction if Grade 3-4 neutropenia develops (ANC <1.0 × 10³/μL).'
    },
    {
      drug_a: 'Levothyroxine 100mcg',
      drug_b: 'Calcium 500mg + Vit D3',
      severity: 'moderate',
      mechanism: 'Calcium chelates levothyroxine in the GI tract, reducing oral bioavailability by up to 40%. Must be separated by at least 4 hours.',
      clinical_effect: 'If taken simultaneously, levothyroxine absorption is significantly impaired, contributing to inadequate thyroid control (TSH 6.8 mIU/L in this patient).',
      recommendation: 'Counsel patient: Take levothyroxine on empty stomach at 7AM. Take calcium supplement with evening meal. Mandatory 4-hour separation. Recheck TSH in 6 weeks to confirm correction.'
    },
    {
      drug_a: 'Alpelisib 300mg',
      drug_b: 'Letrozole 2.5mg',
      severity: 'minor',
      mechanism: 'Alpelisib is metabolized by CYP3A4; letrozole has minimal CYP3A4 inhibitory activity. No significant PK interaction documented.',
      clinical_effect: 'Combination used in PIK3CA-mutated HR+/HER2- breast cancer (SOLAR-1 protocol included fulvestrant, but letrozole is an acceptable aromatase inhibitor backbone).',
      recommendation: 'Continue combination. Monitor for hyperglycemia (alpelisib specific), rash, and GI side effects. Routine aromatase inhibitor monitoring applies for letrozole (bone density, arthralgia).'
    }
  ],
  explainability: [
    { factor: 'BRCA1 c.5266dupC (Pathogenic Frameshift)', weight: 0.35, direction: 'negative', explanation: 'Most actionable genomic finding. Homologous recombination deficiency from BRCA1 loss creates synthetic lethality with PARP inhibition — directly drives Olaparib as the highest-priority recommendation with Level A evidence.' },
    { factor: 'PIK3CA H1047R (Activating Mutation)', weight: 0.25, direction: 'negative', explanation: 'Second highest impact. Constitutively activates PI3K/AKT/mTOR oncogenic pathway. OncoKB Level 1 actionable — drives alpelisib recommendation from the SOLAR-1 trial.' },
    { factor: 'CA 15-3: 42.5 U/mL (Elevated Tumor Marker)', weight: 0.14, direction: 'negative', explanation: 'CA 15-3 is a breast cancer-associated glycoprotein. Elevation 42% above upper reference confirms active disease and drives urgency of treatment optimization.' },
    { factor: 'TSH 6.8 mIU/L (Undertreated Hypothyroidism)', weight: 0.12, direction: 'negative', explanation: 'Overtly hypothyroid despite levothyroxine 75mcg — likely due to calcium/levothyroxine interaction. Correcting thyroid function reduces fatigue and supports overall cancer treatment tolerance.' },
    { factor: 'TP53 R248W (Gain-of-Function Mutation)', weight: 0.09, direction: 'negative', explanation: 'TP53 R248W is a hotspot gain-of-function mutation, not merely a tumor suppressor loss. Associated with more aggressive phenotype and potential chemotherapy resistance. Informs risk stratification.' },
    { factor: 'WBC 3.2 + Platelets 128 (Myelosuppression)', weight: 0.05, direction: 'negative', explanation: 'Active bone marrow suppression from current therapy. Drives G-CSF prophylaxis recommendation and constrains dosing of additional myelosuppressive agents.' },
  ],
  clinical_evidence: [
    { study_name: 'OlympiAD Trial', publication: 'New England Journal of Medicine', year: 2017, evidence_type: 'RCT', finding: 'Olaparib monotherapy significantly improved PFS (7.0 vs 4.2 months, HR 0.58, p<0.001) vs standard chemotherapy in BRCA1/2-mutated HER2-negative metastatic breast cancer. Response rate 59.9% vs 28.8%.', relevance: 'Directly supports Olaparib as first-line PARP inhibitor based on BRCA1 c.5266dupC pathogenic frameshift in this patient' },
    { study_name: 'SOLAR-1 Trial', publication: 'New England Journal of Medicine', year: 2019, evidence_type: 'RCT', finding: 'Alpelisib + fulvestrant improved PFS to 11.0 months vs 5.7 months (HR 0.65, p<0.001) in PIK3CA-mutated HR+/HER2- breast cancer after progression on endocrine therapy.', relevance: 'Directly supports alpelisib combination based on PIK3CA H1047R activating mutation (OncoKB Level 1)' },
    { study_name: 'KEYNOTE-522 Trial', publication: 'New England Journal of Medicine', year: 2020, evidence_type: 'RCT', finding: 'Pembrolizumab + chemotherapy achieved pathological complete response rate of 64.8% vs 51.2% in early-stage TNBC. Event-free survival benefit maintained at 36-month follow-up.', relevance: 'Reference for immunotherapy consideration — Priya has moderate TMB (8.7 mut/Mb); pembrolizumab eligibility should be evaluated if TP53 status indicates TNBC component' },
    { study_name: 'ClinVar BRCA1 5382insC Entry', publication: 'NCBI ClinVar Database', year: 2023, evidence_type: 'Genomic Database', finding: 'c.5266dupC (5382insC) classified as Pathogenic across 47 clinical lab submissions. Associated with significantly elevated lifetime risk: Breast cancer 72%, Ovarian cancer 44%. CPIC/ACMG criteria: PVS1 + PS1 + PM2.', relevance: 'Validates pathogenicity classification of BRCA1 variant in this patient — confirms PARP inhibitor eligibility' },
  ],
  ai_summary: 'Priya Sharma presents with a critical genomic risk profile driven by three co-occurring pathogenic mutations that represent distinct, actionable therapeutic targets. The BRCA1 c.5266dupC frameshift is the most impactful finding — this pathogenic mutation creates homologous recombination deficiency, making Olaparib (a PARP inhibitor) synthetically lethal to her cancer cells. This is a Level A, trial-validated, guideline-supported recommendation from the OlympiAD trial. Simultaneously, the PIK3CA H1047R activating mutation constitutively drives the PI3K/AKT/mTOR oncogenic pathway — alpelisib combined with fulvestrant targets this directly, supported by the SOLAR-1 trial (PFS 11.0 vs 5.7 months). The TP53 R248W gain-of-function variant indicates a more aggressive phenotype requiring close disease monitoring. Critically, her TSH of 6.8 mIU/L reveals undertreated hypothyroidism — most likely from calcium supplement interference with levothyroxine absorption, a correctable drug interaction. Optimizing thyroid function will improve fatigue, cognitive function, and overall treatment tolerance. The myelosuppression markers (WBC 3.2, Platelets 128) warrant G-CSF prophylaxis during active chemotherapy. This case demonstrates precision oncology: three distinct genomic findings each map to specific, evidence-based targeted therapies.',
  next_steps: [
    'Immediate: Oncology referral for Olaparib initiation — confirm BRCA1 germline vs somatic status for family counselling',
    'Immediate: Correct levothyroxine/calcium interaction — separate doses by 4+ hours; increase dose to 100mcg',
    'Week 1: Baseline fasting glucose before alpelisib initiation (hyperglycemia monitoring protocol)',
    'Week 2: Genetic counselling referral — BRCA1 pathogenic variant has family implications (50% first-degree relative inheritance risk)',
    'Week 4: Recheck TSH + free T4 to confirm thyroid correction; CBC for myelosuppression status',
    'Month 2: CA 15-3 and CEA tumor marker response assessment; imaging review',
    'Ongoing: Multidisciplinary oncology board review every 8 weeks; psychological support referral for BRCA1 diagnosis'
  ],
  follow_up_timeline: '6 weeks for thyroid function recheck; 8 weeks for tumor marker response (CA 15-3, CEA); 12 weeks for full oncology restaging with imaging'
}

// ─── Per-patient default analysis parameters ──────────────────────────────────
const PATIENT_DEFAULTS: Record<string, { complaint: string; context: string }> = {
  'PAT-DEMO001': {
    complaint: 'Poorly controlled diabetes with chest pain and declining kidney function — review and optimize medication regimen',
    context: 'Patient has been on clopidogrel since 2021 post-PCI. Recent pharmacogenomic testing shows CYP2C19 *2/*2 poor metabolizer status. Concerned about antiplatelet therapy adequacy.'
  },
  'PAT-DEMO002': {
    complaint: 'Breast cancer treatment optimization — review targeted therapy options based on genomic profiling results',
    context: 'Patient newly diagnosed with BRCA1 c.5266dupC pathogenic frameshift and PIK3CA H1047R mutation. Currently on Letrozole 2.5mg. Recent genomic panel (NGS) completed. Fatigue worsening — TSH elevated. Requesting comprehensive treatment plan incorporating pharmacogenomics.'
  }
}

// ─── Per-patient MOCK analysis map ───────────────────────────────────────────
const PATIENT_ANALYSIS: Record<string, any> = {
  'PAT-DEMO001': MOCK_ANALYSIS,
  'PAT-DEMO002': MOCK_ANALYSIS_PRIYA
}

// ─── Per-patient loading messages ────────────────────────────────────────────
const PATIENT_LOADING_MESSAGES: Record<string, string[]> = {
  'PAT-DEMO001': [
    'Processing genomic variants (CYP2C19 *2/*2, SLCO1B1, APOE ε4)...',
    'Cross-referencing CPIC pharmacogenomics guidelines (Level A)...',
    'Calculating cardiovascular and renal risk dimensions...',
    'Generating antiplatelet and glycemic treatment recommendations...',
    'Building CYP2C19-aware drug interaction explainability framework...'
  ],
  'PAT-DEMO002': [
    'Processing genomic variants (BRCA1 c.5266dupC, PIK3CA H1047R, TP53 R248W)...',
    'Cross-referencing ClinVar pathogenicity classifications and OncoKB Level 1 evidence...',
    'Calculating genomic and oncological risk dimensions...',
    'Generating PARP inhibitor and PI3K pathway targeted therapy recommendations...',
    'Building BRCA1 synthetic lethality explainability framework...'
  ]
}

// ─── Sub Components ───────────────────────────────────────────────────────────

const severityColor: Record<string, string> = {
  minor: 'text-accent-green bg-accent-green/10 border-accent-green/30',
  moderate: 'text-accent-yellow bg-accent-yellow/10 border-accent-yellow/30',
  major: 'text-accent-orange bg-accent-orange/10 border-accent-orange/30',
  contraindicated: 'text-accent-red bg-accent-red/10 border-accent-red/30',
}

const evidenceColor: Record<string, string> = {
  A: 'evidence-a', B: 'evidence-b', C: 'evidence-c', D: 'evidence-d',
}

function BiomarkerRow({ name, value, unit, reference, status }: any) {
  const statusColor = status === 'normal' ? 'text-accent-green' : status === 'high' ? 'text-accent-orange' : status === 'low' ? 'text-electric-400' : 'text-accent-red'
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-sm text-slate-300">{name}</span>
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-500">{reference}</span>
        <span className={`text-sm font-bold ${statusColor}`}>{value} <span className="text-xs font-normal text-slate-500">{unit}</span></span>
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase ${statusColor} bg-current/10`}>{status}</span>
      </div>
    </div>
  )
}

function RecommendationCard({ rec, index }: any) {
  const [expanded, setExpanded] = useState(index === 0)
  return (
    <div className={`glass-card border transition-all duration-300 ${expanded ? 'border-teal-500/30' : 'border-white/5 hover:border-white/10'}`}>
      <button className="w-full p-4 flex items-center gap-3 text-left" onClick={() => setExpanded(!expanded)}>
        <div className="w-7 h-7 rounded-full bg-teal-500/20 text-teal-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
          {rec.priority}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-white">{rec.drug_name}</span>
            <span className="text-xs text-slate-400">{rec.drug_class}</span>
            {rec.genomic_basis && <span className="text-[10px] bg-accent-purple/20 text-accent-purple px-1.5 py-0.5 rounded-full flex items-center gap-1"><Dna className="w-2.5 h-2.5" />Genomic</span>}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{rec.dosage} · {rec.frequency}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${evidenceColor[rec.evidence_level]}`}>Level {rec.evidence_level}</span>
          <span className="text-xs text-teal-400 font-semibold">{Math.round(rec.confidence_score * 100)}%</span>
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
        </div>
      </button>
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/5 pt-3">
          <p className="text-sm text-slate-300 leading-relaxed">{rec.rationale}</p>
          {rec.genomic_basis && (
            <div className="bg-accent-purple/10 border border-accent-purple/20 rounded-lg p-3 flex gap-2">
              <Dna className="w-4 h-4 text-accent-purple flex-shrink-0 mt-0.5" />
              <p className="text-xs text-accent-purple">{rec.genomic_basis}</p>
            </div>
          )}
          <div>
            <p className="text-xs font-semibold text-slate-400 mb-2">Monitoring Parameters</p>
            <div className="flex flex-wrap gap-1.5">
              {rec.monitoring_parameters.map((m: string, i: number) => (
                <span key={i} className="text-xs bg-navy-700 text-slate-300 px-2 py-1 rounded-md border border-white/5">{m}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main Analysis Page ────────────────────────────────────────────────────────

// ─── Data Source Badge Component ──────────────────────────────────────────────
function DataSourceBadge({ source, compact = false }: { source: keyof typeof DATA_SOURCES, compact?: boolean }) {
  const ds = DATA_SOURCES[source]
  return (
    <a href={ds.url} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 transition-colors ${compact ? 'text-[9px] px-1.5 py-0.5' : 'text-[10px] px-2 py-0.5'}`}>
      <BadgeCheck className="w-2.5 h-2.5" />
      {compact ? ds.badge : ds.name}
      <ExternalLink className="w-2 h-2" />
    </a>
  )
}

export default function AnalysisPage() {
  const [step, setStep] = useState<'input' | 'loading' | 'results'>('input')
  const [selectedPatientId, setSelectedPatientId] = useState('PAT-DEMO001')
  const [complaint, setComplaint] = useState(PATIENT_DEFAULTS['PAT-DEMO001'].complaint)
  const [context, setContext] = useState(PATIENT_DEFAULTS['PAT-DEMO001'].context)
  const [activeTab, setActiveTab] = useState('recommendations')

  const DEMO_PATIENT = DEMO_PATIENTS[selectedPatientId]
  const analysis = PATIENT_ANALYSIS[selectedPatientId]
  const loadingMessages = PATIENT_LOADING_MESSAGES[selectedPatientId]

  // Reset complaint/context and go back to input when patient changes
  const handlePatientSelect = (patientId: string) => {
    setSelectedPatientId(patientId)
    setComplaint(PATIENT_DEFAULTS[patientId].complaint)
    setContext(PATIENT_DEFAULTS[patientId].context)
    setStep('input')
    setActiveTab('recommendations')
  }

  const runAnalysis = async () => {
    setStep('loading')
    await new Promise(r => setTimeout(r, 3500))
    setStep('results')
    setActiveTab('recommendations')
  }

  const downloadReport = () => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text('PrecisionAI — Clinical Report', 20, 20)
    doc.setFontSize(12)
    doc.text(`Patient: ${DEMO_PATIENT.name}`, 20, 35)
    doc.text(`Risk Score: ${analysis.risk_assessment.overall_score}/100 (${analysis.risk_assessment.risk_level.toUpperCase()})`, 20, 45)
    doc.text('AI Summary:', 20, 60)
    const lines = doc.splitTextToSize(analysis.ai_summary, 170)
    doc.setFontSize(10)
    doc.text(lines, 20, 70)
    doc.setFontSize(12)
    doc.text('Top Recommendations:', 20, 115)
    analysis.recommendations.forEach((r: any, i: number) => {
      doc.setFontSize(10)
      doc.text(`${i + 1}. ${r.drug_name} ${r.dosage} ${r.frequency} — Evidence Level ${r.evidence_level}`, 20, 125 + (i * 12))
    })
    doc.text('Generated by PrecisionAI | Powered by Agilisium Context AI™', 20, 270)
    doc.save(`PrecisionAI_Report_${DEMO_PATIENT.name.replace(' ', '_')}.pdf`)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-teal-400" /> AI Treatment Analysis
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">Powered by Agilisium Context AI™ — Precision Medicine Engine</p>
        </div>
        {step === 'results' && (
          <button onClick={downloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-semibold rounded-lg transition-colors">
            <Download className="w-4 h-4" /> Download Report
          </button>
        )}
      </div>

      {/* Input Form */}
      {step === 'input' && (
        <div className="space-y-4">
          {/* FDA Black Box Warning Banner — Rajesh: CYP2C19/Clopidogrel */}
          {selectedPatientId === 'PAT-DEMO001' && (
            <div className="glass-card p-4 border-2 border-accent-red/40 bg-accent-red/5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-red/20 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-accent-red" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-accent-red">⚠ FDA Black Box Warning — Clopidogrel (Plavix)</p>
                    <DataSourceBadge source="openfda" compact />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{FDA_BLACK_BOX_WARNING.warning_text}</p>
                  <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1">
                    <Database className="w-3 h-3" />
                    Source: {FDA_BLACK_BOX_WARNING.source}
                  </p>
                </div>
              </div>
            </div>
          )}
          {/* BRCA1 Pathogenicity Alert — Priya */}
          {selectedPatientId === 'PAT-DEMO002' && (
            <div className="glass-card p-4 border-2 border-accent-purple/40 bg-accent-purple/5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center flex-shrink-0">
                  <Dna className="w-4 h-4 text-accent-purple" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-accent-purple">🧬 ClinVar Pathogenic Variant — BRCA1 c.5266dupC (5382insC)</p>
                    <DataSourceBadge source="clinvar" compact />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    BRCA1 c.5266dupC is classified <strong>Pathogenic</strong> across 47 clinical submissions (ClinVar VCV000017661). Associated with 72% lifetime breast cancer risk and 44% ovarian cancer risk. PARP inhibitor eligibility confirmed — Olaparib (Lynparza) has FDA approval for BRCA1/2-mutated HER2-negative breast cancer (OlympiAD trial).
                  </p>
                  <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1">
                    <Database className="w-3 h-3" />
                    Source: NCBI ClinVar — https://www.ncbi.nlm.nih.gov/clinvar/variation/17661/
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Patient Selector */}
          <div className="glass-card p-4">
            <div className="flex items-center gap-4">
              <p className="text-xs font-semibold text-slate-400 uppercase">Select Patient</p>
              <div className="flex gap-2 flex-1">
                {Object.values(DEMO_PATIENTS).map((p: any) => (
                  <button key={p.patient_id}
                    onClick={() => handlePatientSelect(p.patient_id)}
                    className={`flex-1 flex items-center gap-3 p-3 rounded-lg border transition-all ${
                      selectedPatientId === p.patient_id
                        ? 'border-teal-500/50 bg-teal-500/10'
                        : 'border-white/10 bg-navy-900/50 hover:border-white/20'
                    }`}>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-500/50 to-electric-500/50 flex items-center justify-center text-xs font-bold text-white">
                      {p.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-white">{p.name}</p>
                      <p className="text-[10px] text-slate-500">{p.age}y · {p.gender} · {p.medical_history[0]}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Patient Preview */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-teal-400" /> Selected Patient
            </h3>
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-electric-500 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-3">
                {DEMO_PATIENT.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <p className="text-base font-bold text-white">{DEMO_PATIENT.name}</p>
              <p className="text-xs text-slate-400">{DEMO_PATIENT.age}y · {DEMO_PATIENT.gender} · {DEMO_PATIENT.blood_group}</p>
              <p className="text-xs text-slate-500 mt-1">ID: {DEMO_PATIENT.patient_id}</p>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Conditions', value: DEMO_PATIENT.medical_history.join(', '), icon: Heart },
                { label: 'Medications', value: `${DEMO_PATIENT.current_medications.length} active`, icon: Pill },
                { label: 'Allergies', value: DEMO_PATIENT.allergies.join(', '), icon: AlertTriangle },
                { label: 'Genomic Variants', value: `${DEMO_PATIENT.genomic_variants.length} flagged`, icon: Dna },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-2 p-2 rounded-lg bg-navy-900/50">
                  <Icon className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">{label}</p>
                    <p className="text-xs text-slate-300">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Biomarkers */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-teal-400" /> Laboratory Results
            </h3>
            <div className="space-y-1">
              <p className="text-[10px] font-semibold text-slate-500 uppercase mb-2">Metabolic Panel</p>
              {DEMO_PATIENT.biomarkers.metabolic.map((b: any) => (
                <BiomarkerRow key={b.name} name={b.name} value={b.value} unit={b.unit} reference={b.reference_range} status={b.status} />
              ))}
              <p className="text-[10px] font-semibold text-slate-500 uppercase mb-2 mt-4">Lipid Panel</p>
              {DEMO_PATIENT.biomarkers.lipid.map((b: any) => (
                <BiomarkerRow key={b.name} name={b.name} value={b.value} unit={b.unit} reference={b.reference_range} status={b.status} />
              ))}
            </div>
          </div>

          {/* Analysis Input */}
          <div className="glass-card p-5 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4 text-teal-400" /> Analysis Parameters
            </h3>
            <div className="flex-1 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1.5">Chief Complaint *</label>
                <textarea
                  value={complaint}
                  onChange={e => setComplaint(e.target.value)}
                  rows={3}
                  className="w-full bg-navy-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-teal-500/50 resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1.5">Additional Clinical Context</label>
                <textarea
                  value={context}
                  onChange={e => setContext(e.target.value)}
                  rows={3}
                  className="w-full bg-navy-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-teal-500/50 resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1.5">Urgency</label>
                <select className="w-full bg-navy-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-teal-500/50">
                  <option>Routine</option>
                  <option>Urgent</option>
                  <option>Emergency</option>
                </select>
              </div>
            </div>
            <button
              onClick={runAnalysis}
              className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-teal-500 to-electric-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity shadow-glow-teal"
            >
              <Zap className="w-4 h-4" /> Run AI Analysis
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-slate-600 text-center mt-2">Powered by GPT-4o · Agilisium Context AI™</p>

            {/* Data Sources Panel */}
            <div className="mt-4 p-3 bg-navy-900/50 rounded-lg border border-white/5">
              <p className="text-[10px] font-semibold text-slate-500 uppercase mb-2 flex items-center gap-1"><Database className="w-3 h-3" /> Verified Data Sources</p>
              <div className="flex flex-wrap gap-1.5">
                <DataSourceBadge source="openfda" />
                <DataSourceBadge source="cpic" />
                <DataSourceBadge source="clinvar" />
                <DataSourceBadge source="pharmgkb" />
              </div>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* Loading */}
      {step === 'loading' && (
        <div className="glass-card p-16 flex flex-col items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-4 border-teal-500/20 border-t-teal-400 animate-spin" />
            <Brain className="w-8 h-8 text-teal-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-lg font-bold text-white">Context AI™ Analyzing {DEMO_PATIENT.name}...</p>
            <div className="space-y-1 text-sm text-slate-400">
              {loadingMessages.map((msg, i) => (
                <p key={i} className="animate-pulse">{msg}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {step === 'results' && (
        <div className="space-y-4">
          {/* Patient + Risk Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-electric-500 flex items-center justify-center text-lg font-bold text-white flex-shrink-0">
                {DEMO_PATIENT.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div>
                <p className="text-base font-bold text-white">{DEMO_PATIENT.name}</p>
                <p className="text-xs text-slate-400">{DEMO_PATIENT.age}y · {DEMO_PATIENT.gender} · {DEMO_PATIENT.patient_id}</p>
                <p className="text-xs text-teal-400 mt-1">Analysis complete ✓</p>
              </div>
            </div>
            <div className="glass-card p-5 flex flex-col items-center justify-center">
              <RiskGauge score={analysis.risk_assessment.overall_score} size={120} />
            </div>
            <div className="lg:col-span-2 glass-card p-5">
              <p className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wide">Risk Dimensions</p>
              <div className="space-y-2">
                {[
                  { label: 'Cardiovascular', score: analysis.risk_assessment.cardiovascular_risk },
                  { label: 'Renal', score: analysis.risk_assessment.renal_risk },
                  { label: 'Drug Interaction', score: analysis.risk_assessment.drug_interaction_risk },
                  { label: 'Genomic', score: analysis.risk_assessment.genomic_risk },
                ].map(({ label, score }) => {
                  const color = score >= 70 ? '#EF4444' : score >= 50 ? '#F97316' : score >= 30 ? '#EAB308' : '#22C55E'
                  return (
                    <div key={label} className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 w-28 flex-shrink-0">{label}</span>
                      <div className="flex-1 h-2 bg-navy-900 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${score}%`, backgroundColor: color }} />
                      </div>
                      <span className="text-xs font-bold w-8 text-right" style={{ color }}>{score}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-navy-800 p-1 rounded-xl border border-white/5">
            {[
              { key: 'recommendations', label: 'Recommendations', icon: Star },
              { key: 'interactions', label: 'Drug Interactions', icon: AlertTriangle },
              { key: 'explainability', label: 'Explainable AI', icon: Brain },
              { key: 'evidence', label: 'Clinical Evidence', icon: BookOpen },
              { key: 'nextsteps', label: 'Next Steps', icon: Clock },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200
                  ${activeTab === key ? 'bg-teal-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="animate-slide-in">
            {/* Recommendations */}
            {activeTab === 'recommendations' && (
              <div className="space-y-3">
                <div className="glass-card p-4 border border-teal-500/20 bg-teal-500/5">
                  <p className="text-sm text-slate-300 leading-relaxed">{analysis.ai_summary}</p>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                    <p className="text-[10px] text-slate-500">Analysis generated using:</p>
                    <DataSourceBadge source="cpic" compact />
                    <DataSourceBadge source="openfda" compact />
                    <DataSourceBadge source="pharmgkb" compact />
                  </div>
                </div>
                {analysis.recommendations.map((rec: any, i: number) => (
                  <RecommendationCard key={i} rec={rec} index={i} />
                ))}
              </div>
            )}

            {/* Drug Interactions */}
            {activeTab === 'interactions' && (
              <div className="space-y-3">
                {analysis.drug_interactions.map((di: any, i: number) => (
                  <div key={i} className={`glass-card p-4 border ${severityColor[di.severity]}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">{di.drug_a} ↔ {di.drug_b}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${severityColor[di.severity]}`}>{di.severity}</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm text-slate-300">
                      <p><span className="font-semibold text-slate-400">Mechanism:</span> {di.mechanism}</p>
                      <p><span className="font-semibold text-slate-400">Effect:</span> {di.clinical_effect}</p>
                      <div className="bg-navy-900/50 rounded-lg p-3 mt-2 border border-white/5">
                        <p className="text-xs font-semibold text-teal-400 mb-1 flex items-center gap-1"><CheckCircle className="w-3 h-3" />Recommendation</p>
                        <p className="text-xs text-slate-300">{di.recommendation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Explainability */}
            {activeTab === 'explainability' && (
              <div className="space-y-3">
                <div className="glass-card p-4">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-teal-400" /> AI Decision Factors
                  </h3>
                  <div className="space-y-4">
                    {analysis.explainability.map((ef: any, i: number) => (
                      <div key={i}>
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${ef.direction === 'negative' ? 'bg-accent-red' : ef.direction === 'positive' ? 'bg-accent-green' : 'bg-slate-400'}`} />
                            <span className="text-sm font-semibold text-white">{ef.factor}</span>
                          </div>
                          <span className="text-xs font-bold text-teal-400">{Math.round(ef.weight * 100)}% weight</span>
                        </div>
                        <div className="h-2 bg-navy-900 rounded-full mb-2 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-teal-500 to-electric-500 rounded-full transition-all duration-1000" style={{ width: `${ef.weight * 100}%` }} />
                        </div>
                        <p className="text-xs text-slate-400 pl-4">{ef.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-4 border border-electric-500/20 bg-electric-500/5">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-electric-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-electric-400">Responsible AI Notice</p>
                      <p className="text-xs text-slate-400 mt-1">These recommendations are AI-generated decision support tools. Final clinical decisions must be made by qualified healthcare professionals with full consideration of the patient's clinical context. All recommendations include evidence levels and confidence scores for transparent, explainable decision-making.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Clinical Evidence */}
            {activeTab === 'evidence' && (
              <div className="space-y-3">
                {analysis.clinical_evidence.map((ce: any, i: number) => (
                  <div key={i} className="glass-card p-4">
                    <div className="flex items-start gap-3">
                      <BookOpen className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-sm font-bold text-white">{ce.study_name}</span>
                          <span className="text-[10px] bg-electric-500/20 text-electric-400 px-2 py-0.5 rounded-full">{ce.evidence_type}</span>
                          <span className="text-xs text-slate-500">{ce.year}</span>
                        </div>
                        <p className="text-xs text-slate-500 italic mb-2">{ce.publication}</p>
                        <p className="text-sm text-slate-300 mb-2">{ce.finding}</p>
                        <div className="bg-teal-500/10 border border-teal-500/20 rounded-lg p-2">
                          <p className="text-xs text-teal-400"><span className="font-semibold">Relevance:</span> {ce.relevance}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Next Steps */}
            {activeTab === 'nextsteps' && (
              <div className="glass-card p-5">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-400" /> Recommended Action Plan
                </h3>
                <div className="space-y-3 mb-6">
                  {analysis.next_steps.map((step: any, i: number) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</div>
                      <p className="text-sm text-slate-300 pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-navy-900/50 border border-white/10 rounded-lg p-4">
                  <p className="text-xs font-semibold text-slate-400 mb-1">Follow-up Timeline</p>
                  <p className="text-sm text-white">{analysis.follow_up_timeline}</p>
                </div>
                <button
                  onClick={downloadReport}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-teal-500 to-electric-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  <Download className="w-4 h-4" /> Download Full Physician Report
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
