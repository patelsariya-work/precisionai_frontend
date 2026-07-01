import React from 'react';
import { Activity, Beaker, FileText, Shield } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="p-8 animate-slide-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Population Analytics</h1>
          <p className="text-slate-400">Powered by Agilisium Context AI™</p>
        </div>
      </div>

      <div className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 bg-gradient-to-br from-electric-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-6">
          <Activity className="w-10 h-10 text-teal-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Analytics Module Under Construction</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-8">
          The population-level analytics and cohort discovery features are currently being upgraded to support larger genomic datasets. 
          Please use the AI Analysis tool for individual patient evaluations.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm text-slate-300">
          <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
          Module Update in Progress
        </div>
      </div>
    </div>
  );
}
