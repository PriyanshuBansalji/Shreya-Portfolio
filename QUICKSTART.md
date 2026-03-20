# Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies

```bash
cd portfolio
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

Your portfolio will open at `http://localhost:5173`

### Step 3: Start Building! 🚀

Edit files in `src/components/sections/` to customize content.

---

## Essential Customization

### 1. Update Personal Information

**Edit `src/components/sections/About.jsx`**
```jsx
<p>Your bio here</p>
```

**Edit `src/components/sections/Contact.jsx`**
```jsx
email: 'your-email@example.com',
phone: 'your-phone-number',
```

### 2. Add Your Projects

**Edit `src/components/sections/Projects.jsx`**
```jsx
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tech: ['React', 'Node.js'],
    github: 'https://github.com/...',
    live: 'https://...',
  },
  // Add more projects
]
```

### 3. Update Skills

**Edit `src/components/sections/Skills.jsx`**
```jsx
const skillCategories = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript', proficiency: 90 },
      // Add your skills
    ],
  },
]
```

### 4. Add Profile Photo

Place your photos in `public/` folder and reference in `About.jsx`:
```jsx
<img src="/your-photo.jpg" alt="Your Name" />
```

### 5. Update Social Links

Three places to update social links:

**Navbar** (`src/components/common/Navbar.jsx`)
```jsx
const socialLinks = [
  { label: 'GitHub', href: 'your-github-url', icon: Github },
  { label: 'LinkedIn', href: 'your-linkedin-url', icon: Linkedin },
]
```

**Footer** (`src/components/common/Footer.jsx`)
```jsx
const socialLinks = [
  { label: 'GitHub', icon: Github, href: 'your-github-url' },
]
```

**Contact Section** (`src/components/sections/Contact.jsx`)
```jsx
{[
  { label: 'GitHub', icon: '𐙴', link: 'your-github-url' },
  { label: 'LinkedIn', icon: '𖡌', link: 'your-linkedin-url' },
]}
```

---

## Color Customization

### Modify Theme Colors

Edit `tailwind.config.js`:
```js
colors: {
  primary: {
    500: '#YOUR-COLOR-HEX',
  },
  secondary: {
    500: '#YOUR-COLOR-HEX',
  },
}
```

### Update CSS Variables

Edit `src/index.css`:
```css
:root {
  --primary: #YOUR-COLOR;
  --secondary: #YOUR-COLOR;
  --accent: #YOUR-COLOR;
}
```

---

## Content Updates

### Hero Section Text

Edit `src/components/sections/Hero.jsx`:
```jsx
const texts = ['Your Role', 'Your Title', 'Another Title']
```

### Experience Timeline

Edit `src/components/sections/Experience.jsx`:
```jsx
const experiences = [
  {
    role: 'Your Role',
    company: 'Company Name',
    period: '2024 - Present',
    // ...
  },
]
```

### Certifications

Edit `src/components/sections/Certifications.jsx`:
```jsx
const certifications = [
  {
    title: 'Certificate Name',
    issuer: 'Issuer',
    date: '2024',
    // ...
  },
]
```

---

## Adding Navigation Links

All social links are in multiple places. Create a constants file to centralize them:

**Create `src/constants/social.js`**
```javascript
export const socialLinks = {
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-profile',
  email: 'your-email@example.com',
  twitter: 'https://twitter.com/your-handle',
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
```

Then import and use throughout the app.

---

## Building for Production

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

Preview locally:
```bash
npm run preview
```

---

## Deploying

### Quick Deploy to Vercel

```bash
npm install -g vercel
cd portfolio
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Manual Deploy

Upload the `dist/` folder contents to any static hosting:
- GitHub Pages
- AWS S3
- Google Cloud Storage
- Azure Static Web Apps

---

## File Structure Quick Reference

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component |
| `src/components/sections/` | Page sections |
| `src/components/common/` | Shared components |
| `tailwind.config.js` | Design tokens |
| `package.json` | Dependencies |
| `vite.config.js` | Build config |

---

## Useful npm Commands

```bash
# Development
npm run dev          # Start dev server
npm run lint         # Check code style

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Maintenance
npm update           # Update packages
npm audit            # Check security
npm install          # Install all dependencies
```

---

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3001
```

**Styling not updating?**
```bash
rm -rf .vite/
npm run dev
```

**Git not working?**
```bash
git init
git add .
git commit -m "Initial commit"
```

---

## Next Steps

1. ✅ Customize your information
2. ✅ Update photos and images
3. ✅ Add your projects
4. ✅ Test on mobile devices
5. ✅ Deploy to production
6. ✅ Setup custom domain (optional)
7. ✅ Add Google Analytics (optional)

---

**Questions?** Check:
- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment options
- [PERFORMANCE.md](./PERFORMANCE.md) - Optimization tips

Happy coding! 🚀
