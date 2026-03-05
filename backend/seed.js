require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  {
    name: "iPhone 15 Pro",
    description: "Latest Apple flagship smartphone with A17 Pro chip and titanium design",
    price: 999,
    category: "Electronics",
    brand: "Apple",
    stock: 50,
    rating: 4.8
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with S Pen and 200MP camera",
    price: 1199,
    category: "Electronics",
    brand: "Samsung",
    stock: 30,
    rating: 4.7
  },
  {
    name: "MacBook Pro 14",
    description: "Powerful laptop with M3 chip for professionals",
    price: 1999,
    category: "Electronics",
    brand: "Apple",
    stock: 20,
    rating: 4.9
  },
  {
    name: "Dell XPS 15",
    description: "High-performance Windows laptop with stunning display",
    price: 1599,
    category: "Electronics",
    brand: "Dell",
    stock: 25,
    rating: 4.6
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancelling wireless headphones",
    price: 399,
    category: "Electronics",
    brand: "Sony",
    stock: 100,
    rating: 4.8
  },
  {
    name: "AirPods Pro 2",
    description: "Premium wireless earbuds with active noise cancellation",
    price: 249,
    category: "Electronics",
    brand: "Apple",
    stock: 150,
    rating: 4.7
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable lifestyle sneakers with Max Air cushioning",
    price: 150,
    category: "Footwear",
    brand: "Nike",
    stock: 200,
    rating: 4.5
  },
  {
    name: "Adidas Ultraboost 22",
    description: "Premium running shoes with Boost technology",
    price: 180,
    category: "Footwear",
    brand: "Adidas",
    stock: 120,
    rating: 4.6
  },
  {
    name: "Levi's 501 Original Jeans",
    description: "Classic straight fit jeans",
    price: 89,
    category: "Clothing",
    brand: "Levi's",
    stock: 300,
    rating: 4.4
  },
  {
    name: "The North Face Jacket",
    description: "Waterproof outdoor jacket for all weather",
    price: 299,
    category: "Clothing",
    brand: "The North Face",
    stock: 80,
    rating: 4.7
  },
  {
    name: "Canon EOS R6",
    description: "Full-frame mirrorless camera for professionals",
    price: 2499,
    category: "Electronics",
    brand: "Canon",
    stock: 15,
    rating: 4.9
  },
  {
    name: "Sony PlayStation 5",
    description: "Next-gen gaming console with 4K gaming",
    price: 499,
    category: "Electronics",
    brand: "Sony",
    stock: 40,
    rating: 4.8
  },
  {
    name: "iPad Pro 12.9",
    description: "Powerful tablet with M2 chip and Liquid Retina display",
    price: 1099,
    category: "Electronics",
    brand: "Apple",
    stock: 60,
    rating: 4.8
  },
  {
    name: "Samsung Galaxy Tab S9",
    description: "Premium Android tablet with S Pen included",
    price: 799,
    category: "Electronics",
    brand: "Samsung",
    stock: 45,
    rating: 4.6
  },
  {
    name: "Kindle Paperwhite",
    description: "Waterproof e-reader with adjustable warm light",
    price: 139,
    category: "Electronics",
    brand: "Amazon",
    stock: 250,
    rating: 4.7
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced smartwatch with health tracking",
    price: 399,
    category: "Electronics",
    brand: "Apple",
    stock: 100,
    rating: 4.8
  },
  {
    name: "Fitbit Charge 6",
    description: "Fitness tracker with heart rate monitoring",
    price: 159,
    category: "Electronics",
    brand: "Fitbit",
    stock: 180,
    rating: 4.5
  },
  {
    name: "Bose SoundLink Revolve",
    description: "Portable Bluetooth speaker with 360° sound",
    price: 219,
    category: "Electronics",
    brand: "Bose",
    stock: 90,
    rating: 4.6
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Product.deleteMany({});
    console.log('Products cleared');

    await Product.insertMany(products);
    console.log('Sample products added');

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created');
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
