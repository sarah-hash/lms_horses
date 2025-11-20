export interface Order {
  id: string
  product_id: string
  product_name: string
  dimensions_id: string
  dimensions_name: string
  material_id: string
  material_name: string
  accessories: string[] // JSON array of accessory IDs
  total_price: number
  customer_email: string
  customer_name: string
  customer_phone: string
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered'
  created_at: string
  updated_at: string
}

export interface Configuration {
  id: string
  product_id: string
  dimensions_id: string
  material_id: string
  accessories: string[]
  total_price: number
  created_at: string
}
