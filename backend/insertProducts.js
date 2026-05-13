const mongoose = require('mongoose');
const Product = require('./models/Product');

// Connect to MongoDB
mongoose.connect('mongodb+srv://kalyanigade354_db_user:tOXIrOW0o5GqsJgl@cluster0.z2riuje.mongodb.net/ecommerce?retryWrites=true&w=majority', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life',
    price: 149.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
    stock: 25,
  },
  {
    name: 'Smartphone Case',
    description: 'Protective case for smartphones with screen protector and card holder',
    price: 19.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300&h=200&fit=crop',
    stock: 100,
  },
  {
    name: 'Coffee Maker',
    description: 'Automatic drip coffee maker with programmable timer and thermal carafe',
    price: 79.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop',
    stock: 15,
  },
  {
    name: 'Running Shoes',
    description: 'Comfortable running shoes with advanced cushioning and breathable mesh',
    price: 129.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop',
    stock: 30,
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat for all types of yoga practice with carrying strap',
    price: 39.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop',
    stock: 50,
  },
  {
    name: 'Cookbook',
    description: 'Comprehensive cookbook with 500+ recipes from around the world',
    price: 24.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop',
    stock: 40,
  },
  {
    name: 'LED Desk Lamp',
    description: 'Adjustable LED desk lamp with USB charging port and multiple brightness levels',
    price: 49.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
    stock: 20,
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking and long battery life',
    price: 29.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=200&fit=crop',
    stock: 60,
  },
  {
    name: 'Water Bottle',
    description: 'Insulated stainless steel water bottle, keeps drinks cold for 24 hours',
    price: 34.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=200&fit=crop',
    stock: 35,
  },
  {
    name: 'Throw Pillow',
    description: 'Decorative throw pillow with removable cover and soft microfiber fill',
    price: 19.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
    stock: 45,
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with waterproof design and 360° sound',
    price: 89.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop',
    stock: 22,
  },
  {
    name: 'Cotton T-shirt',
    description: 'Soft cotton t-shirt in various colors and sizes, perfect for everyday wear',
    price: 14.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop',
    stock: 80,
  },
  {
    name: 'Board Game',
    description: 'Fun family board game for 2-6 players with engaging gameplay',
    price: 29.99,
    category: 'Toys & Games',
    image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd60?w=300&h=200&fit=crop',
    stock: 18,
  },
  {
    name: 'Plant Pot',
    description: 'Ceramic plant pot with drainage hole, perfect for indoor plants',
    price: 12.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=200&fit=crop',
    stock: 55,
  },
  {
    name: 'Notebook',
    description: 'Lined notebook with 200 pages and durable hardcover',
    price: 9.99,
    category: 'Office Supplies',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=200&fit=crop',
    stock: 70,
  },
  {
    name: 'Sunglasses',
    description: 'UV protection sunglasses with polarized lenses and lightweight frame',
    price: 39.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=200&fit=crop',
    stock: 28,
  },
  {
    name: 'Dumbbells Set',
    description: 'Adjustable dumbbells set for home workouts, 5-50 lbs per dumbbell',
    price: 199.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    stock: 12,
  },
  {
    name: 'Mystery Novel',
    description: 'Thrilling mystery novel by bestselling author with unexpected twists',
    price: 16.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    stock: 32,
  },
  {
    name: 'Wall Clock',
    description: 'Modern wall clock with silent movement and minimalist design',
    price: 24.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=300&h=200&fit=crop',
    stock: 16,
  },
  {
    name: 'Backpack',
    description: 'Durable backpack with multiple compartments and water-resistant material',
    price: 49.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop',
    stock: 25,
  },
];

const insertProducts = async () => {
  try {
    // Clear existing products before inserting new ones
    await Product.deleteMany({});

    await Product.insertMany(products);
    console.log('Previous products deleted and 20 new products with real images inserted successfully!');
  } catch (error) {
    console.error('Error inserting products:', error);
  } finally {
    mongoose.connection.close();
  }
};

insertProducts();