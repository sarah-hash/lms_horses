interface SummaryStepProps {
  selectedProduct: any
  selectedModel: any
  selectedDimension: any
}

export default function SummaryStep({
  selectedProduct,
  selectedModel,
  selectedDimension,
}: SummaryStepProps) {
  if (!selectedProduct || !selectedModel || !selectedDimension) {
    return (
      <div className="p-8 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-blue-900 font-medium">Veuillez compléter toutes les étapes</p>
      </div>
    )
  }

  const totalPrice =
    selectedProduct.base_price *
    Number(selectedModel.price_multiplier) *
    Number(selectedDimension.price_multiplier)

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200 overflow-hidden shadow-lg">
      {/* Header */}
      <div className="bg-blue-900 text-white px-8 py-6">
        <h2 className="text-3xl font-bold">Fiche de Configuration</h2>
        <p className="text-blue-100 mt-2">Résumé de votre sélection</p>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column - Selections */}
          <div className="space-y-6">
            {/* Product */}
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h3 className="text-sm font-semibold text-neutral-600 uppercase mb-2">Produit Sélectionné</h3>
              <p className="text-2xl font-bold text-neutral-900">{selectedProduct.name}</p>
              <p className="text-sm text-neutral-500 mt-2">
                Prix de base: {Number(selectedProduct.base_price).toLocaleString('fr-FR')}€
              </p>
            </div>

            {/* Model */}
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h3 className="text-sm font-semibold text-neutral-600 uppercase mb-2">Modèle Choisi</h3>
              <p className="text-2xl font-bold text-neutral-900">{selectedModel.name}</p>
              <p className="text-sm text-neutral-500 mt-2">
                Multiplicateur: {Number(selectedModel.price_multiplier).toFixed(2)}x
              </p>
            </div>

            {/* Dimensions */}
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h3 className="text-sm font-semibold text-neutral-600 uppercase mb-2">Dimensions</h3>
              <p className="text-2xl font-bold text-neutral-900">{selectedDimension.label}</p>
              <div className="mt-3 space-y-1 text-sm text-neutral-600">
                <p>Largeur: <span className="font-semibold text-neutral-900">{Number(selectedDimension.width).toFixed(1)}m</span></p>
                <p>Longueur: <span className="font-semibold text-neutral-900">{Number(selectedDimension.length).toFixed(1)}m</span></p>
                <p>Hauteur: <span className="font-semibold text-neutral-900">{Number(selectedDimension.height).toFixed(1)}m</span></p>
              </div>
              <p className="text-sm text-neutral-500 mt-3">
                Multiplicateur: {Number(selectedDimension.price_multiplier).toFixed(2)}x
              </p>
            </div>
          </div>

          {/* Right Column - Price Calculation */}
          <div className="flex flex-col justify-between">
            <div className="bg-white p-6 rounded-lg border border-neutral-200 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-600 uppercase">Détail du calcul</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <span className="text-neutral-600">Prix de base</span>
                  <span className="font-semibold text-neutral-900">
                    {Number(selectedProduct.base_price).toLocaleString('fr-FR')}€
                  </span>
                </div>

                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <span className="text-neutral-600">
                    Multiplicateur modèle ({Number(selectedModel.price_multiplier).toFixed(2)}x)
                  </span>
                  <span className="font-semibold text-neutral-900">
                    {(
                      selectedProduct.base_price *
                      Number(selectedModel.price_multiplier)
                    ).toLocaleString('fr-FR')}€
                  </span>
                </div>

                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <span className="text-neutral-600">
                    Multiplicateur dimension ({Number(selectedDimension.price_multiplier).toFixed(2)}x)
                  </span>
                  <span className="font-semibold text-neutral-900">
                    {totalPrice.toLocaleString('fr-FR')}€
                  </span>
                </div>
              </div>
            </div>

            {/* Total Price */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-6 rounded-lg mt-4 text-center">
              <p className="text-sm font-semibold text-blue-100 mb-2">PRIX TOTAL</p>
              <p className="text-4xl font-bold">{totalPrice.toLocaleString('fr-FR')}€</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-8 pt-6 border-t border-blue-200">
          <button className="w-full bg-blue-900 text-white font-bold py-4 rounded-lg hover:bg-blue-800 transition text-lg">
            Ajouter au Panier
          </button>
        </div>
      </div>
    </div>
  )
}
