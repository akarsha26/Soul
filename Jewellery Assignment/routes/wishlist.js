const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const mongoose = require('mongoose');

const router = express.Router();

// Helper function to validate MongoDB ObjectId
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// @route   GET /api/wishlist
// @desc    Get user's wishlist
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    // Debug logging
    console.log('GET /api/wishlist - req.user:', req.user);
    console.log('GET /api/wishlist - req.body:', req.body);

    const wishlist = await Wishlist.findOne({ user: req.user._id })
      .populate({
        path: 'items.product',
        select: 'name price images category description'
      });

    if (!wishlist) {
      console.log('No wishlist found for user');
      return res.json({
        success: true,
        items: [],
        count: 0,
        message: 'Wishlist is empty'
      });
    }

    console.log('Wishlist found with items:', wishlist.items.length);
    console.log('Wishlist items:', wishlist.items.map(item => ({
      productId: item.product._id || item.product,
      productName: item.product.name || 'Unknown'
    })));

    res.json({
      success: true,
      items: wishlist.items,
      count: wishlist.items.length,
      message: `Found ${wishlist.items.length} items in wishlist`
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/wishlist/add
// @desc    Add item to wishlist
// @access  Private
router.post('/add', authenticateToken, async (req, res) => {
  try {
    // Debug logging
    console.log('POST /api/wishlist/add - req.user:', req.user);
    console.log('POST /api/wishlist/add - req.body:', req.body);

    const { productId } = req.body;

    // Validate productId
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }

    if (!isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    console.log('Product found:', product.name);

    // Find or create wishlist
    let wishlist = await Wishlist.findOne({ user: req.user._id });
    
    if (!wishlist) {
      console.log('Creating new wishlist for user:', req.user._id);
      wishlist = new Wishlist({
        user: req.user._id,
        items: []
      });
      await wishlist.save();
      console.log('New wishlist created:', wishlist._id);
    } else {
      console.log('Found existing wishlist:', wishlist._id);
    }

    // Check if item already exists
    const existingItem = wishlist.items.find(
      item => item.product.toString() === productId
    );

    if (existingItem) {
      console.log('Item already in wishlist');
      return res.status(200).json({
        success: true,
        message: 'Item already in wishlist',
        wishlist: wishlist
      });
    }

    // Add item to wishlist
    const newItem = {
      product: productId,
      addedAt: new Date()
    };
    
    wishlist.items.push(newItem);
    console.log('Adding item to wishlist:', newItem);
    
    await wishlist.save();
    console.log('Wishlist saved successfully:', wishlist);

    // Populate the wishlist for response
    const populatedWishlist = await Wishlist.findById(wishlist._id)
      .populate('items.product', 'name price images category description');

    res.json({
      success: true,
      message: 'Item added to wishlist',
      wishlist: populatedWishlist
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   DELETE /api/wishlist/remove
// @desc    Remove item from wishlist
// @access  Private
router.delete('/remove', authenticateToken, async (req, res) => {
  try {
    // Debug logging
    console.log('DELETE /api/wishlist/remove - req.user:', req.user);
    console.log('DELETE /api/wishlist/remove - req.body:', req.body);

    const { productId } = req.body;

    // Validate productId
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }

    if (!isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }

    // Find wishlist
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    
    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found'
      });
    }

    console.log('Found wishlist:', wishlist._id);

    // Check if item exists in wishlist
    const itemExists = wishlist.items.some(
      item => item.product.toString() === productId
    );

    if (!itemExists) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in wishlist'
      });
    }

    // Remove item from wishlist
    const initialLength = wishlist.items.length;
    wishlist.items = wishlist.items.filter(
      item => item.product.toString() !== productId
    );
    
    console.log(`Removing item. Before: ${initialLength}, After: ${wishlist.items.length}`);
    
    await wishlist.save();
    console.log('Wishlist updated successfully:', wishlist);

    // Populate the wishlist for response
    const populatedWishlist = await Wishlist.findById(wishlist._id)
      .populate('items.product', 'name price images category description');

    res.json({
      success: true,
      message: 'Item removed from wishlist',
      wishlist: populatedWishlist
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   DELETE /api/wishlist/clear
// @desc    Clear entire wishlist
// @access  Private
router.delete('/clear', authenticateToken, async (req, res) => {
  try {
    // Debug logging
    console.log('DELETE /api/wishlist/clear - req.user:', req.user);
    console.log('DELETE /api/wishlist/clear - req.body:', req.body);

    const result = await Wishlist.findOneAndDelete({ user: req.user._id });
    
    if (result) {
      console.log('Wishlist cleared successfully:', result._id);
    } else {
      console.log('No wishlist found to clear');
    }

    res.json({
      success: true,
      message: 'Wishlist cleared'
    });
  } catch (error) {
    console.error('Clear wishlist error:', error);
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;