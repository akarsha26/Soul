<?php
/**
 * Template for displaying jewelry archive
 */

get_header(); ?>

<main id="main" class="site-main">
    <!-- Hero Section -->
    <section class="hero-section jewelry-archive-hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1>Our Jewelry Collection</h1>
                <p>Discover our complete range of handcrafted jewelry pieces</p>
            </div>
        </div>
    </section>

    <!-- Filter Section -->
    <section class="filter-section">
        <div class="container">
            <div class="filter-controls">
                <div class="filter-group">
                    <label>Category:</label>
                    <select id="category-filter">
                        <option value="all">All Categories</option>
                        <option value="rings">Rings</option>
                        <option value="necklaces">Necklaces & Pendants</option>
                        <option value="earrings">Earrings</option>
                        <option value="bracelets">Bracelets & Bangles</option>
                        <option value="anklets">Anklets & Toe Rings</option>
                        <option value="collections">Collections</option>
                    </select>
                </div>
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

    <!-- Jewelry Grid -->
    <section class="jewelry-archive-grid">
        <div class="container">
            <div class="jewelry-grid" id="jewelry-grid">
                <?php if (have_posts()) : ?>
                    <?php while (have_posts()) : the_post(); ?>
                        <?php
                        $price = get_post_meta(get_the_ID(), '_jewelry_price', true);
                        $material = get_post_meta(get_the_ID(), '_jewelry_material', true);
                        $category = get_post_meta(get_the_ID(), '_jewelry_category', true);
                        ?>
                        <div class="jewelry-card" data-category="<?php echo esc_attr($category); ?>" data-material="<?php echo strtolower($material); ?>" data-price="<?php echo $price; ?>">
                            <div class="jewelry-image">
                                <a href="<?php the_permalink(); ?>">
                                    <?php if (has_post_thumbnail()) : ?>
                                        <?php the_post_thumbnail('jewelry-thumbnail'); ?>
                                    <?php else : ?>
                                        <img src="<?php echo get_template_directory_uri(); ?>/images/placeholder.jpg" alt="<?php the_title(); ?>">
                                    <?php endif; ?>
                                </a>
                                <div class="jewelry-overlay">
                                    <a href="<?php the_permalink(); ?>" class="view-details-btn">View Details</a>
                                    <button class="add-to-wishlist-btn" data-product-id="<?php the_ID(); ?>">
                                        <i class="fas fa-heart"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="jewelry-info">
                                <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                <?php if ($price) : ?>
                                    <p class="jewelry-price">₹<?php echo number_format($price); ?></p>
                                <?php endif; ?>
                                <?php if ($material) : ?>
                                    <p class="jewelry-material"><?php echo esc_html($material); ?></p>
                                <?php endif; ?>
                                <div class="jewelry-actions">
                                    <button class="add-to-cart-btn" data-product-id="<?php the_ID(); ?>">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    <?php endwhile; ?>
                    
                    <!-- Pagination -->
                    <div class="pagination-wrapper">
                        <?php
                        the_posts_pagination(array(
                            'mid_size' => 2,
                            'prev_text' => __('Previous', 'soulspark'),
                            'next_text' => __('Next', 'soulspark'),
                        ));
                        ?>
                    </div>
                <?php else : ?>
                    <div class="no-posts">
                        <h2>No jewelry found</h2>
                        <p>Sorry, no jewelry items were found. Please check back later.</p>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
