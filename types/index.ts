export interface Product {
  id: string
  name: string
  category: string
  basePrice: number
  image: string
  description: string
}

export interface ConfiguratorState {
  product: Product | null
  dimensions: {
    length: number | null
    width: number | null
    height: number | null
  }
  materials: {
    roofMaterial: string | null
    wallMaterial: string | null
    color: string | null
  }
  accessories: Array<{
    id: string
    name: string
    price: number
    description: string
  }>
  totalPrice: number
}
