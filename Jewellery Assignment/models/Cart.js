const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1'],
    max: [10, 'Maximum quantity per item is 10']
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'UserNew',
    required: true,
    unique: true
  },
  items: [cartItemSchema],
  sessionId: {
    type: String,
    sparse: true // For guest users
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for better performance
cartSchema.index({ user: 1 });
cartSchema.index({ sessionId: 1 });

// Virtual for total items count
cartSchema.virtual('totalItems').get(function() {
  return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Virtual for total amount
cartSchema.virtual('totalAmount').get(function() {
  return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
});

// Virtual for shipping amount
cartSchema.virtual('shippingAmount').get(function() {
  const total = this.totalAmount;
  return total > 2000 ? 0 : 100; // Free shipping above ₹2000
});

// Virtual for GST amount (18%)
cartSchema.virtual('gstAmount').get(function() {
  return Math.round(this.totalAmount * 0.18);
});

// Virtual for final amount
cartSchema.virtual('finalAmount').get(function() {
  return this.totalAmount + this.shippingAmount + this.gstAmount;
});

// Method to add item to cart
cartSchema.methods.addItem = function(productId, quantity = 1, price) {
  const existingItem = this.items.find(item => item.product.toString() === productId.toString());
  
  if (existingItem) {
    existingItem.quantity += quantity;
    if (existingItem.quantity > 10) existingItem.quantity = 10;
  } else {
    this.items.push({
      product: productId,
      quantity: quantity,
      price: price
    });
  }
  
  this.lastUpdated = new Date();
  return this.save();
};

// Method to update item quantity
cartSchema.methods.updateItemQuantity = function(productId, quantity) {
  const item = this.items.find(item => item.product.toString() === productId.toString());
  
  if (item) {
    if (quantity <= 0) {
      this.items = this.items.filter(item => item.product.toString() !== productId.toString());
    } else {
      item.quantity = Math.min(quantity, 10);
    }
    this.lastUpdated = new Date();
    return this.save();
  }
  
  throw new Error('Item not found in cart');
};

// Method to remove item from cart
cartSchema.methods.removeItem = function(productId) {
  this.items = this.items.filter(item => item.product.toString() !== productId.toString());
  this.lastUpdated = new Date();
  return this.save();
};

// Method to clear cart
cartSchema.methods.clearCart = function() {
  this.items = [];
  this.lastUpdated = new Date();
  return this.save();
};

// Static method to find or create cart for user
cartSchema.statics.findOrCreateCart = async function(userId, sessionId = null) {
  let cart = await this.findOne({ user: userId });
  
  if (!cart) {
    cart = new this({
      user: userId,
      sessionId: sessionId,
      items: []
    });
    await cart.save();
  }
  
  return cart;
};

module.exports = mongoose.model('Cart', cartSchema);

