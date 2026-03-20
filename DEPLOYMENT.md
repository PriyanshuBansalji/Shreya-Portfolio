# Deployment Guide

## Table of Contents
1. [Local Development](#local-development)
2. [Building for Production](#building-for-production)
3. [Deployment Options](#deployment-options)
4. [Performance Optimization](#performance-optimization)
5. [Environment Configuration](#environment-configuration)

## Local Development

### Prerequisites
- Node.js 16.0.0 or higher
- npm 8.0.0 or higher
- Git (optional)

### Setup Steps

```bash
# 1. Navigate to portfolio directory
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# Server will open at http://localhost:3000
```

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Lint code
npm run lint
```

## Building for Production

### Create Optimized Build

```bash
npm run build
```

This will:
- Minify code
- Optimize assets
- Create a `dist/` folder
- Generate sourcemaps

### Verify Build

```bash
npm run preview
# Opens http://localhost:4173
```

## Deployment Options

### 1. Vercel (Recommended)

Easiest deployment with automatic CI/CD.

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# For production
vercel --prod
```

**Features:**
- Automatic deployments on git push
- Preview deployments for pull requests
- Built-in analytics
- Edge functions support

**Free tier includes:**
- 100 GB bandwidth
- Unlimited deployments
- Automatic HTTPS

### 2. Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist

# Or connect GitHub for automatic deployments
netlify init
```

**Configuration file** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. GitHub Pages

```bash
# Update vite.config.js base URL
# base: '/' or base: '/username.github.io/'

npm run build

# Push dist folder to gh-pages branch
# Use GitHub Desktop or:
# git branch -D gh-pages
# git subtree push --prefix dist origin gh-pages
```

### 4. AWS S3 + CloudFront

```bash
# Build project
npm run build

# Configure AWS credentials
aws configure

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### 5. Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build and run:**
```bash
docker build -t shreya-portfolio .
docker run -p 3000:3000 shreya-portfolio
```

## Performance Optimization

### 1. Code Splitting

Already configured in `vite.config.js`:
```js
rollupOptions: {
  output: {
    manualChunks: {
      'three': ['three', '@react-three/fiber', '@react-three/drei'],
      'animations': ['framer-motion', 'gsap'],
    },
  },
}
```

### 2. Image Optimization

- Use WebP format for images
- Lazy load images
- Compress with TinyPNG or similar
- Use responsive images with srcset

### 3. Bundle Analysis

```bash
npm install --save-dev rollup-plugin-visualizer

# In vite.config.js
import { visualizer } from "rollup-plugin-visualizer";

export default {
  plugins: [visualizer()],
}

# After build, check dist/stats.html
```

### 4. Asset Caching

Configure cache headers in `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "cleanUrls": true,
  "headers": [
    {
      "source": "/dist/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 5. Minification & Compression

Already handled by Vite in production mode. Ensure gzip compression on server:

**For Vercel:** Automatic
**For Netlify:** Automatic
**For custom server:** Configure nginx/apache

```nginx
# nginx example
gzip on;
gzip_types text/plain text/css text/javascript application/javascript;
gzip_min_length 1000;
```

## Environment Configuration

### Environment Variables

Create `.env` file:
```env
VITE_API_URL=https://api.example.com
VITE_CONTACT_EMAIL=your-email@example.com
VITE_GITHUB_URL=https://github.com/your-username
```

Use in code:
```js
const apiUrl = import.meta.env.VITE_API_URL
```

### Environment-Specific Configuration

```bash
# Development
.env.development

# Production
.env.production

# Local (ignored by git)
.env.local
```

## SEO Configuration

### Open Graph Meta Tags

Update in `index.html`:
```html
<meta property="og:title" content="Shreya Jain - Software Engineer" />
<meta property="og:description" content="..." />
<meta property="og:image" content="/og-image.png" />
<meta property="og:url" content="https://shreya-portfolio.com" />
```

### Sitemap

Create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://shreya-portfolio.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

### robots.txt

Create `public/robots.txt`:
```
User-agent: *
Allow: /
Disallow: /dist/

Sitemap: https://shreya-portfolio.com/sitemap.xml
```

## Monitoring & Analytics

### Google Analytics

Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Error Tracking

Integrate Sentry:
```bash
npm install @sentry/react
```

```js
// main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.Replay()],
  tracesSampleRate: 1.0,
});
```

## Content Delivery Network (CDN)

### Cloudflare

1. Add domain to Cloudflare
2. Update nameservers
3. Enable caching rules
4. Setup page rules for optimization

### Optimization Tips Using CDN

```javascript
// In vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

## Troubleshooting Deployment

### Build Failures

```bash
# Clear cache
rm -rf .vite
rm -rf dist
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### Performance Issues

- Check bundle size: `npm run build -- --analyze`
- Optimize images
- Lazy load components
- Use CDN for assets
- Enable compression

### 404 Errors After Deployment

Ensure `vercel.json` / `netlify.toml` has:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

For more help, see [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
