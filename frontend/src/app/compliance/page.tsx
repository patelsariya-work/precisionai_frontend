import React from 'react';
import { Shield } from 'lucide-react';

export default function CompliancePage() {
  return (
    <div className="p-8 animate-slide-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Regulatory Compliance</h1>
          <p className="text-slate-400">Powered by Agilisium Context AI™</p>
        </div>
      </div>

      <div className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 bg-gradient-to-br from-electric-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-6">
          <Shield className="w-10 h-10 text-teal-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Compliance Dashboard Restricted</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-8">
          The HIPAA and 21 CFR Part 11 audit logs are restricted to Administrator accounts only. 
          Your current session does not have the required permissions to view the compliance matrix.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-400">
          <Shield className="w-4 h-4 text-slate-500" />
          Access Denied — Admin Only
        </div>
      </div>
    </div>
  );
}
