'use client'

import { OnboardingProvider } from '@/hooks/use-onboarding-state'
import { InstanceClassifier } from '@/components/onboarding/instance-classifier'

export default function Step2Page() {
  return (
    <OnboardingProvider>
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <div className="max-w-6xl mx-auto px-4 py-16">
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <div className="flex-1 h-1 bg-primary rounded-full"></div>
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                  2
                </div>
              </div>
            </div>

            <InstanceClassifier />
          </div>
        </div>
      </div>
    </OnboardingProvider>
  )
}
