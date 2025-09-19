import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, DrawSVGPlugin, MotionPathPlugin)

// Utility to disable animations for reduced motion
export const setupReducedMotion = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  
  if (prefersReducedMotion.matches) {
    gsap.globalTimeline.timeScale(0.01)
    ScrollTrigger.refresh()
  }
  
  prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches) {
      gsap.globalTimeline.timeScale(0.01)
    } else {
      gsap.globalTimeline.timeScale(1)
    }
    ScrollTrigger.refresh()
  })
}

export interface AdvancedAnimationConfig {
  duration?: number
  ease?: string
  stagger?: number
  delay?: number
  repeat?: number
  yoyo?: boolean
  paused?: boolean
}

// Advanced text reveal with character-by-character animation
export const createTextReveal = (element: string | Element, config: AdvancedAnimationConfig = {}) => {
  const {
    duration = 1.2,
    ease = 'power3.out',
    stagger = 0.05,
    delay = 0
  } = config

  const text = typeof element === 'string' ? document.querySelector(element) : element
  if (!text) return null

  const textContent = text.textContent || ''
  const chars = textContent.split('')
  
  // Clear and prepare for animation
  text.innerHTML = ''
  
  const charsElements = chars.map(char => {
    const span = document.createElement('span')
    span.textContent = char === ' ' ? '\u00A0' : char
    span.style.display = 'inline-block'
    span.style.overflow = 'hidden'
    text.appendChild(span)
    return span
  })

  const timeline = gsap.timeline({ delay })
  
  charsElements.forEach((charEl, index) => {
    const innerSpan = document.createElement('span')
    innerSpan.textContent = charEl.textContent
    innerSpan.style.display = 'inline-block'
    innerSpan.style.transform = 'translateY(100%)'
    charEl.appendChild(innerSpan)
    
    timeline.to(innerSpan, {
      y: '0%',
      duration: duration / chars.length,
      ease,
      delay: index * stagger
    }, 0)
  })

  return timeline
}

// Advanced morphing shapes animation
export const createMorphingShapes = (container: string | Element, config: AdvancedAnimationConfig = {}) => {
  const {
    duration = 2,
    ease = 'power2.inOut',
    repeat = -1,
    yoyo = true
  } = config

  const el = typeof container === 'string' ? document.querySelector(container) : container
  if (!el) return null

  // Create SVG shapes for morphing
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 200 200')
  svg.style.width = '100%'
  svg.style.height = '100%'
  svg.style.position = 'absolute'
  svg.style.top = '0'
  svg.style.left = '0'
  svg.style.zIndex = '-1'

  const shapes = [
    'M20,20 L180,20 L180,180 L20,180 Z', // Square
    'M100,20 L180,100 L100,180 L20,100 Z', // Diamond
    'M100,20 A80,80 0 1,1 100,180 A80,80 0 1,1 100,20 Z', // Circle
    'M100,20 L180,100 L100,180 L20,100 L100,20 Z' // Star
  ]

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', shapes[0])
  path.setAttribute('fill', 'url(#gradient)')
  path.style.opacity = '0.1'

  // Create gradient
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
  const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient')
  gradient.setAttribute('id', 'gradient')
  gradient.setAttribute('x1', '0%')
  gradient.setAttribute('y1', '0%')
  gradient.setAttribute('x2', '100%')
  gradient.setAttribute('y2', '100%')
  
  const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
  stop1.setAttribute('offset', '0%')
  stop1.setAttribute('stop-color', '#3b82f6')
  
  const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
  stop2.setAttribute('offset', '100%')
  stop2.setAttribute('stop-color', '#8b5cf6')
  
  gradient.appendChild(stop1)
  gradient.appendChild(stop2)
  defs.appendChild(gradient)
  svg.appendChild(defs)
  svg.appendChild(path)
  el.appendChild(svg)

  const timeline = gsap.timeline({ repeat, yoyo })
  
  shapes.forEach((shape, _index) => {
    timeline.to(path, {
      morphSVG: shape,
      duration: duration / shapes.length,
      ease
    })
  })

  return timeline
}

