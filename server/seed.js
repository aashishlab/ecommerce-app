const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await Product.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@store.com',
    password: adminPassword,
    role: 'admin',
  });

  const user = await User.create({
    name: 'Regular User',
    email: 'user@store.com',
    password: userPassword,
    role: 'user',
  });

  const products = [
    {
      name: 'T-Shirt',
      description: 'Comfortable cotton t-shirt',
      price: 19.99,
      image: 'https://via.placeholder.com/200',
      countInStock: 20,
    },
    {
      name: 'Running Shoes',
      description: 'Breathable running shoes for daily workouts',
      price: 59.99,
      image: 'https://via.placeholder.com/200',
      countInStock: 12,
    },
    {
      name: 'Wireless Headphones',
      description: 'Bluetooth headphones with long battery life',
      price: 89.99,
      image: 'https://via.placeholder.com/200',
      countInStock: 8,
    },
  ];

  await Product.insertMany(products);
  console.log('Seed data created:', { admin: admin.email, user: user.email });
  process.exit();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
