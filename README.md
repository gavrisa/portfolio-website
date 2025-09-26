# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features a clean design, smooth animations, and mobile-friendly layout.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Navigation**: Mobile hamburger menu with smooth scrolling
- **Contact Form**: Functional contact form with validation
- **Smooth Animations**: Scroll-triggered animations and hover effects
- **SEO Friendly**: Semantic HTML structure
- **Fast Loading**: Optimized performance with minimal dependencies

## 📁 Project Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript for interactivity
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.) for customization

### Installation

1. **Download the files**:
   ```bash
   # If you have the files locally
   cd portfolio-website
   ```

2. **Open the website**:
   - Double-click on `index.html` to open in your browser
   - Or use a local server for development:
   ```bash
   # Using Python (if installed)
   python -m http.server 8000
   
   # Using Node.js (if you have live-server installed)
   npx live-server
   
   # Using PHP (if installed)
   php -S localhost:8000
   ```

3. **View your portfolio**:
   - Open your browser and go to `http://localhost:8000` (if using a server)
   - Or simply open the `index.html` file directly

## 🎨 Customization

### 1. Personal Information

Edit the following in `index.html`:

- **Name**: Change "Your Name" in the hero section
- **Title**: Update "Full Stack Developer & UI/UX Designer" 
- **About Me**: Modify the about section content
- **Contact Info**: Update email, phone, and location
- **Social Links**: Add your actual social media URLs

### 2. Projects

Update the projects section with your actual work:

- Replace project descriptions
- Add real project links
- Update technology tags
- Add project images (replace the icon placeholders)

### 3. Skills

Modify the skills grid in the about section:

- Add or remove skill items
- Update icons (using Font Awesome classes)
- Change skill names

### 4. Colors and Styling

Customize the design in `styles.css`:

```css
/* Primary color scheme */
:root {
  --primary-color: #2563eb;
  --secondary-color: #fbbf24;
  --text-dark: #1f2937;
  --text-light: #6b7280;
}
```

### 5. Images

Replace placeholder icons with actual images:

- Add your profile photo
- Include project screenshots
- Update the hero avatar

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📋 Sections Included

1. **Navigation**: Fixed header with smooth scrolling links
2. **Hero**: Eye-catching introduction with call-to-action buttons
3. **About**: Personal information and skills showcase
4. **Projects**: Portfolio of your work with descriptions and links
5. **Contact**: Contact form and social media links
6. **Footer**: Simple footer with copyright

## ⚡ Performance Features

- Optimized CSS with efficient selectors
- Minimal JavaScript for fast loading
- Responsive images (when you add them)
- Smooth scroll behavior
- Intersection Observer for scroll animations

## 🔧 Development Tips

### Adding New Sections

1. Add HTML structure in `index.html`
2. Add corresponding styles in `styles.css`
3. Update navigation links
4. Add any required JavaScript functionality

### Form Integration

To make the contact form functional:

1. **Use a service like**:
   - Netlify Forms
   - Formspree
   - EmailJS
   - Getform

2. **Example with Formspree**:
   ```html
   <form action="https://formspree.io/f/your-form-id" method="POST" class="contact-form">
   ```

### Adding Analytics

Add Google Analytics or other tracking:

```html
<!-- Add before closing </head> tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 📤 Deployment

### GitHub Pages

1. Create a GitHub repository
2. Upload your files
3. Go to Settings > Pages
4. Select main branch as source

### Netlify

1. Drag and drop your folder to Netlify
2. Or connect your GitHub repository

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project folder
3. Follow the prompts

## 🛠️ Troubleshooting

### Common Issues

1. **Fonts not loading**: Check internet connection for Google Fonts
2. **Icons not showing**: Verify Font Awesome CDN link
3. **Animations not working**: Ensure JavaScript is enabled
4. **Mobile menu not working**: Check JavaScript console for errors

### Browser Console

Press F12 to open developer tools and check the console for any errors.

## 📝 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. If you have suggestions for improvements, please feel free to submit issues or pull requests.

## 📞 Support

If you need help customizing this portfolio:

1. Check the browser console for errors
2. Validate your HTML and CSS
3. Test on different devices and browsers
4. Ensure all file paths are correct

---

**Happy coding! 🚀**

Make this portfolio your own by customizing the content, colors, and adding your personal projects and information.
