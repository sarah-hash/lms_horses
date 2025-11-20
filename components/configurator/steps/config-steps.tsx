'use client'

import { useEffect, useState } from 'react'
import { fetchConfigurations } from '@/lib/supabase-client-queries'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function ConfigStep({ onNext }: { onNext: () => void }) {
  const [configs, setConfigs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const data = await fetchConfigurations()
      setConfigs(data)
      setLoading(false)
    }
    load()
  }, [])

  const handleSelectConfig = (configId: string) => {
    sessionStorage.setItem('selectedConfigId', configId)
    onNext()
  }

  if (loading) return <p>Chargement...</p>

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {configs.map((config) => (
          <Card
            key={config.id}
            className="overflow-hidden hover:shadow-xl transition cursor-pointer h-full flex flex-col"
            onClick={() => handleSelectConfig(config.id)}
          >
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                {config.name}
              </h3>

              <p className="text-neutral-600 text-sm mb-4 flex-1">
                {config.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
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
