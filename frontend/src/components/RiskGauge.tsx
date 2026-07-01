'use client'
import { useEffect, useRef } from 'react'
import { Chart, ChartConfiguration } from 'chart.js/auto'

interface RiskGaugeProps {
  score: number
  size?: number
}

export default function RiskGauge({ score, size = 160 }: RiskGaugeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  const getRiskColor = (score: number) => {
    if (score < 30) return '#22C55E'
    if (score < 55) return '#EAB308'
    if (score < 75) return '#F97316'
    return '#EF4444'
  }

  const getRiskLabel = (score: number) => {
    if (score < 30) return 'Low Risk'
    if (score < 55) return 'Moderate Risk'
    if (score < 75) return 'High Risk'
    return 'Critical Risk'
  }

  useEffect(() => {
    if (!canvasRef.current) return
    if (chartRef.current) chartRef.current.destroy()

    const color = getRiskColor(score)
    const remaining = 100 - score

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [score, remaining],
          backgroundColor: [color, 'rgba(255,255,255,0.05)'],
          borderWidth: 0,
          circumference: 240,
          rotation: -120,
        }]
      },
      options: {
        responsive: false,
        cutout: '80%',
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        animation: { duration: 1200, easing: 'easeInOutQuart' as const }
      } as any
    }

    chartRef.current = new Chart(canvasRef.current, config)
    return () => chartRef.current?.destroy()
  }, [score])

  const color = getRiskColor(score)
  const label = getRiskLabel(score)

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <canvas ref={canvasRef} width={size} height={size} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{Math.round(score)}</span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <span className="text-sm font-semibold" style={{ color }}>{label}</span>
    </div>
  )
}
