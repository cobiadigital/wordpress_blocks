<?php
/**
 * Plugin Name: WordPress Blocks
 * Description: A minimal example plugin that registers a custom Gutenberg block.
 * Version:     0.1.0
 * Author:      cobiadigital
 * License:     GPL-2.0-or-later
 * Text Domain: wordpress-blocks
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'wpb_register_blocks' );

function wpb_register_blocks() {
	register_block_type( __DIR__ . '/blocks/hello' );
}
