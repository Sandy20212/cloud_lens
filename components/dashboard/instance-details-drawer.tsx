'use client'

import { EC2InstanceData } from '@/lib/mock-data'
import { useDashboardState } from '@/hooks/use-dashboard-state'

export function InstanceDetailsDrawer() {
  const { state, closeDrawer } = useDashboardState()
  const instance = state.selectedInstance

  if (!instance) return null

  const recommendations = [
    {
      label: 'CPU Usage',
      value: instance.averageCpuPercent < 5 ? '✓ Low' : instance.averageCpuPercent > 70 ? '✗ High' : '○ Normal',
    },
    {
      label: 'Network',
      value: instance.networkInGb > 1000 || instance.networkOutGb > 1000 ? '✓ Active' : '○ Normal',
    },
    {
      label: 'Environment',
      value: instance.environment === 'production' ? '✓ Production' : '○ Non-Production',
    },
    {
      label: 'Running Time',
      value: `${instance.runningDays} days`,
    },
  ]

  return (
    <>
      {/* Overlay */}
      {state.isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={closeDrawer}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full sm:w-96 bg-card border-l border-border shadow-lg transform transition-transform duration-300 z-50 overflow-y-auto ${
          state.isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground">{instance.name}</h2>
            <p className="text-sm text-muted-foreground font-mono mt-1">{instance.instanceId}</p>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1 hover:bg-muted rounded transition"
            aria-label="Close drawer"
          >
            <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted rounded-lg p-4">
              <p className="text-xs text-muted-foreground font-medium">Monthly Cost</p>
              <p className="text-xl font-bold text-foreground mt-1">₹{instance.monthlyCostUSD}</p>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <p className="text-xs text-muted-foreground font-medium">Est. Savings</p>
              <p className="text-xl font-bold text-green-600 mt-1">₹{instance.estimatedSavingsUSD}</p>
            </div>
          </div>

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Instance Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Region</span>
                <span className="text-sm font-medium text-foreground">{instance.region}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Availability Zone</span>
                <span className="text-sm font-medium text-foreground">{instance.availabilityZone}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Instance Type</span>
                <span className="text-sm font-medium text-foreground">{instance.type}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">State</span>
                <span className={`text-sm font-medium ${instance.state === 'running' ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {instance.state}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Launch Date</span>
                <span className="text-sm font-medium text-foreground">{instance.launchDate}</span>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Performance</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Average CPU</span>
                  <span className="text-sm font-medium text-foreground">{instance.averageCpuPercent}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition ${
                      instance.averageCpuPercent > 70 ? 'bg-destructive' : 'bg-primary'
                    }`}
                    style={{ width: `${Math.min(instance.averageCpuPercent, 100)}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-border">
                <span className="text-sm text-muted-foreground">Network In</span>
                <span className="text-sm font-medium text-foreground">{instance.networkInGb} GB</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Network Out</span>
                <span className="text-sm font-medium text-foreground">{instance.networkOutGb} GB</span>
              </div>
            </div>
          </div>

          {/* Recommendation */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Recommendation</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">{instance.recommendedAction}</p>
            </div>
          </div>

          {/* Health Checks */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Health Checks</h3>
            <div className="space-y-2">
              {recommendations.map((rec) => (
                <div key={rec.label} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <span className="text-sm text-muted-foreground">{rec.label}</span>
                  <span className="text-sm font-medium text-foreground">{rec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-4">
            <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 rounded-lg transition">
              View Full Details
            </button>
            <button className="w-full border border-border hover:bg-muted text-foreground font-medium py-2 rounded-lg transition">
              Take Action
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
