import Link from 'next/link'
import { Package } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 py-4 md:px-6 lg:px-8">
        <Link href="/configurateur/produit" className="flex items-center gap-2 hover:opacity-80 transition">
          <Package className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-neutral-900">Horse Stop</h1>
        </Link>
      </div>
    </header>
  )
}
