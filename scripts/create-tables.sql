-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id VARCHAR(255) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  dimensions_id VARCHAR(255) NOT NULL,
  dimensions_name VARCHAR(255) NOT NULL,
  material_id VARCHAR(255) NOT NULL,
  material_name VARCHAR(255) NOT NULL,
  accessories JSONB DEFAULT '[]',
  total_price DECIMAL(10, 2) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create configurations table (for saved configurations)
CREATE TABLE IF NOT EXISTS configurations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id VARCHAR(255) NOT NULL,
  dimensions_id VARCHAR(255) NOT NULL,
  material_id VARCHAR(255) NOT NULL,
  accessories JSONB DEFAULT '[]',
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE configurations ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read/write for now
-- (You can restrict this later)
CREATE POLICY "Allow all operations on orders" ON orders
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all operations on configurations" ON configurations
  USING (true)
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_email ON orders(customer_email);
