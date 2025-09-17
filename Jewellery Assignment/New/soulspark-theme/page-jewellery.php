<?php
/**
 * Template Name: Jewellery Page
 */

get_header(); ?>

<main id="main" class="site-main">
    <!-- Hero Section -->
    <section class="hero-section jewellery-hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1>Our Jewelry Collection</h1>
                <p>Discover our exquisite range of handcrafted jewelry pieces</p>
                <div class="hero-breadcrumb">
                    <a href="<?php echo home_url(); ?>">Home</a>
                    <span>/</span>
                    <span>Jewelry</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Category Navigation -->
    <section class="category-nav">
        <div class="container">
            <div class="category-tabs">
                <button class="category-tab active" data-category="all">All</button>
                <button class="category-tab" data-category="rings">Rings</button>
                <button class="category-tab" data-category="necklaces">Necklaces & Pendants</button>
                <button class="category-tab" data-category="earrings">Earrings</button>
                <button class="category-tab" data-category="bracelets">Bracelets & Bangles</button>
                <button class="category-tab" data-category="anklets">Anklets & Toe Rings</button>
                <button class="category-tab" data-category="collections">Collections</button>
            </div>
        </div>
    </section>

    <!-- Jewelry Categories -->
    <section class="jewelry-categories">
        <div class="container">
            <!-- Rings Category -->
            <div class="category-section" id="rings">
                <div class="category-header">
                    <h2>Rings</h2>
                    <p>Elegant rings for every occasion</p>
                </div>
                <div class="category-grid">
                    <?php
                    $rings_query = soulspark_get_jewelry_by_category('rings', 6);
                    if ($rings_query->have_posts()) :
                        while ($rings_query->have_posts()) : $rings_query->the_post();
                            $price = get_post_meta(get_the_ID(), '_jewelry_price', true);
                            $material = get_post_meta(get_the_ID(), '_jewelry_material', true);
                    ?>
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <?php if (has_post_thumbnail()) : ?>
                                <?php the_post_thumbnail('jewelry-thumbnail'); ?>
                            <?php else : ?>
                                <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (1).jpg" alt="<?php the_title(); ?>">
                            <?php endif; ?>
                            <div class="jewelry-overlay">
                                <button class="view-details-btn" data-product-id="<?php the_ID(); ?>">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3><?php the_title(); ?></h3>
                            <?php if ($price) : ?>
                                <p class="jewelry-price">₹<?php echo number_format($price); ?></p>
                            <?php endif; ?>
                            <?php if ($material) : ?>
                                <p class="jewelry-material"><?php echo esc_html($material); ?></p>
                            <?php endif; ?>
                        </div>
                    </div>
                    <?php
                        endwhile;
                        wp_reset_postdata();
                    else :
                    ?>
                    <!-- Fallback static content -->
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/rings/rings (1).jpg" alt="Elegant Ring">
                            <div class="jewelry-overlay">
                                <button class="view-details-btn">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3>Elegant Silver Ring</h3>
                            <p class="jewelry-price">₹2,500</p>
                            <p class="jewelry-material">Sterling Silver</p>
                        </div>
                    </div>
                    <?php endif; ?>
                </div>
            </div>

            <!-- Necklaces Category -->
            <div class="category-section" id="necklaces">
                <div class="category-header">
                    <h2>Necklaces & Pendants</h2>
                    <p>Stunning necklaces and pendants for every style</p>
                </div>
                <div class="category-grid">
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/jewellery/necklace.jpg" alt="Elegant Necklace">
                            <div class="jewelry-overlay">
                                <button class="view-details-btn">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3>Elegant Pearl Necklace</h3>
                            <p class="jewelry-price">₹8,500</p>
                            <p class="jewelry-material">Pearl & Silver</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Earrings Category -->
            <div class="category-section" id="earrings">
                <div class="category-header">
                    <h2>Earrings</h2>
                    <p>Beautiful earrings to complement your style</p>
                </div>
                <div class="category-grid">
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/jewellery/Earrings.jpg" alt="Diamond Earrings">
                            <div class="jewelry-overlay">
                                <button class="view-details-btn">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3>Diamond Stud Earrings</h3>
                            <p class="jewelry-price">₹12,000</p>
                            <p class="jewelry-material">Diamond & Gold</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bracelets Category -->
            <div class="category-section" id="bracelets">
                <div class="category-header">
                    <h2>Bracelets & Bangles</h2>
                    <p>Charming bracelets and bangles for your wrist</p>
                </div>
                <div class="category-grid">
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/jewellery/bracelets.jpg" alt="Silver Bracelet">
                            <div class="jewelry-overlay">
                                <button class="view-details-btn">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3>Silver Chain Bracelet</h3>
                            <p class="jewelry-price">₹3,200</p>
                            <p class="jewelry-material">Sterling Silver</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Anklets Category -->
            <div class="category-section" id="anklets">
                <div class="category-header">
                    <h2>Anklets & Toe Rings</h2>
                    <p>Delicate anklets and toe rings for your feet</p>
                </div>
                <div class="category-grid">
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/jewellery/anklets.jpg" alt="Silver Anklet">
                            <div class="jewelry-overlay">
                                <button class="view-details-btn">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3>Delicate Silver Anklet</h3>
                            <p class="jewelry-price">₹1,800</p>
                            <p class="jewelry-material">Sterling Silver</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Collections Category -->
            <div class="category-section" id="collections">
                <div class="category-header">
                    <h2>Collections</h2>
                    <p>Curated collections for special occasions</p>
                </div>
                <div class="category-grid">
                    <div class="jewelry-card">
                        <div class="jewelry-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/jewellery/collections.jpg" alt="Jewelry Collection">
                            <div class="jewelry-overlay">
                                <button class="view-details-btn">View Details</button>
                            </div>
                        </div>
                        <div class="jewelry-info">
                            <h3>Wedding Collection Set</h3>
                            <p class="jewelry-price">₹25,000</p>
                            <p class="jewelry-material">Gold & Diamond</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
