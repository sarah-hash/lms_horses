'use client'

import { useState, useEffect } from 'react'
import { fetchProducts } from '@/lib/supabase-client-queries'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function DimensionsStep({
  onNext,
  onPrevious,
}: {
  onNext: () => void
  onPrevious: () => void
}) {
  const [productId, setProductId] = useState<string | null>(null)
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null)
  const product = productId ? fetchProducts(productId) : null

  useEffect(() => {
    const saved = sessionStorage.getItem('selectedProductId')
    setProductId(saved)
  }, [])

  const handleNext = () => {
    if (selectedDimension) {
      sessionStorage.setItem('selectedDimensionId', selectedDimension)
      onNext()
    }
  }

  if (!product) {
    return <div>Chargement...</div>
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {product.dimensions.map((dimension) => (
          <Card
            key={dimension.id}
            className={`p-6 cursor-pointer transition ${
              selectedDimension === dimension.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-neutral-200'
            }`}
            onClick={() => setSelectedDimension(dimension.id)}
          >
            <h3 className="text-lg font-semibold text-neutral-900 mb-3">
              {dimension.label}
            </h3>
            <div className="space-y-2 text-sm text-neutral-600">
              <p>Largeur: {dimension.width}m</p>
              <p>Longueur: {dimension.length}m</p>
              <p>Hauteur: {dimension.height}m</p>
              <p className="pt-2 font-semibold text-blue-600">
                +{Math.round((dimension.priceMultiplier - 1) * 100)}%
              </p>
            </div>
          </Card>
        ))}
      </div>
      <div className="flex gap-4 justify-between">
        <Button onClick={onPrevious} variant="outline">
          Précédent
        </Button>
        <Button
          onClick={handleNext}
          disabled={!selectedDimension}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Suivant
        </Button>
      </div>
    </div>
  )
}
