// Wishlist Manager - MongoDB Integration
class WishlistManager {
    constructor() {
        this.wishlist = [];
        this.isInitialized = false;
        this.init();
    }

    async init() {
        try {
            // Wait for auth manager to be ready
            if (window.authManager && window.authManager.isAuthenticated()) {
                await this.loadWishlistFromAPI();
            } else {
                // Load from localStorage as fallback
                this.loadWishlistFromLocalStorage();
            }
            this.isInitialized = true;
            this.updateWishlistDisplay();
        } catch (error) {
            console.error('Wishlist initialization failed:', error);
            this.loadWishlistFromLocalStorage();
            this.isInitialized = true;
            this.updateWishlistDisplay();
        }
    }

    // Load wishlist from MongoDB API
    async loadWishlistFromAPI() {
        try {
            if (!window.authManager || !window.authManager.isAuthenticated()) {
                return;
            }

            const token = window.authManager.getToken();
            const response = await fetch('http://localhost:3000/api/wishlist', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Wishlist API response:', data);
                if (data.success && data.items) {
                    this.wishlist = data.items || [];
                    console.log('Wishlist loaded from MongoDB:', this.wishlist);
                } else {
                    console.log('No items in wishlist or API error:', data);
                }
            } else {
                console.error('Wishlist API request failed:', response.status, response.statusText);
            }
        } catch (error) {
            console.error('Failed to load wishlist from API:', error);
            this.loadWishlistFromLocalStorage();
        }
    }

    // Load wishlist from localStorage (fallback)
    loadWishlistFromLocalStorage() {
        try {
            const userId = window.authManager && window.authManager.isAuthenticated() 
                ? window.authManager.getCurrentUser()?.id 
                : 'guest';
            
            const wishlistKey = userId === 'guest' ? 'soulspark_wishlist_guest' : `soulspark_wishlist_${userId}`;
            const savedWishlist = localStorage.getItem(wishlistKey);
            
            if (savedWishlist) {
                this.wishlist = JSON.parse(savedWishlist);
                console.log('Wishlist loaded from localStorage:', this.wishlist);
            }
        } catch (error) {
            console.error('Failed to load wishlist from localStorage:', error);
            this.wishlist = [];
        }
    }

    // Save wishlist to localStorage (fallback)
    saveWishlistToLocalStorage() {
        try {
            const userId = window.authManager && window.authManager.isAuthenticated() 
                ? window.authManager.getCurrentUser()?.id 
                : 'guest';
            
            const wishlistKey = userId === 'guest' ? 'soulspark_wishlist_guest' : `soulspark_wishlist_${userId}`;
            localStorage.setItem(wishlistKey, JSON.stringify(this.wishlist));
        } catch (error) {
            console.error('Failed to save wishlist to localStorage:', error);
        }
    }

    // Add item to wishlist
    async addToWishlist(productId, productName, productImage) {
        try {
            console.log('Adding to wishlist:', { productId, productName, productImage });

            if (window.authManager && window.authManager.isAuthenticated()) {
                // Use MongoDB API
                const token = window.authManager.getToken();
                const response = await fetch('http://localhost:3000/api/wishlist/add', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ productId })
                });

