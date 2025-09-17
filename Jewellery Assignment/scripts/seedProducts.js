const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: "Elegant Silver Solitaire Ring",
    description: "Beautiful silver ring with brilliant cut stone, perfect for special occasions",
    category: "rings",
    subcategory: "engagement",
    price: 1500,
    originalPrice: 2000,
    images: [
      {
        url: "images for rings/rings (1).jpg",
        alt: "Elegant Silver Solitaire Ring",
        isPrimary: true
      }
    ],
    specifications: {
      material: "Sterling Silver",
      weight: "3.2g",
      dimensions: "Size 6-10 available",
      care: "Handle with care, avoid contact with chemicals"
    },
    inventory: {
      stock: 15,
      sku: "SSR001",
      isInStock: true
    },
    tags: ["silver", "solitaire", "engagement", "elegant"],
    isFeatured: true,
    ratings: {
      average: 4.8,
      count: 12
    }
  },
  {
    name: "Classic Wedding Band",
    description: "Timeless silver wedding band with elegant finish, symbol of eternal love",
    category: "rings",
    subcategory: "wedding",
    price: 1800,
    originalPrice: 2200,
    images: [
      {
        url: "images for rings/rings (2).jpg",
        alt: "Classic Wedding Band",
        isPrimary: true
      }
    ],
    specifications: {
      material: "Sterling Silver",
      weight: "4.1g",
      dimensions: "Size 6-12 available",
      care: "Handle with care, avoid contact with chemicals"
    },
    inventory: {
      stock: 20,
      sku: "CWB002",
      isInStock: true
    },
    tags: ["silver", "wedding", "classic", "band"],
    isFeatured: true,
    ratings: {
      average: 4.9,
      count: 8
    }
  },
  {
    name: "Modern Fashion Ring",
    description: "Contemporary silver ring with unique design, perfect for everyday wear",
    category: "rings",
    subcategory: "fashion",
    price: 1200,
    originalPrice: 1500,
    images: [
      {
        url: "images for rings/rings (3).jpg",
        alt: "Modern Fashion Ring",
        isPrimary: true
      }
    ],
    specifications: {
      material: "Sterling Silver",
      weight: "2.8g",
      dimensions: "Size 6-10 available",
      care: "Handle with care, avoid contact with chemicals"
    },
    inventory: {
      stock: 25,
      sku: "MFR003",
      isInStock: true
    },
    tags: ["silver", "fashion", "modern", "contemporary"],
    isFeatured: false,
    ratings: {
      average: 4.6,
      count: 15
    }
  },
  {
    name: "Vintage Style Ring",
    description: "Antique-inspired silver ring with intricate details, perfect for vintage lovers",
    category: "rings",
    subcategory: "vintage",
    price: 1950,
    originalPrice: 2400,
    images: [
      {
        url: "images for rings/rings (4).jpg",
        alt: "Vintage Style Ring",
        isPrimary: true
      }
    ],
    specifications: {
      material: "Sterling Silver",
      weight: "5.2g",
      dimensions: "Size 6-11 available",
      care: "Handle with care, avoid contact with chemicals"
    },
    inventory: {
      stock: 12,
      sku: "VSR004",
      isInStock: true
    },
    tags: ["silver", "vintage", "antique", "intricate"],
    isFeatured: true,
    ratings: {
      average: 4.7,
      count: 6
    }
  },
  {
    name: "Antique Style Ring",
    description: "Vintage-inspired silver ring with intricate filigree work, a true masterpiece",
    category: "rings",
    subcategory: "vintage",
    price: 1650,
    originalPrice: 2000,
    images: [
      {
        url: "images for rings/rings (5).jpg",
        alt: "Antique Style Ring",
        isPrimary: true
      }
    ],
    specifications: {
      material: "Sterling Silver",
      weight: "4.5g",
      dimensions: "Size 6-10 available",
      care: "Handle with care, avoid contact with chemicals"
    },
    inventory: {
      stock: 18,
      sku: "ASR005",
      isInStock: true
    },
    tags: ["silver", "antique", "filigree", "masterpiece"],
    isFeatured: false,
    ratings: {
      average: 4.5,
      count: 9
    }
  },
  {
    name: "Minimalist Band",
    description: "Clean, simple silver design for everyday elegance, perfect for minimalists",
    category: "rings",
    subcategory: "fashion",
    price: 1100,
    originalPrice: 1300,
    images: [
      {
        url: "images for rings/rings (6).jpg",
        alt: "Minimalist Band",
        isPrimary: true
      }
    ],
    specifications: {
      material: "Sterling Silver",
      weight: "2.1g",
      dimensions: "Size 6-12 available",
      care: "Handle with care, avoid contact with chemicals"
    },
    inventory: {
      stock: 30,
      sku: "MB006",
      isInStock: true
    },
    tags: ["silver", "minimalist", "simple", "elegant"],
    isFeatured: false,
    ratings: {
      average: 4.4,
      count: 22
    }
  }
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${products.length} products`);

    // Display inserted products
    products.forEach(product => {
      console.log(`- ${product.name} (₹${product.price})`);
    });

    console.log('Database seeded successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();


