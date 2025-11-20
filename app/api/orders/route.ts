import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseServer } from '@/lib/supabase-server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      productId, 
      productName,
      dimensionsId, 
      dimensionsName,
      materialId,
      materialName,
      accessories,
      totalPrice,
      customerEmail,
      customerName,
      customerPhone
    } = body

    // Validate required fields
    if (!productId || !totalPrice || !customerEmail || !customerName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await getSupabaseServer()

    const { data, error } = await supabase
      .from('orders')
      .insert({
        product_id: productId,
        product_name: productName,
        dimensions_id: dimensionsId,
        dimensions_name: dimensionsName,
        material_id: materialId,
        material_name: materialName,
        accessories: accessories || [],
        total_price: totalPrice,
        customer_email: customerEmail,
        customer_name: customerName,
        customer_phone: customerPhone,
        status: 'pending'
      })
      .select()
      .single()

    if (error) {
      console.error('[Order API] Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to save order to database' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      orderId: data.id,
      message: 'Order received successfully',
      email: customerEmail,
      totalPrice
    }, { status: 201 })
  } catch (error) {
    console.error('[Order API] Error:', error)
    return NextResponse.json(
      { error: 'Failed to process order' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    const supabase = await getSupabaseServer()

    let query = supabase.from('orders').select('*')

    if (email) {
      query = query.eq('customer_email', email)
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch orders' },
        { status: 500 }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('[Orders GET] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
