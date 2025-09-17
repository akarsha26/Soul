<?php
/**
 * Template Name: Rings Page
 */

get_header(); ?>

<main id="main" class="site-main">
    <!-- Hero Section -->
    <section class="hero-section rings-hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1>Exquisite Rings Collection</h1>
                <p>Discover our handcrafted silver rings, each piece telling a unique story of elegance and craftsmanship</p>
                <div class="hero-breadcrumb">
                    <a href="<?php echo home_url(); ?>">Home</a>
                    <span>/</span>
                    <a href="<?php echo get_permalink(get_page_by_path('jewellery')); ?>">Jewellery</a>
                    <span>/</span>
                    <span>Rings</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Filter Section -->
    <section class="filter-section">
        <div class="container">
            <div class="filter-controls">
                <div class="filter-group">
                    <label>Material:</label>
                    <select id="material-filter">
                        <option value="all">All Materials</option>
                        <option value="silver">Sterling Silver</option>
                        <option value="gold">Gold</option>
                        <option value="diamond">Diamond</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>Price Range:</label>
                    <select id="price-filter">
                        <option value="all">All Prices</option>
                        <option value="0-2000">Under ₹2,000</option>
                        <option value="2000-5000">₹2,000 - ₹5,000</option>
                        <option value="5000-10000">₹5,000 - ₹10,000</option>
                        <option value="10000+">Above ₹10,000</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>Sort By:</label>
                    <select id="sort-filter">
                        <option value="newest">Newest First</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="name">Name A-Z</option>
                    </select>
                </div>
            </div>
        </div>
    </section>

    <!-- Rings Grid -->
    <section class="rings-grid-section">
        <div class="container">
            <div class="rings-grid" id="rings-grid">
                <?php
                $rings_query = soulspark_get_jewelry_by_category('rings', -1);
                if ($rings_query->have_posts()) :
                    while ($rings_query->have_posts()) : $rings_query->the_post();
                        $price = get_post_meta(get_the_ID(), '_jewelry_price', true);
                        $material = get_post_meta(get_the_ID(), '_jewelry_material', true);
                ?>
                <div class="ring-card" data-material="<?php echo strtolower($material); ?>" data-price="<?php echo $price; ?>">
                    <div class="ring-image">
                        <?php if (has_post_thumbnail()) : ?>
                            <?php the_post_thumbnail('jewelry-thumbnail'); ?>
                        <?php else : ?>
                            <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (1).jpg" alt="<?php the_title(); ?>">
                        <?php endif; ?>
                        <div class="ring-overlay">
                            <button class="view-details-btn" data-product-id="<?php the_ID(); ?>">View Details</button>
                            <button class="add-to-wishlist-btn" data-product-id="<?php the_ID(); ?>">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3><?php the_title(); ?></h3>
                        <?php if ($price) : ?>
                            <p class="ring-price">₹<?php echo number_format($price); ?></p>
                        <?php endif; ?>
                        <?php if ($material) : ?>
                            <p class="ring-material"><?php echo esc_html($material); ?></p>
                        <?php endif; ?>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn" data-product-id="<?php the_ID(); ?>">Add to Cart</button>
                        </div>
                    </div>
                </div>
                <?php
                    endwhile;
                    wp_reset_postdata();
                else :
                ?>
                <!-- Fallback static content -->
                <div class="ring-card" data-material="silver" data-price="2500">
                    <div class="ring-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (1).jpg" alt="Elegant Silver Ring">
                        <div class="ring-overlay">
                            <button class="view-details-btn">View Details</button>
                            <button class="add-to-wishlist-btn">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>Elegant Silver Ring</h3>
                        <p class="ring-price">₹2,500</p>
                        <p class="ring-material">Sterling Silver</p>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>

                <div class="ring-card" data-material="gold" data-price="8500">
                    <div class="ring-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (2).jpg" alt="Gold Band Ring">
                        <div class="ring-overlay">
                            <button class="view-details-btn">View Details</button>
                            <button class="add-to-wishlist-btn">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>Gold Band Ring</h3>
                        <p class="ring-price">₹8,500</p>
                        <p class="ring-material">18K Gold</p>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>

                <div class="ring-card" data-material="diamond" data-price="15000">
                    <div class="ring-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (3).jpg" alt="Diamond Solitaire Ring">
                        <div class="ring-overlay">
                            <button class="view-details-btn">View Details</button>
                            <button class="add-to-wishlist-btn">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>Diamond Solitaire Ring</h3>
                        <p class="ring-price">₹15,000</p>
                        <p class="ring-material">Diamond & Gold</p>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>

                <div class="ring-card" data-material="silver" data-price="3200">
                    <div class="ring-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (4).jpg" alt="Vintage Silver Ring">
                        <div class="ring-overlay">
                            <button class="view-details-btn">View Details</button>
                            <button class="add-to-wishlist-btn">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>Vintage Silver Ring</h3>
                        <p class="ring-price">₹3,200</p>
                        <p class="ring-material">Sterling Silver</p>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>

                <div class="ring-card" data-material="gold" data-price="12000">
                    <div class="ring-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (5).jpg" alt="Rose Gold Ring">
                        <div class="ring-overlay">
                            <button class="view-details-btn">View Details</button>
                            <button class="add-to-wishlist-btn">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>Rose Gold Ring</h3>
                        <p class="ring-price">₹12,000</p>
                        <p class="ring-material">Rose Gold</p>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>

                <div class="ring-card" data-material="silver" data-price="1800">
                    <div class="ring-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (6).jpg" alt="Minimalist Silver Ring">
                        <div class="ring-overlay">
                            <button class="view-details-btn">View Details</button>
                            <button class="add-to-wishlist-btn">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ring-info">
                        <h3>Minimalist Silver Ring</h3>
                        <p class="ring-price">₹1,800</p>
                        <p class="ring-material">Sterling Silver</p>
                        <div class="ring-actions">
                            <button class="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <!-- Size Guide -->
    <section class="size-guide-section">
        <div class="container">
            <div class="size-guide-content">
                <h2>Ring Size Guide</h2>
                <p>Find your perfect ring size with our comprehensive guide</p>
                <div class="size-guide-grid">
                    <div class="size-guide-item">
                        <h3>How to Measure</h3>
                        <p>Wrap a piece of string around your finger, mark where it meets, and measure the length. Use our size chart to find your perfect fit.</p>
                    </div>
                    <div class="size-guide-item">
                        <h3>Size Chart</h3>
                        <div class="size-chart">
                            <div class="size-row">
                                <span>US Size 5</span>
                                <span>15.7mm</span>
                            </div>
                            <div class="size-row">
                                <span>US Size 6</span>
                                <span>16.5mm</span>
                            </div>
                            <div class="size-row">
                                <span>US Size 7</span>
                                <span>17.3mm</span>
                            </div>
                            <div class="size-row">
                                <span>US Size 8</span>
                                <span>18.1mm</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
