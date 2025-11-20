'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import StepIndicator from './step-indicator'
import ProductSelection from './steps/product-selection'
import DimensionsStep from './steps/dimensions-step'
import MaterialsStep from './steps/model-step'
import AccessoriesStep from './steps/accessories-step'
import SummaryStep from './steps/summary-step'
import CartSidebar from './cart-sidebar'
import { Step, steps, getNextStep, getPreviousStep } from '@/lib/steps-config'
import { Configuration } from '@/types/configurator'
import ConfigStep from './steps/config-steps'
import ModelStep from './steps/model-step'

export default function ConfiguratorContainer({
  currentStepNumber,
  currentStep,
  totalSteps,
}: {
  currentStepNumber: number
  currentStep: Step
  totalSteps: number
}) {
  const router = useRouter()
  const params = useParams()
  const [configuration, setConfiguration] = useState<Configuration | null>(null)
  const [configurations, setConfigurations] = useState<Configuration[]>([])

  // Charger le panier depuis le localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) {
      setConfigurations(JSON.parse(saved))
    }
  }, [])

  const handleNext = () => {
    const nextStep = getNextStep(currentStep.slug)
    if (nextStep) {
      router.push(`/configurateur/${nextStep.slug}`)
    }
  }

  const handlePrevious = () => {
    const prevStep = getPreviousStep(currentStep.slug)
    if (prevStep) {
      router.push(`/configurateur/${prevStep.slug}`)
    }
  }

  const handleAddToCart = (config: Configuration) => {
    const updatedConfigs = [...configurations, config]
    setConfigurations(updatedConfigs)
    localStorage.setItem('cart', JSON.stringify(updatedConfigs))
  }

  const renderStep = () => {
    switch (currentStep.slug) {
          case 'configuration':
        return <ConfigStep onNext={handleNext} />
      case 'produit':
        return <ProductSelection onNext={handleNext} onPrevious={handlePrevious}/>
        case 'modele':
         return <ModelStep onNext={handleNext} onPrevious={handlePrevious} />
      case 'materiaux':
      case 'dimensions':
        return <DimensionsStep onNext={handleNext} onPrevious={handlePrevious} />
      case 'materiaux':
        return <MaterialsStep onNext={handleNext} onPrevious={handlePrevious} />
      case 'accessoires':
        return <AccessoriesStep onNext={handleNext} onPrevious={handlePrevious} />
      case 'resume':
        return <SummaryStep onPrevious={handlePrevious} configurations={configurations} />
      default:
        return null
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3">
        <StepIndicator 
          steps={steps}
          currentStep={currentStepNumber}
        />
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">{currentStep.title}</h1>
          <p className="text-neutral-600 mb-8">{currentStep.description}</p>
          {renderStep()}
        </div>
      </div>
      <div className="lg:col-span-1">
        <CartSidebar configurations={configurations} />
      </div>
    </div>
  )
}
