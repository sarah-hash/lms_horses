'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Configuration } from '@/types/configurator'
import { Trash2 } from 'lucide-react'

export default function CartSidebar({ configurations }: { configurations: Configuration[] }) {
  const totalPrice = configurations.reduce((sum, config) => sum + config.totalPrice, 0)
  const totalItems = configurations.length

  const handleRemove = (index: number) => {
    const updated = configurations.filter((_, i) => i !== index)
    localStorage.setItem('cart', JSON.stringify(updated))
    window.location.reload()
  }

  return (
    <Card className="p-6 h-fit sticky top-8">
      <h2 className="text-xl font-bold text-neutral-900 mb-6">Panier</h2>
      
      {totalItems === 0 ? (
        <p className="text-neutral-600 text-center py-4">Votre panier est vide</p>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            {configurations.map((config, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-neutral-50 rounded"
              >
                <span className="text-sm font-medium text-neutral-700">
                  Config {index + 1}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-blue-600">
                    {config.totalPrice}€
                  </span>
                  <button
                    onClick={() => handleRemove(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t-2 pt-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-neutral-900">Total:</span>
              <span className="text-2xl font-bold text-blue-600">
                {totalPrice.toLocaleString('fr-FR')}€
              </span>
            </div>
          </div>

          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            Passer la commande
          </Button>
        </div>
      )}
    </Card>
  )
}
