interface DimensionStepProps {
  dimensions: any[]
  selectedDimension: any
  onSelect: (dimension: any) => void
  selectedModel: any
  selectedProduct: any
  loading: boolean
}

export default function DimensionStep({
  dimensions,
  selectedDimension,
  onSelect,
  selectedModel,
  selectedProduct,
  loading,
}: DimensionStepProps) {
  if (!selectedProduct || !selectedModel) {
    return (
      <div className="p-8 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-blue-900 font-medium">Veuillez d'abord sélectionner un produit et un modèle</p>
      </div>
    )
  }

  if (dimensions.length === 0) {
    return (
      <div className="p-8 bg-neutral-100 rounded-lg">
        <p className="text-neutral-600">Aucune dimension disponible pour ce modèle</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-neutral-900 mb-2">Sélectionnez les dimensions</h2>
      <p className="text-neutral-600 mb-2">Produit : <span className="font-semibold">{selectedProduct.name}</span></p>
      <p className="text-neutral-600 mb-8">Modèle : <span className="font-semibold">{selectedModel.name}</span></p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dimensions.map(dimension => (
          <button
            key={dimension.id}
            onClick={() => onSelect(dimension)}
            className={`p-6 rounded-lg border-2 text-left transition-all ${
              selectedDimension?.id === dimension.id
                ? 'border-blue-900 bg-blue-50 shadow-md'
                : 'border-neutral-200 bg-white hover:border-blue-400 hover:shadow-sm'
            }`}
          >
            <h3 className="font-bold text-lg text-neutral-900 mb-4">{dimension.label}</h3>
            <div className="space-y-2 text-sm text-neutral-600">
              <p>Largeur : {Number(dimension.width).toFixed(1)}m</p>
              <p>Longueur : {Number(dimension.length).toFixed(1)}m</p>
              <p>Hauteur : {Number(dimension.height).toFixed(1)}m</p>
              <p className="pt-2 text-blue-900 font-semibold">Multiplicateur : {Number(dimension.price_multiplier).toFixed(2)}x</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
