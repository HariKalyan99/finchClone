import React, { useEffect, useRef } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import { AnimatedReveal, Parallax } from './AnimatedReveal'
import { ScrollLink } from './ScrollLink'
import { ErrorBoundary } from './ErrorBoundary'
import { heroContent } from '../data/content'
import { createTextReveal, createMaskReveal } from '../utils/animation'

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return

    // Create text reveal animation for the main title
    const titleElement = heroRef.current.querySelector('.hero-title')
    if (titleElement) {
      const { elements } = createTextReveal(heroContent.title, {
        duration: 0.8,
        stagger: 0.05
      })
      
      // Replace the title with animated elements
      titleElement.innerHTML = ''
      elements.forEach(el => titleElement.appendChild(el))
    }

    // Create mask reveal for the visual
    if (visualRef.current) {
      createMaskReveal(visualRef.current, 'right')
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-screen flex items-center pt-20 lg:pt-24 bg-gradient-to-br from-accent-light via-white to-navy-50"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <AnimatedReveal
              animation={{
                from: { y: 30, opacity: 0 },
                to: { y: 0, opacity: 1 },
                delay: 0.2
              }}
            >
              <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-navy-900">
                {heroContent.title}
              </h1>
            </AnimatedReveal>

            <AnimatedReveal
              animation={{
                from: { y: 30, opacity: 0 },
                to: { y: 0, opacity: 1 },
                delay: 0.4
              }}
            >
              <p className="text-lg sm:text-xl text-navy-600 leading-relaxed max-w-2xl">
                {heroContent.subtitle}
              </p>
            </AnimatedReveal>

            <AnimatedReveal
              animation={{
                from: { y: 30, opacity: 0 },
                to: { y: 0, opacity: 1 },
                delay: 0.6
              }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <ScrollLink
                to="#work"
                className="inline-flex items-center justify-center px-8 py-4 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800 transition-colors duration-200 focus-ring group"
              >
                {heroContent.cta}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </ScrollLink>

              <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-navy-200 text-navy-700 rounded-lg font-medium hover:border-navy-300 hover:bg-navy-50 transition-colors duration-200 focus-ring group">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                {heroContent.secondaryCta}
              </button>
            </AnimatedReveal>

            {/* Stats */}
            <AnimatedReveal
              animation={{
                from: { y: 30, opacity: 0 },
                to: { y: 0, opacity: 1 },
                delay: 0.8
              }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-navy-200"
            >
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-navy-900">50+</div>
                <div className="text-sm text-navy-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-navy-900">98%</div>
                <div className="text-sm text-navy-600">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-navy-900">5+</div>
                <div className="text-sm text-navy-600">Years</div>
              </div>
            </AnimatedReveal>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <ErrorBoundary>
              <Parallax speed={0.3} className="relative">
                <div
                  ref={visualRef}
                  className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500 to-purple-600 shadow-2xl"
                >
                  {/* Placeholder visual content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="w-32 h-32 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                        <Play className="w-16 h-16" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Watch Our Work</h3>
                      <p className="text-white/80">See how we bring ideas to life</p>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full"></div>
                  <div className="absolute top-1/2 left-4 w-12 h-12 bg-white/10 rounded-full"></div>
                </div>
              </Parallax>
            </ErrorBoundary>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-100 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-100 rounded-full opacity-40 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
