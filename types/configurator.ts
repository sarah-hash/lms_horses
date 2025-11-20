// Types partagés pour le configurateur - prêts pour intégration BD

export type ProductType = 'shelter' | 'stable' | 'arena' | 'fence' | 'gate' | 'storage'

export interface Product {
  id: string
  name: string
  type: ProductType
  description: string
  basePrice: number
  image: string
  dimensions: Dimension[]
  materials: Material[]
  accessories: Accessory[]
}

export interface Dimension {
  id: string
  label: string
  width: number
  length: number
  height: number
  priceMultiplier: number
}

export interface Material {
  id: string
  label: string
  color: string
  priceMultiplier: number
}

export interface Accessory {
  id: string
  label: string
  price: number
  category: 'safety' | 'comfort' | 'lighting' | 'ventilation'
}

export interface Configuration {
  id?: string
  productId: string
  dimensionId: string
  materialId: string
  accessoryIds: string[]
  quantity: number
  totalPrice: number
  createdAt?: Date
}

export interface Order {
  id?: string
  email: string
  phone: string
  company: string
  configurations: Configuration[]
  totalAmount: number
  status: 'pending' | 'confirmed' | 'processing' | 'completed'
  createdAt?: Date
}
