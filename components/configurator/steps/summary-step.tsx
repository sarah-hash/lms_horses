'use client'

import { useState, useEffect } from 'react'
import { fetchProducts } from '@/lib/supabase-client-queries'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Configuration } from '@/types/configurator'

export default function SummaryStep({
  onPrevious,
  configurations,
}: {
  onPrevious: () => void
  configurations: Configuration[]
}) {
  const [productId, setProductId] = useState<string | null>(null)
  const [dimensionId, setDimensionId] = useState<string | null>(null)
  const [materialId, setMaterialId] = useState<string | null>(null)
  const [accessoryIds, setAccessoryIds] = useState<string[]>([])
  const [totalPrice, setTotalPrice] = useState(0)
  const [loading, setLoading] = useState(false)
  const [showCustomerForm, setShowCustomerForm] = useState(false)
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const product = productId ? fetchProducts() : null

  useEffect(() => {
    const pId = sessionStorage.getItem('selectedProductId')
    const dId = sessionStorage.getItem('selectedDimensionId')
    const mId = sessionStorage.getItem('selectedMaterialId')
    const aIds = sessionStorage.getItem('selectedAccessories')

    setProductId(pId)
    setDimensionId(dId)
    setMaterialId(mId)
    setAccessoryIds(aIds ? JSON.parse(aIds) : [])

    // Calculer le prix total
    if (pId && dId && mId) {
      const p = getProduct(pId)
      if (p) {
        const dimension = p.dimensions.find(d => d.id === dId)
        const material = p.materials.find(m => m.id === mId)
        let price = p.basePrice

        if (dimension) {
          price *= dimension.priceMultiplier
        }
        if (material) {
          price *= material.priceMultiplier
        }

        const accessories = p.accessories.filter(a => (aIds ? JSON.parse(aIds) : []).includes(a.id))
        const accessoryPrice = accessories.reduce((sum, a) => sum + a.price, 0)

        setTotalPrice(price + accessoryPrice)
      }
    }
  }, [])

  const handleAddToCart = () => {
    if (productId && dimensionId && materialId) {
      const newConfig: Configuration = {
        productId,
        dimensionId,
        materialId,
        accessoryIds,
        quantity: 1,
        totalPrice,
      }

      const existingConfigs = JSON.parse(localStorage.getItem('cart') || '[]')
      existingConfigs.push(newConfig)
      localStorage.setItem('cart', JSON.stringify(existingConfigs))

      // Réinitialiser
      sessionStorage.removeItem('selectedProductId')
      sessionStorage.removeItem('selectedDimensionId')
      sessionStorage.removeItem('selectedMaterialId')
      sessionStorage.removeItem('selectedAccessories')

      // Redirect vers produit
      window.location.href = '/configurateur/produit'
    }
  }

  const handleSubmitOrder = async () => {
    if (!customerData.name || !customerData.email) {
      alert('Veuillez remplir au moins le nom et l\'email')
      return
    }

    setLoading(true)
    try {
      const dimension = product?.dimensions.find(d => d.id === dimensionId)
      const material = product?.materials.find(m => m.id === materialId)

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          productName: product?.name,
          dimensionsId: dimensionId,
          dimensionsName: dimension?.label,
          materialId,
          materialName: material?.label,
          accessories: accessoryIds,
          totalPrice,
          customerName: customerData.name,
          customerEmail: customerData.email,
          customerPhone: customerData.phone
        })
      })

      if (!response.ok) {
        throw new Error('Failed to submit order')
      }

      const result = await response.json()
      
      // Réinitialiser et rediriger
      sessionStorage.removeItem('selectedProductId')
      sessionStorage.removeItem('selectedDimensionId')
      sessionStorage.removeItem('selectedMaterialId')
      sessionStorage.removeItem('selectedAccessories')
      setCustomerData({ name: '', email: '', phone: '' })

      alert(`Commande confirmée! Numéro: ${result.orderId}`)
      window.location.href = '/configurateur/produit'
    } catch (error) {
      console.error('Error submitting order:', error)
      alert('Erreur lors de la soumission de la commande')
    } finally {
      setLoading(false)
    }
  }

  const dimension = product?.dimensions.find(d => d.id === dimensionId)
  const material = product?.materials.find(m => m.id === materialId)

  return (
    <div className="space-y-8">
      <Card className="p-8 border-neutral-300">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Votre configuration</h2>
        
        <div className="space-y-4">
          <div className="flex justify-between border-b pb-4">
            <span className="font-semibold text-neutral-700">Produit:</span>
            <span className="text-neutral-900">{product?.name}</span>
          </div>
          
          <div className="flex justify-between border-b pb-4">
            <span className="font-semibold text-neutral-700">Dimensions:</span>
            <span className="text-neutral-900">{dimension?.label}</span>
          </div>
          
          <div className="flex justify-between border-b pb-4">
            <span className="font-semibold text-neutral-700">Matériau:</span>
            <span className="text-neutral-900">{material?.label}</span>
          </div>

          {accessoryIds.length > 0 && (
            <div className="flex justify-between border-b pb-4">
              <span className="font-semibold text-neutral-700">Accessoires:</span>
              <span className="text-neutral-900">{accessoryIds.length}</span>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <span className="text-xl font-bold text-neutral-900">Prix Total:</span>
          </div>
        </div>
      </Card>

      {showCustomerForm && (
        <Card className="p-8 border-neutral-300">
          <h3 className="text-xl font-bold text-neutral-900 mb-6">Informations du client</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Nom complet *
              </label>
              <input
                type="text"
                value={customerData.name}
                onChange={(e) => setCustomerData({ ...customerData, name: e.target.value })}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                value={customerData.email}
                onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="jean@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                value={customerData.phone}
                onChange={(e) => setCustomerData({ ...customerData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+33 1 23 45 67 89"
              />
            </div>
          </div>
        </Card>
      )}

      <div className="flex gap-4 justify-between flex-col sm:flex-row">
        <Button onClick={onPrevious} variant="outline">
          Précédent
        </Button>
        <div className="flex gap-4">
          <Button onClick={handleAddToCart} variant="outline">
            Continuer la configuration
          </Button>
          {!showCustomerForm ? (
            <Button 
              onClick={() => setShowCustomerForm(true)} 
              className="bg-green-600 hover:bg-green-700"
            >
              Confirmer la commande
            </Button>
          ) : (
            <Button 
              onClick={handleSubmitOrder}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Envoi en cours...' : 'Soumettre la commande'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
