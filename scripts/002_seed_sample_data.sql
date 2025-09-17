-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Electronic devices and gadgets'),
('Clothing', 'Fashion and apparel'),
('Books', 'Books and literature'),
('Home & Garden', 'Home improvement and gardening supplies')
ON CONFLICT (name) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, description, price, image_url, category, stock_quantity) VALUES
('Smartphone Pro', 'Latest smartphone with advanced features', 899.99, '/placeholder.svg?height=400&width=400', 'Electronics', 50),
('Wireless Headphones', 'Premium noise-cancelling headphones', 299.99, '/placeholder.svg?height=400&width=400', 'Electronics', 30),
('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt', 29.99, '/placeholder.svg?height=400&width=400', 'Clothing', 100),
('Denim Jeans', 'Classic blue denim jeans', 79.99, '/placeholder.svg?height=400&width=400', 'Clothing', 75),
('Programming Book', 'Learn modern web development', 49.99, '/placeholder.svg?height=400&width=400', 'Books', 25),
('Garden Tools Set', 'Complete set of gardening tools', 149.99, '/placeholder.svg?height=400&width=400', 'Home & Garden', 20);
