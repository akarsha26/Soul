const mongoose = require('mongoose');

const wishlistItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'UserNew',
    required: true,
    unique: true
  },
  items: [wishlistItemSchema],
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
wishlistSchema.index({ user: 1 });
wishlistSchema.index({ sessionId: 1 });

// Virtual for total items count
wishlistSchema.virtual('totalItems').get(function() {
  return this.items.length;
});

// Method to add item to wishlist
wishlistSchema.methods.addItem = function(productId) {
  const existingItem = this.items.find(item => item.product.toString() === productId.toString());
  
  if (!existingItem) {
    this.items.push({
      product: productId
    });
    this.lastUpdated = new Date();
    return this.save();
  }
  
  return Promise.resolve(this);
};

// Method to remove item from wishlist
wishlistSchema.methods.removeItem = function(productId) {
  this.items = this.items.filter(item => item.product.toString() !== productId.toString());
  this.lastUpdated = new Date();
  return this.save();
};

// Method to clear wishlist
wishlistSchema.methods.clearWishlist = function() {
  this.items = [];
  this.lastUpdated = new Date();
  return this.save();
};

// Method to check if item is in wishlist
wishlistSchema.methods.hasItem = function(productId) {
  return this.items.some(item => item.product.toString() === productId.toString());
};

// Static method to find or create wishlist for user
wishlistSchema.statics.findOrCreateWishlist = async function(userId, sessionId = null) {
  let wishlist = await this.findOne({ user: userId });
  
  if (!wishlist) {
    wishlist = new this({
      user: userId,
      sessionId: sessionId,
      items: []
    });
    await wishlist.save();
  }
  
  return wishlist;
};

module.exports = mongoose.model('Wishlist', wishlistSchema);

