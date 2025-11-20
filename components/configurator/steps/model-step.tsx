'use client'

import { useState, useEffect } from 'react'
import { fetchModelsByProductId } from '@/lib/supabase-client-queries'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
export default function ModelStep({
 onNext,
   onPrevious,
 }: {
   onNext: () => void
   onPrevious: () => void
 }) {
   const [models, setModels] = useState<any[]>([])
   const [selectedModel, setSelectedModel] = useState<string | null>(null)
   const [loading, setLoading] = useState(true)
 
   useEffect(() => {
     const load = async () => {
       const productId = sessionStorage.getItem('selectedProductId')
 
       if (!productId) return
 
       const data = await fetchModelsByProductId(productId) 
       setModels(data)
       setLoading(false)
     }
 
     load()
   }, [])
 
   const handleSelectModel = (modelId: string) => {
     setSelectedModel(modelId)
     sessionStorage.setItem('selectedModelId', modelId)
     onNext()
   }
 
   if (loading) return <div>Chargement...</div>
 
   return (
     <div className="space-y-8">
 
       <Button variant="ghost" onClick={onPrevious}>
         ← Retour
       </Button>
 
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {models.map((model) => (
           <Card
             key={model.id}
             className={`overflow-hidden hover:shadow-xl transition cursor-pointer h-full flex flex-col ${
               selectedModel === model.id ? 'ring-2 ring-blue-500' : ''
             }`}
             onClick={() => handleSelectModel(model.id)}
           >
             <div className="relative w-full h-48 bg-neutral-100">
               <Image
                 src={model.image_url || '/placeholder.svg'}
                 alt={model.name}
                 fill
                 className="object-cover"
               />
             </div>
 
             <div className="p-6 flex-1 flex flex-col">
               <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                 {model.name}
               </h3>
 
               <p className="text-neutral-600 text-sm mb-4 flex-1">
                 {model.description}
               </p>
 
               <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                 <span className="text-2xl font-bold text-blue-600">
                   {model.price_multiplier.toLocaleString('fr-FR')}€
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
