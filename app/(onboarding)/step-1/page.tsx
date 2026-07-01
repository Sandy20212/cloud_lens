'use client'

import { AWSConnectionForm } from '@/components/onboarding/aws-connection-form'

export default function Step1Page() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
            1
          </div>
          <div className="flex-1 h-1 bg-muted rounded-full"></div>
          <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-semibold">
            2
          </div>
        </div>
      </div>

      <AWSConnectionForm />
    </div>
  )
}
