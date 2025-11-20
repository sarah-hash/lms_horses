'use client'

import { useEffect, useState } from 'react'
import { useOrders } from '@/hooks/use-orders'
import { Order } from '@/types/database'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function AdminDashboard() {
  const { orders, loading, error, fetchOrders } = useOrders()
  const [filterStatus, setFilterStatus] = useState<string>('all')

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus)

  const totalRevenue = orders.reduce((sum, order) => sum + order.total_price, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">Tableau de bord Admin</h1>
            <p className="text-neutral-600">Gérez toutes les commandes du configurateur</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-neutral-600">Total commandes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{orders.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-neutral-600">Revenu total</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalRevenue.toLocaleString('fr-FR')}€</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-neutral-600">En attente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">
                  {orders.filter(o => o.status === 'pending').length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-neutral-600">Confirmées</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {orders.filter(o => o.status === 'confirmed').length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filter */}
          <div className="mb-6 flex gap-2 flex-wrap">
            {['all', 'pending', 'confirmed', 'shipped', 'delivered'].map(status => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status === 'all' ? 'Tous' : status}
              </Button>
            ))}
          </div>

          {/* Orders Table */}
          <Card>
            <CardHeader>
              <CardTitle>Commandes ({filteredOrders.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">Chargement...</div>
              ) : error ? (
                <div className="text-center py-8 text-red-600">Erreur: {error}</div>
              ) : filteredOrders.length === 0 ? (
                <div className="text-center py-8 text-neutral-500">Aucune commande trouvée</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold">ID</th>
                        <th className="text-left py-3 px-4 font-semibold">Client</th>
                        <th className="text-left py-3 px-4 font-semibold">Produit</th>
                        <th className="text-left py-3 px-4 font-semibold">Email</th>
                        <th className="text-left py-3 px-4 font-semibold">Prix</th>
                        <th className="text-left py-3 px-4 font-semibold">Statut</th>
                        <th className="text-left py-3 px-4 font-semibold">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {filteredOrders.map(order => (
                        <tr key={order.id} className="hover:bg-neutral-50">
                          <td className="py-3 px-4 font-mono text-xs text-neutral-600">
                            {order.id.slice(0, 8)}...
                          </td>
                          <td className="py-3 px-4">{order.customer_name}</td>
                          <td className="py-3 px-4">{order.product_name}</td>
                          <td className="py-3 px-4 text-neutral-600">{order.customer_email}</td>
                          <td className="py-3 px-4 font-semibold">
                            {order.total_price.toLocaleString('fr-FR')}€
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'shipped' ? 'bg-purple-100 text-purple-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {new Date(order.created_at).toLocaleDateString('fr-FR')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
