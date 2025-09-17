<?php
/**
 * Template for displaying single jewelry items
 */

get_header(); ?>

<main id="main" class="site-main">
    <?php while (have_posts()) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
            <!-- Hero Section -->
            <section class="jewelry-hero">
                <div class="container">
                    <div class="jewelry-hero-content">
                        <div class="jewelry-images">
                            <?php if (has_post_thumbnail()) : ?>
                                <div class="main-image">
                                    <?php the_post_thumbnail('jewelry-large'); ?>
                                </div>
                            <?php endif; ?>
                        </div>
                        
                        <div class="jewelry-details">
                            <h1 class="jewelry-title"><?php the_title(); ?></h1>
                            
                            <?php
                            $price = get_post_meta(get_the_ID(), '_jewelry_price', true);
                            $material = get_post_meta(get_the_ID(), '_jewelry_material', true);
                            $category = get_post_meta(get_the_ID(), '_jewelry_category', true);
                            ?>
                            
                            <?php if ($price) : ?>
                                <div class="jewelry-price">
                                    <span class="price">₹<?php echo number_format($price); ?></span>
                                </div>
                            <?php endif; ?>
                            
                            <div class="jewelry-meta">
                                <?php if ($material) : ?>
                                    <div class="meta-item">
                                        <strong>Material:</strong> <?php echo esc_html($material); ?>
                                    </div>
                                <?php endif; ?>
                                
                                <?php if ($category) : ?>
                                    <div class="meta-item">
                                        <strong>Category:</strong> <?php echo esc_html(ucfirst($category)); ?>
                                    </div>
                                <?php endif; ?>
                            </div>
                            
                            <div class="jewelry-description">
                                <?php the_content(); ?>
                            </div>
                            
                            <div class="jewelry-actions">
                                <button class="add-to-cart-btn" data-product-id="<?php the_ID(); ?>">
                                    <i class="fas fa-shopping-cart"></i>
                                    Add to Cart
                                </button>
                                <button class="add-to-wishlist-btn" data-product-id="<?php the_ID(); ?>">
                                    <i class="fas fa-heart"></i>
                                    Add to Wishlist
                                </button>
                            </div>
                            
                            <div class="jewelry-features">
                                <div class="feature-item">
                                    <i class="fas fa-shipping-fast"></i>
                                    <span>Free Shipping</span>
                                </div>
                                <div class="feature-item">
                                    <i class="fas fa-undo"></i>
                                    <span>30 Days Return</span>
                                </div>
                                <div class="feature-item">
                                    <i class="fas fa-shield-alt"></i>
                                    <span>1 Year Warranty</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Related Products -->
            <section class="related-products">
                <div class="container">
                    <h2>Related Products</h2>
                    <div class="related-grid">
                        <?php
                        $related_query = new WP_Query(array(
                            'post_type' => 'jewelry',
                            'posts_per_page' => 4,
                            'post__not_in' => array(get_the_ID()),
                            'meta_query' => array(
                                array(
                                    'key' => '_jewelry_category',
                                    'value' => $category,
                                    'compare' => '='
                                )
                            )
                        ));
                        
                        if ($related_query->have_posts()) :
                            while ($related_query->have_posts()) : $related_query->the_post();
                                $related_price = get_post_meta(get_the_ID(), '_jewelry_price', true);
                        ?>
                        <div class="related-card">
                            <div class="related-image">
                                <a href="<?php the_permalink(); ?>">
                                    <?php if (has_post_thumbnail()) : ?>
                                        <?php the_post_thumbnail('jewelry-thumbnail'); ?>
                                    <?php else : ?>
                                        <img src="<?php echo get_template_directory_uri(); ?>/images/placeholder.jpg" alt="<?php the_title(); ?>">
                                    <?php endif; ?>
                                </a>
                            </div>
                            <div class="related-info">
                                <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                <?php if ($related_price) : ?>
                                    <p class="related-price">₹<?php echo number_format($related_price); ?></p>
                                <?php endif; ?>
                            </div>
                        </div>
                        <?php
                            endwhile;
                            wp_reset_postdata();
                        endif;
                        ?>
                    </div>
                </div>
            </section>
        </article>
    <?php endwhile; ?>
</main>

<?php get_footer(); ?>
