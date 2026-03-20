/**
 * SEO Utilities
 * Helper functions for managing meta tags dynamically
 */

export const updateMetaTags = ({
  title = 'Shreya Jain',
  description = 'Software Engineer & Full Stack Developer',
  keywords = '',
  ogImage = '/og-image.png',
  ogUrl = typeof window !== 'undefined' ? window.location.href : '',
}) => {
  // Update title
  if (title) {
    document.title = title
    updateMeta('og:title', title)
  }

  // Update description
  if (description) {
    updateMeta('description', description)
    updateMeta('og:description', description)
  }

  // Update keywords
  if (keywords) {
    updateMeta('keywords', keywords)
  }

  // Update og:image
  if (ogImage) {
    updateMeta('og:image', ogImage)
  }

  // Update og:url
  if (ogUrl) {
    updateMeta('og:url', ogUrl)
  }
}

const updateMeta = (name, content) => {
  let element = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(name.startsWith('og:') ? 'property' : 'name', name)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

export const addJsonLd = (data) => {
  const script = document.createElement('script')
  script.setAttribute('type', 'application/ld+json')
  script.textContent = JSON.stringify(data)
  document.head.appendChild(script)
}

// Structured data for person/portfolio
export const PORTFOLIO_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shreya Jain',
  jobTitle: 'Software Engineer',
  description: 'Full Stack Developer and Computer Science Engineering student',
  url: 'https://your-portfolio.vercel.app',
  image: '/og-image.png',
  email: 'shreyajain5903@gmail.com',
  telephone: '+919119747105',
  sameAs: [
    'https://github.com/shreya-jain12',
    'https://www.linkedin.com/in/shreya-jain-725745303/',
  ],
  skills: [
    'JavaScript',
    'React',
    'Node.js',
    'MongoDB',
    'Python',
    'Full Stack Development',
    'Machine Learning',
  ],
}
