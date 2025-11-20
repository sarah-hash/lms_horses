'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function OrdersPage() {
  const [email, setEmail] = useState('')
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      alert('Veuillez entrer votre email')
      return
    }

    setLoading(true)
    setSearched(true)
    
    try {
      const response = await fetch(`/api/orders?email=${encodeURIComponent(email)}`)
      if (!response.ok) throw new Error('Erreur lors de la recherche')
      
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      console.error('Error fetching orders:', error)
      alert('Erreur lors de la récupération des commandes')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">Mes commandes</h1>
            <p className="text-neutral-600">Suivez l'état de vos commandes</p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Rechercher vos commandes</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Entrez votre email"
                  className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button type="submit" disabled={loading}>
                  {loading ? 'Recherche...' : 'Rechercher'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {searched && (
            <>
              {orders.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-neutral-500">
                    Aucune commande trouvée pour cet email
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <Card key={order.id}>
                      <CardContent className="pt-6">
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                          <div>
                            <p className="text-sm text-neutral-600">ID Commande</p>
                            <p className="font-mono text-sm">{order.id.slice(0, 8)}...</p>
                          </div>
                          <div>
                            <p className="text-sm text-neutral-600">Date</p>
                            <p className="font-medium">
                              {new Date(order.created_at).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-neutral-600">Produit</p>
                            <p className="font-medium">{order.product_name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-neutral-600">Prix</p>
                            <p className="font-bold text-lg">
                              {order.total_price.toLocaleString('fr-FR')}€
                            </p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-sm text-neutral-600">Statut</p>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'shipped' ? 'bg-purple-100 text-purple-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
