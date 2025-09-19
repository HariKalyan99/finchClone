import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

export interface AnimationConfig {
  from?: {
    y?: number
    x?: number
    opacity?: number
    scale?: number
  }
  to?: {
    y?: number
    x?: number
    opacity?: number
    scale?: number
  }
  duration?: number
  delay?: number
  stagger?: number
  ease?: string
  once?: boolean
  trigger?: string | Element
  start?: string
  end?: string
  scrub?: boolean | number
}

export const createRevealAnimation = (config: AnimationConfig = {}) => {
  const {
    from = { y: 50, opacity: 0 },
    to = { y: 0, opacity: 1 },
    duration = 0.8,
    delay = 0,
    stagger = 0.1,
    ease = 'power2.out',
    once = true,
    trigger,
    start = 'top 80%',
    end = 'bottom 20%',
    scrub = false
  } = config

  return gsap.timeline({
    scrollTrigger: {
      trigger: trigger || undefined,
      start,
      end,
      once,
      scrub: scrub ? (typeof scrub === 'number' ? scrub : 1) : false,
      toggleActions: once ? 'play none none none' : 'play none reverse none'
    }
  }).fromTo(trigger || '.animate-reveal', from, {
    ...to,
    duration,
    delay,
    stagger,
    ease
  })
}

export const createStaggerAnimation = (elements: string | Element[], config: AnimationConfig = {}) => {
  const {
    from = { y: 30, opacity: 0 },
    to = { y: 0, opacity: 1 },
    duration = 0.6,
    stagger = 0.15,
    ease = 'power2.out'
  } = config

  return gsap.fromTo(elements, from, {
    ...to,
    duration,
    stagger,
    ease
  })
}

export const createParallaxAnimation = (element: string | Element, speed: number = 0.5) => {
  return gsap.to(element, {
    yPercent: -50 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  })
}

export const createHoverAnimation = (element: string | Element, scale: number = 1.05) => {
  const tl = gsap.timeline({ paused: true })
  
  tl.to(element, {
    scale,
    duration: 0.3,
    ease: 'power2.out'
  })

  return tl
}

export const createTextReveal = (text: string, config: AnimationConfig = {}) => {
  const {
    duration = 0.8,
    stagger = 0.05,
    ease = 'power2.out'
  } = config

  const words = text.split(' ')
  const wordElements = words.map((word) => {
    const span = document.createElement('span')
    span.textContent = word + ' '
    span.style.display = 'inline-block'
    span.style.overflow = 'hidden'
    
    const innerSpan = document.createElement('span')
    innerSpan.textContent = word + ' '
    innerSpan.style.display = 'inline-block'
    innerSpan.style.transform = 'translateY(100%)'
    
    span.appendChild(innerSpan)
    return span
  })

  const timeline = gsap.timeline()
  
  wordElements.forEach((wordEl, index) => {
    const innerSpan = wordEl.querySelector('span')
    timeline.to(innerSpan, {
      y: '0%',
      duration,
      delay: index * stagger,
      ease
    }, 0)
  })

  return { elements: wordElements, timeline }
}

export const createMaskReveal = (element: string | Element, direction: 'left' | 'right' | 'up' | 'down' = 'left') => {
  const directions = {
    left: { x: '-100%', x2: '0%', y: '0%', y2: '0%' },
    right: { x: '100%', x2: '0%', y: '0%', y2: '0%' },
    up: { x: '0%', x2: '0%', y: '-100%', y2: '0%' },
    down: { x: '0%', x2: '0%', y: '100%', y2: '0%' }
  }

  const directionConfig = directions[direction]

  return gsap.fromTo(element, {
    x: directionConfig.x,
    y: directionConfig.y,
    clipPath: direction === 'left' || direction === 'right' 
      ? 'inset(0 100% 0 0)' 
      : 'inset(100% 0 0 0)'
  }, {
    x: directionConfig.x2,
    y: directionConfig.y2,
    clipPath: 'inset(0 0 0 0)',
    duration: 1.2,
    ease: 'power3.out'
  })
}

export const createPageTransition = (element: string | Element) => {
  return gsap.timeline()
    .fromTo(element, 
      { 
        opacity: 0, 
        y: 20,
        scale: 0.98
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power2.out'
      }
    )
}

export const createExitTransition = (element: string | Element) => {
  return gsap.timeline()
    .to(element, {
      opacity: 0,
      y: -20,
      scale: 1.02,
      duration: 0.4,
      ease: 'power2.in'
    })
}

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

// Debug utilities
export const enableScrollTriggerMarkers = () => {
  ScrollTrigger.config({
    ignoreMobileResize: true
  })
  
  ScrollTrigger.defaults({
    markers: true
  })
}

export const createMasterTimeScale = () => {
  const control = document.createElement('div')
  control.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    background: rgba(0,0,0,0.8);
    color: white;
    padding: 10px;
    border-radius: 5px;
    font-family: monospace;
    font-size: 12px;
  `
  
  const slider = document.createElement('input')
  slider.type = 'range'
  slider.min = '0.1'
  slider.max = '3'
  slider.step = '0.1'
  slider.value = '1'
  slider.style.width = '100px'
  
  const label = document.createElement('div')
  label.textContent = 'Time Scale: 1.0x'
  
  slider.addEventListener('input', (e) => {
    const value = parseFloat((e.target as HTMLInputElement).value)
    gsap.globalTimeline.timeScale(value)
    label.textContent = `Time Scale: ${value.toFixed(1)}x`
  })
  
  control.appendChild(label)
  control.appendChild(slider)
  document.body.appendChild(control)
  
  return control
}
