// Product Manager for SoulSpark Jewellery with MongoDB API integration
class ProductManager {
    constructor() {
        this.products = [];
        this.loadProducts();
    }

    // Load products from MongoDB API or use hardcoded fallback
    async loadProducts() {
        try {
            if (typeof productsAPI !== 'undefined') {
                // Use MongoDB API
                const response = await productsAPI.getAll();
                this.products = response.products || [];
                console.log('Products loaded from MongoDB:', this.products);
            } else {
                // Use hardcoded fallback
                this.products = this.getFallbackProducts();
                console.log('Products loaded from fallback:', this.products);
            }
        } catch (error) {
            console.error('Failed to load products:', error);
            // Use hardcoded fallback
            this.products = this.getFallbackProducts();
            console.log('Products loaded from fallback after error:', this.products);
        }
    }

    // Get hardcoded fallback products
    getFallbackProducts() {
        return [
            {
                _id: 'ring1',
                name: 'Elegant Silver Solitaire Ring',
                price: 1500,
                images: [{ url: 'images for rings/rings (1).jpg', alt: 'Elegant Silver Solitaire Ring', isPrimary: true }],
                category: 'engagement',
                description: 'A timeless solitaire ring featuring a brilliant cut diamond in a classic setting.'
            },
            {
                _id: 'ring2',
                name: 'Classic Wedding Band',
                price: 1800,
                images: [{ url: 'images for rings/rings (2).jpg', alt: 'Classic Wedding Band', isPrimary: true }],
                category: 'wedding',
                description: 'A traditional wedding band crafted from premium silver with intricate detailing.'
            },
            {
                _id: 'ring3',
                name: 'Modern Fashion Ring',
                price: 1200,
                images: [{ url: 'images for rings/rings (3).jpg', alt: 'Modern Fashion Ring', isPrimary: true }],
                category: 'fashion',
                description: 'Contemporary design with geometric patterns and modern aesthetics.'
            },
            {
                _id: 'ring4',
                name: 'Vintage Style Ring',
                price: 1950,
                images: [{ url: 'images for rings/rings (4).jpg', alt: 'Vintage Style Ring', isPrimary: true }],
                category: 'vintage',
                description: 'Inspired by vintage designs with ornate details and classic elegance.'
            },
            {
                _id: 'ring5',
                name: 'Antique Style Ring',
                price: 1650,
                images: [{ url: 'images for rings/rings (5).jpg', alt: 'Antique Style Ring', isPrimary: true }],
                category: 'antique',
                description: 'Antique-inspired design with intricate filigree work and vintage charm.'
            },
            {
                _id: 'ring6',
                name: 'Minimalist Band',
                price: 1100,
                images: [{ url: 'images for rings/rings (6).jpg', alt: 'Minimalist Band', isPrimary: true }],
                category: 'minimalist',
                description: 'Clean, simple design perfect for everyday wear with modern appeal.'
            }
        ];
    }

    // Get all products
    getProducts() {
        return this.products;
    }

    // Get product by ID
    getProductById(id) {
        return this.products.find(product => product._id === id);
    }

    // Filter products by category
    getProductsByCategory(category) {
        if (category === 'all') return this.products;
        return this.products.filter(product => product.category === category);
    }

    // Filter products by price range
    getProductsByPriceRange(minPrice, maxPrice) {
        return this.products.filter(product => 
            product.price >= minPrice && product.price <= maxPrice
        );
    }

    // Sort products
    sortProducts(products, sortBy) {
        const sorted = [...products];
        
        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return sorted;
        }
    }

    // Render products to HTML
    renderProducts(products, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = '<p class="no-products">No products found matching your criteria.</p>';
            return;
        }

        container.innerHTML = products.map(product => {
            // Get the primary image URL
            const imageUrl = product.images && product.images.length > 0 
                ? product.images[0].url 
                : (product.image || 'images/placeholder.jpg');
            
            return `
                <div class="ring-card" data-category="${product.category}" data-price="${product.price}">
                    <div class="ring-image">
                        <img src="${imageUrl}" alt="${product.name}" loading="lazy">
                        <div class="ring-overlay">
                            <button class="quick-view-btn" onclick="quickView('${product._id}')">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>${product.name}</h3>
                        <p class="ring-description">${product.description}</p>
                        <div class="ring-price">₹${product.price.toLocaleString()}</div>
                        <div class="ring-actions">
                            <button class="wishlist-btn" onclick="toggleWishlist('${product._id}', '${product.name}', '${imageUrl}')" title="Add to Wishlist">
                                <i class="far fa-heart"></i>
                            </button>
                            <button class="cart-btn" onclick="addToCart('${product._id}', '${product.name}', '${imageUrl}', ${product.price})" title="Add to Cart">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Animate the cards
        this.animateCards(container);
    }

    // Animate cards with staggered effect
    animateCards(container) {
        const cards = container.querySelectorAll('.ring-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate');
            }, index * 100);
        });
    }

    // Filter and render products
    filterAndRender(category = 'all', priceRange = 'all', sortBy = 'default', containerId = 'ringsGrid') {
        let filteredProducts = this.getProductsByCategory(category);
        
        if (priceRange !== 'all') {
            const [minPrice, maxPrice] = priceRange.split('-').map(p => parseInt(p.replace(/[₹,]/g, '')));
            filteredProducts = this.getProductsByPriceRange(minPrice, maxPrice);
        }
        
        const sortedProducts = this.sortProducts(filteredProducts, sortBy);
        this.renderProducts(sortedProducts, containerId);
    }
}

// Export for use
window.ProductManager = ProductManager;
