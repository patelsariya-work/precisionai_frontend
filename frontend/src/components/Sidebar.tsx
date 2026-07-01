'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Activity, Users, Brain, BarChart2, FileText,
  Dna, Pill, Shield, ChevronRight, Zap
} from 'lucide-react'

const navItems = [
  { href: '/', icon: Activity, label: 'Dashboard', badge: null },
  { href: '/patients', icon: Users, label: 'Patients', badge: '24' },
  { href: '/analysis', icon: Brain, label: 'AI Analysis', badge: 'NEW' },
  { href: '/genomics', icon: Dna, label: 'Genomics', badge: null },
  { href: '/drugs', icon: Pill, label: 'Drug Checker', badge: null },
  { href: '/analytics', icon: BarChart2, label: 'Analytics', badge: null },
  { href: '/reports', icon: FileText, label: 'Reports', badge: null },
  { href: '/compliance', icon: Shield, label: 'Compliance', badge: null },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-navy-800 border-r border-teal-500/10 flex flex-col h-full flex-shrink-0">
      {/* Logo */}
      <div className="p-5 border-b border-teal-500/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-electric-500 flex items-center justify-center shadow-glow-teal">
            <Dna className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold gradient-text">PrecisionAI</h1>
            <p className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">Treatment Intelligence</p>
          </div>
        </div>
      </div>

      {/* AI Status Badge */}
      <div className="mx-4 mt-4 px-3 py-2 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
        <span className="text-xs text-teal-400 font-medium">Context AI — Active</span>
        <Zap className="w-3 h-3 text-teal-400 ml-auto" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] text-slate-600 font-semibold uppercase tracking-widest px-3 mb-3">Clinical Tools</p>
        {navItems.map(({ href, icon: Icon, label, badge }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
                ${isActive
                  ? 'nav-active'
                  : 'text-slate-400 hover:text-white hover:bg-navy-700'
                }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-teal-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full
                  ${badge === 'NEW'
                    ? 'bg-teal-400/20 text-teal-400'
                    : 'bg-navy-600 text-slate-400'
                  }`}>
                  {badge}
                </span>
              )}
              {isActive && <ChevronRight className="w-3 h-3 text-teal-400" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-teal-500/10">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-purple to-electric-500 flex items-center justify-center text-xs font-bold text-white">
            SP
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Sariya Patel</p>
            <p className="text-[10px] text-slate-500 truncate">Bioinformatics Analyst</p>
          </div>
        </div>
        <div className="mt-3 text-center">
          <p className="text-[9px] text-slate-600">Powered by Agilisium Context AI™</p>
        </div>
      </div>
    </aside>
  )
}
