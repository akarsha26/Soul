// Fallback authentication system for when API is not available
// This provides localStorage-based authentication as a backup

class AuthManagerFallback {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('soulspark_users') || '[]');
        this.currentUser = JSON.parse(localStorage.getItem('soulspark_user') || 'null');
        this.token = localStorage.getItem('soulspark_token');
    }

    // User registration fallback
    async signup(userData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Check if user already exists
                const existingUser = this.users.find(user => user.email === userData.email);
                if (existingUser) {
                    reject({ error: 'User already exists with this email' });
                    return;
                }

                // Create new user
                const newUser = {
                    id: Date.now(),
                    name: userData.name,
                    email: userData.email,
                    phone: userData.phone || '',
                    address: userData.address || '',
                    password: this.hashPassword(userData.password),
                    created_at: new Date().toISOString()
                };

                this.users.push(newUser);
                localStorage.setItem('soulspark_users', JSON.stringify(this.users));

                // Generate token
                const token = this.generateToken(newUser);
                this.currentUser = newUser;
                this.token = token;
                localStorage.setItem('soulspark_user', JSON.stringify(newUser));
                localStorage.setItem('soulspark_token', token);

                resolve({
                    message: 'User created successfully',
                    token: token,
                    user: {
                        id: newUser.id,
                        name: newUser.name,
                        email: newUser.email,
                        phone: newUser.phone,
                        address: newUser.address
                    }
                });
            }, 1000);
        });
    }

    // User login fallback
    async signin(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const user = this.users.find(u => u.email === email);
                if (!user || !this.verifyPassword(password, user.password)) {
                    reject({ error: 'Invalid email or password' });
                    return;
                }

                const token = this.generateToken(user);
                this.currentUser = user;
                this.token = token;
                localStorage.setItem('soulspark_user', JSON.stringify(user));
                localStorage.setItem('soulspark_token', token);

                resolve({
                    message: 'Sign in successful',
                    token: token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                        address: user.address
                    }
                });
            }, 1000);
        });
    }

    // Get current user profile
    getProfile() {
        if (!this.currentUser) {
            return null;
        }

        const orders = JSON.parse(localStorage.getItem(`soulspark_orders_${this.currentUser.id}`) || '[]');
        const wishlist = JSON.parse(localStorage.getItem(`soulspark_wishlist_${this.currentUser.id}`) || '[]');

        const stats = {
            totalOrders: orders.length,
            wishlistItems: wishlist.length,
            rating: orders.length > 0 ? 4.8 : 0
        };

        return {
            user: {
                id: this.currentUser.id,
                name: this.currentUser.name,
                email: this.currentUser.email,
                phone: this.currentUser.phone,
                address: this.currentUser.address,
                created_at: this.currentUser.created_at
            },
            stats: stats
        };
    }

    // Logout
    logout() {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('soulspark_user');
        localStorage.removeItem('soulspark_token');
    }

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.token && !!this.currentUser;
    }

    // Get authentication token
    getToken() {
        return this.token;
    }

    // Add item to wishlist
    addToWishlist(productName, productImage = '') {
        if (!this.currentUser) {
            throw new Error('User not authenticated');
        }

        const wishlist = JSON.parse(localStorage.getItem(`soulspark_wishlist_${this.currentUser.id}`) || '[]');
        
        const existingItem = wishlist.find(item => item.productName === productName);
        if (existingItem) {
            throw new Error('Item already in wishlist');
        }

        const wishlistItem = {
            id: Date.now(),
            productName: productName,
            productImage: productImage,
            addedDate: new Date().toISOString()
        };

        wishlist.push(wishlistItem);
        localStorage.setItem(`soulspark_wishlist_${this.currentUser.id}`, JSON.stringify(wishlist));
        
        return { message: 'Added to wishlist successfully' };
    }

    // Get user's wishlist
    getWishlist() {
        if (!this.currentUser) {
            return [];
        }
        return JSON.parse(localStorage.getItem(`soulspark_wishlist_${this.currentUser.id}`) || '[]');
    }

    // Remove item from wishlist
    removeFromWishlist(itemId) {
        if (!this.currentUser) {
            throw new Error('User not authenticated');
        }

        const wishlist = JSON.parse(localStorage.getItem(`soulspark_wishlist_${this.currentUser.id}`) || '[]');
        const updatedWishlist = wishlist.filter(item => item.id !== itemId);
        localStorage.setItem(`soulspark_wishlist_${this.currentUser.id}`, JSON.stringify(updatedWishlist));
        
        return { message: 'Removed from wishlist successfully' };
    }

    // Helper methods
    hashPassword(password) {
        return btoa(password + 'salt');
    }

    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    generateToken(user) {
        return btoa(JSON.stringify({ id: user.id, email: user.email, timestamp: Date.now() }));
    }
}

// Export for use
window.AuthManagerFallback = AuthManagerFallback;
