'use client'

import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { InstanceFilters } from '@/components/dashboard/instance-filters'
import { InstancesTable } from '@/components/dashboard/instances-table'
import { InstanceDetailsDrawer } from '@/components/dashboard/instance-details-drawer'
import { mockEC2Instances } from '@/lib/mock-data'
import { useDashboardState } from '@/hooks/use-dashboard-state'

export default function EC2InstancesPage() {
  const { setSelectedInstance } = useDashboardState()

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">EC2 Instances</h1>
              <p className="text-muted-foreground mt-1">Monitor and manage all your EC2 instances</p>
            </div>

            <InstanceFilters />

            <InstancesTable
              instances={mockEC2Instances}
              onSelectInstance={setSelectedInstance}
            />

            <InstanceDetailsDrawer />
          </div>
        </main>
      </div>
    </div>
  )
}
