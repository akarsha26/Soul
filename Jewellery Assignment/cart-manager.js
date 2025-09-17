// Cart Manager - MongoDB Integration
class CartManager {
    constructor() {
        this.cart = [];
        this.isInitialized = false;
        this.init();
    }

    async init() {
        try {
            // Wait for auth manager to be ready
            if (window.authManager && window.authManager.isAuthenticated()) {
                await this.loadCartFromAPI();
            } else {
                // Load from localStorage as fallback
                this.loadCartFromLocalStorage();
            }
            this.isInitialized = true;
            this.updateCartDisplay();
        } catch (error) {
            console.error('Cart initialization failed:', error);
            this.loadCartFromLocalStorage();
            this.isInitialized = true;
            this.updateCartDisplay();
        }
    }

    // Load cart from MongoDB API
    async loadCartFromAPI() {
        try {
            if (!window.authManager || !window.authManager.isAuthenticated()) {
                return;
            }

            const token = window.authManager.getToken();
            const response = await fetch('http://localhost:3000/api/cart', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const data = await response.json();
                if (data.success && data.data && data.data.cart) {
                    this.cart = data.data.cart.items || [];
                    console.log('Cart loaded from MongoDB:', this.cart);
                }
            }
        } catch (error) {
            console.error('Failed to load cart from API:', error);
            this.loadCartFromLocalStorage();
        }
    }

    // Load cart from localStorage (fallback)
    loadCartFromLocalStorage() {
        try {
            const userId = window.authManager && window.authManager.isAuthenticated() 
                ? window.authManager.getCurrentUser()?.id 
                : 'guest';
            
            const cartKey = userId === 'guest' ? 'soulspark_cart_guest' : `soulspark_cart_${userId}`;
            const savedCart = localStorage.getItem(cartKey);
            
            if (savedCart) {
                this.cart = JSON.parse(savedCart);
                console.log('Cart loaded from localStorage:', this.cart);
            }
        } catch (error) {
            console.error('Failed to load cart from localStorage:', error);
            this.cart = [];
        }
    }

    // Save cart to localStorage (fallback)
    saveCartToLocalStorage() {
        try {
            const userId = window.authManager && window.authManager.isAuthenticated() 
                ? window.authManager.getCurrentUser()?.id 
                : 'guest';
            
            const cartKey = userId === 'guest' ? 'soulspark_cart_guest' : `soulspark_cart_${userId}`;
            localStorage.setItem(cartKey, JSON.stringify(this.cart));
        } catch (error) {
            console.error('Failed to save cart to localStorage:', error);
        }
    }

    // Add item to cart
    async addToCart(productId, productName, productImage, productPrice, quantity = 1) {
        try {
            console.log('Adding to cart:', { productId, productName, productPrice, quantity });

            if (window.authManager && window.authManager.isAuthenticated()) {
                // Use MongoDB API
                const token = window.authManager.getToken();
                const response = await fetch('http://localhost:3000/api/cart/add', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ productId, quantity })
                });

