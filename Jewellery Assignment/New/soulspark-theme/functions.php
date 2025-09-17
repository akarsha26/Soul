<?php
/**
 * SoulSpark Theme Functions
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Theme setup
function soulspark_theme_setup() {
    // Add theme support
    add_theme_support('post-thumbnails');
    add_theme_support('title-tag');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'soulspark'),
        'footer' => __('Footer Menu', 'soulspark'),
    ));
}
add_action('after_setup_theme', 'soulspark_theme_setup');

// Enqueue scripts and styles
function soulspark_scripts() {
    // Enqueue styles
    wp_enqueue_style('soulspark-style', get_stylesheet_uri(), array(), '1.0.0');
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap', array(), null);
    wp_enqueue_style('font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css', array(), '6.0.0');
    
    // Enqueue scripts
    wp_enqueue_script('soulspark-script', get_template_directory_uri() . '/js/script.js', array('jquery'), '1.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('soulspark-script', 'soulspark_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('soulspark_nonce')
    ));
}
add_action('wp_enqueue_scripts', 'soulspark_scripts');

// Register widget areas
function soulspark_widgets_init() {
    register_sidebar(array(
        'name'          => __('Sidebar', 'soulspark'),
        'id'            => 'sidebar-1',
        'description'   => __('Add widgets here.', 'soulspark'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Widgets', 'soulspark'),
        'id'            => 'footer-widgets',
        'description'   => __('Add footer widgets here.', 'soulspark'),
        'before_widget' => '<div id="%1$s" class="footer-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="footer-widget-title">',
        'after_title'   => '</h4>',
    ));
}
add_action('widgets_init', 'soulspark_widgets_init');

// Custom post type for jewelry products
function soulspark_register_jewelry_post_type() {
    $labels = array(
        'name'                  => _x('Jewelry', 'Post type general name', 'soulspark'),
        'singular_name'         => _x('Jewelry Item', 'Post type singular name', 'soulspark'),
        'menu_name'             => _x('Jewelry', 'Admin Menu text', 'soulspark'),
        'name_admin_bar'        => _x('Jewelry Item', 'Add New on Toolbar', 'soulspark'),
        'add_new'               => __('Add New', 'soulspark'),
        'add_new_item'          => __('Add New Jewelry Item', 'soulspark'),
        'new_item'              => __('New Jewelry Item', 'soulspark'),
        'edit_item'             => __('Edit Jewelry Item', 'soulspark'),
        'view_item'             => __('View Jewelry Item', 'soulspark'),
        'all_items'             => __('All Jewelry', 'soulspark'),
        'search_items'          => __('Search Jewelry', 'soulspark'),
        'parent_item_colon'     => __('Parent Jewelry:', 'soulspark'),
        'not_found'             => __('No jewelry found.', 'soulspark'),
        'not_found_in_trash'    => __('No jewelry found in Trash.', 'soulspark'),
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array('slug' => 'jewelry'),
        'capability_type'    => 'post',
        'has_archive'        => true,
        'hierarchical'       => false,
        'menu_position'      => null,
        'menu_icon'          => 'dashicons-gem',
        'supports'           => array('title', 'editor', 'thumbnail', 'excerpt'),
    );

    register_post_type('jewelry', $args);
}
add_action('init', 'soulspark_register_jewelry_post_type');

// Add custom fields for jewelry
function soulspark_add_jewelry_meta_boxes() {
    add_meta_box(
        'jewelry_details',
        __('Jewelry Details', 'soulspark'),
        'soulspark_jewelry_details_callback',
        'jewelry',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'soulspark_add_jewelry_meta_boxes');

function soulspark_jewelry_details_callback($post) {
    wp_nonce_field('soulspark_save_jewelry_details', 'soulspark_jewelry_details_nonce');
    
    $price = get_post_meta($post->ID, '_jewelry_price', true);
    $material = get_post_meta($post->ID, '_jewelry_material', true);
    $category = get_post_meta($post->ID, '_jewelry_category', true);
    
    echo '<table class="form-table">';
    echo '<tr><th><label for="jewelry_price">Price (₹)</label></th>';
    echo '<td><input type="number" id="jewelry_price" name="jewelry_price" value="' . esc_attr($price) . '" /></td></tr>';
    echo '<tr><th><label for="jewelry_material">Material</label></th>';
    echo '<td><input type="text" id="jewelry_material" name="jewelry_material" value="' . esc_attr($material) . '" /></td></tr>';
    echo '<tr><th><label for="jewelry_category">Category</label></th>';
    echo '<td><select id="jewelry_category" name="jewelry_category">';
    echo '<option value="rings"' . selected($category, 'rings', false) . '>Rings</option>';
    echo '<option value="necklaces"' . selected($category, 'necklaces', false) . '>Necklaces & Pendants</option>';
    echo '<option value="earrings"' . selected($category, 'earrings', false) . '>Earrings</option>';
    echo '<option value="bracelets"' . selected($category, 'bracelets', false) . '>Bracelets & Bangles</option>';
    echo '<option value="anklets"' . selected($category, 'anklets', false) . '>Anklets & Toe Rings</option>';
    echo '<option value="collections"' . selected($category, 'collections', false) . '>Collections</option>';
    echo '</select></td></tr>';
    echo '</table>';
}

function soulspark_save_jewelry_details($post_id) {
    if (!isset($_POST['soulspark_jewelry_details_nonce']) || 
        !wp_verify_nonce($_POST['soulspark_jewelry_details_nonce'], 'soulspark_save_jewelry_details')) {
        return;
    }

    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }

    if (isset($_POST['post_type']) && 'jewelry' == $_POST['post_type']) {
        if (!current_user_can('edit_page', $post_id)) {
            return;
        }
    } else {
        if (!current_user_can('edit_post', $post_id)) {
            return;
        }
    }

    if (isset($_POST['jewelry_price'])) {
        update_post_meta($post_id, '_jewelry_price', sanitize_text_field($_POST['jewelry_price']));
    }
    if (isset($_POST['jewelry_material'])) {
        update_post_meta($post_id, '_jewelry_material', sanitize_text_field($_POST['jewelry_material']));
    }
    if (isset($_POST['jewelry_category'])) {
        update_post_meta($post_id, '_jewelry_category', sanitize_text_field($_POST['jewelry_category']));
    }
}
add_action('save_post', 'soulspark_save_jewelry_details');

// Customize excerpt length
function soulspark_excerpt_length($length) {
    return 20;
}
add_filter('excerpt_length', 'soulspark_excerpt_length');

// Add custom image sizes
function soulspark_custom_image_sizes() {
    add_image_size('jewelry-thumbnail', 300, 300, true);
    add_image_size('jewelry-large', 600, 600, true);
}
add_action('after_setup_theme', 'soulspark_custom_image_sizes');

// AJAX handler for product interactions
function soulspark_ajax_add_to_wishlist() {
    check_ajax_referer('soulspark_nonce', 'nonce');
    
    $product_id = intval($_POST['product_id']);
    $user_id = get_current_user_id();
    
    if ($user_id && $product_id) {
        $wishlist = get_user_meta($user_id, 'jewelry_wishlist', true);
        if (!is_array($wishlist)) {
            $wishlist = array();
        }
        
        if (!in_array($product_id, $wishlist)) {
            $wishlist[] = $product_id;
            update_user_meta($user_id, 'jewelry_wishlist', $wishlist);
            wp_send_json_success('Added to wishlist');
        } else {
            wp_send_json_error('Already in wishlist');
        }
    } else {
        wp_send_json_error('Invalid request');
    }
}
add_action('wp_ajax_add_to_wishlist', 'soulspark_ajax_add_to_wishlist');
add_action('wp_ajax_nopriv_add_to_wishlist', 'soulspark_ajax_add_to_wishlist');

// Helper function to get jewelry by category
function soulspark_get_jewelry_by_category($category, $limit = -1) {
    $args = array(
        'post_type' => 'jewelry',
        'posts_per_page' => $limit,
        'meta_query' => array(
            array(
                'key' => '_jewelry_category',
                'value' => $category,
                'compare' => '='
            )
        )
    );
    
    return new WP_Query($args);
}

// Add theme customizer options
function soulspark_customize_register($wp_customize) {
    // Hero Section
    $wp_customize->add_section('soulspark_hero', array(
        'title' => __('Hero Section', 'soulspark'),
        'priority' => 30,
    ));
    
    $wp_customize->add_setting('hero_title', array(
        'default' => 'Crafted for You',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('hero_title', array(
        'label' => __('Hero Title', 'soulspark'),
        'section' => 'soulspark_hero',
        'type' => 'text',
    ));
    
    $wp_customize->add_setting('hero_subtitle', array(
        'default' => 'Discover our exquisite collection of handcrafted jewellery that celebrates your unique style and precious moments',
        'sanitize_callback' => 'sanitize_textarea_field',
    ));
    
    $wp_customize->add_control('hero_subtitle', array(
        'label' => __('Hero Subtitle', 'soulspark'),
        'section' => 'soulspark_hero',
        'type' => 'textarea',
    ));
}
add_action('customize_register', 'soulspark_customize_register');
?>
