interface ModelStepProps {
  models: any[]
  selectedModel: any
  onSelect: (model: any) => void
  selectedProduct: any
  loading: boolean
}

export default function ModelStep({ models, selectedModel, onSelect, selectedProduct, loading }: ModelStepProps) {

  if (!selectedProduct) {
    return (
      <div className="p-8 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-blue-900 font-medium">Veuillez d'abord sélectionner un produit</p>
      </div>
    )
  }



  if (models.length === 0) {
    return (
      <div className="p-8 bg-neutral-100 rounded-lg">
        <p className="text-neutral-600">Aucun modèle disponible pour ce produit</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-neutral-900 mb-2">Sélectionnez un modèle</h2>
      <p className="text-neutral-600 mb-4">Produit choisi : <span className="font-semibold">{selectedProduct.name}</span></p>
      <p className="text-neutral-600 mb-8">Choisissez le modèle qui correspond à vos besoins</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map(model => (
          <button
            key={model.id}
            onClick={() => onSelect(model)}
            className={`p-6 rounded-lg border-2 text-left transition-all ${
              selectedModel?.id === model.id
                ? 'border-blue-900 bg-blue-50 shadow-md'
                : 'border-neutral-200 bg-white hover:border-blue-400 hover:shadow-sm'
            }`}
          >
            <h3 className="font-bold text-lg text-neutral-900 mb-2">{model.name}</h3>
            <p className="text-neutral-600 text-sm mb-4">{model.description}</p>
            <p className="text-blue-900 font-semibold">Multiplicateur : {Number(model.price_multiplier).toFixed(2)}x</p>
          </button>
        ))}
      </div>
    </div>
  )
}
