'use client'
import Link from 'next/link'
import { Users, Plus, Search, Filter, Brain, Eye, Dna, Heart, AlertTriangle } from 'lucide-react'

const DEMO_PATIENTS = [
  {
    id: 'PAT-DEMO001', name: 'Rajesh Kumar', age: 58, gender: 'Male',
    conditions: ['Type 2 Diabetes', 'Hypertension', 'CAD'],
    risk: 'high', riskScore: 72, lastAnalysis: '2 min ago',
    medications: 4, genomicVariants: 3
  },
  {
    id: 'PAT-DEMO002', name: 'Priya Sharma', age: 42, gender: 'Female',
    conditions: ['Breast Cancer Stage II', 'Hypothyroidism', 'BRCA1'],
    risk: 'critical', riskScore: 88, lastAnalysis: '14 min ago',
    medications: 3, genomicVariants: 3
  },
  {
    id: 'PAT-003', name: 'Arjun Singh', age: 45, gender: 'Male',
    conditions: ['Hypertension', 'Dyslipidemia'],
    risk: 'low', riskScore: 28, lastAnalysis: '1 hr ago',
    medications: 2, genomicVariants: 1
  },
  {
    id: 'PAT-004', name: 'Meera Pillai', age: 62, gender: 'Female',
    conditions: ['CKD Stage 4', 'Anemia', 'Hypertension'],
    risk: 'moderate', riskScore: 54, lastAnalysis: '3 hr ago',
    medications: 5, genomicVariants: 2
  },
  {
    id: 'PAT-005', name: 'Vikram Rao', age: 51, gender: 'Male',
    conditions: ['Type 2 Diabetes', 'Obesity', 'NAFLD'],
    risk: 'moderate', riskScore: 49, lastAnalysis: 'Yesterday',
    medications: 3, genomicVariants: 2
  },
]

const riskConfig: Record<string, { label: string; badge: string; dot: string }> = {
  low: { label: 'Low', badge: 'text-accent-green bg-accent-green/10 border-accent-green/30', dot: 'bg-accent-green' },
  moderate: { label: 'Moderate', badge: 'text-accent-yellow bg-accent-yellow/10 border-accent-yellow/30', dot: 'bg-accent-yellow' },
  high: { label: 'High', badge: 'text-accent-orange bg-accent-orange/10 border-accent-orange/30', dot: 'bg-accent-orange' },
  critical: { label: 'Critical', badge: 'text-accent-red bg-accent-red/10 border-accent-red/30', dot: 'bg-accent-red' },
}

export default function PatientsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-teal-400" /> Patient Registry
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">{DEMO_PATIENTS.length} patients · 2 require urgent attention</p>
        </div>
        <Link href="/analysis" className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-electric-500 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> New Analysis
        </Link>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input placeholder="Search patients..." className="w-full pl-10 pr-4 py-2 bg-navy-800 border border-white/10 rounded-lg text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-teal-500/40" />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-navy-800 border border-white/10 rounded-lg text-sm text-slate-400 hover:text-white transition-colors">
          <Filter className="w-4 h-4" /> Filter
        </button>
        {['All', 'Critical', 'High Risk', 'New'].map(f => (
          <button key={f} className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors
            ${f === 'All' ? 'bg-teal-500/20 text-teal-400 border-teal-500/30' : 'bg-navy-800 text-slate-400 border-white/10 hover:text-white'}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Patient Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Patient', 'Conditions', 'Risk Score', 'Medications', 'Genomics', 'Last Analysis', 'Actions'].map(h => (
                  <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DEMO_PATIENTS.map((p, i) => {
                const cfg = riskConfig[p.risk]
                return (
                  <tr key={p.id} className="border-b border-white/5 hover:bg-navy-700/30 transition-colors group" style={{ animationDelay: `${i * 50}ms` }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-500/50 to-electric-500/50 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                          {p.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{p.name}</p>
                          <p className="text-xs text-slate-500">{p.age}y · {p.gender} · {p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {p.conditions.slice(0, 2).map(c => (
                          <span key={c} className="text-[10px] bg-navy-700 text-slate-400 px-1.5 py-0.5 rounded-md">{c}</span>
                        ))}
                        {p.conditions.length > 2 && <span className="text-[10px] text-slate-600">+{p.conditions.length - 2}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-navy-900 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${p.riskScore}%`, backgroundColor: p.risk === 'critical' ? '#EF4444' : p.risk === 'high' ? '#F97316' : p.risk === 'moderate' ? '#EAB308' : '#22C55E' }} />
                        </div>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full border capitalize ${cfg.badge}`}>{p.riskScore}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-sm text-slate-300">
                        <Heart className="w-3.5 h-3.5 text-accent-pink" />{p.medications}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-sm text-slate-300">
                        <Dna className="w-3.5 h-3.5 text-accent-purple" />{p.genomicVariants} variants
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{p.lastAnalysis}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href="/analysis" className="flex items-center gap-1 px-2.5 py-1.5 bg-teal-500/20 text-teal-400 text-xs font-semibold rounded-lg hover:bg-teal-500/30 transition-colors">
                          <Brain className="w-3 h-3" /> Analyze
                        </Link>
                        <button className="flex items-center gap-1 px-2.5 py-1.5 bg-navy-700 text-slate-400 text-xs rounded-lg hover:text-white transition-colors">
                          <Eye className="w-3 h-3" /> View
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing {DEMO_PATIENTS.length} of {DEMO_PATIENTS.length} patients</p>
          <div className="flex gap-1">
            {[1, 2, 3].map(p => (
              <button key={p} className={`w-7 h-7 text-xs rounded-md ${p === 1 ? 'bg-teal-500 text-white' : 'bg-navy-700 text-slate-400 hover:text-white'}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
