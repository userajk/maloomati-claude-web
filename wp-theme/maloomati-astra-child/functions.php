<?php
/**
 * Maloomati Astra Child Theme Functions
 */

// Enqueue parent + child styles and Google Fonts
add_action('wp_enqueue_scripts', function() {
    wp_enqueue_style(
        'maloomati-google-fonts',
        'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'maloomati-material-icons',
        'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block',
        [],
        null
    );

    wp_enqueue_style('astra-theme-css', get_template_directory_uri() . '/style.css');

    wp_enqueue_style(
        'maloomati-child-style',
        get_stylesheet_uri(),
        ['astra-theme-css'],
        wp_get_theme()->get('Version')
    );
});

// JSON-LD Schema: Organization + WebSite (front page)
add_action('wp_head', function() {
    if (is_front_page()) {
        $logo = get_site_icon_url(512);
        if (!$logo) {
            $logo = get_stylesheet_directory_uri() . '/assets/icon-512.png';
        }

        $org = [
            '@context' => 'https://schema.org',
            '@type' => 'EducationalOrganization',
            '@id' => home_url('/#organization'),
            'name' => html_entity_decode('معلوماتی - Maloomati'),
            'url' => home_url('/'),
            'logo' => $logo,
            'description' => html_entity_decode('ڈیجیٹل اور فنی ہنر سیکھنے کا اردو پلیٹ فارم'),
            'inLanguage' => 'ur',
        ];
        echo '<script type="application/ld+json">' . wp_json_encode($org, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "</script>\n";

        $website = [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            '@id' => home_url('/#website'),
            'name' => html_entity_decode('معلوماتی'),
            'url' => home_url('/'),
            'inLanguage' => 'ur',
            'publisher' => ['@id' => home_url('/#organization')],
            'potentialAction' => [
                '@type' => 'SearchAction',
                'target' => [
                    '@type' => 'EntryPoint',
                    'urlTemplate' => home_url('/?s={search_term_string}'),
                ],
                'query-input' => 'required name=search_term_string',
            ],
        ];
        echo '<script type="application/ld+json">' . wp_json_encode($website, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "</script>\n";
    }
});

// JSON-LD Schema: Article (single posts)
add_action('wp_head', function() {
    if (is_single()) {
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'Article',
            'headline' => get_the_title(),
            'datePublished' => get_the_date('c'),
            'dateModified' => get_the_modified_date('c'),
            'author' => [
                '@type' => 'Person',
                'name' => get_the_author(),
            ],
            'publisher' => [
                '@type' => 'Organization',
                'name' => html_entity_decode('معلوماتی'),
                'url' => home_url('/'),
                'logo' => [
                    '@type' => 'ImageObject',
                    'url' => get_site_icon_url(512) ?: (get_stylesheet_directory_uri() . '/assets/icon-512.png'),
                ],
            ],
            'inLanguage' => 'ur',
            'mainEntityOfPage' => get_permalink(),
        ];
        $excerpt = has_excerpt() ? get_the_excerpt() : wp_trim_words(wp_strip_all_tags(get_the_content()), 30, '');
        if ($excerpt) {
            $schema['description'] = html_entity_decode($excerpt);
        }
        $thumb = get_the_post_thumbnail_url(get_the_ID(), 'full');
        // Google requires an image for Article rich results; fall back to the site logo.
        $schema['image'] = $thumb ?: (get_site_icon_url(512) ?: (get_stylesheet_directory_uri() . '/assets/icon-512.png'));
        echo '<script type="application/ld+json">' . wp_json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "</script>\n";
    }
});

// JSON-LD Schema: BreadcrumbList
add_action('wp_head', function() {
    if (is_front_page()) return;

    $items = [];
    $items[] = [
        '@type' => 'ListItem',
        'position' => 1,
        'name' => html_entity_decode('ہوم'),
        'item' => home_url('/'),
    ];

    if (is_single()) {
        $cats = get_the_category();
        if ($cats) {
            $items[] = [
                '@type' => 'ListItem',
                'position' => 2,
                'name' => $cats[0]->name,
                'item' => get_category_link($cats[0]->term_id),
            ];
        }
        $items[] = [
            '@type' => 'ListItem',
            'position' => count($items) + 1,
            'name' => get_the_title(),
        ];
    } elseif (is_page()) {
        $items[] = [
            '@type' => 'ListItem',
            'position' => 2,
            'name' => get_the_title(),
        ];
    } elseif (is_category()) {
        $items[] = [
            '@type' => 'ListItem',
            'position' => 2,
            'name' => single_cat_title('', false),
        ];
    }

    $schema = [
        '@context' => 'https://schema.org',
        '@type' => 'BreadcrumbList',
        'itemListElement' => $items,
    ];
    echo '<script type="application/ld+json">' . wp_json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "</script>\n";
});

// Open Graph meta tags
add_action('wp_head', function() {
    echo "<meta property=\"og:locale\" content=\"ur_PK\" />\n";
    echo "<meta property=\"og:site_name\" content=\"معلوماتی\" />\n";

    if (is_single() || is_page()) {
        echo "<meta property=\"og:type\" content=\"article\" />\n";
        echo '<meta property="og:title" content="' . esc_attr(get_the_title()) . "\" />\n";
        echo '<meta property="og:url" content="' . esc_url(get_permalink()) . "\" />\n";
        $thumb = get_the_post_thumbnail_url(get_the_ID(), 'large');
        if ($thumb) {
            echo '<meta property="og:image" content="' . esc_url($thumb) . "\" />\n";
        }
        if (has_excerpt()) {
            echo '<meta property="og:description" content="' . esc_attr(get_the_excerpt()) . "\" />\n";
        }
    } else {
        echo "<meta property=\"og:type\" content=\"website\" />\n";
        echo "<meta property=\"og:title\" content=\"معلوماتی - ڈیجیٹل اور فنی ہنر سیکھنے کا اردو پلیٹ فارم\" />\n";
        echo '<meta property="og:url" content="' . esc_url(home_url('/')) . "\" />\n";
        echo "<meta property=\"og:description\" content=\"ڈیجیٹل اور فنی ہنر سیکھنے کا قابل اعتماد اردو پلیٹ فارم\" />\n";
    }
});

// Meta description (length-controlled, ~155 chars) — avoids "description too long"
add_action('wp_head', function() {
    $desc = '';

    if (is_front_page()) {
        $desc = 'معلوماتی پر ڈیجیٹل اور فنی ہنر آسان اردو میں، مرحلہ وار اسباق کے ساتھ سیکھیں۔ فری لانسنگ، گرافک ڈیزائن، سولر ٹیکنیشن اور مزید۔';
    } elseif (is_singular()) {
        if (has_excerpt()) {
            $desc = get_the_excerpt();
        } else {
            $desc = wp_trim_words(wp_strip_all_tags(get_the_content()), 30, '');
        }
    } elseif (is_category() || is_tag() || is_tax()) {
        $desc = wp_strip_all_tags(term_description());
        if (!$desc) {
            $desc = single_term_title('', false) . ' — ' . get_bloginfo('name');
        }
    } elseif (is_search()) {
        $desc = get_bloginfo('name');
    }

    $desc = trim(preg_replace('/\s+/u', ' ', html_entity_decode(wp_strip_all_tags($desc))));
    if ($desc === '') {
        return;
    }
    // Clamp to a search-friendly length without cutting mid-word.
    if (mb_strlen($desc) > 160) {
        $desc = mb_substr($desc, 0, 157);
        $space = mb_strrpos($desc, ' ');
        if ($space && $space > 100) {
            $desc = mb_substr($desc, 0, $space);
        }
        $desc = rtrim($desc) . '…';
    }
    echo '<meta name="description" content="' . esc_attr($desc) . "\" />\n";
    echo '<meta property="og:description" content="' . esc_attr($desc) . "\" />\n";
}, 1);

// Robots meta — protect crawl budget on thin/duplicate archives
add_action('wp_head', function() {
    $noindex = false;

    if (is_search() || is_author() || is_date() || is_paged()) {
        $noindex = true;
    }
    // Attachment pages have no SEO value.
    if (is_attachment()) {
        $noindex = true;
    }

    echo '<meta name="robots" content="' . ($noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large') . "\" />\n";
}, 1);

// Favicon / site icon links (matches the Maloomati brand mark)
add_action('wp_head', function() {
    $base = get_stylesheet_directory_uri() . '/assets';
    if (has_site_icon()) {
        return; // WordPress already outputs icon links.
    }
    echo '<link rel="icon" type="image/svg+xml" href="' . esc_url($base . '/favicon.svg') . "\" />\n";
    echo '<link rel="apple-touch-icon" href="' . esc_url($base . '/apple-touch-icon.png') . "\" />\n";
    echo '<meta name="theme-color" content="#173F35" />' . "\n";
}, 2);

// REST API CORS for React frontend
add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        $origin = get_http_origin();
        if ($origin) {
            header('Access-Control-Allow-Origin: ' . esc_url_raw($origin));
        }
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Authorization, X-WP-Nonce, Content-Type');
        return $value;
    });
}, 15);

