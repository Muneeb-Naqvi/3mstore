const mongoose = require('mongoose');
const dummyProducts = require('../utils/dummyProducts').dummyProducts;

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI environment variable');
  process.exit(1);
}

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Import Product model
    const productSchema = new mongoose.Schema({
      name: String,
      description: String,
      price: Number,
      category: String,
      images: [String],
      stock: Number,
      rating: Number,
      reviews: Number,
      specifications: Map,
      sku: String,
      isActive: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now },
    });

    const Product = mongoose.model('Product', productSchema);

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert dummy products
    const productsWithSKU = dummyProducts.map((product, index) => ({
      ...product,
      sku: `SKU-${String(index + 1).padStart(5, '0')}`,
      isActive: true,
    }));

    const result = await Product.insertMany(productsWithSKU);
    console.log(`Successfully seeded ${result.length} products`);

    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
