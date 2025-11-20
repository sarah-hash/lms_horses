import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function getProducts() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch (error) {
            console.error('[v0] Error setting cookies:', error)
          }
        },
      },
    }
  )

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id')

  if (error) {
    console.error('[v0] Error fetching products:', error)
    return []
  }

  return data || []
}

export async function getModelsByProductId(productId: number) {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch (error) {
            console.error('[v0] Error setting cookies:', error)
          }
        },
      },
    }
  )

  const { data, error } = await supabase
    .from('models')
    .select('*')
    .eq('product_id', productId)
    .order('id')

  if (error) {
    console.error('[v0] Error fetching models:', error)
    return []
  }

  return data || []
}

export async function getDimensionsByModelId(modelId: number) {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch (error) {
            console.error('[v0] Error setting cookies:', error)
          }
        },
      },
    }
  )

  const { data, error } = await supabase
    .from('dimensions')
    .select('*')
    .eq('model_id', modelId)
    .order('id')

  if (error) {
    console.error('[v0] Error fetching dimensions:', error)
    return []
  }

  return data || []
}
