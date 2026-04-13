# Dax Forge Deployment Checklist

## Pre-Deployment Verification

### Build Status
- [x] npm install succeeded (822 packages)
- [x] npm run build succeeded without errors
- [x] All 7 pages generated successfully
- [x] Static assets optimized (2.1 MB total)
- [x] 39 files in dist/ folder

### Branding Verification
- [x] "Dax Forge" appears in header/logo
- [x] No AstroWind branding in output
- [x] No "NEW Astro v5.12" banner
- [x] Footer links to DAX Foundation
- [x] Social enterprise messaging present
- [x] daxforge.ca URL configured

### Content Pages
- [x] Homepage - Hero, services, workflow, FAQ, CTA
- [x] Services page - Three main service descriptions
- [x] About page - Mission and values
- [x] Contact page - Contact form
- [x] Privacy page - Legal terms
- [x] Terms page - Legal terms

### Responsive Design
- [x] Mobile-optimized (tested in build output)
- [x] Image optimization to WebP
- [x] CSS compression (512 bytes)
- [x] HTML compression (30.92 KB total)

### SEO Configuration
- [x] Meta descriptions set
- [x] Open Graph tags included
- [x] Twitter card metadata
- [x] robots.txt generated
- [x] sitemap-index.xml generated
- [x] Canonical URLs configured

## Deployment Steps

### 1. DNS Setup
```
Type: CNAME
Name: daxforge.ca
Value: [Your hosting provider's value]
```

### 2. Upload to Host
Copy all contents of `/tmp/daxforge-build/dist/` to your hosting provider's root directory.

### 3. Verify Deployment
After upload:
- [ ] Visit https://daxforge.ca/ and verify homepage loads
- [ ] Check mobile view (responsive design)
- [ ] Verify navigation links work
- [ ] Confirm services page loads
- [ ] Test contact form functionality
- [ ] Verify robots.txt is accessible at /robots.txt
- [ ] Check sitemap at /sitemap-index.xml

### 4. Post-Deployment Optimization (Optional)
- [ ] Set up analytics (Google Analytics ID in config)
- [ ] Configure email backend for contact form
- [ ] Set up SSL certificate (most hosts do this automatically)
- [ ] Configure CDN/caching headers
- [ ] Set up error page redirects (404.html is included)

## Hosting Options

### Recommended (Zero-Config)
- **Netlify** - Drag-and-drop deploy, free HTTPS
- **Vercel** - Optimized for Astro, instant deploy
- **GitHub Pages** - Free, integrated with git

### Also Suitable
- AWS S3 + CloudFront
- Cloudflare Pages
- Azure Static Web Apps
- Traditional hosting (any HTTP server)

## File Locations

**All deployment files are in:**
```
/tmp/daxforge-build/dist/
```

**Key files:**
- `index.html` - Homepage (37 KB)
- `services/index.html` - Services (35 KB)
- `about/index.html` - About (26 KB)
- `contact/index.html` - Contact (20 KB)
- `_astro/` - All CSS, JS, images
- `robots.txt` - Search engine crawling
- `sitemap-index.xml` - Site structure

## Future Updates

To update content:
1. Edit source files in `src/pages/` or `src/config.yaml`
2. Run `npm run build`
3. Copy new contents of `dist/` to hosting

## Support

This is a pure static site - no server-side processing needed.
- No environment variables required
- No database needed
- No backend API calls
- Just HTML, CSS, JavaScript

## Additional Notes

- Contact form requires backend integration (configure in Contact widget)
- Google Analytics: Add ID to src/config.yaml if desired
- Custom domain: Ensure DNS CNAME points to hosting provider
- SSL: Automatic on Netlify, Vercel, GitHub Pages
