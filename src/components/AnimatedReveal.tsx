import React, { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { AnimationConfig } from '../utils/animation'

gsap.registerPlugin(ScrollTrigger)

interface AnimatedRevealProps {
  children: ReactNode
  className?: string
  animation?: AnimationConfig
  as?: React.ElementType
  delay?: number
  stagger?: number
  once?: boolean
  trigger?: string | Element
  start?: string
  end?: string
  scrub?: boolean | number
}

export const AnimatedReveal: React.FC<AnimatedRevealProps> = ({
  children,
  className = '',
  animation = {},
  as: Component = 'div',
  delay = 0,
  stagger = 0.1,
  once = true,
  trigger,
  start = 'top 80%',
  end = 'bottom 20%',
  scrub = false
}) => {
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Ensure ScrollTrigger is properly initialized
    if (typeof window !== 'undefined' && ScrollTrigger) {
      ScrollTrigger.refresh()
    }

    const {
      from = { y: 50, opacity: 0 },
      to = { y: 0, opacity: 1 },
      duration = 0.8,
      ease = 'power2.out'
    } = animation

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: trigger || element,
        start,
        end,
        once,
        scrub: scrub ? (typeof scrub === 'number' ? scrub : 1) : false,
        toggleActions: once ? 'play none none none' : 'play none reverse none',
        invalidateOnRefresh: true
      }
    })

    timeline.fromTo(element, from, {
      ...to,
      duration,
      delay,
      stagger,
      ease
    })

    return () => {
      if (timeline) {
        timeline.kill()
      }
      if (typeof window !== 'undefined' && ScrollTrigger) {
        ScrollTrigger.getAll().forEach(trigger => {
          if (trigger.trigger === element) {
            trigger.kill()
          }
        })
      }
    }
  }, [animation, delay, stagger, once, trigger, start, end, scrub])

  return (
    <Component ref={elementRef} className={className}>
      {children}
    </Component>
  )
}

interface StaggerRevealProps {
  children: ReactNode[]
  className?: string
  stagger?: number
  delay?: number
  animation?: AnimationConfig
  as?: React.ElementType
}

export const StaggerReveal: React.FC<StaggerRevealProps> = ({
  children,
  className = '',
  stagger = 0.15,
  delay = 0,
  animation = {},
  as: Component = 'div'
}) => {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Ensure ScrollTrigger is properly initialized
    if (typeof window !== 'undefined' && ScrollTrigger) {
      ScrollTrigger.refresh()
    }

    const elements = Array.from(container.children)
    if (elements.length === 0) return

    const {
      from = { y: 30, opacity: 0 },
      to = { y: 0, opacity: 1 },
      duration = 0.6,
      ease = 'power2.out'
    } = animation

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        end: 'bottom 20%',
        once: true,
        invalidateOnRefresh: true
      }
    })

    timeline.fromTo(elements, from, {
      ...to,
      duration,
      delay,
      stagger,
      ease
    })

    return () => {
      if (timeline) {
        timeline.kill()
      }
      if (typeof window !== 'undefined' && ScrollTrigger) {
        ScrollTrigger.getAll().forEach(trigger => {
          if (trigger.trigger === container) {
            trigger.kill()
          }
        })
      }
    }
  }, [animation, delay, stagger])

  return (
    <Component ref={containerRef} className={className}>
      {children}
    </Component>
  )
}

interface ParallaxProps {
  children: ReactNode
  speed?: number
  className?: string
  as?: React.ElementType
}

export const Parallax: React.FC<ParallaxProps> = ({
  children,
  speed = 0.5,
  className = '',
  as: Component = 'div'
}) => {
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Ensure ScrollTrigger is properly initialized
    if (typeof window !== 'undefined' && ScrollTrigger) {
      ScrollTrigger.refresh()
    }

    let animation: gsap.core.Tween | null = null

    try {
      animation = gsap.to(element, {
        yPercent: -50 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true
        }
      })
    } catch (error) {
      console.warn('ScrollTrigger animation failed, falling back to static positioning:', error)
      // Fallback: just set a static transform
      gsap.set(element, { yPercent: 0 })
    }

    return () => {
      if (animation) {
        animation.kill()
      }
      if (typeof window !== 'undefined' && ScrollTrigger) {
        ScrollTrigger.getAll().forEach(trigger => {
          if (trigger.trigger === element) {
            trigger.kill()
          }
        })
      }
    }
  }, [speed])

  return (
    <Component ref={elementRef} className={className}>
      {children}
    </Component>
  )
}

interface HoverScaleProps {
  children: ReactNode
  scale?: number
  className?: string
  as?: React.ElementType
}

export const HoverScale: React.FC<HoverScaleProps> = ({
  children,
  scale = 1.05,
  className = '',
  as: Component = 'div'
}) => {
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const timeline = gsap.timeline({ paused: true })
    
    timeline.to(element, {
      scale,
      duration: 0.3,
      ease: 'power2.out'
    })

    const handleMouseEnter = () => timeline.play()
    const handleMouseLeave = () => timeline.reverse()

    element.addEventListener('mouseenter', handleMouseEnter)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      timeline.kill()
      element.removeEventListener('mouseenter', handleMouseEnter)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [scale])

  return (
    <Component ref={elementRef} className={className}>
      {children}
    </Component>
  )
}
