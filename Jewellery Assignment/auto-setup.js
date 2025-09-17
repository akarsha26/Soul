const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting SoulSpark MongoDB Complete Setup...\n');

// Step 1: Install dependencies
console.log('📦 Step 1: Installing dependencies...');
try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
} catch (error) {
    console.log('⚠️  npm install failed, trying with --force...');
    try {
        execSync('npm install --force', { stdio: 'inherit' });
        console.log('✅ Dependencies installed with --force!\n');
    } catch (error2) {
        console.log('❌ Failed to install dependencies. Please run manually: npm install\n');
    }
}

// Step 2: Create .env file
console.log('🔧 Step 2: Creating .env file...');
const envContent = `MONGODB_URI=mongodb+srv://akarsha21bce7139_db_user:1W5EUkFjaJxJYSnJ@cluster0.wkrkrea.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=soulspark_jewellery_super_secure_jwt_secret_key_2024
PORT=3000
NODE_ENV=development
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret`;

try {
    fs.writeFileSync('.env', envContent);
    console.log('✅ .env file created successfully!\n');
} catch (error) {
    console.log('❌ Failed to create .env file. Please create it manually.\n');
}

// Step 3: Test MongoDB connection
console.log('🔌 Step 3: Testing MongoDB connection...');
try {
    execSync('npm run test:connection', { stdio: 'inherit' });
    console.log('✅ MongoDB connection test successful!\n');
} catch (error) {
    console.log('❌ MongoDB connection test failed. Please check your internet connection.\n');
}

// Step 4: Seed database
console.log('🌱 Step 4: Seeding database with sample products...');
try {
    execSync('npm run seed', { stdio: 'inherit' });
    console.log('✅ Database seeded successfully!\n');
} catch (error) {
    console.log('❌ Database seeding failed. Please check your MongoDB connection.\n');
}

// Step 5: Start server
console.log('🚀 Step 5: Starting MongoDB server...');
console.log('========================================');
console.log('   Setup Complete! Starting Server...');
console.log('========================================');
console.log('');
console.log('Your MongoDB backend is now running!');
console.log('Open your browser and go to: http://localhost:3000/api/health');
console.log('');
console.log('Press Ctrl+C to stop the server');
console.log('');

try {
    execSync('npm run start:mongodb', { stdio: 'inherit' });
} catch (error) {
    console.log('❌ Failed to start server. Please run manually: npm run start:mongodb');
}


