# -*- coding: utf-8 -*-
with open('src/app/analysis/page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Make sure useEffect is imported
if "import { useState, useEffect } from" not in content:
    content = content.replace('import { useState } from "react";', 'import { useState, useEffect } from "react";')

# The current state definition block to replace
old_state = '''export default function AnalysisPage() {
  const [step, setStep] = useState<"input" | "loading" | "results">("input");
  const [selectedPatientId, setSelectedPatientId] = useState("PAT-DEMO001");
  const [complaint, setComplaint] = useState(
    "Poorly controlled diabetes with chest pain and declining kidney function — review and optimize medication regimen",
  );
  const [context, setContext] = useState(
    "Patient has been on clopidogrel since 2021 post-PCI. Recent pharmacogenomic testing shows CYP2C19 *2/*2 poor metabolizer status.",
  );
  const [activeTab, setActiveTab] = useState("recommendations");
  const [analysis] = useState(MOCK_ANALYSIS);

  const DEMO_PATIENT = DEMO_PATIENTS[selectedPatientId];

  const runAnalysis = async () => {
    setStep("loading");
    await new Promise((r) => setTimeout(r, 3500));
    setStep("results");
    setActiveTab("recommendations");
  };'''

new_state = '''export default function AnalysisPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [step, setStep] = useState<"input" | "loading" | "results">("input");
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [complaint, setComplaint] = useState(
    "Poorly controlled diabetes with chest pain and declining kidney function — review and optimize medication regimen",
  );
  const [context, setContext] = useState(
    "Patient has been on clopidogrel since 2021 post-PCI. Recent pharmacogenomic testing shows CYP2C19 *2/*2 poor metabolizer status.",
  );
  const [activeTab, setActiveTab] = useState("recommendations");
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:8000/patients")
      .then((res) => res.json())
      .then((data) => {
        setPatients(data);
        if (data.length > 0) setSelectedPatientId(data[0].patient_id);
      })
      .catch((err) => console.error("Failed to fetch patients", err));
  }, []);

  const DEMO_PATIENT = patients.find((p) => p.patient_id === selectedPatientId) || patients[0];

  const runAnalysis = async () => {
    setStep("loading");
    try {
      const res = await fetch("http://localhost:8000/analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_id: selectedPatientId,
          clinical_context: context
        })
      });
      const data = await res.json();
      setAnalysis(data);
      setStep("results");
      setActiveTab("recommendations");
    } catch (err) {
      console.error(err);
      alert("Analysis failed to load.");
      setStep("input");
    }
  };

  if (patients.length === 0) return <div className="min-h-screen bg-navy-950 flex items-center justify-center text-white"><Loader2 className="w-8 h-8 animate-spin text-teal-500" /></div>;'''

if old_state in content:
    content = content.replace(old_state, new_state)
    print("State replaced.")
else:
    print("State block not found, check formatting.")

# Update the dropdown iteration
old_dropdown = '''              <select
                className="w-full bg-navy-900 border border-white/10 rounded-xl p-3 text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all appearance-none cursor-pointer"
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
              >
                {Object.values(DEMO_PATIENTS).map((p: any) => (
                  <option key={p.patient_id} value={p.patient_id}>
                    {p.name} ({p.age}y {p.gender}) — {p.medical_history[0]}
                  </option>
                ))}
              </select>'''

new_dropdown = '''              <select
                className="w-full bg-navy-900 border border-white/10 rounded-xl p-3 text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all appearance-none cursor-pointer"
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
              >
                {patients.map((p: any) => (
                  <option key={p.patient_id} value={p.patient_id}>
                    {p.name} ({p.age}y {p.gender}) — {p.medical_history && p.medical_history[0]}
                  </option>
                ))}
              </select>'''

if old_dropdown in content:
    content = content.replace(old_dropdown, new_dropdown)
    print("Dropdown replaced.")

with open('src/app/analysis/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
