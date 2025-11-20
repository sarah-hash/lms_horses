'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams, useSearchParams } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import StepIndicator from '@/components/crud/step-indicator'
import ProductStep from '@/components/crud/steps/product-step'
import ModelStep from '@/components/crud/steps/model-step'
import DimensionStep from '@/components/crud/steps/dimension-step'
import SummaryStep from '@/components/crud/steps/summary-step'
import { fetchProducts, fetchModelsByProductId, fetchDimensionsByModelId } from '@/lib/supabase-client-queries'

const STEPS = ['produit', 'modele', 'dimension', 'resume']

export default function CRUDStepPage() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const currentStep = params.step as string
  const stepIndex = STEPS.indexOf(currentStep)

  const productId = searchParams.get('productId')
  const modelId = searchParams.get('modelId')
  const dimensionId = searchParams.get('dimensionId')

  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [selectedModel, setSelectedModel] = useState<any>(null)
  const [selectedDimension, setSelectedDimension] = useState<any>(null)

  const [products, setProducts] = useState<any[]>([])
  const [models, setModels] = useState<any[]>([])
  const [dimensions, setDimensions] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  // Charger les produits et restaurer le produit depuis l'URL
  useEffect(() => {
    setLoading(true)
    fetchProducts().then(data => {
      setProducts(data)
      if (productId) {
        const product = data.find(p => p.id === parseInt(productId))
        if (product) {
          setSelectedProduct(product)
        }
      }
      setLoading(false)
    })
  }, [productId])

  // Charger les modèles quand un produit est sélectionné
  useEffect(() => {
    if (selectedProduct) {
      setLoading(true)
      fetchModelsByProductId(selectedProduct.id).then(data => {
        setModels(data)
        if (modelId) {
          const model = data.find(m => m.id === parseInt(modelId))
          if (model) {
            setSelectedModel(model)
          }
        } else {
          setSelectedModel(null)
        }
        setLoading(false)
      })
    } else {
      setModels([])
      setSelectedModel(null)
    }
  }, [selectedProduct, modelId])

  // Charger les dimensions quand un modèle est sélectionné
  useEffect(() => {
    if (selectedModel) {
      setLoading(true)
      fetchDimensionsByModelId(selectedModel.id).then(data => {
        setDimensions(data)
        if (dimensionId) {
          const dimension = data.find(d => d.id === parseInt(dimensionId))
          if (dimension) {
            setSelectedDimension(dimension)
          }
        } else {
          setSelectedDimension(null)
        }
        setLoading(false)
      })
    } else {
      setDimensions([])
      setSelectedDimension(null)
    }
  }, [selectedModel, dimensionId])

  const buildQueryString = (updates: Record<string, string | null | undefined>) => {
    const params = new URLSearchParams()
    
    const currentProductId = updates.productId !== undefined ? updates.productId : (selectedProduct?.id?.toString() || null)
    const currentModelId = updates.modelId !== undefined ? updates.modelId : (selectedModel?.id?.toString() || null)
    const currentDimensionId = updates.dimensionId !== undefined ? updates.dimensionId : (selectedDimension?.id?.toString() || null)
    
    if (currentProductId) params.set('productId', currentProductId)
    if (currentModelId) params.set('modelId', currentModelId)
    if (currentDimensionId) params.set('dimensionId', currentDimensionId)
    
    return params.toString()
  }

  const handleNextStep = () => {
    if (stepIndex < STEPS.length - 1) {
      const query = buildQueryString({})
      router.push(`/crud/${STEPS[stepIndex + 1]}?${query}`)
    }
  }

  const handlePreviousStep = () => {
    if (stepIndex > 0) {
      const query = buildQueryString({})
      router.push(`/crud/${STEPS[stepIndex - 1]}?${query}`)
    }
  }

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product)
    setSelectedModel(null)
    setSelectedDimension(null)
  }

  const handleModelSelect = (model: any) => {
    setSelectedModel(model)
    setSelectedDimension(null)
  }

  const handleDimensionSelect = (dimension: any) => {
    setSelectedDimension(dimension)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 'produit':
        return (
          <ProductStep
            products={products}
            selectedProduct={selectedProduct}
            onSelect={handleProductSelect}
            loading={loading}
          />
        )
      case 'modele':
        return (
          <ModelStep
            models={models}
            selectedModel={selectedModel}
            onSelect={handleModelSelect}
            selectedProduct={selectedProduct}
            loading={loading}
          />
        )
      case 'dimension':
        return (
          <DimensionStep
            dimensions={dimensions}
            selectedDimension={selectedDimension}
            onSelect={handleDimensionSelect}
            selectedModel={selectedModel}
            selectedProduct={selectedProduct}
            loading={loading}
          />
        )
      case 'resume':
        return (
          <SummaryStep
            selectedProduct={selectedProduct}
            selectedModel={selectedModel}
            selectedDimension={selectedDimension}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <StepIndicator currentStep={stepIndex} totalSteps={STEPS.length} />
          <div className="mt-8">
            {renderStep()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12 gap-4">
            <button
              onClick={handlePreviousStep}
              disabled={stepIndex === 0}
              className="px-6 py-3 rounded-lg bg-neutral-200 text-neutral-900 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-300 transition"
            >
              Précédent
            </button>
            <button
              onClick={handleNextStep}
              disabled={
                (stepIndex === 0 && !selectedProduct) ||
                (stepIndex === 1 && !selectedModel) ||
                (stepIndex === 2 && !selectedDimension) ||
                stepIndex === STEPS.length - 1
              }
              className="px-6 py-3 rounded-lg bg-blue-900 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-800 transition"
            >
              {stepIndex === STEPS.length - 1 ? 'Terminer' : 'Suivant'}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
