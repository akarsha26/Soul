<?php
/**
 * The main template file
 */

get_header(); ?>

<main id="main" class="site-main">
    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-container">
            <div class="hero-content">
                <h1 class="hero-title"><?php echo get_theme_mod('hero_title', 'Crafted for You'); ?></h1>
                <p class="hero-subtitle"><?php echo get_theme_mod('hero_subtitle', 'Discover our exquisite collection of handcrafted jewellery that celebrates your unique style and precious moments'); ?></p>
                <div class="hero-buttons">
                    <a href="#jewellery" class="cta-button primary">Explore Collection</a>
                    <a href="<?php echo get_permalink(get_page_by_path('about')); ?>" class="cta-button secondary">View Gallery</a>
                </div>
            </div>
            <div class="hero-images">
                <div class="floating-image image-1">
                    <img src="<?php echo get_template_directory_uri(); ?>/images/Couple.jpg" alt="Couple with Jewellery">
                </div>
                <div class="floating-image image-2">
                    <img src="<?php echo get_template_directory_uri(); ?>/images/Home.jpg" alt="Jewellery Collection">
                </div>
                <div class="floating-image image-3">
                    <img src="<?php echo get_template_directory_uri(); ?>/images/last.jpg" alt="Elegant Jewellery">
                </div>
            </div>
        </div>
    </section>

    <!-- Highlights Section -->
    <section class="highlights">
        <div class="container">
            <div class="section-header">
                <h2>Our Speciality</h2>
                <p>Discover what makes our jewellery truly exceptional</p>
            </div>
            
            <div class="highlights-cards">
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-gem"></i>
                    </div>
                    <h3>Handcrafted Designs</h3>
                    <p>Each piece is meticulously crafted by skilled artisans, ensuring unique and timeless designs that tell your story.</p>
                </div>
                
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-certificate"></i>
                    </div>
                    <h3>Certified Quality</h3>
                    <p>Our jewellery comes with authentic certification, guaranteeing the finest materials and exceptional craftsmanship.</p>
                </div>
                
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-palette"></i>
                    </div>
                    <h3>Custom Orders</h3>
                    <p>Create your dream piece with our bespoke jewellery service, tailored to your personal style and preferences.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Our Promises Section -->
    <section class="our-promises-section">
        <div class="container">
            <div class="section-header">
                <h2>Our Promises</h2>
                <p>Experience the difference with our commitment to quality, service, and your satisfaction</p>
            </div>
            
            <div class="promises-grid">
                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-gem"></i>
                    </div>
                    <h3>Certified Natural Diamonds</h3>
                </div>

                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-store"></i>
                    </div>
                    <h3>Lifetime Exchange in 200+ Stores</h3>
                </div>

                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-gift"></i>
                    </div>
                    <h3>30 Days Return</h3>
                </div>

                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-truck"></i>
                    </div>
                    <h3>Free Shipping</h3>
                </div>

                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3>1 Year Warranty</h3>
                </div>

                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-certificate"></i>
                    </div>
                    <h3>BIS Hallmarked</h3>
                </div>

                <div class="promise-item">
                    <div class="promise-circle">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h3>Trusted by Buyers</h3>
                </div>
            </div>
        </div>
    </section>

    <!-- Product Grid Section -->
    <section id="jewellery" class="product-grid-section">
        <div class="container">
            <div class="section-header">
                <h2>Our Collection</h2>
                <p>Discover our exquisite range of handcrafted jewellery pieces</p>
            </div>
            
            <div class="product-grid">
                <?php
                $jewelry_query = new WP_Query(array(
                    'post_type' => 'jewelry',
                    'posts_per_page' => 8,
                    'post_status' => 'publish'
                ));
                
                if ($jewelry_query->have_posts()) :
                    while ($jewelry_query->have_posts()) : $jewelry_query->the_post();
                        $price = get_post_meta(get_the_ID(), '_jewelry_price', true);
                        $material = get_post_meta(get_the_ID(), '_jewelry_material', true);
                        $category = get_post_meta(get_the_ID(), '_jewelry_category', true);
                ?>
                <div class="product-card">
                    <div class="product-image">
                        <?php if (has_post_thumbnail()) : ?>
                            <?php the_post_thumbnail('jewelry-thumbnail'); ?>
                        <?php else : ?>
                            <img src="<?php echo get_template_directory_uri(); ?>/images/placeholder.jpg" alt="<?php the_title(); ?>">
                        <?php endif; ?>
                        <div class="product-overlay">
                            <button class="view-details-btn" data-product-id="<?php the_ID(); ?>">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name"><?php the_title(); ?></h3>
                        <?php if ($price) : ?>
                            <p class="product-price">₹<?php echo number_format($price); ?></p>
                        <?php endif; ?>
                        <?php if ($material) : ?>
                            <p class="product-material"><?php echo esc_html($material); ?></p>
                        <?php endif; ?>
                    </div>
                </div>
                <?php
                    endwhile;
                    wp_reset_postdata();
                else :
                ?>
                <!-- Fallback to static images if no jewelry posts -->
                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/rings.jpg" alt="Elegant Ring Collection">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Elegant Ring Collection</h3>
                    </div>
                </div>

                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/Saphire Pendent.jpg" alt="Blue Sapphire Pendant">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Blue Sapphire Pendant</h3>
                    </div>
                </div>

                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/diamond stud earrings.jpg" alt="Pearls Chain">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Charming Studs</h3>
                    </div>
                </div>

                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/Bracelete.jpg" alt="Charming Silver Bracelet">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Stunning Silver Bracelet</h3>
                    </div>
                </div>

                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/classic silver ring.jpg" alt="Chain">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Elegant Silver Chain</h3>
                    </div>
                </div>

                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/ruby soliatre ring.jpg" alt="Stunning Ruby Solitaire">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Stunning Ruby Solitaire</h3>
                    </div>
                </div>

                <div class="product-card">
                    <div class="product-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/images/Classics.jpg" alt="Classics">
                        <div class="product-overlay">
                            <button class="view-details-btn">View Details</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">Classics</h3>
                    </div>
                </div>
                <?php endif; ?>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
