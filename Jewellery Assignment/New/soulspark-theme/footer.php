<!-- Footer -->
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-section">
                <h3><?php bloginfo('name'); ?></h3>
                <p>Creating timeless jewellery that celebrates life's precious moments with elegance and craftsmanship.</p>
                <div class="social-links">
                    <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                    <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                    <a href="#" class="social-link"><i class="fab fa-pinterest"></i></a>
                </div>
            </div>
            
            <div class="footer-section">
                <h4>Quick Links</h4>
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'footer',
                    'menu_class' => 'footer-links',
                    'container' => false,
                    'fallback_cb' => 'soulspark_footer_fallback_menu',
                ));
                ?>
            </div>
            
            <div class="footer-section">
                <h4>Customer Service</h4>
                <ul class="footer-links">
                    <li><a href="<?php echo get_permalink(get_page_by_path('shipping-info')); ?>">Shipping Info</a></li>
                    <li><a href="<?php echo get_permalink(get_page_by_path('returns-exchanges')); ?>">Returns & Exchanges</a></li>
                    <li><a href="<?php echo get_permalink(get_page_by_path('jewellery-care')); ?>">Jewellery Care</a></li>
                    <li><a href="<?php echo get_permalink(get_page_by_path('size-guide')); ?>">Size Guide</a></li>
                    <li><a href="<?php echo get_permalink(get_page_by_path('faq')); ?>">FAQ</a></li>
                </ul>
            </div>
            
            <div class="footer-section">
                <h4>Contact Info</h4>
                <div class="contact-info">
                    <p><i class="fas fa-phone"></i> +1 (555) 123-4567</p>
                    <p><i class="fas fa-envelope"></i> <?php echo get_option('admin_email'); ?></p>
                    <p><i class="fas fa-map-marker-alt"></i> 123 Jewelry Street, Luxury District</p>
                </div>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.</p>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>

</body>
</html>

<?php
// Footer fallback menu function
function soulspark_footer_fallback_menu() {
    echo '<ul class="footer-links">';
    echo '<li><a href="' . home_url() . '">Home</a></li>';
    echo '<li><a href="' . get_permalink(get_page_by_path('about')) . '">About Us</a></li>';
    echo '<li><a href="' . get_permalink(get_page_by_path('jewellery')) . '">Jewellery</a></li>';
    echo '<li><a href="' . get_permalink(get_page_by_path('contact')) . '">Contact Us</a></li>';
    echo '</ul>';
}
?>
