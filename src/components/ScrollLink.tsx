import React from 'react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

interface ScrollLinkProps {
  to: string
  children: React.ReactNode
  className?: string
  duration?: number
  offset?: number
  smooth?: boolean
  as?: React.ElementType
  onClick?: () => void
}

export const ScrollLink: React.FC<ScrollLinkProps> = ({
  to,
  children,
  className = '',
  duration = 1,
  offset = 0,
  smooth = true,
  as: Component = 'a',
  onClick
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    
    if (onClick) {
      onClick()
    }
    
    const target = document.querySelector(to)
    if (!target) return

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset

    if (smooth) {
      gsap.to(window, {
        duration,
        scrollTo: {
          y: targetPosition,
          autoKill: false
        },
        ease: 'power2.inOut'
      })
    } else {
      window.scrollTo(0, targetPosition)
    }
  }

  return (
    <Component
      href={to}
      onClick={handleClick}
      className={`cursor-pointer focus-ring ${className}`}
    >
      {children}
    </Component>
  )
}

interface SmoothScrollProps {
  children: React.ReactNode
  className?: string
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({
  children,
  className = ''
}) => {
  const handleWheel = (e: WheelEvent) => {
    e.preventDefault()
    
    const delta = e.deltaY
    const currentScroll = window.pageYOffset
    const targetScroll = currentScroll + delta * 0.5

    gsap.to(window, {
      duration: 0.1,
      scrollTo: {
        y: targetScroll,
        autoKill: false
      },
      ease: 'power2.out'
    })
  }

  React.useEffect(() => {
    const element = document.documentElement
    element.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      element.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return (
    <div className={className}>
      {children}
    </div>
  )
}
