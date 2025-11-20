'use client'

import { useEffect, useState } from 'react'
import { fetchProducts } from '@/lib/supabase-client-queries'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'

export default function ProductSelection({
  onNext,
  onPrevious,
}: {
  onNext: () => void
  onPrevious: () => void
}) {
  const [products, setProducts] = useState<any[]>([])
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const configId = sessionStorage.getItem('selectedConfigId')

      if (!configId) return

      const data = await fetchProducts(configId) 
      setProducts(data)
      setLoading(false)
    }

    load()
  }, [])

  const handleSelectProduct = (productId: string) => {
    setSelectedProduct(productId)
    sessionStorage.setItem('selectedProductId', productId)
    onNext()
  }

  if (loading) return <div>Chargement...</div>

  return (
    <div className="space-y-8">

      <Button variant="ghost" onClick={onPrevious}>
        ← Retour
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className={`overflow-hidden hover:shadow-xl transition cursor-pointer h-full flex flex-col ${
              selectedProduct === product.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => handleSelectProduct(product.id)}
          >
            <div className="relative w-full h-48 bg-neutral-100">
              <Image
                src={product.image_url || '/placeholder.svg'}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                {product.name}
              </h3>

              <p className="text-neutral-600 text-sm mb-4 flex-1">
                {product.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                <span className="text-2xl font-bold text-blue-600">
                  {product.base_price.toLocaleString('fr-FR')}€
                </span>
                <Button variant="outline" size="sm">
                  Sélectionner
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
