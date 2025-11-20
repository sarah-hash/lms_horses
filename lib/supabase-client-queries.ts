import { createBrowserClient } from '@supabase/ssr'

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function fetchProducts(configId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('configuration_id', configId)

  if (error) {
    console.error('Error fetching products:', error)
    return []
  }

  return data ?? []
}

export async function fetchModelsByProductId(productId: string) {
  const { data, error } = await supabase
    .from('models')
    .select('*')
    .eq('product_id', productId)
    .order('id')

  if (error) {
    console.error('Error fetching models:', error)
    return []
  }

  return data ?? []
}

export async function fetchDimensionsByModelId(modelId: number) {
  const { data, error } = await supabase
    .from('dimensions')
    .select('*')
    .eq('model_id', modelId)
    .order('id')

  if (error) {
    console.error('Error fetching dimensions:', error)
    return []
  }

  return data ?? []
}

export async function fetchConfigurations() {
  const { data, error } = await supabase
    .from('configuration')
    .select('*')
    .order('id')

  if (error) {
    console.error('Error fetching configurations:', error)
    return []
  }

  return data ?? []
}

export async function fetchProductsByConfigurationId(configurationId: number) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('configuration_id', configurationId)
    .order('id')

  if (error) {
    console.error('Error fetching products:', error)
    return []
  }

  return data ?? []
}
