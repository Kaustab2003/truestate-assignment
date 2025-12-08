-- Retail Sales Database Schema
-- PostgreSQL 12+

-- Drop table if exists (for clean recreation)
DROP TABLE IF EXISTS sales CASCADE;

-- Create sales table
CREATE TABLE sales (
  id SERIAL PRIMARY KEY,
  
  -- Transaction Info
  transaction_id VARCHAR(50),
  date DATE NOT NULL,
  
  -- Customer Info
  customer_id VARCHAR(50) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  gender VARCHAR(20),
  age INTEGER,
  region VARCHAR(50),
  customer_type VARCHAR(50),
  
  -- Product Info
  product_id VARCHAR(50) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  brand VARCHAR(100),
  product_category VARCHAR(100),
  tags TEXT[], -- PostgreSQL array type for tags
  
  -- Transaction Details
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  discount_percent DECIMAL(5, 2) DEFAULT 0,
  total_amount DECIMAL(12, 2) NOT NULL,
  final_amount DECIMAL(12, 2) NOT NULL,
  
  -- Payment & Delivery
  payment_method VARCHAR(50),
  order_status VARCHAR(50),
  delivery_type VARCHAR(50),
  
  -- Store Info
  store_id VARCHAR(50),
  store_location VARCHAR(255),
  salesperson_id VARCHAR(50),
  employee_name VARCHAR(255),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX idx_sales_customer_name ON sales(customer_name);
CREATE INDEX idx_sales_product_name ON sales(product_name);
CREATE INDEX idx_sales_product_category ON sales(product_category);
CREATE INDEX idx_sales_brand ON sales(brand);
CREATE INDEX idx_sales_date ON sales(date);
CREATE INDEX idx_sales_region ON sales(region);
CREATE INDEX idx_sales_gender ON sales(gender);
CREATE INDEX idx_sales_payment_method ON sales(payment_method);
CREATE INDEX idx_sales_order_status ON sales(order_status);
CREATE INDEX idx_sales_customer_id ON sales(customer_id);
CREATE INDEX idx_sales_phone_number ON sales(phone_number);
CREATE INDEX idx_sales_tags ON sales USING GIN(tags); -- GIN index for array search

-- Create composite indexes for common queries
CREATE INDEX idx_sales_date_region ON sales(date, region);
CREATE INDEX idx_sales_category_brand ON sales(product_category, brand);

-- Add comments for documentation
COMMENT ON TABLE sales IS 'Retail sales transactions';
COMMENT ON COLUMN sales.tags IS 'Product tags stored as PostgreSQL array';
COMMENT ON COLUMN sales.final_amount IS 'Amount after discount applied';

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-update updated_at
CREATE TRIGGER update_sales_updated_at
BEFORE UPDATE ON sales
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
