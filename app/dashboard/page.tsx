'use client'

import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { KPICard } from '@/components/dashboard/kpi-card'
import { mockEC2Instances, getKPIData } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const { totalInstances, nonProductionCount, idleNonProduction, totalMonthlySavings } =
    getKPIData(mockEC2Instances)

  const lastScanTime = new Date(Date.now() - 2 * 60 * 60 * 1000).toLocaleTimeString()

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            {/* Welcome Section */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Welcome back</h1>
              <p className="text-muted-foreground">Monitor and optimize your AWS EC2 infrastructure</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard
                title="Total EC2 Instances"
                value={totalInstances}
                description="All instances across regions"
                icon={
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                }
                href="/dashboard/ec2-instances"
                accentColor="blue"
              />

              <KPICard
                title="Non-Production Instances"
                value={nonProductionCount}
                description="Dev, staging, test environments"
                icon={
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm12 2H4v12h12V4z" clipRule="evenodd" />
                  </svg>
                }
                href="/dashboard/ec2-instances?env=non-production"
                accentColor="amber"
              />

              <KPICard
                title="Idle Non-Production"
                value={idleNonProduction}
                description="Low CPU usage instances"
                icon={
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                }
                href="/dashboard/ec2-instances?sort=idle"
                accentColor="green"
              />

              <KPICard
                title="Estimated Monthly Savings"
                value={`₹${(totalMonthlySavings / 1000).toFixed(1)}`}
                unit="K"
                description="By optimizing instances"
                icon={
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                }
                href="/dashboard/ec2-instances?sort=savings"
                accentColor="primary"
              />
            </div>

            {/* Scan Status */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-foreground mb-1">Last Scan</h3>
                  <p className="text-sm text-muted-foreground">{lastScanTime}</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-2 rounded-lg transition">
                  Scan Again
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition text-left">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-foreground">Review Recommendations</h3>
                  <p className="text-xs text-muted-foreground mt-1">Check optimization suggestions</p>
                </button>

                <button className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition text-left">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-foreground">View Analytics</h3>
                  <p className="text-xs text-muted-foreground mt-1">CPU, network, and cost trends</p>
                </button>

                <button className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition text-left">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 011 1v1h8V5a1 1 0 011-1h1V3a1 1 0 011-1h-2a1 1 0 00-1 1v1H8V3a1 1 0 00-1-1H5a1 1 0 00-1 1v1H3a1 1 0 00-1 1v1h1a1 1 0 011-1h1V3a1 1 0 011-1zm0 5a2 2 0 012-2h6a2 2 0 012 2v6H5V7z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-foreground">Schedule Report</h3>
                  <p className="text-xs text-muted-foreground mt-1">Get weekly cost summaries</p>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
