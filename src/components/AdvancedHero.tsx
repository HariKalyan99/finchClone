import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollLink } from './ScrollLink'
import { heroContent } from '../data/content'
import { 
  createTextReveal, 
  createMorphingShapes, 
  createCursorFollower,
  createAdvancedParallax,
  createMagneticHover,
  createScrollProgress
} from '../utils/advancedAnimations'

gsap.registerPlugin(ScrollTrigger)

export const AdvancedHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)
  const [, setIsLoaded] = useState(false)

  useEffect(() => {
    if (!heroRef.current) return

    // Initialize scroll progress
    const cleanupProgress = createScrollProgress()

    // Create cursor follower
    const cleanupCursor = createCursorFollower()

    // Create morphing background shapes
    const morphTimeline = createMorphingShapes(heroRef.current)

    // Advanced text reveal
    if (titleRef.current) {
      createTextReveal(titleRef.current, {
        duration: 2,
        stagger: 0.03,
        delay: 0.5
      })
    }

    if (subtitleRef.current) {
      gsap.fromTo(subtitleRef.current, {
        opacity: 0,
        y: 50,
        rotationX: 15
      }, {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1.5,
        delay: 1.2,
        ease: 'power3.out'
      })
    }

    // CTA buttons animation
    if (ctaRef.current) {
      const buttons = ctaRef.current.children
      gsap.fromTo(buttons, {
        opacity: 0,
        y: 30,
        scale: 0.9
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        delay: 1.8,
        ease: 'back.out(1.7)'
      })
    }

    // Create floating particles
    createFloatingParticles()

    // Advanced parallax for visual elements
    if (visualRef.current && particlesRef.current) {
      createAdvancedParallax([
        { element: visualRef.current, speed: 0.5 },
        { element: particlesRef.current, speed: 0.3 }
      ])

      // Magnetic hover effect
      createMagneticHover(visualRef.current)
    }

    // Stats animation
    const stats = heroRef.current.querySelectorAll('.stat-item')
    gsap.fromTo(stats, {
      opacity: 0,
      y: 20,
      scale: 0.8
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      stagger: 0.1,
      delay: 2.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: stats[0],
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    })

    // Set loaded state
    setTimeout(() => setIsLoaded(true), 1000)

    return () => {
      cleanupProgress()
      cleanupCursor()
      if (morphTimeline) morphTimeline.kill()
    }
  }, [])

  const createFloatingParticles = () => {
    if (!particlesRef.current) return

    const particleCount = 50
    const particles = []

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      particle.style.position = 'absolute'
      particle.style.width = Math.random() * 4 + 2 + 'px'
      particle.style.height = particle.style.width
      particle.style.background = `hsl(${Math.random() * 60 + 200}, 70%, 60%)`
      particle.style.borderRadius = '50%'
      particle.style.opacity = (Math.random() * 0.5 + 0.2).toString()
      particle.style.left = Math.random() * 100 + '%'
      particle.style.top = Math.random() * 100 + '%'
      particle.style.pointerEvents = 'none'
      
      particlesRef.current.appendChild(particle)
      particles.push(particle)
    }

    // Animate particles
    particles.forEach((particle, index) => {
      gsap.to(particle, {
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        rotation: 360,
        duration: Math.random() * 10 + 10,
        repeat: -1,
        yoyo: true,
        ease: 'none',
        delay: index * 0.1
      })
    })
  }

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex items-center pt-20 lg:pt-24 bg-gradient-to-br from-navy-900 via-navy-800 to-purple-900 relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-purple-500/20 to-pink-500/20 animate-pulse"></div>
      </div>

      {/* Floating particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none"></div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-white/10">
              <div className="h-full bg-gradient-to-b from-transparent via-white/5 to-transparent animate-pulse"
                   style={{ animationDelay: `${i * 0.1}s` }}></div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Animated title */}
            <div className="overflow-hidden">
              <h1 
                ref={titleRef}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white"
              >
                {heroContent.title}
              </h1>
            </div>

            {/* Animated subtitle */}
            <div className="overflow-hidden">
              <p 
                ref={subtitleRef}
                className="text-lg sm:text-xl text-navy-200 leading-relaxed max-w-2xl"
              >
                {heroContent.subtitle}
              </p>
            </div>

            {/* Animated CTA buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
              <ScrollLink
                to="#work"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-xl font-medium hover:from-primary-600 hover:to-purple-700 transition-all duration-300 focus-ring transform hover:scale-105 hover:shadow-2xl"
              >
                <span className="relative z-10">{heroContent.cta}</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </ScrollLink>

              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/20 text-white rounded-xl font-medium hover:border-white/40 hover:bg-white/10 transition-all duration-300 focus-ring backdrop-blur-sm">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                {heroContent.secondaryCta}
              </button>
            </div>

            {/* Animated stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div className="stat-item text-center group">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300">
                  50+
                </div>
                <div className="text-sm text-navy-300 uppercase tracking-wider">Projects</div>
                <div className="w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
              <div className="stat-item text-center group">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                  98%
                </div>
                <div className="text-sm text-navy-300 uppercase tracking-wider">Satisfaction</div>
                <div className="w-full h-0.5 bg-gradient-to-r from-purple-500 to-transparent mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
              <div className="stat-item text-center group">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors duration-300">
                  5+
                </div>
                <div className="text-sm text-navy-300 uppercase tracking-wider">Years</div>
                <div className="w-full h-0.5 bg-gradient-to-r from-pink-500 to-transparent mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div
              ref={visualRef}
              className="relative w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-primary-500 via-purple-600 to-pink-600 shadow-2xl group cursor-pointer"
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-white/10"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-y-12"></div>
              </div>

              {/* Floating icons */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-32 h-32 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                    <Play className="w-16 h-16 text-white" />
                  </div>
                  
                  {/* Floating decorative elements */}
                  <div className="absolute -top-8 -right-8 w-6 h-6 bg-white/30 rounded-full animate-pulse"></div>
                  <div className="absolute -bottom-4 -left-4 w-4 h-4 bg-white/40 rounded-full animate-pulse delay-1000"></div>
                  <div className="absolute top-1/2 -left-6 w-3 h-3 bg-white/50 rounded-full animate-pulse delay-500"></div>
                  <div className="absolute top-1/4 -right-6 w-5 h-5 bg-white/25 rounded-full animate-pulse delay-1500"></div>
                </div>
              </div>

              {/* Animated text overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:translate-y-1 transition-transform duration-300">
                  Watch Our Work
                </h3>
                <p className="text-white/80 group-hover:text-white transition-colors duration-300">
                  See how we bring ideas to life
                </p>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Floating elements around the visual */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-400 to-purple-500 rounded-full opacity-60 animate-pulse blur-sm"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-40 animate-pulse delay-1000 blur-sm"></div>
            <div className="absolute top-1/2 -left-8 w-16 h-16 bg-gradient-to-br from-pink-400 to-red-500 rounded-full opacity-30 animate-pulse delay-500 blur-sm"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
