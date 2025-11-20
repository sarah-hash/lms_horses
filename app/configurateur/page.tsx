'use client'

import { redirect } from 'next/navigation'
import { useEffect } from 'react'

export default function ConfiguratorRoot() {
  useEffect(() => {
    redirect('/configurateur/configuration')
  }, [])

  return null
}