                const data = await response.json();
                if (data.success) {
                    this.cart = data.data.cart.items || [];
                    console.log('Item added to MongoDB cart:', data);
                    this.updateCartDisplay();
                    return { success: true, message: 'Item added to cart' };
                } else {
                    throw new Error(data.message || 'Failed to add to cart');
                }
            } else {
                // Use localStorage fallback
                return this.addToCartLocalStorage(productId, productName, productImage, productPrice, quantity);
            }
        } catch (error) {
            console.error('Failed to add to cart via API:', error);
            // Fallback to localStorage
            return this.addToCartLocalStorage(productId, productName, productImage, productPrice, quantity);
        }
    }

    // Add to cart using localStorage (fallback)
    addToCartLocalStorage(productId, productName, productImage, productPrice, quantity = 1) {
        try {
            const existingItem = this.cart.find(item => item.product === productId);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                this.cart.push({
                    product: productId,
                    productName,
                    productImage,
                    productPrice,
                    quantity
                });
            }
            
            this.saveCartToLocalStorage();
            this.updateCartDisplay();
            return { success: true, message: 'Item added to cart (local storage)' };
        } catch (error) {
            console.error('Failed to add to cart (localStorage):', error);
            return { success: false, message: 'Failed to add to cart' };
        }
    }

    // Remove item from cart
    async removeFromCart(productId) {
        try {
            if (window.authManager && window.authManager.isAuthenticated()) {
                // Use MongoDB API
                const token = window.authManager.getToken();
                const response = await fetch('http://localhost:3000/api/cart/remove', {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ productId })
                });

                const data = await response.json();
                if (data.success) {
                    this.cart = data.data.cart.items || [];
                    console.log('Item removed from MongoDB cart:', data);
                    this.updateCartDisplay();
                    return { success: true, message: 'Item removed from cart' };
                } else {
                    throw new Error(data.message || 'Failed to remove from cart');
                }
            } else {
                // Use localStorage fallback
                return this.removeFromCartLocalStorage(productId);
            }
        } catch (error) {
            console.error('Failed to remove from cart via API:', error);
            // Fallback to localStorage
            return this.removeFromCartLocalStorage(productId);
        }
    }

    // Remove from cart using localStorage (fallback)
    removeFromCartLocalStorage(productId) {
        try {
            this.cart = this.cart.filter(item => item.product !== productId);
            this.saveCartToLocalStorage();
            this.updateCartDisplay();
            return { success: true, message: 'Item removed from cart (local storage)' };
        } catch (error) {
            console.error('Failed to remove from cart (localStorage):', error);
            return { success: false, message: 'Failed to remove from cart' };
        }
    }

    // Update item quantity
    async updateQuantity(productId, quantity) {
        try {
            if (window.authManager && window.authManager.isAuthenticated()) {
                // Use MongoDB API
                const token = window.authManager.getToken();
                const response = await fetch('http://localhost:3000/api/cart/update', {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ productId, quantity })
                });

                const data = await response.json();
                if (data.success) {
                    this.cart = data.data.cart.items || [];
                    console.log('Cart updated in MongoDB:', data);
                    this.updateCartDisplay();
                    return { success: true, message: 'Cart updated' };
                } else {
                    throw new Error(data.message || 'Failed to update cart');
                }
            } else {
                // Use localStorage fallback
                return this.updateQuantityLocalStorage(productId, quantity);
            }
        } catch (error) {
            console.error('Failed to update cart via API:', error);
            // Fallback to localStorage
            return this.updateQuantityLocalStorage(productId, quantity);
        }
    }

    // Update quantity using localStorage (fallback)
    updateQuantityLocalStorage(productId, quantity) {
        try {
            const item = this.cart.find(item => item.product === productId);
            if (item) {
                if (quantity <= 0) {
                    this.cart = this.cart.filter(item => item.product !== productId);
                } else {
                    item.quantity = quantity;
                }
                this.saveCartToLocalStorage();
                this.updateCartDisplay();
                return { success: true, message: 'Cart updated (local storage)' };
            }
            return { success: false, message: 'Item not found in cart' };
        } catch (error) {
            console.error('Failed to update cart (localStorage):', error);
            return { success: false, message: 'Failed to update cart' };
        }
    }

    // Clear cart
    async clearCart() {
        try {
            if (window.authManager && window.authManager.isAuthenticated()) {
                // Use MongoDB API
                const token = window.authManager.getToken();
                const response = await fetch('http://localhost:3000/api/cart/clear', {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                const data = await response.json();
                if (data.success) {
                    this.cart = [];
                    console.log('Cart cleared in MongoDB:', data);
                    this.updateCartDisplay();
                    return { success: true, message: 'Cart cleared' };
                } else {
                    throw new Error(data.message || 'Failed to clear cart');
                }
            } else {
                // Use localStorage fallback
                return this.clearCartLocalStorage();
            }
        } catch (error) {
            console.error('Failed to clear cart via API:', error);
            // Fallback to localStorage
            return this.clearCartLocalStorage();
        }
    }

    // Clear cart using localStorage (fallback)
    clearCartLocalStorage() {
        try {
            this.cart = [];
            this.saveCartToLocalStorage();
            this.updateCartDisplay();
            return { success: true, message: 'Cart cleared (local storage)' };
        } catch (error) {
            console.error('Failed to clear cart (localStorage):', error);
            return { success: false, message: 'Failed to clear cart' };
        }
    }

    // Get cart count
    getCartCount() {
        return this.cart.reduce((total, item) => total + (item.quantity || 1), 0);
    }

    // Get cart total
    getCartTotal() {
        return this.cart.reduce((total, item) => {
            const price = item.productPrice || (item.product && item.product.price) || 0;
            const quantity = item.quantity || 1;
            return total + (price * quantity);
        }, 0);
    }

    // Update cart display
    updateCartDisplay() {
        const count = this.getCartCount();
        const total = this.getCartTotal();
        
        // Update cart count in header
        const cartCountElements = document.querySelectorAll('.cart-count');
        cartCountElements.forEach(element => {
            element.textContent = count;
            element.style.display = count > 0 ? 'block' : 'none';
        });

        // Update cart total if element exists
        const cartTotalElement = document.querySelector('.cart-total');
        if (cartTotalElement) {
            cartTotalElement.textContent = `$${total.toFixed(2)}`;
        }

        console.log(`Cart updated: ${count} items, $${total.toFixed(2)}`);
    }

    // Sync cart after login
    async syncCartAfterLogin() {
        try {
            if (window.authManager && window.authManager.isAuthenticated()) {
                // Clear guest cart data
                localStorage.removeItem('soulspark_cart_guest');
                
                // Load user's cart from MongoDB
                await this.loadCartFromAPI();
                this.updateCartDisplay();
                console.log('Cart synced after login');
            }
        } catch (error) {
            console.error('Failed to sync cart after login:', error);
        }
    }
}

// Initialize cart manager when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Wait for auth manager to be ready
    setTimeout(() => {
        if (!window.cartManager) {
            window.cartManager = new CartManager();
        }
    }, 100);
});