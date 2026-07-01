'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users, Brain, AlertTriangle, TrendingUp, Activity,
  ArrowRight, Dna, FlaskConical, Heart, Clock,
  CheckCircle, AlertCircle, Zap, ChevronRight
} from 'lucide-react'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  ArcElement, PointElement, LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale, LinearScale, BarElement, ArcElement,
  PointElement, LineElement, Title, Tooltip, Legend, Filler
)

const mockStats = {
  total_patients: 247,
  analyses_today: 18,
  high_risk_patients: 34,
  avg_risk_score: 42.8,
  risk_distribution: { low: 98, moderate: 115, high: 28, critical: 6 },
  top_conditions: [
    { condition: 'Type 2 Diabetes', count: 87 },
    { condition: 'Hypertension', count: 74 },
    { condition: 'Breast Cancer', count: 42 },
    { condition: 'Coronary Artery Disease', count: 38 },
    { condition: 'Chronic Kidney Disease', count: 31 },
  ],
  recent_activity: [
    { patient: 'Rajesh Kumar', action: 'AI Analysis Complete', risk: 'high', time: '2 min ago', id: 'PAT-DEMO001' },
    { patient: 'Priya Sharma', action: 'Genomic Report Updated', risk: 'critical', time: '14 min ago', id: 'PAT-DEMO002' },
    { patient: 'Arjun Singh', action: 'New Patient Added', risk: 'low', time: '32 min ago', id: 'PAT-003' },
    { patient: 'Meera Pillai', action: 'Drug Interaction Alert', risk: 'moderate', time: '1 hr ago', id: 'PAT-004' },
    { patient: 'Vikram Rao', action: 'Treatment Plan Generated', risk: 'moderate', time: '2 hr ago', id: 'PAT-005' },
  ]
}

const StatCard = ({ icon: Icon, label, value, sub, color, trend }: any) => (
  <div className="glass-card p-5 hover-glow transition-all duration-300 animate-slide-in">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      {trend && (
        <span className="text-xs text-teal-400 font-medium flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> {trend}
        </span>
      )}
    </div>
    <p className="text-2xl font-bold text-white mb-0.5">{value}</p>
    <p className="text-sm font-medium text-slate-300">{label}</p>
    {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
  </div>
)

const riskColors: Record<string, string> = {
  low: 'text-accent-green bg-accent-green/10',
  moderate: 'text-accent-yellow bg-accent-yellow/10',
  high: 'text-accent-orange bg-accent-orange/10',
  critical: 'text-accent-red bg-accent-red/10',
}

export default function Dashboard() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setLoaded(true) }, [])

  const riskDoughnutData = {
    labels: ['Low', 'Moderate', 'High', 'Critical'],
    datasets: [{
      data: Object.values(mockStats.risk_distribution),
      backgroundColor: ['rgba(34,197,94,0.8)', 'rgba(234,179,8,0.8)', 'rgba(249,115,22,0.8)', 'rgba(239,68,68,0.8)'],
      borderColor: ['#22C55E', '#EAB308', '#F97316', '#EF4444'],
      borderWidth: 2,
    }]
  }

  const conditionBarData = {
    labels: mockStats.top_conditions.map(c => c.condition.split(' ').slice(0, 2).join(' ')),
    datasets: [{
      label: 'Patients',
      data: mockStats.top_conditions.map(c => c.count),
      backgroundColor: 'rgba(45, 212, 191, 0.6)',
      borderColor: '#2DD4BF',
      borderWidth: 1,
      borderRadius: 6,
    }]
  }

  const trendLineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Analyses',
        data: [12, 19, 15, 28, 22, 35],
        borderColor: '#2DD4BF',
        backgroundColor: 'rgba(45, 212, 191, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#2DD4BF',
        pointRadius: 4,
      },
      {
        label: 'High Risk Alerts',
        data: [3, 5, 4, 8, 6, 10],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#EF4444',
        pointRadius: 4,
      }
    ]
  }

  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748B', font: { size: 11 } } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748B', font: { size: 11 } } }
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Clinical Dashboard</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            {' · '}<span className="text-teal-400">Real-time AI monitoring active</span>
          </p>
        </div>
        <Link
          href="/analysis"
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-electric-500 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-glow-teal"
        >
          <Brain className="w-4 h-4" />
          New AI Analysis
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Patients" value={mockStats.total_patients} sub="Active in system" color="bg-electric-500/20 text-electric-400" trend="+12 this month" />
        <StatCard icon={Brain} label="Analyses Today" value={mockStats.analyses_today} sub="AI-powered recommendations" color="bg-teal-500/20 text-teal-400" trend="+3 vs yesterday" />
        <StatCard icon={AlertTriangle} label="High Risk Patients" value={mockStats.high_risk_patients} sub="Require attention" color="bg-accent-orange/20 text-accent-orange" />
        <StatCard icon={Activity} label="Avg Risk Score" value={`${mockStats.avg_risk_score}`} sub="Population average" color="bg-accent-purple/20 text-accent-purple" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Line Trend */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Analysis Trends</h3>
              <p className="text-xs text-slate-500">6-month overview</p>
            </div>
            <div className="flex gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-teal-400 inline-block rounded" /> Analyses</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-accent-red inline-block rounded" /> High Risk</span>
            </div>
          </div>
          <div className="h-48">
            <Line data={trendLineData} options={{ ...chartOptions, plugins: { legend: { display: false } } }} />
          </div>
        </div>

        {/* Doughnut Risk Distribution */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Risk Distribution</h3>
          <p className="text-xs text-slate-500 mb-4">All patients</p>
          <div className="h-36 flex items-center justify-center">
            <Doughnut
              data={riskDoughnutData}
              options={{
                responsive: true, maintainAspectRatio: false,
                cutout: '70%',
                plugins: { legend: { position: 'bottom', labels: { color: '#64748B', font: { size: 10 }, padding: 8, boxWidth: 10 } } }
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {Object.entries(mockStats.risk_distribution).map(([key, val]) => (
              <div key={key} className={`flex items-center justify-between px-2 py-1.5 rounded-md border text-xs ${riskColors[key]} border-current/20`}>
                <span className="capitalize font-medium">{key}</span>
                <span className="font-bold">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Conditions */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Top Conditions</h3>
            <span className="text-xs text-slate-500">By patient count</span>
          </div>
          <div className="h-44">
            <Bar data={conditionBarData} options={chartOptions} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
            <Link href="/patients" className="text-xs text-teal-400 hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2">
            {mockStats.recent_activity.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-navy-700/50 transition-colors cursor-pointer group">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                  ${item.risk === 'critical' ? 'bg-accent-red/20 text-accent-red' :
                    item.risk === 'high' ? 'bg-accent-orange/20 text-accent-orange' :
                    item.risk === 'moderate' ? 'bg-accent-yellow/20 text-accent-yellow' :
                    'bg-accent-green/20 text-accent-green'}`}>
                  {item.patient.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{item.patient}</p>
                  <p className="text-[11px] text-slate-500 truncate">{item.action}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${riskColors[item.risk]}`}>{item.risk}</span>
                  <p className="text-[10px] text-slate-600 mt-0.5 flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insight Banner */}
      <div className="glass-card p-4 border border-teal-500/20 bg-teal-500/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-teal-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-teal-400">Context AI Insight</p>
            <p className="text-xs text-slate-400 mt-0.5">
              3 patients with CYP2C19 poor metabolizer status are currently prescribed clopidogrel —
              consider reviewing antiplatelet therapy. <span className="text-teal-400 cursor-pointer hover:underline">View recommendations →</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
