'use client'

import { useMemo } from 'react'
import { EC2InstanceData } from '@/lib/mock-data'
import { useDashboardState } from '@/hooks/use-dashboard-state'

interface InstancesTableProps {
  instances: EC2InstanceData[]
  onSelectInstance: (instance: EC2InstanceData) => void
}

export function InstancesTable({ instances, onSelectInstance }: InstancesTableProps) {
  const { state } = useDashboardState()

  const filteredInstances = useMemo(() => {
    let filtered = instances

    // Search filter
    if (state.searchTerm) {
      filtered = filtered.filter(
        (i) =>
          i.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          i.instanceId.toLowerCase().includes(state.searchTerm.toLowerCase())
      )
    }

    // Environment filter
    if (state.environmentFilter !== 'all') {
      filtered = filtered.filter((i) => i.environment === state.environmentFilter)
    }

    // Region filter
    if (state.regionFilter !== 'all') {
      filtered = filtered.filter((i) => i.region === state.regionFilter)
    }

    // Sorting
    switch (state.sortBy) {
      case 'cost':
        filtered.sort((a, b) => b.monthlyCostUSD - a.monthlyCostUSD)
        break
      case 'cpu':
        filtered.sort((a, b) => b.averageCpuPercent - a.averageCpuPercent)
        break
      case 'running':
        filtered.sort((a, b) => b.runningDays - a.runningDays)
        break
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    return filtered
  }, [instances, state])

  const getStatusBadge = (instance: EC2InstanceData) => {
    if (instance.estimatedSavingsUSD > 50) {
      return { label: 'Potential Savings', color: 'bg-blue-100 text-blue-800' }
    }
    if (instance.averageCpuPercent < 5) {
      return { label: 'Review', color: 'bg-yellow-100 text-yellow-800' }
    }
    return { label: 'Healthy', color: 'bg-green-100 text-green-800' }
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Instance Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Instance ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Environment</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Region</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Avg CPU</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Running Days</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Cost/Month</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Savings</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredInstances.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-6 py-8 text-center text-muted-foreground">
                  No instances found
                </td>
              </tr>
            ) : (
              filteredInstances.map((instance) => {
                const statusBadge = getStatusBadge(instance)
                return (
                  <tr
                    key={instance.id}
                    onClick={() => onSelectInstance(instance)}
                    className="hover:bg-muted/50 cursor-pointer transition"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{instance.name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground font-mono">{instance.instanceId}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        instance.environment === 'production'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {instance.environment === 'production' ? 'Prod' : 'Dev'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{instance.region}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{instance.type}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{instance.averageCpuPercent}%</td>
                    <td className="px-6 py-4 text-sm text-foreground">{instance.runningDays}d</td>
                    <td className="px-6 py-4 text-sm text-foreground">₹{instance.monthlyCostUSD}</td>
                    <td className="px-6 py-4 text-sm font-medium text-green-600">₹{instance.estimatedSavingsUSD}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${statusBadge.color}`}>
                        {statusBadge.label}
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {filteredInstances.length > 0 && (
        <div className="px-6 py-4 border-t border-border bg-muted/30 flex items-center justify-between text-sm">
          <p className="text-muted-foreground">
            Showing {filteredInstances.length} of {instances.length} instances
          </p>
          <div className="text-muted-foreground">
            Total Cost: <span className="font-semibold text-foreground">₹{filteredInstances.reduce((sum, i) => sum + i.monthlyCostUSD, 0)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