// Theme setup
add_action('after_setup_theme', function() {
    add_theme_support('post-thumbnails');
    set_post_thumbnail_size(800, 400, true);
    add_image_size('blog-card', 400, 250, true);
    add_image_size('blog-hero', 1200, 500, true);
});

// Custom excerpt
add_filter('excerpt_length', function() { return 30; });
add_filter('excerpt_more', function() {
    return '... <a class="more-link" href="' . get_permalink() . '">' . esc_html('مزید پڑھیں') . ' &larr;</a>';
});

// Custom robots.txt
add_filter('robots_txt', function($output, $public) {
    $output  = "User-agent: *\n";
    $output .= "Allow: /\n";
    $output .= "Allow: /wp-admin/admin-ajax.php\n";
    $output .= "Disallow: /wp-admin/\n";
    $output .= "Disallow: /wp-includes/\n";
    $output .= "Disallow: /wp-content/plugins/\n";
    $output .= "Disallow: /wp-json/wp/v2/users\n";
    // Protect crawl budget: block search, filters, feeds and comment noise.
    $output .= "Disallow: /?s=\n";
    $output .= "Disallow: /search/\n";
    $output .= "Disallow: /*?replytocom=\n";
    $output .= "Disallow: /*/feed/\n";
    $output .= "Disallow: /*/trackback/\n";
    $output .= "Disallow: /*?attachment_id=\n\n";
    $output .= "# Sitemaps\n";
    $output .= "Sitemap: " . home_url('/wp-sitemap.xml') . "\n";
    return $output;
}, 10, 2);

// Clean up wp_head
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wp_shortlink_wp_head');