// Advanced cursor following effect
export const createCursorFollower = (config: AdvancedAnimationConfig = {}) => {
  const {
    duration = 0.3,
    ease = 'power2.out'
  } = config

  const cursor = document.createElement('div')
  cursor.style.position = 'fixed'
  cursor.style.width = '20px'
  cursor.style.height = '20px'
  cursor.style.background = 'radial-gradient(circle, rgba(59,130,246,0.8) 0%, rgba(139,92,246,0.4) 100%)'
  cursor.style.borderRadius = '50%'
  cursor.style.pointerEvents = 'none'
  cursor.style.zIndex = '9999'
  cursor.style.mixBlendMode = 'difference'
  cursor.style.transform = 'translate(-50%, -50%)'
  cursor.style.opacity = '0'
  document.body.appendChild(cursor)

  let mouseX = 0
  let mouseY = 0
  let cursorX = 0
  let cursorY = 0

  const updateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.1
    cursorY += (mouseY - cursorY) * 0.1
    cursor.style.left = cursorX + 'px'
    cursor.style.top = cursorY + 'px'
    requestAnimationFrame(updateCursor)
  }

  const handleMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX
    mouseY = e.clientY
  }

  const handleMouseEnter = () => {
    gsap.to(cursor, { opacity: 1, duration, ease })
  }

  const handleMouseLeave = () => {
    gsap.to(cursor, { opacity: 0, duration, ease })
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseenter', handleMouseEnter)
  document.addEventListener('mouseleave', handleMouseLeave)
  updateCursor()

  return () => {
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseenter', handleMouseEnter)
    document.removeEventListener('mouseleave', handleMouseLeave)
    cursor.remove()
  }
}

// Advanced scroll-triggered reveal with multiple effects
export const createAdvancedReveal = (element: string | Element, config: AdvancedAnimationConfig = {}) => {
  const {
    duration = 1.5,
    ease = 'power3.out',
    stagger = 0.1,
    delay = 0
  } = config

  const el = typeof element === 'string' ? document.querySelector(element) : element
  if (!el) return null

  const children = Array.from(el.children)
  
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      end: 'bottom 20%',
      toggleActions: 'play none none reverse'
    }
  })

  // Initial state
  gsap.set(children, {
    opacity: 0,
    y: 100,
    rotationX: 45,
    transformOrigin: 'center bottom'
  })

  timeline.fromTo(children, {
    opacity: 0,
    y: 100,
    rotationX: 45,
    scale: 0.8
  }, {
    opacity: 1,
    y: 0,
    rotationX: 0,
    scale: 1,
    duration,
    ease,
    stagger,
    delay
  })

  return timeline
}

// Advanced parallax with multiple layers
export const createAdvancedParallax = (elements: Array<{element: string | Element, speed: number}>) => {
  const timelines: gsap.core.Timeline[] = []

  elements.forEach(({ element, speed }) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element
    if (!el) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    timeline.to(el, {
      y: -100 * speed,
      ease: 'none'
    })

    timelines.push(timeline)
  })

  return timelines
}

// Advanced hover effects with magnetic attraction
export const createMagneticHover = (element: string | Element, config: AdvancedAnimationConfig = {}) => {
  const {
    duration = 0.3,
    ease = 'power2.out'
  } = config

  const el = typeof element === 'string' ? document.querySelector(element) : element
  if (!el) return null

  const handleMouseMove = (e: Event) => {
    const mouseEvent = e as MouseEvent
    const rect = el.getBoundingClientRect()
    const x = mouseEvent.clientX - rect.left - rect.width / 2
    const y = mouseEvent.clientY - rect.top - rect.height / 2
    
    gsap.to(el, {
      x: x * 0.1,
      y: y * 0.1,
      duration,
      ease
    })
  }

  const handleMouseLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration,
      ease
    })
  }

  el.addEventListener('mousemove', handleMouseMove)
  el.addEventListener('mouseleave', handleMouseLeave)

  return () => {
    el.removeEventListener('mousemove', handleMouseMove)
    el.removeEventListener('mouseleave', handleMouseLeave)
  }
}

