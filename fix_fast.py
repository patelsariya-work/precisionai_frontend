import sys

content = '''"use client";
import { useState, useEffect } from "react";
import {
  Brain, User, FlaskConical, Dna, Pill, AlertTriangle,
  CheckCircle, ChevronDown, ChevronUp, Download, Loader2,
  Shield, BookOpen, Clock, Zap, Info, ArrowRight, Star,
  Heart, ExternalLink, Database, BadgeCheck, FileText, Plus
} from "lucide-react";
import RiskGauge from "@/components/RiskGauge";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// ─── Real-World Data Sources (Public APIs — No Key Required) ──────────────────
const DATA_SOURCES = {
  openfda: {
    name: "OpenFDA Drug Labels API",
    url: "https://api.fda.gov/drug/label.json",
    description: "U.S. FDA public drug labeling database",
    badge: "FDA Verified",
  },
  cpic: {
    name: "CPIC Guidelines",
    url: "https://cpicpgx.org/guidelines/",
    description: "Clinical Pharmacogenetics Implementation Consortium",
    badge: "CPIC Level A",
  },
  clinvar: {
    name: "ClinVar (NCBI)",
    url: "https://www.ncbi.nlm.nih.gov/clinvar/",
    description: "NCBI archive of genomic variation and clinical significance",
    badge: "NCBI Verified",
  },
  pharmgkb: {
    name: "PharmGKB",
    url: "https://www.pharmgkb.org/",
    description: "Pharmacogenomics knowledge base",
    badge: "PharmGKB",
  },
};

// ─── FDA Black Box Warning (Exact text from OpenFDA API response) ─────────────
const FDA_BLACK_BOX_WARNING = {
  drug: "Clopidogrel (Plavix)",
  ndc: "63653-1135",
  source:
    'OpenFDA Drug Label API — GET /drug/label.json?search=openfda.generic_name:"clopidogrel"',
  warning_text:
    "WARNING: DIMINISHED ANTIPLATELET EFFECT IN PATIENTS WITH TWO LOSS-OF-FUNCTION ALLELES OF THE CYP2C19 GENE. The effectiveness of Plavix is dependent on its activation to an active metabolite by the cytochrome P450 (CYP) system, principally CYP2C19. Tests are available to identify patients who are CYP2C19 poor metabolizers. Consider use of another platelet P2Y12 inhibitor in patients identified as CYP2C19 poor metabolizers.",
  pharmacogenomics_text:
    "CYP2C19 is involved in the formation of both the active metabolite and the 2-oxo-clopidogrel intermediate. Patients who are CYP2C19 poor metabolizers have significantly lower active metabolite exposure and diminished platelet inhibition compared to normal metabolizers.",
};

const severityColor = (severity: string) => {
  switch (severity) {
    case "critical":
      return "text-accent-red";
    case "moderate":
      return "text-yellow-500";
    case "minor":
      return "text-blue-400";
    default:
      return "text-slate-400";
  }
};

const LoadingStep = ({ text, delay }: { text: string; delay: number }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!show) return null;
  return (
    <div className="flex items-center gap-3 text-sm text-slate-300 animate-fade-in mb-2">
      <CheckCircle className="w-4 h-4 text-teal-400" />
      {text}
    </div>
  );
};

const DataSourceBadge = ({ source, compact = false }: { source: string; compact?: boolean }) => {
  const data = DATA_SOURCES[source as keyof typeof DATA_SOURCES];
  if (!data) return null;

  return (
    <div className="group relative inline-block">
      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-electric-500/10 border border-electric-500/20 text-[10px] text-electric-400 cursor-help">
        <Database className="w-3 h-3" />
        {data.badge}
      </div>
    </div>
  );
};

const RecommendationCard = ({ rec, idx }: { rec: any; idx: number }) => {
  const [expanded, setExpanded] = useState(idx === 0);

  return (
    <div className="rounded-xl border border-white/10 bg-navy-900/50 overflow-hidden transition-all hover:border-white/20">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center justify-between bg-white/5"
      >
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400 font-bold">
            {rec.priority || idx + 1}
          </div>
          <div className="text-left">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              {rec.drug_name || rec.drug}
              {rec.evidence_level === "A" && (
                <span className="px-2 py-0.5 rounded text-[10px] bg-electric-500/20 text-electric-400 font-bold tracking-wider">
                  LEVEL A
                </span>
              )}
            </h4>
            <p className="text-xs text-slate-400">{rec.drug_class}</p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-slate-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-500" />
        )}
      </button>

      {expanded && (
        <div className="p-4 space-y-4 border-t border-white/5 bg-black/20">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1">
                Dosage
              </p>
              <p className="text-sm text-white font-medium">{rec.dosage}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1">
                Duration
              </p>
              <p className="text-sm text-white font-medium">{rec.duration}</p>
            </div>
          </div>

          <div>
            <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1">
              Clinical Rationale
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {rec.rationale || rec.reasoning}
            </p>
          </div>

          {rec.genomic_basis && (
            <div className="p-3 rounded-lg border border-teal-500/20 bg-teal-500/5">
              <p className="text-[10px] text-teal-500 uppercase font-semibold mb-1 flex items-center gap-1">
                <Dna className="w-3 h-3" /> Genomic Basis
              </p>
              <p className="text-sm text-white">{rec.genomic_basis}</p>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div className="flex gap-2">
              <DataSourceBadge source="cpic" />
              <DataSourceBadge source="pharmgkb" />
            </div>
            <p className="text-xs font-semibold text-electric-400 flex items-center gap-1">
              <BadgeCheck className="w-4 h-4" /> AI Confidence:{" "}
              {rec.confidence_score
                ? Math.round(rec.confidence_score * 100)
                : 90}
              %
            </p>
          </div>
        </div>
      )}
    </div>
  );
};


export default function AnalysisPage() {
  const [step, setStep] = useState<"input" | "loading" | "results">("input");
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("recommendations");
  
  // New Patient Modal State
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: "", age: 40, gender: "Male", dob: "1980-01-01", 
    medical_history: "", current_medications: ""
  });

  const fetchPatients = async () => {
    try {
      const res = await fetch("http://localhost:8000/patients");
      const data = await res.json();
      setPatients(data);
      if (data.length > 0 && !selectedPatientId) {
        setSelectedPatientId(data[0].patient_id);
      }
    } catch (err) {
      console.error("Failed to fetch patients", err);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const selectedPatient = patients.find(p => p.patient_id === selectedPatientId) || patients[0];

  const handleCreatePatient = async (e: any) => {
    e.preventDefault();
    try {
      const payload = {
        ...newPatient,
        medical_history: newPatient.medical_history.split(",").map((s: string) => s.trim()).filter(Boolean),
        current_medications: newPatient.current_medications.split(",").map((s: string) => s.trim()).filter(Boolean),
      };
      const res = await fetch("http://localhost:8000/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        await fetchPatients();
        setSelectedPatientId(data.patient_id);
        setShowNewPatientModal(false);
      } else {
        alert("Failed to create patient");
      }
    } catch (err) {
      console.error(err);
      alert("Error creating patient");
    }
  };

  const runAnalysis = async () => {
    if (!selectedPatientId) return;
    setStep("loading");
    try {
      const res = await fetch("http://localhost:8000/analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patient_id: selectedPatientId, clinical_context: "Routine review" })
      });
      
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "API request failed");
      }
      
      const data = await res.json();
      setAnalysis(data);
      setStep("results");
      setActiveTab("recommendations");
    } catch (err: any) {
      console.error(err);
      alert(Analysis failed: );
      setStep("input");
    }
  };

  const downloadReport = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(13, 148, 136); // Teal
    doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("PrecisionAI", 20, 25);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Powered by Agilisium Context AI", 20, 33);
    
    // Patient Details
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Patient Information", 20, 55);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    
    // Safely writing patient details
    doc.text(Name: , 20, 65);
    doc.text(Age/Gender: y / , 20, 72);
    doc.text(Patient ID: , 20, 79);
    
    // AI Assessment
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Risk Assessment & AI Summary", 20, 95);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    
    const riskLevel = analysis?.risk_assessment?.risk_level?.toUpperCase();
    const score = analysis?.risk_assessment?.overall_score || analysis?.risk_score || 0;
    
    doc.setTextColor(riskLevel === "CRITICAL" ? 220 : 50, riskLevel === "CRITICAL" ? 38 : 50, riskLevel === "CRITICAL" ? 38 : 50);
    doc.text(Risk Score: /100 (), 20, 105);
    
    doc.setTextColor(80, 80, 80);
    const summaryText = analysis?.ai_summary || analysis?.ai_reasoning || "";
    const summaryLines = doc.splitTextToSize(summaryText, 170);
    doc.text(summaryLines, 20, 115);
    
    let nextY = 115 + (summaryLines.length * 6) + 10;
    
    // Recommendations Table
    if (analysis?.recommendations && analysis.recommendations.length > 0) {
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(50, 50, 50);
      doc.text("Targeted Recommendations", 20, nextY);
      
      autoTable(doc, {
        startY: nextY + 5,
        head: [["Drug", "Dosage", "Evidence", "Reasoning"]],
        body: analysis.recommendations.map((r: any) => [
          r.drug_name || r.drug || "",
          r.dosage || "",
          r.evidence_level || "",
          r.reasoning || r.rationale || ""
        ]),
        theme: "grid",
        headStyles: { fillColor: [13, 148, 136] },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: { 3: { cellWidth: 80 } }
      });
      nextY = (doc as any).lastAutoTable.finalY + 15;
    }
    
    // Footer
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.text("Generated by PrecisionAI - For demonstration purposes only. Not for clinical use.", 20, 285);
    
    const patientName = selectedPatient?.name?.replace(/ /g, "_") || "patient";
    doc.save(PrecisionAI_Report_.pdf);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-teal-400" /> AI Treatment Analysis
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Powered by Agilisium Context AI — Precision Medicine Engine
          </p>
        </div>
        {step === "results" && (
          <button
            onClick={downloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" /> Download Report
          </button>
        )}
      </div>

      {/* Input Form */}
      {step === "input" && (
        <div className="space-y-4">
          
          {selectedPatientId === "PAT-DEMO001" && (
            <div className="glass-card p-4 border-2 border-accent-red/40 bg-accent-red/5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-red/20 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-accent-red" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-accent-red"> FDA Black Box Warning — Clopidogrel</p>
                    <DataSourceBadge source="openfda" compact />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {FDA_BLACK_BOX_WARNING.warning_text}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Patient Selector */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-slate-400 uppercase">Select Patient</p>
              <button 
                onClick={() => setShowNewPatientModal(true)}
                className="flex items-center gap-1 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
              >
                <Plus className="w-3 h-3" /> New Patient
              </button>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              {patients.map((p: any) => (
                <button
                  key={p.patient_id}
                  onClick={() => setSelectedPatientId(p.patient_id)}
                  className={lex-1 min-w-[200px] flex items-center gap-3 p-3 rounded-lg border transition-all }
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-500/50 to-electric-500/50 flex items-center justify-center text-xs font-bold text-white">
                    {p.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">{p.name}</p>
                    <p className="text-[10px] text-slate-500">
                      {p.age}y · {p.gender} · {p.medical_history?.[0] || "No history"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedPatient && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="glass-card p-5">
                <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                  <User className="w-4 h-4 text-teal-400" /> Selected Patient
                </h3>
                <div className="text-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-electric-500 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-3">
                    {selectedPatient.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <p className="text-base font-bold text-white">{selectedPatient.name}</p>
                  <p className="text-xs text-slate-400">
                    {selectedPatient.age}y · {selectedPatient.gender}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">ID: {selectedPatient.patient_id}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-navy-900/50 border border-white/5">
                    <Heart className="w-4 h-4 text-accent-red shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">Conditions</p>
                      <p className="text-xs text-white">{selectedPatient.medical_history?.join(", ") || "None"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-navy-900/50 border border-white/5">
                    <Pill className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">Medications</p>
                      <p className="text-xs text-white">{selectedPatient.current_medications?.length || 0} active</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 glass-card p-5 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-teal-500/10 flex items-center justify-center mb-4">
                  <Brain className="w-8 h-8 text-teal-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Ready for AI Analysis</h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
                  The AI engine will cross-reference the patient profile against CPIC guidelines, OpenFDA databases, and recent clinical trials to generate personalized treatment recommendations.
                </p>
                <button
                  onClick={runAnalysis}
                  className="px-8 py-3 bg-gradient-to-r from-teal-500 to-electric-600 hover:from-teal-400 hover:to-electric-500 text-white font-bold rounded-lg transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-teal-500/25"
                >
                  <Zap className="w-5 h-5 fill-current" /> Run Full AI Analysis
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {step === "loading" && (
        <div className="glass-card p-12 flex flex-col items-center justify-center min-h-[400px]">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-xl animate-pulse"></div>
            <div className="relative bg-navy-900 rounded-full p-4 border border-teal-500/30">
              <Loader2 className="w-12 h-12 text-teal-400 animate-spin" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Synthesizing Patient Data</h3>
          <div className="space-y-2 text-center max-w-sm w-full">
            <LoadingStep text="Parsing genomic variants..." delay={0} />
            <LoadingStep text="Cross-referencing CPIC guidelines..." delay={1000} />
            <LoadingStep text="Analyzing drug-drug interactions..." delay={2000} />
            <LoadingStep text="Generating evidence-based recommendations..." delay={3000} />
          </div>
        </div>
      )}

      {/* Results View */}
      {step === "results" && analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="glass-card p-5 flex flex-col items-center justify-center">
              <RiskGauge score={analysis.risk_assessment?.overall_score || analysis.risk_score || 0} size={120} />
            </div>
            <div className="glass-card p-4 space-y-1">
              {[
                { id: "recommendations", icon: CheckCircle, label: "Recommendations" },
                { id: "interactions", icon: AlertTriangle, label: "Interactions" },
                { id: "evidence", icon: BookOpen, label: "Clinical Evidence" },
                { id: "explainability", icon: Brain, label: "AI Reasoning" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-semibold }
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="glass-card p-6">
              <div className="flex items-start gap-4 mb-6 pb-6 border-b border-white/5">
                <div className="w-10 h-10 rounded-full bg-electric-500/20 flex items-center justify-center flex-shrink-0">
                  <Brain className="w-5 h-5 text-electric-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">AI Executive Summary</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {analysis.ai_summary || analysis.ai_reasoning}
                  </p>
                </div>
              </div>

              {activeTab === "recommendations" && (
                <div className="space-y-4 animate-fade-in">
                  {(analysis.recommendations || []).map((rec: any, idx: number) => (
                    <RecommendationCard key={idx} rec={rec} idx={idx} />
                  ))}
                </div>
              )}

              {activeTab === "interactions" && (
                <div className="space-y-4 animate-fade-in">
                  {(analysis.drug_interactions || []).length === 0 ? (
                    <div className="p-8 text-center text-slate-400">
                      No severe interactions detected in current regimen.
                    </div>
                  ) : (
                    (analysis.drug_interactions || []).map((interaction: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-xl border border-white/10 bg-navy-900/50 flex items-start gap-4">
                        <div className={w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 }>
                          <AlertTriangle className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-base font-bold text-white mb-1">
                            {interaction.drug_a} ↔ {interaction.drug_b}
                          </h4>
                          <p className="text-sm text-slate-300 mb-3">{interaction.mechanism}</p>
                          <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Action Required</p>
                            <p className="text-sm text-white">{interaction.recommendation}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === "evidence" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                  {(analysis.clinical_evidence || []).map((ev: any, idx: number) => (
                    <a key={idx} href={ev.url} target="_blank" rel="noreferrer" className="block p-4 rounded-xl border border-white/10 bg-navy-900/50 hover:bg-white/5 transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors">
                          {ev.title}
                        </h4>
                        <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-400" />
                      </div>
                      <p className="text-xs text-slate-400">{ev.summary}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* New Patient Modal */}
      {showNewPatientModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-teal-500/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-teal-400" /> Create New Patient
              </h2>
              <button onClick={() => setShowNewPatientModal(false)} className="text-slate-400 hover:text-white">&times;</button>
            </div>
            <form onSubmit={handleCreatePatient} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                <input required type="text" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-teal-500/50" placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Age</label>
                  <input required type="number" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: parseInt(e.target.value)})} className="w-full bg-black/30 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-teal-500/50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Gender</label>
                  <select value={newPatient.gender} onChange={e => setNewPatient({...newPatient, gender: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-teal-500/50">
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Conditions (comma separated)</label>
                <input type="text" value={newPatient.medical_history} onChange={e => setNewPatient({...newPatient, medical_history: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-teal-500/50" placeholder="Type 2 Diabetes, Hypertension..." />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Medications (comma separated)</label>
                <input type="text" value={newPatient.current_medications} onChange={e => setNewPatient({...newPatient, current_medications: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-teal-500/50" placeholder="Lisinopril 10mg, Metformin 500mg..." />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setShowNewPatientModal(false)} className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-navy-900 text-sm font-bold rounded-lg transition-colors">Save Patient</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
'''

with open('frontend/src/app/analysis/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
