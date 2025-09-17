const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up SoulSpark MongoDB Backend...\n');

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  const envContent = `# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/soulspark?retryWrites=true&w=majority

# JWT Secret Key (Change this to a secure random string)
JWT_SECRET=your_super_secure_jwt_secret_key_here_change_this_in_production

# Server Configuration
PORT=3000
NODE_ENV=development

# Email Configuration (for contact form)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Razorpay Configuration (for payments)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env file');
  console.log('⚠️  Please update the .env file with your actual credentials\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Create directories if they don't exist
const directories = ['models', 'routes', 'config', 'middleware', 'scripts'];
directories.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created ${dir} directory`);
  } else {
    console.log(`✅ ${dir} directory already exists`);
  }
});

console.log('\n📋 Setup Instructions:');
console.log('1. Set up MongoDB Atlas account at https://www.mongodb.com/atlas');
console.log('2. Create a new cluster (free M0 tier)');
console.log('3. Create a database user with read/write permissions');
console.log('4. Add your IP address to network access (0.0.0.0/0 for development)');
console.log('5. Get your connection string and update MONGODB_URI in .env file');
console.log('6. Update JWT_SECRET with a secure random string');
console.log('7. Update email credentials if you want contact form functionality');
console.log('8. Update Razorpay credentials if you want payment functionality');

console.log('\n🔧 Installation Commands:');
console.log('npm install');
console.log('npm run seed  # Seed database with sample products');
console.log('npm run start:mongodb  # Start MongoDB server');

console.log('\n📚 API Endpoints:');
console.log('Authentication:');
console.log('  POST /api/auth/register');
console.log('  POST /api/auth/login');
console.log('  GET  /api/auth/profile');
console.log('  PUT  /api/auth/profile');
console.log('');
console.log('Products:');
console.log('  GET  /api/products');
console.log('  GET  /api/products/:id');
console.log('  GET  /api/products/category/:category');
console.log('');
console.log('Cart:');
console.log('  GET    /api/cart');
console.log('  POST   /api/cart/add');
console.log('  PUT    /api/cart/update');
console.log('  DELETE /api/cart/remove');
console.log('  DELETE /api/cart/clear');

console.log('\n🎉 Setup complete! Follow the instructions above to get started.');


