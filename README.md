# Shreya Jain - Premium Developer Portfolio

A premium, highly interactive developer portfolio website built with cutting-edge web technologies. Showcasing a Computer Science & Engineering student and Software Engineer's work, skills, and experiences.

## 🎨 Features

### Design & UX
- **Premium Apple-level Design** - Minimal, elegant, and futuristic aesthetic
- **Smooth Animations** - Framer Motion and GSAP for buttery-smooth transitions
- **3D Graphics** - Interactive 3D scenes using Three.js and React Three Fiber
- **Glassmorphism & Neumorphism** - Modern UI design patterns
- **Dark Theme with Accent Glow** - Eye-catching color scheme with animations

### Interactive Features
- 🎯 **Smooth Scrolling** - Lenis smooth scroll integration
- 🖱️ **Custom Cursor** - Interactive cursor with hover effects
- 📊 **Scroll Progress Bar** - Visual indication of page progress
- 🎭 **Page Loader** - Animated loading screen
- 🎪 **Particle Background** - Interactive particle effects
- 🎵 **Typing Animation** - Animated text suggestions on hero section

### Sections
1. **Hero** - Bold landing section with 3D background
2. **About** - Professional introduction and journey
3. **Skills** - Technical skills with progress bars
4. **Projects** - Featured portfolio projects with filtering
5. **Experience** - Timeline of professional experience
6. **Achievements** - Milestones and recognitions
7. **Certifications** - Professional credentials
8. **Contact** - Contact form with validation

### Performance Optimizations
- Code splitting with Vite
- Lazy loading of components
- Image optimization
- Responsive design for all devices
- SEO-friendly meta tags

## 🚀 Tech Stack

### Frontend Framework
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript Ready** - Full type support

### Styling & Animations
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - React animation library
- **GSAP** - Advanced animations

### 3D & Graphics
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js

### UI Components & Icons
- **Radix UI** - Unstyled, accessible components
- **Lucide React** - Beautiful icons
- **Shadcn UI** - Copy-paste component library

### Utilities
- **Lenis** - Smooth scrolling
- **Axios** - HTTP client
- **@use-gesture** - Gesture detection

## 📋 Project Structure

```
portfolio/
├── public/
│   └── photos/          # Project and profile images
├── src/
│   ├── components/
│   │   ├── common/      # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ParticleBackground.jsx
│   │   │   ├── CursorFollower.jsx
│   │   │   ├── PageLoader.jsx
│   │   │   └── ScrollProgress.jsx
│   │   ├── sections/    # Page sections
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Certifications.jsx
│   │   │   └── Contact.jsx
│   │   └── sections/components/
│   │       └── HeroCanvas.jsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useScrollToSection.js
│   │   └── useInViewAnimation.js
│   ├── utils/           # Utility functions
│   │   └── animations.js
│   ├── context/         # React Context
│   ├── assets/          # Static assets
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16 or higher
- npm 8 or higher

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   The portfolio will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎬 Key Animations Explained

### Hero Typing Animation
Text cycles through different descriptions with typing effect:
```
Full Stack Developer → MERN Stack Developer → Problem Solver →  Machine Learning Enthusiast
```

### Scroll Progress Bar
- Gradient bar at top that fills as you scroll
- Dynamic color scheme matching the theme

### Smooth Page Transitions
- Fade-in animations on page load
- Staggered animations for section elements
- Parallax scrolling effects

### 3D Scene Interaction
- Interactive 3D cubes and particles
- Mouse movement parallax
- Scroll-based depth changes

### Magnetic Button Effects
- Buttons respond to mouse proximity
- Smooth hover animations with scale transforms
- Spring physics for natural movement

## 🎨 Color Scheme

```
Primary: #6366f1 (Indigo)
Secondary: #8b5cf6 (Violet)
Accent: #ec4899 (Pink)

Dark BG: #0B0B0F
Card BG: #111827
```

## 📱 Responsive Design

- Mobile optimized (320px and up)
- Tablet optimized (768px and up)
- Desktop optimized (1024px and up)
- Ultra-wide support (1440px and up)
- Touch gestures support

## ♿ Accessibility Features

- ARIA labels on interactive elements
- Semantic HTML structure
- Keyboard navigation throughout
- Focus management
- Color contrast compliance
- Screen reader optimized

## 🧪 Performance Metrics

- **Lighthouse Score Target**: 90+
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: ~150KB gzipped

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

```bash
# Update vite.config.js
# Set base: '/portfolio' or your repo name

npm run build
# Deploy the dist/ folder
```

## 🔧 Customization

### Change Colors
Edit `tailwind.config.js` for color scheme:
```js
colors: {
  primary: '#your-color',
  secondary: '#your-color',
}
```

### Add New Projects
Edit `src/components/sections/Projects.jsx` and add to the `projects` array.

### Update Personal Information
- Hero section: `src/components/sections/Hero.jsx`
- About section: `src/components/sections/About.jsx`
- Contact section: `src/components/sections/Contact.jsx`

### Modify Animations
- Global animations: `src/index.css`
- Tailwind animations: `tailwind.config.js`
- Component animations: Edit `framer-motion` configs in components

## 📊 SEO Optimization

- Meta tags in `index.html`
- Open Graph tags for social sharing
- Semantic HTML structure
- Sitemap friendly URLs
- Fast load times for Core Web Vitals

## 🐛 Troubleshooting

**Animations not working?**
- Ensure Framer Motion is installed: `npm install framer-motion`
- Check browser console for errors
- Clear browser cache

**3D scene not rendering?**
- Verify Three.js and React Three Fiber are installed
- Check browser WebGL support
- Try a different browser

**Styling issues?**
- Rebuild Tailwind: `npm run dev` restarts watcher
- Clear `.next` folder: `rm -rf .next`

## 📚 Resources & Documentation

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Three.js Documentation](https://threejs.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Documentation](https://react.dev/)
- [GSAP Documentation](https://gsap.com/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 📧 Contact & Support

- **Email**: shreya@example.com
- **GitHub**: [@shreya](https://github.com/shreya)
- **LinkedIn**: [Shreya Jain](https://linkedin.com)

---

Built with ❤️ by Shreya Jain
\`\`\`
