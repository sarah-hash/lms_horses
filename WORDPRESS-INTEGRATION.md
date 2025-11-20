# Horse Stop Configurator - WordPress Integration Guide

## Installation Methods

### Option 1: WordPress Plugin (Recommended)

1. Download the `wordpress-plugin.php` file
2. Go to WordPress Admin > Plugins > Add New > Upload Plugin
3. Upload the file and activate it
4. Add this shortcode to any page or post:

\`\`\`
[horse_stop_configurator]
\`\`\`

Optional shortcode parameters:
\`\`\`
[horse_stop_configurator height="900px" url="https://your-domain.com/embed"]
\`\`\`

### Option 2: Manual Script Embedding

1. Add this to your WordPress theme header or footer (in `wp-content/themes/your-theme/header.php` or footer.php):

\`\`\`html
<script src="https://your-domain.com/api/embed-script" async></script>
\`\`\`

2. Add this HTML where you want the configurator:

\`\`\`html
<div class="horse-stop-configurator" data-url="https://your-domain.com/embed"></div>
\`\`\`

### Option 3: Direct iframe Embedding

Add this code to any WordPress page/post:

\`\`\`html
<iframe 
  src="https://your-domain.com/embed" 
  style="width: 100%; min-height: 800px; border: none; border-radius: 8px;"
  title="Horse Stop Configurator">
</iframe>
\`\`\`

## Configuration

### Important: Update the URL

In all methods above, replace `https://your-domain.com` with your actual domain where the configurator is deployed.

### Styling

The configurator is responsive and works on all devices. You can customize:

- **Container width**: The configurator takes 100% of its container width
- **Height**: Default is 800px, adjustable via shortcode parameter
- **Custom CSS**: Add custom CSS in your WordPress theme's `style.css`:

\`\`\`css
.horse-stop-configurator {
  /* Add your custom styles here */
  border: 1px solid #ccc;
  margin: 20px 0;
}
\`\`\`

## Troubleshooting

### Configurator not loading?

1. Check the URL is correct and accessible
2. Ensure CORS is properly configured on your server
3. Check browser console for errors (F12)
4. Verify the embed page is accessible: https://your-domain.com/embed

### iframe blocked by browser?

Add these headers to your WordPress site's `.htaccess` or server config:

\`\`\`
Header set X-Frame-Options "SAMEORIGIN"
\`\`\`

### Order submissions not working?

1. Verify email notifications are enabled
2. Check server logs for errors
3. Ensure your backend API is accessible

## Support

For issues or questions, contact support@horsestop.com
`

  return new Response(scriptContent, {
    headers: {
      'Content-Type': 'text/markdown',
    },
  })
}
