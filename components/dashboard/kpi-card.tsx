'use client'

import Link from 'next/link'

interface KPICardProps {
  title: string
  value: string | number
  unit?: string
  description?: string
  icon: React.ReactNode
  href: string
  accentColor?: 'primary' | 'green' | 'amber' | 'blue'
}

export function KPICard({
  title,
  value,
  unit,
  description,
  icon,
  href,
  accentColor = 'primary',
}: KPICardProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary border-primary/20 hover:border-primary/40',
    green: 'bg-green-50 text-green-600 border-green-200 hover:border-green-400',
    amber: 'bg-amber-50 text-amber-600 border-amber-200 hover:border-amber-400',
    blue: 'bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-400',
  }

  return (
    <Link href={href}>
      <div
        className={`bg-card border border-border rounded-xl p-6 cursor-pointer transition hover:shadow-md hover:border-primary/30 ${colorClasses[accentColor]}`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg ${colorClasses[accentColor]} flex items-center justify-center`}>
            {icon}
          </div>
        </div>

        <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>

        <div className="flex items-baseline gap-2 mb-2">
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>

        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
    </Link>
  )
}
