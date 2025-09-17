<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php wp_title('|', true, 'right'); ?><?php bloginfo('name'); ?></title>
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- Navigation -->
<nav class="navbar">
    <div class="nav-container">
        <div class="nav-logo">
            <a href="<?php echo home_url(); ?>">
                <h2><?php bloginfo('name'); ?></h2>
            </a>
        </div>
        
        <?php
        wp_nav_menu(array(
            'theme_location' => 'primary',
            'menu_class' => 'nav-menu',
            'container' => false,
            'fallback_cb' => 'soulspark_fallback_menu',
        ));
        ?>
        
        <div class="nav-actions">
            <div class="nav-icons">
                <a href="<?php echo home_url('/search'); ?>" class="nav-icon" title="Search">
                    <i class="fas fa-search"></i>
                </a>
                <a href="<?php echo home_url('/wishlist'); ?>" class="nav-icon" title="Wishlist">
                    <i class="fas fa-heart"></i>
                </a>
                <a href="<?php echo home_url('/cart'); ?>" class="nav-icon" title="Cart">
                    <i class="fas fa-shopping-cart"></i>
                </a>
            </div>
            
            <div class="nav-user">
                <div class="user-dropdown">
                    <button class="user-btn">
                        <i class="fas fa-user"></i>
                        <span>Account</span>
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    <div class="dropdown-menu">
                        <?php if (is_user_logged_in()) : ?>
                            <a href="<?php echo get_permalink(get_option('woocommerce_myaccount_page_id')); ?>" class="dropdown-item">
                                <i class="fas fa-user-circle"></i>
                                My Account
                            </a>
                            <a href="<?php echo wp_logout_url(home_url()); ?>" class="dropdown-item">
                                <i class="fas fa-sign-out-alt"></i>
                                Logout
                            </a>
                        <?php else : ?>
                            <a href="<?php echo get_permalink(get_option('woocommerce_myaccount_page_id')); ?>" class="dropdown-item">
                                <i class="fas fa-sign-in-alt"></i>
                                Sign In
                            </a>
                            <a href="<?php echo get_permalink(get_option('woocommerce_myaccount_page_id')); ?>" class="dropdown-item">
                                <i class="fas fa-user-plus"></i>
                                Sign Up
                            </a>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="hamburger">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
        </div>
    </div>
</nav>

<?php
// Fallback menu function
function soulspark_fallback_menu() {
    echo '<ul class="nav-menu">';
    echo '<li class="nav-item"><a href="' . home_url() . '" class="nav-link">Home</a></li>';
    echo '<li class="nav-item"><a href="' . get_permalink(get_page_by_path('about')) . '" class="nav-link">About Us</a></li>';
    echo '<li class="nav-item jewellery-dropdown">';
    echo '<a href="' . get_permalink(get_page_by_path('jewellery')) . '" class="nav-link">Jewellery <i class="fas fa-chevron-down"></i></a>';
    echo '<div class="dropdown-menu jewellery-menu">';
    echo '<a href="' . get_permalink(get_page_by_path('rings')) . '" class="dropdown-item"><i class="fas fa-ring"></i>Rings</a>';
    echo '<a href="#necklaces" class="dropdown-item"><i class="fas fa-gem"></i>Necklaces & Pendants</a>';
    echo '<a href="#earrings" class="dropdown-item"><i class="fas fa-circle"></i>Earrings</a>';
    echo '<a href="#bracelets" class="dropdown-item"><i class="fas fa-circle-notch"></i>Bracelets & Bangles</a>';
    echo '<a href="#anklets" class="dropdown-item"><i class="fas fa-circle"></i>Anklets & Toe Rings</a>';
    echo '<a href="#collections" class="dropdown-item"><i class="fas fa-layer-group"></i>Collections</a>';
    echo '</div></li>';
    echo '<li class="nav-item genz-dropdown">';
    echo '<a href="' . get_permalink(get_page_by_path('gen-z-collection')) . '" class="nav-link">Gen-Z Collection <i class="fas fa-chevron-down"></i></a>';
    echo '<div class="dropdown-menu genz-menu">';
    echo '<a href="' . get_permalink(get_page_by_path('gen-z-collection')) . '#men" class="dropdown-item"><i class="fas fa-male"></i>Men</a>';
    echo '<a href="' . get_permalink(get_page_by_path('gen-z-collection')) . '#women" class="dropdown-item"><i class="fas fa-female"></i>Women</a>';
    echo '<a href="' . get_permalink(get_page_by_path('gen-z-collection')) . '#kids" class="dropdown-item"><i class="fas fa-child"></i>Kids</a>';
    echo '</div></li>';
    echo '<li class="nav-item"><a href="' . get_permalink(get_page_by_path('contact')) . '" class="nav-link">Contact Us</a></li>';
    echo '</ul>';
}
?>
