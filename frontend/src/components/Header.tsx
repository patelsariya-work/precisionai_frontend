'use client'
import { Bell, Search, Settings, HelpCircle } from 'lucide-react'

export default function Header() {
  return (
    <header className="h-16 bg-navy-800 border-b border-teal-500/10 flex items-center px-6 gap-4 flex-shrink-0">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search patients, analyses, reports..."
            className="w-full pl-10 pr-4 py-2 bg-navy-900 border border-teal-500/10 rounded-lg text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-teal-500/40 focus:ring-1 focus:ring-teal-500/20 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* System Status */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-navy-900 rounded-lg border border-teal-500/10">
          <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-xs text-slate-400">All Systems Operational</span>
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-navy-900 border border-teal-500/10 text-slate-400 hover:text-white hover:border-teal-500/30 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-red rounded-full text-[9px] font-bold flex items-center justify-center text-white">3</span>
        </button>

        {/* Help */}
        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-navy-900 border border-teal-500/10 text-slate-400 hover:text-white hover:border-teal-500/30 transition-all">
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Settings */}
        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-navy-900 border border-teal-500/10 text-slate-400 hover:text-white hover:border-teal-500/30 transition-all">
          <Settings className="w-4 h-4" />
        </button>

        {/* Agilisium badge */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-500/10 to-electric-500/10 border border-teal-500/20 rounded-lg">
          <div className="w-2 h-2 rounded-full bg-teal-400" />
          <span className="text-xs font-semibold text-teal-400">Agilisium</span>
          <span className="text-xs text-slate-500">Context AI™</span>
        </div>
      </div>
    </header>
  )
}
