'use client'

import { createContext, useContext, useState, useCallback } from 'react'

export interface EC2Instance {
  id: string
  name: string
  type: string
  region: string
  state: string
  environment?: 'production' | 'non-production'
}

interface OnboardingContextType {
  currentStep: number
  awsConnectionData: {
    accountId: string
    region: string
    status: string
  }
  productionInstances: EC2Instance[]
  nonProductionInstances: EC2Instance[]
  setStep: (step: number) => void
  setAwsConnectionData: (data: any) => void
  moveInstanceToProduction: (instanceId: string) => void
  moveInstanceToNonProduction: (instanceId: string) => void
  completeOnboarding: () => void
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined)

// Mock EC2 instances
const mockInstances: EC2Instance[] = [
  { id: 'i-001', name: 'web-server-1', type: 't3.medium', region: 'us-east-1', state: 'running' },
  { id: 'i-002', name: 'api-server-prod', type: 't3.large', region: 'us-east-1', state: 'running' },
  { id: 'i-003', name: 'dev-db-test', type: 't3.small', region: 'us-west-2', state: 'running' },
  { id: 'i-004', name: 'staging-app', type: 't3.medium', region: 'eu-west-1', state: 'running' },
  { id: 'i-005', name: 'cache-server', type: 't3.large', region: 'us-east-1', state: 'running' },
  { id: 'i-006', name: 'backup-instance', type: 't3.small', region: 'us-west-2', state: 'stopped' },
  { id: 'i-007', name: 'test-runner', type: 't3.small', region: 'eu-west-1', state: 'running' },
  { id: 'i-008', name: 'monitoring-node', type: 't3.medium', region: 'us-east-1', state: 'running' },
]

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [awsConnectionData, setAwsConnectionData] = useState({
    accountId: '123456789012',
    region: 'us-east-1',
    status: 'connected',
  })
  const [productionInstances, setProductionInstances] = useState<EC2Instance[]>([
    mockInstances[1],
    mockInstances[4],
  ])
  const [nonProductionInstances, setNonProductionInstances] = useState<EC2Instance[]>(
    mockInstances.filter((_, i) => ![1, 4].includes(i))
  )

  const moveInstanceToProduction = useCallback((instanceId: string) => {
    setNonProductionInstances((prev) => prev.filter((i) => i.id !== instanceId))
    setProductionInstances((prev) => {
      const instance = mockInstances.find((i) => i.id === instanceId)
      return instance ? [...prev, instance] : prev
    })
  }, [])

  const moveInstanceToNonProduction = useCallback((instanceId: string) => {
    setProductionInstances((prev) => prev.filter((i) => i.id !== instanceId))
    setNonProductionInstances((prev) => {
      const instance = mockInstances.find((i) => i.id === instanceId)
      return instance ? [...prev, instance] : prev
    })
  }, [])

  const completeOnboarding = useCallback(() => {
    localStorage.setItem('cloudlens_onboarding_complete', 'true')
    setCurrentStep(3)
  }, [])

  return (
    <OnboardingContext.Provider
      value={{
        currentStep,
        awsConnectionData,
        productionInstances,
        nonProductionInstances,
        setStep: setCurrentStep,
        setAwsConnectionData,
        moveInstanceToProduction,
        moveInstanceToNonProduction,
        completeOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider')
  }
  return context
}
