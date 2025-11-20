'use client'

import { useState, useEffect } from 'react'
import { fetchProducts } from '@/lib/supabase-client-queries'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'

export default function AccessoriesStep({
  onNext,
  onPrevious,
}: {
  onNext: () => void
  onPrevious: () => void
}) {
  const [productId, setProductId] = useState<string | null>(null)
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([])
  const product = productId ? fetchProducts() : null

  useEffect(() => {
    const saved = sessionStorage.getItem('selectedProductId')
    setProductId(saved)
  }, [])

  const handleNext = () => {
    sessionStorage.setItem('selectedAccessories', JSON.stringify(selectedAccessories))
    onNext()
  }

  const toggleAccessory = (id: string) => {
    setSelectedAccessories(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  if (!product) {
    return <div>Chargement...</div>
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {product.accessories.map((accessory) => (
          <Card
            key={accessory.id}
            className={`p-6 cursor-pointer transition ${
              selectedAccessories.includes(accessory.id)
                ? 'border-blue-600 bg-blue-50'
                : 'border-neutral-200'
            }`}
            onClick={() => toggleAccessory(accessory.id)}
          >
            <div className="flex items-center gap-4">
              <Checkbox
                checked={selectedAccessories.includes(accessory.id)}
                onChange={() => toggleAccessory(accessory.id)}
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-900">
                  {accessory.label}
                </h3>
                <p className="text-sm text-neutral-600">{accessory.category}</p>
              </div>
              <span className="text-lg font-bold text-blue-600">
                +{accessory.price}€
              </span>
            </div>
          </Card>
        ))}
      </div>
      <div className="flex gap-4 justify-between">
        <Button onClick={onPrevious} variant="outline">
          Précédent
        </Button>
        <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700">
          Suivant
        </Button>
      </div>
    </div>
  )
}
