// API Base URL
const API_BASE = 'http://localhost:3000/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };
    
    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'API call failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Call Error:', error);
        throw error;
    }
}

// Authentication API
const authAPI = {
    register: (userData) => apiCall('/auth/register', {
        method: 'POST',
        body: userData
    }),
    
    login: (credentials) => apiCall('/auth/login', {
        method: 'POST',
        body: credentials
    }),
    
    getProfile: (token) => apiCall('/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
    })
};

// Products API
const productsAPI = {
    getAll: () => apiCall('/products'),
    getById: (id) => apiCall(`/products/${id}`)
};

// Cart API
const cartAPI = {
    get: (token) => apiCall('/cart', {
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    add: (productId, quantity, token) => apiCall('/cart/add', {
        method: 'POST',
        body: { productId, quantity },
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    update: (productId, quantity, token) => apiCall('/cart/update', {
        method: 'PUT',
        body: { productId, quantity },
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    remove: (productId, token) => apiCall('/cart/remove', {
        method: 'DELETE',
        body: { productId },
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    clear: (token) => apiCall('/cart/clear', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
    })
};

// Wishlist API
const wishlistAPI = {
    get: (token) => apiCall('/wishlist', {
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    add: (productId, token) => apiCall('/wishlist/add', {
        method: 'POST',
        body: { productId },
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    remove: (productId, token) => apiCall('/wishlist/remove', {
        method: 'DELETE',
        body: { productId },
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    clear: (token) => apiCall('/wishlist/clear', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
    })
};

// Orders API
const ordersAPI = {
    create: (orderData, token) => apiCall('/orders', {
        method: 'POST',
        body: orderData,
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    get: (token) => apiCall('/orders', {
        headers: { Authorization: `Bearer ${token}` }
    }),
    
    getById: (orderId, token) => apiCall(`/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
    })
};

// Health Check API
const healthAPI = {
    check: () => apiCall('/health')
};

// Export for use in other files
window.authAPI = authAPI;
window.productsAPI = productsAPI;
window.cartAPI = cartAPI;
window.wishlistAPI = wishlistAPI;
window.ordersAPI = ordersAPI;
window.healthAPI = healthAPI;
window.apiCall = apiCall;

