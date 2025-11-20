'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">Horse Stop</h1>
          <p className="text-gray-600">Configurateur de produits équestres</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <p className="text-gray-700 mb-6">
            Configurez votre produit en 4 étapes simples et recevez un devis personnalisé.
          </p>
          <Button
            onClick={() => router.push('/crud/produit')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold"
          >
            Commencer la configuration
          </Button>
        </div>

        <div className="text-sm text-gray-500">
          <p>Besoin d'aide ? Contactez-nous à support@horsestop.com</p>
        </div>
      </div>
    </div>
  )
}
