'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/hooks/use-onboarding-state'
import { Button } from '@/components/ui/button'

export function InstanceClassifier() {
  const router = useRouter()
  const {
    productionInstances,
    nonProductionInstances,
    moveInstanceToProduction,
    moveInstanceToNonProduction,
    completeOnboarding,
  } = useOnboarding()
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const filteredNonProduction = nonProductionInstances.filter(
    (i) =>
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleComplete = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    completeOnboarding()
    router.push('/dashboard')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Classify your EC2 instances</h1>
        <p className="text-muted-foreground mt-2">
          Organize instances into Production and Non-Production environments. Move instances between columns as needed.
        </p>
      </div>

      <div className="bg-card rounded-lg border border-border p-4">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16a3 3 0 11-6 0 3 3 0 016 0zM9 2a4 4 0 018 0v12a4 4 0 01-8 0V2z" />
          </svg>
          <input
            type="text"
            placeholder="Search instances..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Production Column */}
        <div className="space-y-3">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <h3 className="font-medium text-green-900">Production</h3>
            <p className="text-sm text-green-800 mt-1">{productionInstances.length} instances</p>
          </div>

          <div className="bg-muted rounded-lg border border-border p-4 min-h-96 space-y-2 overflow-y-auto">
            {productionInstances.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No instances</p>
            ) : (
              productionInstances.map((instance) => (
                <div
                  key={instance.id}
                  className="bg-card border border-border rounded-lg p-3 hover:shadow-md transition cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{instance.name}</p>
                      <p className="text-xs text-muted-foreground">{instance.id}</p>
                      <p className="text-xs text-muted-foreground mt-1">{instance.type} in {instance.region}</p>
                    </div>
                    <button
                      onClick={() => moveInstanceToNonProduction(instance.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-muted transition"
                      title="Move to Non-Production"
                    >
                      <svg className="w-4 h-4 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Non-Production Column */}
        <div className="space-y-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <h3 className="font-medium text-amber-900">Non-Production</h3>
            <p className="text-sm text-amber-800 mt-1">{filteredNonProduction.length} instances</p>
          </div>

          <div className="bg-muted rounded-lg border border-border p-4 min-h-96 space-y-2 overflow-y-auto">
            {filteredNonProduction.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                {searchTerm ? 'No matching instances' : 'No instances'}
              </p>
            ) : (
              filteredNonProduction.map((instance) => (
                <div
                  key={instance.id}
                  className="bg-card border border-border rounded-lg p-3 hover:shadow-md transition cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{instance.name}</p>
                      <p className="text-xs text-muted-foreground">{instance.id}</p>
                      <p className="text-xs text-muted-foreground mt-1">{instance.type} in {instance.region}</p>
                    </div>
                    <button
                      onClick={() => moveInstanceToProduction(instance.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-muted transition"
                      title="Move to Production"
                    >
                      <svg className="w-4 h-4 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.707 5.293a1 1 0 010 1.414L5.414 9l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <Button
        onClick={handleComplete}
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 rounded-lg transition disabled:opacity-50"
      >
        {isLoading ? 'Setting up...' : 'Complete setup and go to dashboard'}
      </Button>
    </div>
  )
}