// Advanced loading animation
export const createLoadingAnimation = (container: string | Element) => {
  const el = typeof container === 'string' ? document.querySelector(container) : container
  if (!el) return null

  const loader = document.createElement('div')
  loader.style.position = 'fixed'
  loader.style.top = '0'
  loader.style.left = '0'
  loader.style.width = '100%'
  loader.style.height = '100%'
  loader.style.background = '#0f172a'
  loader.style.display = 'flex'
  loader.style.alignItems = 'center'
  loader.style.justifyContent = 'center'
  loader.style.zIndex = '9999'

  const spinner = document.createElement('div')
  spinner.style.width = '60px'
  spinner.style.height = '60px'
  spinner.style.border = '3px solid rgba(59,130,246,0.3)'
  spinner.style.borderTop = '3px solid #3b82f6'
  spinner.style.borderRadius = '50%'
  loader.appendChild(spinner)

  const text = document.createElement('div')
  text.textContent = 'Loading...'
  text.style.color = 'white'
  text.style.marginTop = '20px'
  text.style.fontSize = '14px'
  loader.appendChild(text)

  document.body.appendChild(loader)

  const timeline = gsap.timeline()
  
  timeline.to(spinner, {
    rotation: 360,
    duration: 1,
    repeat: -1,
    ease: 'linear'
  })

  timeline.to(text, {
    opacity: 0.5,
    duration: 0.5,
    repeat: -1,
    yoyo: true,
    ease: 'power2.inOut'
  }, 0)

  // Hide loader after 3 seconds
  setTimeout(() => {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => loader.remove()
    })
  }, 3000)

  return timeline
}

// Advanced scroll progress indicator
export const createScrollProgress = () => {
  const progress = document.createElement('div')
  progress.style.position = 'fixed'
  progress.style.top = '0'
  progress.style.left = '0'
  progress.style.width = '0%'
  progress.style.height = '3px'
  progress.style.background = 'linear-gradient(90deg, #3b82f6, #8b5cf6)'
  progress.style.zIndex = '9999'
  progress.style.transition = 'width 0.1s ease'
  document.body.appendChild(progress)

  const updateProgress = () => {
    const scrollTop = window.pageYOffset
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrollPercent = (scrollTop / docHeight) * 100
    progress.style.width = scrollPercent + '%'
  }

  window.addEventListener('scroll', updateProgress)
  updateProgress()

  return () => {
    window.removeEventListener('scroll', updateProgress)
    progress.remove()
  }
}

// Advanced page transition
export const createPageTransition = (callback: () => void) => {
  const overlay = document.createElement('div')
  overlay.style.position = 'fixed'
  overlay.style.top = '0'
  overlay.style.left = '0'
  overlay.style.width = '100%'
  overlay.style.height = '100%'
  overlay.style.background = '#0f172a'
  overlay.style.zIndex = '9999'
  overlay.style.display = 'flex'
  overlay.style.alignItems = 'center'
  overlay.style.justifyContent = 'center'
  document.body.appendChild(overlay)

  const text = document.createElement('div')
  text.textContent = 'Welcome to Finch Design'
  text.style.color = 'white'
  text.style.fontSize = '2rem'
  text.style.fontWeight = 'bold'
  text.style.opacity = '0'
  overlay.appendChild(text)

  const timeline = gsap.timeline({
    onComplete: () => {
      overlay.remove()
      callback()
    }
  })

  timeline.to(text, {
    opacity: 1,
    y: -20,
    duration: 1,
    ease: 'power3.out'
  })
  .to(text, {
    opacity: 0,
    y: 20,
    duration: 0.5,
    ease: 'power3.in'
  }, '+=1')
  .to(overlay, {
    opacity: 0,
    duration: 0.5,
    ease: 'power3.in'
  })

  return timeline
}
