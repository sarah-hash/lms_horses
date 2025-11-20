import { useCallback, useEffect, useState } from 'react'
import { ConfiguratorState } from '@/types'

export function useCart() {
  const [cart, setCart] = useState<ConfiguratorState[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('horse-stop-cart')
    if (saved) {
      try {
        setCart(JSON.parse(saved))
      } catch {
        console.error('Failed to load cart from localStorage')
      }
    }
    setIsLoaded(true)
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('horse-stop-cart', JSON.stringify(cart))
    }
  }, [cart, isLoaded])

  const addToCart = useCallback((config: ConfiguratorState) => {
    setCart(prev => [...prev, { ...config }])
  }, [])

  const removeFromCart = useCallback((index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const getTotalPrice = useCallback(() => {
    return cart.reduce((sum, item) => sum + item.totalPrice, 0)
  }, [cart])

  return {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalPrice,
    isLoaded
  }
}
