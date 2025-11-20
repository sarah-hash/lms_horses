'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'
import { Step } from '@/lib/steps-config'

export default function StepIndicator({
  steps,
  currentStep,
}: {
  steps: Step[]
  currentStep: number
}) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1">
          <Link
            href={`/configurateur/${step.slug}`}
            className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition ${
              index < currentStep
                ? 'bg-green-500 text-white'
                : index === currentStep
                ? 'bg-blue-600 text-white'
                : 'bg-neutral-300 text-neutral-600'
            }`}
          >
            {index < currentStep ? <Check size={20} /> : index + 1}
          </Link>
          <span className="ml-2 text-sm font-medium text-neutral-700 hidden sm:inline">
            {step.name}
          </span>
          {index < steps.length - 1 && (
            <div
              className={`flex-1 h-1 mx-2 transition ${
                index < currentStep ? 'bg-green-500' : 'bg-neutral-300'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}
