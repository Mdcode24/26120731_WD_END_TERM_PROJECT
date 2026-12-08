<?php

if (!defined('ABSPATH')) {
    exit;
}

// 1. Register Custom Post Type: Wholesale Products
function glowpro_register_product_cpt()
{
    $labels = [
        'name'          => 'Wholesale Products',
        'singular_name' => 'Wholesale Product',
        'add_new_item'  => 'Add New Wholesale Product',
        'edit_item'     => 'Edit Product',
    ];

    $args = [
        'labels'       => $labels,
        'public'       => true,
        'has_archive'  => true,
        'menu_icon'    => 'dashicons-store',
        'supports'     => ['title', 'editor', 'thumbnail'],
        'show_in_rest' => true,
    ];

    register_post_type('wholesale_product', $args);
}
add_action('init', 'glowpro_register_product_cpt');

// 2. Register Taxonomy: Product Categories
function glowpro_register_product_taxonomy()
{
    register_taxonomy(
        'wholesale_category',
        'wholesale_product',
        [
            'label'        => 'Categories',
            'rewrite'      => ['slug' => 'wholesale-category'],
            'hierarchical' => true,
            'show_in_rest' => true,
        ]
    );
}
add_action('init', 'glowpro_register_product_taxonomy');

// 3. Register Custom Post Type: Salon Orders & Tickets
function glowpro_register_order_cpt()
{
    $args = [
        'labels'       => ['name' => 'Salon Orders & Tickets'],
        'public'       => false,
        'show_ui'      => true,
        'menu_icon'    => 'dashicons-tickets-alt',
        'supports'     => ['title'],
        'show_in_rest' => false,
    ];

    register_post_type('salon_order', $args);
}
add_action('init', 'glowpro_register_order_cpt');

// 4. Add Wholesale Meta Box for Products
function glowpro_add_product_meta_boxes()
{
    add_meta_box(
        'glowpro_product_details',
        'Wholesale Details',
        'glowpro_render_product_meta_box',
        'wholesale_product',
        'normal',
        'default'
    );
}
add_action('add_meta_boxes', 'glowpro_add_product_meta_boxes');

function glowpro_render_product_meta_box($post)
{
    wp_nonce_field('glowpro_save_product_meta', 'glowpro_product_nonce');

    $price      = get_post_meta($post->ID, '_wholesale_price', true);
    $stock      = get_post_meta($post->ID, '_wholesale_stock', true);
    $discount   = get_post_meta($post->ID, '_wholesale_discount', true);
    $wholesaler = get_post_meta($post->ID, '_wholesaler_name', true);
    ?>
    <p>
        <label for="glowpro_price"><strong>Price (₹):</strong></label><br>
        <input type="number" id="glowpro_price" name="glowpro_price" value="<?php echo esc_attr($price); ?>" class="regular-text">
    </p>
    <p>
        <label for="glowpro_stock"><strong>Stock Quantity:</strong></label><br>
        <input type="number" id="glowpro_stock" name="glowpro_stock" value="<?php echo esc_attr($stock); ?>" class="regular-text">
    </p>
    <p>
        <label for="glowpro_discount"><strong>Offer / Discount Label:</strong></label><br>
        <input type="text" id="glowpro_discount" name="glowpro_discount" value="<?php echo esc_attr($discount); ?>" class="regular-text">
    </p>
    <p>
        <label for="glowpro_wholesaler"><strong>Wholesaler Name:</strong></label><br>
        <input type="text" id="glowpro_wholesaler" name="glowpro_wholesaler" value="<?php echo esc_attr($wholesaler); ?>" class="regular-text">
    </p>
    <?php
}

function glowpro_save_product_meta($post_id)
{
    if (!isset($_POST['glowpro_product_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['glowpro_product_nonce'])), 'glowpro_save_product_meta')) {
        return;
    }

    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }

    if (!current_user_can('edit_post', $post_id)) {
        return;
    }

    if (isset($_POST['glowpro_price'])) {
        update_post_meta($post_id, '_wholesale_price', sanitize_text_field(wp_unslash($_POST['glowpro_price'])));
    }
    if (isset($_POST['glowpro_stock'])) {
        update_post_meta($post_id, '_wholesale_stock', absint($_POST['glowpro_stock']));
    }
    if (isset($_POST['glowpro_discount'])) {
        update_post_meta($post_id, '_wholesale_discount', sanitize_text_field(wp_unslash($_POST['glowpro_discount'])));
    }
    if (isset($_POST['glowpro_wholesaler'])) {
        update_post_meta($post_id, '_wholesaler_name', sanitize_text_field(wp_unslash($_POST['glowpro_wholesaler'])));
    }
}
add_action('save_post_wholesale_product', 'glowpro_save_product_meta');

// 5. REST API Endpoint to Fetch Products
function glowpro_register_api_routes()
{
    register_rest_route('glowpro/v1', '/products', [
        'methods'             => 'GET',
        'callback'            => 'glowpro_get_products_api',
        'permission_callback' => '__return_true',
    ]);
}
add_action('rest_api_init', 'glowpro_register_api_routes');

function glowpro_get_products_api()
{
    $posts = get_posts([
        'post_type'      => 'wholesale_product',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    ]);

    $data = [];
    foreach ($posts as $post) {
        $thumb_url = get_the_post_thumbnail_url($post->ID, 'medium');
        $data[]    = [
            'id'         => $post->ID,
            'title'      => get_the_title($post->ID),
            'price'      => (float) get_post_meta($post->ID, '_wholesale_price', true),
            'stock'      => (int) get_post_meta($post->ID, '_wholesale_stock', true),
            'discount'   => get_post_meta($post->ID, '_wholesale_discount', true),
            'wholesaler' => get_post_meta($post->ID, '_wholesaler_name', true),
            'image'      => $thumb_url ? $thumb_url : 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
        ];
    }

    return rest_ensure_response($data);
}