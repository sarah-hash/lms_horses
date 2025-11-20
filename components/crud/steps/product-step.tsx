interface ProductStepProps {
  products: any[]
  selectedProduct: any
  onSelect: (product: any) => void
  loading: boolean
}

export default function ProductStep({ products, selectedProduct, onSelect, loading }: ProductStepProps) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <p className="text-neutral-600">Chargement des produits...</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-neutral-900 mb-2">Sélectionnez un produit</h2>
      <p className="text-neutral-600 mb-8">Choisissez le type de structure que vous souhaitez configurer</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <button
            key={product.id}
            onClick={() => onSelect(product)}
            className={`p-6 rounded-lg border-2 text-left transition-all ${
              selectedProduct?.id === product.id
                ? 'border-blue-900 bg-blue-50 shadow-md'
                : 'border-neutral-200 bg-white hover:border-blue-400 hover:shadow-sm'
            }`}
          >
            {product.image_url && (
              <div className="w-full h-40 bg-neutral-100 rounded mb-4 overflow-hidden">
                <img
                  src={product.image_url || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <h3 className="font-bold text-lg text-neutral-900 mb-2">{product.name}</h3>
            <p className="text-neutral-600 text-sm mb-4">{product.description}</p>
            <p className="text-blue-900 font-semibold">{Number(product.base_price).toLocaleString('fr-FR')}€</p>
          </button>
        ))}
      </div>
    </div>
  )
}
