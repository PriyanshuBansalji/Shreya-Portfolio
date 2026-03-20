// Animation easing functions
export const easing = {
  easeOutCubic: [0.215, 0.61, 0.355, 1],
  easeInOutCubic: [0.645, 0.045, 0.355, 1],
  easeOutQuart: [0.165, 0.84, 0.44, 1],
  easeInOutQuart: [0.77, 0, 0.175, 1],
  easeOutQuint: [0.23, 1, 0.320, 1],
  easeInOutQuint: [0.86, 0, 0.07, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeOutCirc: [0, 0.55, 0.45, 1],
}

// Scroll utilities
export const scrollToElement = (elementId, smooth = true) => {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
  }
}

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export const getScrollPercentage = () => {
  const height = document.documentElement.scrollHeight - window.innerHeight
  return height > 0 ? (window.scrollY / height) * 100 : 0
}

// Debounce utility
export const debounce = (func, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

// Throttle utility
export const throttle = (func, limit) => {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Format utilities
export const formatDate = (date, format = 'MMM DD, YYYY') => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
}

// Animation delay utilities
export const getStaggerDelay = (index, baseDelay = 0.1) => {
  return index * baseDelay
}

export const getRandomDelay = (min = 0, max = 1) => {
  return Math.random() * (max - min) + min
}
