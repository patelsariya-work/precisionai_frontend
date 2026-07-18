# -*- coding: utf-8 -*-
import re

with open('src/app/analysis/page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update imports
content = content.replace('import { useState } from "react";', 'import { useState, useEffect } from "react";')

# 2. Remove static mocks
# We know DEMO_PATIENTS starts around line 72 and ends before export default function AnalysisPage() {
content = re.sub(r'const DEMO_PATIENTS: Record<string, any> = \{.*?(?=export default function AnalysisPage\(\) \{)', '', content, flags=re.DOTALL)

# 3. Add state and fetch inside component
old_state = '''  const [selectedPatientId, setSelectedPatientId] = useState<string>("PAT-DEMO001");
  const [step, setStep] = useState<"select" | "analyzing" | "results">("select");
  const [activeTab, setActiveTab] = useState<string>("recommendations");

  const DEMO_PATIENT = DEMO_PATIENTS[selectedPatientId];
  const analysis = MOCK_ANALYSIS[selectedPatientId];'''

new_state = '''  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string>("");
  const [step, setStep] = useState<"select" | "analyzing" | "results">("select");
  const [activeTab, setActiveTab] = useState<string>("recommendations");
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:8000/patients")
      .then(res => res.json())
      .then(data => {
        setPatients(data);
        if (data.length > 0) setSelectedPatientId(data[0].patient_id);
      })
      .catch(err => console.error("Failed to fetch patients", err));
  }, []);

  const DEMO_PATIENT = patients.find((p) => p.patient_id === selectedPatientId) || patients[0];'''

content = content.replace(old_state, new_state)

# 4. Update handleAnalyze
old_analyze = '''  const handleAnalyze = () => {
    setStep("analyzing");
    setTimeout(() => {
      setStep("results");
    }, 4500); // simulate API delay
  };'''

new_analyze = '''  const handleAnalyze = async () => {
    setStep("analyzing");
    try {
      const res = await fetch("http://localhost:8000/analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_id: selectedPatientId,
          clinical_context: "Routine review"
        })
      });
      const data = await res.json();
      setAnalysis(data);
      setStep("results");
    } catch (err) {
      console.error(err);
      alert("Analysis failed to load.");
      setStep("select");
    }
  };'''

content = content.replace(old_analyze, new_analyze)

# 5. Fix Patient Selector UI mapping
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

content = content.replace(old_dropdown, new_dropdown)

# 6. Add loading state early return if patients aren't loaded yet
loading_state = '''export default function AnalysisPage() {
  const [patients, setPatients] = useState<any[]>([]);'''

content = content.replace(loading_state, '''export default function AnalysisPage() {
  const [patients, setPatients] = useState<any[]>([]);
  if (patients.length === 0) return <div className="min-h-screen bg-navy-950 flex items-center justify-center text-white"><Loader2 className="w-8 h-8 animate-spin text-teal-500" /></div>;''')

with open('src/app/analysis/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Refactor complete!")
