'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from '@/hooks/use-onboarding-state'
import { Button } from '@/components/ui/button'

export function AWSConnectionForm() {
  const router = useRouter()
  const { awsConnectionData, setStep } = useOnboarding()
  const [isLoading, setIsLoading] = useState(false)

  const handleContinue = async () => {
    setIsLoading(true)
    // Simulate AWS connection
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStep(2)
    router.push('/onboarding/step-2')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Connect your AWS Account</h1>
        <p className="text-muted-foreground mt-2">Let&apos;s get Cloudlens connected to your AWS infrastructure</p>
      </div>

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 3.062v6.218a3.066 3.066 0 01-2.812 3.062 3.066 3.066 0 01-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 01-1.745-.723 3.066 3.066 0 01-2.812-3.062V6.517a3.066 3.066 0 012.812-3.062zm7.75 4.783a.75.75 0 00-1.06-1.06L9 10.939 7.53 9.469a.75.75 0 00-1.06 1.06l2 2a.75.75 0 001.06 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-foreground">AWS Account Connected</h3>
            <p className="text-sm text-muted-foreground mt-1">Account ID: {awsConnectionData.accountId}</p>
            <p className="text-sm text-muted-foreground">Region: {awsConnectionData.region}</p>
            <p className="text-sm text-muted-foreground">Status: <span className="text-green-600 font-medium">{awsConnectionData.status}</span></p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> This is a demonstration. In production, you would authenticate with your real AWS credentials using IAM roles or access keys.
        </p>
      </div>

      <Button
        onClick={handleContinue}
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 rounded-lg transition disabled:opacity-50"
      >
        {isLoading ? 'Connecting...' : 'Continue to classification'}
      </Button>
    </div>
  )
}