                const data = await response.json();
                if (data.success) {
                    // Reload wishlist from API to get updated data
                    await this.loadWishlistFromAPI();
                    console.log('Item added to MongoDB wishlist:', data);
                    this.updateWishlistDisplay();
                    return { success: true, message: 'Item added to wishlist' };
                } else {
                    throw new Error(data.message || 'Failed to add to wishlist');
                }
            } else {
                // Use localStorage fallback
                return this.addToWishlistLocalStorage(productId, productName, productImage);
            }
        } catch (error) {
            console.error('Failed to add to wishlist via API:', error);
            // Fallback to localStorage
            return this.addToWishlistLocalStorage(productId, productName, productImage);
        }
    }

    // Add to wishlist using localStorage (fallback)
    addToWishlistLocalStorage(productId, productName, productImage) {
        try {
            const existingItem = this.wishlist.find(item => 
                item.product === productId || 
                (item.product && item.product._id === productId) ||
                (item.productName === productName)
            );
            
            if (!existingItem) {
                this.wishlist.push({
                    product: productId,
                    productName,
                    productImage,
                    addedAt: new Date().toISOString()
                });
                
                this.saveWishlistToLocalStorage();
                this.updateWishlistDisplay();
                return { success: true, message: 'Item added to wishlist (local storage)' };
            } else {
                return { success: true, message: 'Item already in wishlist' };
            }
        } catch (error) {
            console.error('Failed to add to wishlist (localStorage):', error);
            return { success: false, message: 'Failed to add to wishlist' };
        }
    }

    // Remove item from wishlist
    async removeFromWishlist(productId) {
        try {
            if (window.authManager && window.authManager.isAuthenticated()) {
                // Use MongoDB API
                const token = window.authManager.getToken();
                const response = await fetch('http://localhost:3000/api/wishlist/remove', {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ productId })
                });

                const data = await response.json();
                if (data.success) {
                    // Reload wishlist from API to get updated data
                    await this.loadWishlistFromAPI();
                    console.log('Item removed from MongoDB wishlist:', data);
                    this.updateWishlistDisplay();
                    return { success: true, message: 'Item removed from wishlist' };
                } else {
                    throw new Error(data.message || 'Failed to remove from wishlist');
                }
            } else {
                // Use localStorage fallback
                return this.removeFromWishlistLocalStorage(productId);
            }
        } catch (error) {
            console.error('Failed to remove from wishlist via API:', error);
            // Fallback to localStorage
            return this.removeFromWishlistLocalStorage(productId);
        }
    }

    // Remove from wishlist using localStorage (fallback)
    removeFromWishlistLocalStorage(productId) {
        try {
            this.wishlist = this.wishlist.filter(item => 
                item.product !== productId && 
                (item.product && item.product._id !== productId)
            );
            this.saveWishlistToLocalStorage();
            this.updateWishlistDisplay();
            return { success: true, message: 'Item removed from wishlist (local storage)' };
        } catch (error) {
            console.error('Failed to remove from wishlist (localStorage):', error);
            return { success: false, message: 'Failed to remove from wishlist' };
        }
    }

    // Check if item is in wishlist
    isInWishlist(productId) {
        return this.wishlist.some(item => {
            if (typeof item.product === 'string') {
                return item.product === productId;
            } else if (item.product && item.product._id) {
                return item.product._id === productId;
            }
            return false;
        });
    }

    // Get wishlist count
    getWishlistCount() {
        return this.wishlist.length;
    }

    // Update wishlist display (heart icons)
    updateWishlistDisplay() {
        console.log('Updating wishlist display with items:', this.wishlist);
        
        // Update heart icons based on wishlist
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            const card = btn.closest('.ring-card');
            const ringId = card.id; // Get the ring ID (ring1, ring2, etc.)
            const icon = btn.querySelector('i');
            
            // Get the actual product ID from mapping
            const actualProductId = window.productIdMapping && window.productIdMapping[ringId];
            
            if (!actualProductId) {
                console.error('No product ID mapping found for:', ringId);
                return;
            }
            
            // Check if item is in wishlist
            const isInWishlist = this.isInWishlist(actualProductId);
            
            console.log(`Checking ${ringId} (${actualProductId}): ${isInWishlist ? 'IN' : 'NOT IN'} wishlist`);
            
            if (isInWishlist) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                btn.style.color = '#e74c3c';
                console.log(`Set ${ringId} heart to FILLED`);
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                btn.style.color = '#ccc';
                console.log(`Set ${ringId} heart to EMPTY`);
            }
        });

        // Update wishlist count in header if element exists
        const wishlistCountElements = document.querySelectorAll('.wishlist-count');
        const count = this.getWishlistCount();
        wishlistCountElements.forEach(element => {
            element.textContent = count;
            element.style.display = count > 0 ? 'block' : 'none';
        });

        console.log(`Wishlist updated: ${count} items`);
    }

    // Sync wishlist after login
    async syncWishlistAfterLogin() {
        try {
            if (window.authManager && window.authManager.isAuthenticated()) {
                // Clear guest wishlist data
                localStorage.removeItem('soulspark_wishlist_guest');
                
                // Load user's wishlist from MongoDB
                await this.loadWishlistFromAPI();
                this.updateWishlistDisplay();
                console.log('Wishlist synced after login');
            }
        } catch (error) {
            console.error('Failed to sync wishlist after login:', error);
        }
    }

    // Toggle wishlist item (add if not present, remove if present)
    async toggleWishlistItem(productId, productName, productImage) {
        try {
            const isInWishlist = this.isInWishlist(productId);
            
            if (isInWishlist) {
                return await this.removeFromWishlist(productId);
            } else {
                return await this.addToWishlist(productId, productName, productImage);
            }
        } catch (error) {
            console.error('Failed to toggle wishlist item:', error);
            return { success: false, message: 'Failed to update wishlist' };
        }
    }
}

// Initialize wishlist manager when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Wait for auth manager to be ready
    setTimeout(() => {
        if (!window.wishlistManager) {
            window.wishlistManager = new WishlistManager();
        }
    }, 100);
});
