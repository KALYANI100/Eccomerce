const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/ecommerce', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const products = [
  {
    name: 'Laptop',
    description: 'High-performance laptop',
    price: 999,
    category: 'Electronics',
    image: 'https://via.placeholder.com/150',
    stock: 10,
  },
  {
    name: 'Phone',
    description: 'Smartphone',
    price: 599,
    category: 'Electronics',
    image: 'https://via.placeholder.com/150',
    stock: 20,
  },
  {
    name: 'Book',
    description: 'Programming book',
    price: 29,
    category: 'Books',
    image: 'https://via.placeholder.com/150',
    stock: 50,
  },
];

const seedDB = async () => {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Database seeded');
  mongoose.connection.close();
};

seedDB();