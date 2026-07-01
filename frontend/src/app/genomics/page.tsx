'use client'
import { Dna, GitBranch, AlertCircle, CheckCircle } from 'lucide-react'

const variants = [
  { gene: 'CYP2C19', variant: '*2/*2', type: 'SNP', significance: 'Pathogenic', impact: 'Poor Clopidogrel Metabolizer', patient: 'Rajesh Kumar' },
  { gene: 'BRCA1', variant: 'c.5266dupC', type: 'Indel', significance: 'Pathogenic', impact: 'PARP Inhibitor Sensitive', patient: 'Priya Sharma' },
  { gene: 'SLCO1B1', variant: 'c.521T>C', type: 'SNP', significance: 'Likely Pathogenic', impact: 'High Statin Myopathy Risk', patient: 'Rajesh Kumar' },
  { gene: 'PIK3CA', variant: 'H1047R', type: 'SNP', significance: 'Pathogenic', impact: 'Alpelisib Candidate', patient: 'Priya Sharma' },
  { gene: 'APOE', variant: 'ε4/ε3', type: 'SNP', significance: 'VUS', impact: 'Elevated CV Risk', patient: 'Rajesh Kumar' },
]

const sigColor: Record<string, string> = {
  'Pathogenic': 'text-accent-red bg-accent-red/10',
  'Likely Pathogenic': 'text-accent-orange bg-accent-orange/10',
  'VUS': 'text-accent-yellow bg-accent-yellow/10',
  'Benign': 'text-accent-green bg-accent-green/10',
}

export default function GenomicsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Dna className="w-6 h-6 text-teal-400" />Genomic Variant Registry</h1>
        <p className="text-slate-400 text-sm mt-0.5">Pharmacogenomic and somatic variant analysis across all patients</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Variants', value: '11', icon: GitBranch, color: 'bg-electric-500/20 text-electric-400' },
          { label: 'Pathogenic', value: '4', icon: AlertCircle, color: 'bg-accent-red/20 text-accent-red' },
          { label: 'Actionable', value: '7', icon: CheckCircle, color: 'bg-teal-500/20 text-teal-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass-card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}><Icon className="w-5 h-5" /></div>
            <div><p className="text-xl font-bold text-white">{value}</p><p className="text-xs text-slate-400">{label}</p></div>
          </div>
        ))}
      </div>
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-white/5"><h3 className="text-sm font-semibold text-white">Variant Table</h3></div>
        <table className="w-full">
          <thead><tr className="border-b border-white/5">{['Gene', 'Variant', 'Type', 'Significance', 'Drug Impact', 'Patient'].map(h => <th key={h} className="text-left text-[11px] font-semibold text-slate-500 uppercase px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {variants.map((v, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-navy-700/30 transition-colors">
                <td className="px-4 py-3 font-mono text-sm font-bold text-teal-400">{v.gene}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-300">{v.variant}</td>
                <td className="px-4 py-3"><span className="text-xs bg-navy-700 text-slate-400 px-2 py-1 rounded-md">{v.type}</span></td>
                <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-1 rounded-full ${sigColor[v.significance]}`}>{v.significance}</span></td>
                <td className="px-4 py-3 text-sm text-slate-300">{v.impact}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{v.patient}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
