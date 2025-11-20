interface StepIndicatorProps {
  steps: string[]
  currentStep: number
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              index === currentStep
                ? 'bg-blue-900 text-white'
                : index < currentStep
                ? 'bg-green-600 text-white'
                : 'bg-neutral-300 text-neutral-600'
            }`}
          >
            {index < currentStep ? '✓' : index + 1}
          </div>
          <span
            className={`ml-2 text-sm font-medium ${
              index === currentStep
                ? 'text-blue-900'
                : 'text-neutral-600'
            }`}
          >
            {step}
          </span>
          {index < steps.length - 1 && (
            <div
              className={`h-1 flex-1 mx-4 ${
                index < currentStep ? 'bg-green-600' : 'bg-neutral-300'
              }`}
              style={{ width: '100px' }}
            />
          )}
        </div>
      ))}
    </div>
  )
}
