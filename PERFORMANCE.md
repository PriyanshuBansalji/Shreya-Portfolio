# Performance Optimization Guide

## Overview

This guide covers techniques to maintain optimal performance across the portfolio website.

## Core Web Vitals

### Target Metrics

- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1

### Monitoring

Use Google PageSpeed Insights: https://pagespeed.web.dev/

## Animation Optimization

### 1. Use `transform` and `opacity`

Good ✓:
```css
/* Hardware accelerated */
.element {
  animation: slide 0.3s ease;
}

@keyframes slide {
  from { transform: translateX(0); }
  to { transform: translateX(100px); }
}
```

Avoid ✗:
```css
/* Expensive layout recalculations */
.element {
  animation: slide 0.3s ease;
}

@keyframes slide {
  from { margin-left: 0; }
  to { margin-left: 100px; }
}
```

### 2. Reduce Animation Complexity

```javascript
// Reduce particles on low-end devices
const particleCount = window.innerWidth < 768 ? 25 : 50

// Disable animations for users preferring reduced motion
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.style.setProperty('--animation-duration', '0ms')
}
```

### 3. Debounce Event Handlers

```javascript
const handleScroll = debounce(() => {
  // Update animations
}, 16) // ~60fps

window.addEventListener('scroll', handleScroll)
```

## Component Optimization

### 1. Lazy Loading

```jsx
import { lazy, Suspense } from 'react'

const Projects = lazy(() => import('./sections/Projects'))

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Projects />
    </Suspense>
  )
}
```

### 2. React.memo for Heavy Components

```jsx
const HeroCanvas = React.memo(() => {
  // 3D canvas component
})
```

### 3. useCallback for Event Handlers

```jsx
const handleSubmit = useCallback((formData) => {
  // Handle form submission
}, [dependencies])
```

## Image Optimization

### 1. Format Selection

|Format |Use Case          |Compression|
|-------|------------------|-----------|
|WebP   |Modern browsers   |Best      |
|AVIF   |Chrome, Firefox   |Excellent |
|JPEG   |Fallback          |Good      |
|PNG    |Transparency      |Medium    |
|SVG    |Icons, logos      |Small     |

### 2. Responsive Images

```html
<picture>
  <source srcset="image.avif" type="image/avif" />
  <source srcset="image.webp" type="image/webp" />
  <img 
    src="image.jpg" 
    alt="Description"
    loading="lazy"
    width="400"
    height="300"
  />
</picture>
```

### 3. Image Compression Tools

- TinyPNG/TinyJPG
- ImageOptim
- Squoosh
- SVGO for SVGs

## JavaScript Optimization

### 1. Code Splitting

Already configured in `vite.config.js`. Verify routes are split:

```jsx
// src/router.jsx
const routes = [
  { path: '/', component: lazy(() => import('./pages/Home')) },
  { path: '/about', component: lazy(() => import('./pages/About')) },
]
```

### 2. Bundle Analysis

```bash
npm install -g vite-plugin-visualizer
npm run build -- --analyze
```

### 3. Remove Unused Dependencies

```bash
npm ls --unused
npm prune
```

### 4. Tree Shaking

Ensure imports are ES modules:
```jsx
// Good ✓
import { motion } from 'framer-motion'

// Avoid ✗
import * as fm from 'framer-motion'
```

## CSS Optimization

### 1. Purge Unused CSS

Tailwind handles this automatically with:
```javascript
// tailwind.config.js
content: [
  "./src/**/*.{js,jsx,ts,tsx}",
]
```

### 2. Critical CSS

Inline critical CSS:
```html
<style>
  /* Critical above-fold CSS */
</style>
<link rel="stylesheet" href="/styles.css">
```

### 3. CSS-in-JS Performance

Use `styled-components` with babel plugin:
```js
import styled from 'styled-components'

const Button = styled.button`
  background: #6366f1;
  padding: 10px 20px;
`
```

## Network Optimization

### 1. HTTP/2 Push

```javascript
// vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "has": [{ "type": "header", "key": "x-preload" }],
      "headers": [
        { "key": "link", "value": "</styles.css>; rel=preload; as=style" }
      ]
    }
  ]
}
```

### 2. Caching Strategy

```javascript
// vercel.json
{
  "headers": [
    {
      "source": "/static/(.*)",
      "headers": [
        { "key": "cache-control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*).js",
      "headers": [
        { "key": "cache-control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

### 3. Compression

All modern deployment platforms gzip by default. Verify:

```bash
# Check if response is compressed
curl -I -H "Accept-Encoding: gzip" https://your-site.com
# Look for: Content-Encoding: gzip
```

## Runtime Performance

### 1. React DevTools Profiler

1. Install React DevTools browser extension
2. Open DevTools → Profiler tab
3. Record interactions
4. Identify slow components

### 2. Lighthouse Audits

```bash
# Run Lighthouse from CLI
npm install -g lighthouse
lighthouse https://your-site.com --view
```

### 3. Performance Metrics API

```javascript
// Track Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
getFCP(console.log)
getLCP(console.log)
getTTFB(console.log)
```

## 3D Performance (Three.js)

### 1. Geometry Optimization

```javascript
// Reuse geometries
const boxGeometry = new THREE.BoxGeometry(1, 1, 1)
const mesh1 = new THREE.Mesh(boxGeometry, material1)
const mesh2 = new THREE.Mesh(boxGeometry, material2)

// Not this:
const mesh1 = new THREE.Mesh(new THREE.BoxGeometry(...), material1)
const mesh2 = new THREE.Mesh(new THREE.BoxGeometry(...), material2)
```

### 2. Reduce Polygon Count

- Use LOD (Level of Detail) for distant objects
- Simplify 3D models
- Use textures instead of geometry

### 3. Fog for Clipping

```javascript
// Reduce rendered geometry
scene.fog = new THREE.Fog(0x000000, 10, 100)
```

### 4. Disable Shadows When Possible

```javascript
renderer.shadowMap.enabled = false
```

## Accessibility & Performance

### 1. Prefers Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 2. Color Contrast

Maintain WCAG AA standards (4.5:1 for text)

### 3. Keyboard Navigation

All interactive elements should be keyboard accessible

## Testing & Monitoring

### 1. Performance Testing

```bash
npm install --save-dev @testing-library/react-hooks

# Test rendering performance
```

### 2. Continuous Monitoring

Set up with:
- Vercel Analytics
- Sentry Performance
- LogRocket
- New Relic

### 3. Performance Budget

```javascript
// In build script
const budgets = {
  bundles: [
    {
      name: 'main',
      maxSize: '150kb',
    },
  ],
}
```

## Checklist

- [ ] Lighthouse score > 90
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] Bundle size < 150KB (gzipped)
- [ ] 3D models optimized
- [ ] Images compressed
- [ ] Animations use transform/opacity
- [ ] Code split by route
- [ ] Lazy load below-fold components
- [ ] Cache headers configured
- [ ] Gzip compression enabled
- [ ] CDN configured
- [ ] Reduced motion respected

---

For more info: https://web.dev/performance/
