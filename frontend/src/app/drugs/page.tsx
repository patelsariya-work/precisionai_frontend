import React from 'react';
import { Pill } from 'lucide-react';

export default function DrugCheckerPage() {
  return (
    <div className="p-8 animate-slide-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Drug Interaction Checker</h1>
          <p className="text-slate-400">Powered by Agilisium Context AI™</p>
        </div>
      </div>

      <div className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 bg-gradient-to-br from-electric-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-6">
          <Pill className="w-10 h-10 text-teal-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Drug Checker Integrated into AI Engine</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-8">
          The standalone drug interaction checker has been deprecated. All drug-drug and drug-gene interaction 
          checking is now performed automatically within the main AI Analysis engine using real-time OpenFDA data.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm text-slate-300">
          <span className="w-2 h-2 rounded-full bg-teal-500"></span>
          Integrated with AI Analysis
        </div>
      </div>
    </div>
  );
}
