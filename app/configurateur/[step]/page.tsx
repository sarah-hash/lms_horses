'use client'

import { useParams } from 'next/navigation'
import ConfiguratorContainer from '@/components/configurator/configurator-container'
import { steps } from '@/lib/steps-config'

const VALID_STEPS = ['configuration','produit','modele', 'dimensions', 'materiaux', 'accessoires', 'resume']

export default function StepPage() {
  const params = useParams()
  const step = params.step as string
  const stepNumber = VALID_STEPS.indexOf(step)

  if (stepNumber === -1) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600">Étape non trouvée</h1>
        <p className="text-gray-600 mt-2">Veuillez vérifier l'URL</p>
      </div>
    )
  }

  const currentStep = steps[stepNumber]

  return (
    <ConfiguratorContainer 
      currentStepNumber={stepNumber}
      currentStep={currentStep}
      totalSteps={steps.length}
    />
  )
}
