interface StepIndicatorProps {
  currentStep: number
  totalSteps: number
}

const STEPS_LABELS = ['Produit', 'Modèle', 'Dimension', 'Résumé']

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div key={index} className="flex items-center flex-1">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
              index <= currentStep
                ? 'bg-blue-900 text-white'
                : 'bg-neutral-200 text-neutral-600'
            }`}
          >
            {index + 1}
          </div>
          <div className="ml-3 hidden sm:block">
            <p className={`font-medium ${index <= currentStep ? 'text-blue-900' : 'text-neutral-600'}`}>
              {STEPS_LABELS[index]}
            </p>
          </div>
          {index < totalSteps - 1 && (
            <div className={`flex-1 h-1 mx-2 rounded ${index < currentStep ? 'bg-blue-900' : 'bg-neutral-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}
