const express = require('express');
const cors = require('cors');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const wishlistRoutes = require('./routes/wishlist');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);

// Email configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password'
    }
});

// Contact form submission (keeping existing functionality)
app.post('/api/contact', (req, res) => {
    const { fullName, email, phone, date, time, message } = req.body;
    
    console.log('📧 New contact submission:', { fullName, email, phone, date, time, message });
    
    // Validate required fields
    if (!fullName || !email || !date || !time) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }
    
    // For now, we'll just send email notification
    // Later we can create a Contact model for MongoDB
    sendAppointmentEmail(fullName, email, phone, date, time, message)
        .then(() => {
            console.log('✅ Email notification sent');
            res.json({ 
                success: true, 
                message: 'Appointment booked successfully! We will contact you soon.'
            });
        })
        .catch((emailErr) => {
            console.error('Email error:', emailErr);
            res.status(500).json({ 
                success: false, 
                message: 'Failed to send appointment request. Please try again.' 
            });
        });
});

// Send email notification
async function sendAppointmentEmail(fullName, email, phone, date, time, message) {
    const mailOptions = {
        from: process.env.EMAIL_USER || 'your-email@gmail.com',
        to: process.env.ADMIN_EMAIL || 'info@soulspark.com',
        subject: `New Video Call Appointment - ${fullName}`,
        html: `
            <h2>New Video Call Appointment Request</h2>
            <p><strong>Customer Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Appointment Date:</strong> ${date}</p>
            <p><strong>Appointment Time:</strong> ${time}</p>
            <p><strong>Message:</strong> ${message || 'No special requests'}</p>
            <hr>
            <p>Please contact the customer to confirm the appointment and send the meeting link.</p>
            <p>Best regards,<br>SoulSpark Website</p>
        `
    };
    
    return transporter.sendMail(mailOptions);
}

// Serve the main HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/signin', (req, res) => {
    res.sendFile(path.join(__dirname, 'signin.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'profile.html'));
});

app.get('/cart', (req, res) => {
    res.sendFile(path.join(__dirname, 'cart.html'));
});

app.get('/wishlist', (req, res) => {
    res.sendFile(path.join(__dirname, 'wishlist.html'));
});

app.get('/rings', (req, res) => {
    res.sendFile(path.join(__dirname, 'rings.html'));
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        success: true, 
        message: 'SoulSpark API is running',
        timestamp: new Date().toISOString(),
        database: 'MongoDB'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 SoulSpark MongoDB Backend Server running on http://localhost:${PORT}`);
    console.log(`📧 Email notifications: ${process.env.EMAIL_USER ? 'Configured' : 'Not configured'}`);
    console.log(`💾 Database: MongoDB`);
    console.log(`🔐 JWT Secret: ${process.env.JWT_SECRET ? 'Configured' : 'Not configured'}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    process.exit(0);
});
