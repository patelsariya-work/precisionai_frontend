import React from 'react';
import { FileText } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="p-8 animate-slide-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Clinical Reports</h1>
          <p className="text-slate-400">Powered by Agilisium Context AI™</p>
        </div>
      </div>

      <div className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 bg-gradient-to-br from-electric-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-6">
          <FileText className="w-10 h-10 text-teal-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Report Generation System Offline</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-8">
          The batch reporting engine is currently offline for scheduled maintenance. 
          You can still generate individual PDF reports directly from the Patient AI Analysis page.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm text-slate-300">
          <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
          Scheduled Maintenance
        </div>
      </div>
    </div>
  );
}
