# SoulSpark WordPress Theme

A beautiful, responsive WordPress theme for jewelry e-commerce websites. Built with modern design principles and optimized for performance.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Custom Post Type**: Built-in jewelry post type with custom fields
- **E-commerce Ready**: Compatible with WooCommerce
- **Modern UI/UX**: Clean, elegant design with smooth animations
- **SEO Optimized**: Built with SEO best practices
- **Customizable**: Easy to customize through WordPress Customizer
- **Performance Optimized**: Fast loading with optimized code

## Installation

### Method 1: Upload via WordPress Admin

1. Download the `soulspark-theme` folder
2. Zip the entire folder
3. Go to your WordPress admin panel
4. Navigate to **Appearance > Themes**
5. Click **Add New** and then **Upload Theme**
6. Choose the zip file and click **Install Now**
7. Activate the theme

### Method 2: Upload via FTP

1. Download the `soulspark-theme` folder
2. Upload the folder to `/wp-content/themes/` directory
3. Go to your WordPress admin panel
4. Navigate to **Appearance > Themes**
5. Find "SoulSpark" theme and click **Activate**

## Setup Instructions

### 1. Create Required Pages

Create the following pages in WordPress admin:

- **Home** (set as front page)
- **About Us** (assign "About Page" template)
- **Jewelry** (assign "Jewellery Page" template)
- **Rings** (assign "Rings Page" template)
- **Contact Us**

### 2. Set Up Navigation Menus

1. Go to **Appearance > Menus**
2. Create a new menu called "Primary Menu"
3. Add the pages you created
4. Assign the menu to "Primary Menu" location

### 3. Add Jewelry Products

1. Go to **Jewelry** in the admin menu
2. Click **Add New**
3. Fill in the product details:
   - Title and description
   - Featured image
   - Price, material, and category in the custom fields

### 4. Upload Images

Upload your jewelry images to the theme's images folder:
- Copy all images from your original folder to `/wp-content/themes/soulspark-theme/images/`
- Organize them in subfolders as needed

### 5. Customize Theme

1. Go to **Appearance > Customize**
2. Customize the following:
   - Site title and tagline
   - Hero section content
   - Colors and fonts
   - Widget areas

## File Structure

```
soulspark-theme/
├── style.css              # Main stylesheet with theme info
├── index.php              # Main template file
├── functions.php          # Theme functions and features
├── header.php             # Header template
├── footer.php             # Footer template
├── page-about.php         # About page template
├── page-jewellery.php     # Jewelry page template
├── page-rings.php         # Rings page template
├── single-jewelry.php     # Single jewelry item template
├── archive-jewelry.php    # Jewelry archive template
├── js/
│   └── script.js          # JavaScript functionality
└── images/                # Theme images
    ├── Couple.jpg
    ├── Home.jpg
    ├── last.jpg
    ├── about/
    ├── jewellery/
    └── rings/
```

## Customization

### Adding New Jewelry Categories

1. Edit `functions.php`
2. Add new options to the category dropdown in the jewelry meta box
3. Update the filtering JavaScript in `script.js`

### Styling Changes

- Main styles are in `style.css`
- Use CSS custom properties (variables) for easy color changes
- All styles are responsive and mobile-first

### Adding New Page Templates

1. Create a new file like `page-template-name.php`
2. Add the template header comment
3. Include the necessary WordPress functions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Internet Explorer 11+

## Performance Tips

1. **Optimize Images**: Compress images before uploading
2. **Use Caching**: Install a caching plugin
3. **Minimize Plugins**: Only use necessary plugins
4. **CDN**: Consider using a CDN for faster loading

## Troubleshooting

### Theme Not Appearing
- Ensure the theme folder is in `/wp-content/themes/`
- Check file permissions
- Verify all required files are present

### Images Not Loading
- Check image paths in the theme files
- Ensure images are uploaded to the correct directory
- Verify file permissions

### JavaScript Not Working
- Check browser console for errors
- Ensure jQuery is loaded
- Verify script file paths

## Support

For support and customization requests, please contact the theme developer.

## Changelog

### Version 1.0
- Initial release
- Basic jewelry e-commerce functionality
- Responsive design
- Custom post type for jewelry
- Page templates for all main pages

## License

This theme is licensed under the GPL v2 or later.

---

**Note**: This theme is designed specifically for jewelry businesses and includes all the styling and functionality from your original HTML files, converted to WordPress standards.
