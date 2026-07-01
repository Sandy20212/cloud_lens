'use client'

import { useDashboardState } from '@/hooks/use-dashboard-state'

const REGIONS = ['all', 'us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1']

export function InstanceFilters() {
  const { state, setSearchTerm, setEnvironmentFilter, setRegionFilter } = useDashboardState()

  return (
    <div className="bg-card border border-border rounded-xl p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Search</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              placeholder="Instance name or ID..."
              value={state.searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Environment Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Environment</label>
          <select
            value={state.environmentFilter}
            onChange={(e) => setEnvironmentFilter(e.target.value as 'all' | 'production' | 'non-production')}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All</option>
            <option value="production">Production</option>
            <option value="non-production">Non-Production</option>
          </select>
        </div>

        {/* Region Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Region</label>
          <select
            value={state.regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {REGIONS.map((region) => (
              <option key={region} value={region}>
                {region === 'all' ? 'All Regions' : region}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Sort By</label>
          <select
            value={state.sortBy}
            onChange={(e) => {}}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="name">Name</option>
            <option value="cost">Cost (High to Low)</option>
            <option value="cpu">CPU Usage</option>
            <option value="running">Running Days</option>
          </select>
        </div>
      </div>
    </div>
  )
}
