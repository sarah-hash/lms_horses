import { Suspense } from 'react'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export const metadata = {
  title: 'Configurateur de Projets Équestres - Horse Stop',
  description: 'Configurez votre projet équestre en quelques étapes simples',
}

export default function ConfiguratorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Suspense fallback={<div>Chargement...</div>}>
            {children}
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  )
}
