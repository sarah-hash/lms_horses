'use client'

import { useState } from 'react'
import { useCart } from '@/hooks/use-cart'

export default function CartSidebar() {
  const { cart, removeFromCart, getTotalPrice } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const totalPrice = getTotalPrice()

  return (
    <>
      {/* Cart Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 bg-blue-900 text-white p-4 rounded-full shadow-lg hover:bg-blue-800 transition z-40"
        title="View Cart"
      >
        <div className="flex items-center gap-2">
          <span>🛒</span>
          {cart.length > 0 && (
            <span className="bg-red-600 px-2 py-1 rounded-full text-xs font-bold">
              {cart.length}
            </span>
          )}
        </div>
      </button>

      {/* Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setIsOpen(false)} />
      )}
      
      <div
        className={`fixed right-0 top-0 w-96 h-full bg-white shadow-2xl z-50 transform transition-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-neutral-900">Your Cart</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-neutral-500 hover:text-neutral-900"
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center">
              <div>
                <p className="text-neutral-600 mb-2">Your cart is empty</p>
                <p className="text-sm text-neutral-500">
                  Configure your first product to get started
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 mb-6">
                {cart.map((item, index) => (
                  <div key={index} className="border border-neutral-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-neutral-900">{item.product?.name}</h3>
                        <p className="text-sm text-neutral-600">
                          {item.dimensions.length}m × {item.dimensions.width}m
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="text-right font-bold text-blue-900">
                      ${item.totalPrice.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-neutral-200 pt-4">
                <div className="flex justify-between mb-4">
                  <span className="font-bold text-neutral-900">Total:</span>
                  <span className="text-2xl font-bold text-blue-900">
                    ${totalPrice.toLocaleString()}
                  </span>
                </div>
                <button className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
