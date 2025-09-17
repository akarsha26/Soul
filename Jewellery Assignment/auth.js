// Client-side authentication with MongoDB API integration
// Falls back to localStorage when API is not available

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.token = localStorage.getItem('soulspark_token');
        this.fallbackAuth = new AuthManagerFallback();
        this.init();
    }
    
    async init() {
        if (this.token) {
            try {
                // Try MongoDB API first
                if (typeof authAPI !== 'undefined') {
                    const response = await authAPI.getProfile(this.token);
                    this.currentUser = response.user;
                    this.updateUI();
                    return;
                }
                
                // Fallback to localStorage
                console.log('API not available, using localStorage fallback');
                this.currentUser = this.fallbackAuth.currentUser;
                this.updateUI();
            } catch (error) {
                console.error('Token validation failed:', error);
                this.logout();
            }
        }
    }

    // User registration with MongoDB API
    async signup(userData) {
        try {
            if (typeof authAPI !== 'undefined') {
                // Use MongoDB API
                const response = await authAPI.register(userData);
                this.token = response.token;
                this.currentUser = response.user;
                localStorage.setItem('soulspark_token', this.token);
                
                // Clear guest data when user registers
                this.clearGuestData();
                
                this.updateUI();
                
                // Trigger wishlist and cart sync if managers exist
                if (window.wishlistManager) {
                    console.log('Triggering wishlist sync after signup');
                    window.wishlistManager.syncWishlistAfterLogin();
                }
                if (window.cartManager) {
                    console.log('Triggering cart sync after signup');
                    window.cartManager.syncCartAfterLogin();
                }
                
                return {
                    message: 'User created successfully',
                    token: this.token,
                    user: this.currentUser
                };
            } else {
                // Use localStorage fallback
                console.log('Using localStorage fallback for registration');
                const response = await this.fallbackAuth.signup(userData);
                this.token = response.token;
                this.currentUser = response.user;
                localStorage.setItem('soulspark_token', this.token);
                
                // Clear guest data when user registers
                this.clearGuestData();
                
                this.updateUI();
                
                // Trigger wishlist and cart sync if managers exist
                if (window.wishlistManager) {
                    console.log('Triggering wishlist sync after fallback signup');
                    window.wishlistManager.syncWishlistAfterLogin();
                }
                if (window.cartManager) {
                    console.log('Triggering cart sync after fallback signup');
                    window.cartManager.syncCartAfterLogin();
                }
                
                return response;
            }
        } catch (error) {
            throw { error: error.message || 'Registration failed' };
        }
    }

    // User login with MongoDB API
    async signin(email, password) {
        try {
            if (typeof authAPI !== 'undefined') {
                // Use MongoDB API
                const response = await authAPI.login({ email, password });
                this.token = response.token;
                this.currentUser = response.user;
                localStorage.setItem('soulspark_token', this.token);
                
                // Clear guest data when user logs in
                this.clearGuestData();
                
                this.updateUI();
                
                // Trigger wishlist and cart sync if managers exist
                if (window.wishlistManager) {
                    console.log('Triggering wishlist sync after login');
                    window.wishlistManager.syncWishlistAfterLogin();
                }
                if (window.cartManager) {
                    console.log('Triggering cart sync after login');
                    window.cartManager.syncCartAfterLogin();
                }
                
                return {
                    message: 'Sign in successful',
                    token: this.token,
                    user: this.currentUser
                };
            } else {
                // Use localStorage fallback
                console.log('Using localStorage fallback for login');
                const response = await this.fallbackAuth.signin(email, password);
                this.token = response.token;
                this.currentUser = response.user;
                localStorage.setItem('soulspark_token', this.token);
                
                // Clear guest data when user logs in
                this.clearGuestData();
                
                this.updateUI();
                
                // Trigger wishlist and cart sync if managers exist
                if (window.wishlistManager) {
                    console.log('Triggering wishlist sync after fallback login');
                    window.wishlistManager.syncWishlistAfterLogin();
                }
                if (window.cartManager) {
                    console.log('Triggering cart sync after fallback login');
                    window.cartManager.syncCartAfterLogin();
                }
                
                return response;
            }
        } catch (error) {
            throw { error: error.message || 'Invalid email or password' };
        }
    }

    // Get current user profile
    getProfile() {
        if (!this.currentUser) {
            return null;
        }

        // Get real user statistics from localStorage (fallback)
        const orders = JSON.parse(localStorage.getItem(`soulspark_orders_${this.currentUser._id || this.currentUser.id}`) || '[]');
        const wishlist = JSON.parse(localStorage.getItem(`soulspark_wishlist_${this.currentUser._id || this.currentUser.id}`) || '[]');

        const stats = {
            totalOrders: orders.length,
            wishlistItems: wishlist.length,
            rating: orders.length > 0 ? 4.8 : 0 // Only show rating if user has orders
        };

        return {
            user: {
                id: this.currentUser._id || this.currentUser.id,
                name: this.currentUser.name,
                email: this.currentUser.email,
                phone: this.currentUser.phone,
                address: this.currentUser.address,
                created_at: this.currentUser.created_at
            },
            stats: stats
        };
    }
    
    // Update UI based on authentication status
    updateUI() {
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const userInfo = document.getElementById('userInfo');
        const accountDropdown = document.querySelector('.account-dropdown');
        
        if (this.isAuthenticated()) {
            if (loginBtn) loginBtn.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'block';
            if (userInfo) {
                userInfo.innerHTML = `
                    <span>Welcome, ${this.currentUser.name}</span>
                    <a href="profile.html">Profile</a>
                `;
            }
            if (accountDropdown) {
                accountDropdown.innerHTML = `
                    <a href="profile.html">Profile</a>
                    <a href="orders.html">Orders</a>
                    <a href="#" onclick="authManager.logout()">Logout</a>
                `;
            }
        } else {
            if (loginBtn) loginBtn.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'none';
            if (userInfo) userInfo.innerHTML = '';
            if (accountDropdown) {
                accountDropdown.innerHTML = `
                    <a href="login.html">Login</a>
                    <a href="register.html">Register</a>
                `;
            }
        }
    }
    
    // Check if user is authenticated
    isAuthenticated() {
        return !!this.token && !!this.currentUser;
    }
    
    // Get authentication token
    getToken() {
        return this.token;
    }

    // Update user profile
    async updateProfile(updates) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({ error: 'User not authenticated' });
                    return;
                }

                // Update user data
                const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
                if (userIndex !== -1) {
                    this.users[userIndex] = { ...this.users[userIndex], ...updates };
                    this.currentUser = this.users[userIndex];
                    localStorage.setItem('soulspark_users', JSON.stringify(this.users));
                    localStorage.setItem('soulspark_user', JSON.stringify(this.currentUser));
                }

                resolve({ message: 'Profile updated successfully' });
            }, 500);
        });
    }

    // Verify token
    verifyToken(token) {
        if (!token || token !== this.token) {
            return false;
        }
        return this.currentUser;
    }

    // Clear guest data when user logs in
    clearGuestData() {
        localStorage.removeItem('soulspark_wishlist_guest');
        localStorage.removeItem('soulspark_cart_guest');
        console.log('Cleared guest data for authenticated user');
    }

    // Logout
    logout() {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('soulspark_token');
        this.updateUI();
        // Redirect to home page
        if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    }

    // Add item to wishlist
    async addToWishlist(productId, productName = '', productImage = '') {
        if (!this.isAuthenticated()) {
            throw new Error('User not authenticated');
        }

        try {
            if (typeof wishlistAPI !== 'undefined') {
                // Use MongoDB API
                await wishlistAPI.add(productId, this.token);
                return { message: 'Added to wishlist successfully' };
            } else {
                // Use localStorage fallback
                console.log('Using localStorage fallback for wishlist');
                return this.fallbackAuth.addToWishlist(productName || `Product ${productId}`, productImage);
            }
        } catch (error) {
            throw new Error(error.message || 'Failed to add to wishlist');
        }
    }

    // Get user's wishlist
    async getWishlist() {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            if (typeof wishlistAPI !== 'undefined') {
                // Use MongoDB API
                const response = await wishlistAPI.get(this.token);
                return response.items || [];
            } else {
                // Use localStorage fallback
                console.log('Using localStorage fallback for wishlist');
                return this.fallbackAuth.getWishlist();
            }
        } catch (error) {
            console.error('Failed to get wishlist:', error);
            return [];
        }
    }

    // Remove item from wishlist
    async removeFromWishlist(productId) {
        if (!this.isAuthenticated()) {
            throw new Error('User not authenticated');
        }

        try {
            if (typeof wishlistAPI !== 'undefined') {
                // Use MongoDB API
                await wishlistAPI.remove(productId, this.token);
                return { message: 'Removed from wishlist successfully' };
            } else {
                // Use localStorage fallback
                console.log('Using localStorage fallback for wishlist removal');
                return this.fallbackAuth.removeFromWishlist(productId);
            }
        } catch (error) {
            throw new Error(error.message || 'Failed to remove from wishlist');
        }
    }

    // Add order
    addOrder(productName, productPrice, quantity = 1) {
        if (!this.currentUser) {
            throw new Error('User not authenticated');
        }

        const orders = JSON.parse(localStorage.getItem(`soulspark_orders_${this.currentUser.id}`) || '[]');
        
        const order = {
            id: Date.now(),
            productName: productName,
            productPrice: productPrice,
            quantity: quantity,
            status: 'pending',
            orderDate: new Date().toISOString()
        };

        orders.push(order);
        localStorage.setItem(`soulspark_orders_${this.currentUser.id}`, JSON.stringify(orders));
        
        return { message: 'Order placed successfully' };
    }

    // Get user's orders
    getOrders() {
        if (!this.currentUser) {
            return [];
        }

        return JSON.parse(localStorage.getItem(`soulspark_orders_${this.currentUser.id}`) || '[]');
    }

    // Helper methods for localStorage fallback
    getLocalStorageKey(suffix) {
        const userId = this.currentUser?._id || this.currentUser?.id;
        return userId ? `soulspark_${suffix}_${userId}` : `soulspark_${suffix}`;
    }
}

// Create global auth manager instance
window.authManager = new AuthManager();
