<?php
/**
 * Plugin Name: Horse Stop Configurator
 * Plugin URI: https://horsestop.com
 * Description: Embed the Horse Stop Configurator in your WordPress site
 * Version: 1.0.0
 * Author: Horse Stop
 * Author URI: https://horsestop.com
 * License: GPL2
 */

if (!defined('ABSPATH')) exit;

class HorseStopConfigurator {
    const SHORTCODE = 'horse_stop_configurator';
    const EMBED_URL = 'https://your-domain.com/embed'; // Change this to your actual URL
    
    public function __construct() {
        add_shortcode(self::SHORTCODE, [$this, 'shortcode_callback']);
        add_action('wp_enqueue_scripts', [$this, 'enqueue_embed_script']);
    }
    
    public function shortcode_callback($atts = []) {
        $atts = shortcode_atts([
            'height' => '800px',
            'url' => self::EMBED_URL,
        ], $atts, self::SHORTCODE);
        
        return sprintf(
            '<div class="horse-stop-configurator" data-url="%s" style="min-height: %s;"></div>',
            esc_url($atts['url']),
            esc_attr($atts['height'])
        );
    }
    
    public function enqueue_embed_script() {
        wp_enqueue_script(
            'horse-stop-embed',
            self::EMBED_URL . '/embed-script.js',
            [],
            '1.0.0',
            true
        );
    }
}

new HorseStopConfigurator();
