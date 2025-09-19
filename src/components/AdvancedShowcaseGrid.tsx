import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AdvancedCaseCard } from './AdvancedCaseCard'
import type { CaseStudy } from '../data/content'
import { createAdvancedReveal, createAdvancedParallax } from '../utils/advancedAnimations'

gsap.registerPlugin(ScrollTrigger)

interface AdvancedShowcaseGridProps {
  caseStudies: CaseStudy[]
  className?: string
}

export const AdvancedShowcaseGrid: React.FC<AdvancedShowcaseGridProps> = ({
  caseStudies,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [filteredStudies, setFilteredStudies] = useState(caseStudies)
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', ...Array.from(new Set(caseStudies.map(cs => cs.category)))]

  useEffect(() => {
    if (!containerRef.current) return

    // Create advanced reveal animation for the entire container
    createAdvancedReveal(containerRef.current, {
      duration: 1.5,
      stagger: 0.2
    })

    // Parallax effect for background elements
    const parallaxElements = containerRef.current.querySelectorAll('.parallax-element')
    createAdvancedParallax(
      Array.from(parallaxElements).map(el => ({ element: el, speed: 0.3 }))
    )

    // Staggered animation for grid items
    if (gridRef.current) {
      const gridItems = gridRef.current.children
      
      gsap.fromTo(gridItems, {
        opacity: 0,
        y: 100,
        scale: 0.8,
        rotationX: 45
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      })
    }

    // Featured card special animation
    if (featuredRef.current) {
      gsap.fromTo(featuredRef.current, {
        opacity: 0,
        y: 150,
        scale: 0.9,
        rotationY: 15
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: featuredRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      })
    }
  }, [])

  const handleFilterChange = (category: string) => {
    setActiveFilter(category)
    
    if (category === 'All') {
      setFilteredStudies(caseStudies)
    } else {
      setFilteredStudies(caseStudies.filter(cs => cs.category === category))
    }

    // Animate filter change
    if (gridRef.current) {
      const gridItems = gridRef.current.children
      
      gsap.to(gridItems, {
        opacity: 0,
        y: 50,
        scale: 0.9,
        duration: 0.3,
        stagger: 0.05,
        ease: 'power2.in',
        onComplete: () => {
          gsap.fromTo(gridItems, {
            opacity: 0,
            y: 50,
            scale: 0.9
          }, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out'
          })
        }
      })
    }
  }

  const featuredCase = filteredStudies[0]
  const regularCases = filteredStudies.slice(1)

  return (
    <div ref={containerRef} className={`space-y-16 ${className}`}>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleFilterChange(category)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 focus-ring transform hover:scale-105 ${
              activeFilter === category
                ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white shadow-lg'
                : 'bg-white text-navy-700 hover:bg-navy-50 border border-navy-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured Case Study */}
      {featuredCase && (
        <div ref={featuredRef} className="w-full">
          <AdvancedCaseCard caseStudy={featuredCase} featured={true} />
        </div>
      )}

      {/* Regular Case Studies Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {regularCases.map((caseStudy, index) => (
          <AdvancedCaseCard
            key={caseStudy.id}
            caseStudy={caseStudy}
            index={index}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="parallax-element absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary-400/20 to-purple-500/20 rounded-full blur-xl"></div>
        <div className="parallax-element absolute -bottom-20 -left-20 w-60 h-60 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-full blur-xl"></div>
        <div className="parallax-element absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-pink-400/20 to-red-500/20 rounded-full blur-xl"></div>
      </div>
    </div>
  )
}

interface AdvancedShowcaseSectionProps {
  caseStudies: CaseStudy[]
  title?: string
  subtitle?: string
  className?: string
}

export const AdvancedShowcaseSection: React.FC<AdvancedShowcaseSectionProps> = ({
  caseStudies,
  title = 'Our Work',
  subtitle = 'Explore our portfolio of successful projects and case studies',
  className = ''
}) => {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // Section entrance animation
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    })

    // Title animation
    if (titleRef.current) {
      timeline.fromTo(titleRef.current, {
        opacity: 0,
        y: 100,
        scale: 0.8
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out'
      })
    }

    // Subtitle animation
    if (subtitleRef.current) {
      timeline.fromTo(subtitleRef.current, {
        opacity: 0,
        y: 50
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out'
      }, '-=0.6')
    }

    // Background animation
    const bgElements = sectionRef.current.querySelectorAll('.bg-animate')
    timeline.fromTo(bgElements, {
      opacity: 0,
      scale: 1.1
    }, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: 'power2.out'
    }, '-=0.8')
  }, [])

  return (
    <section ref={sectionRef} className={`py-20 lg:py-32 relative overflow-hidden ${className}`}>
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-50 via-white to-purple-50 bg-animate"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent bg-animate"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 
            ref={titleRef}
            className="text-4xl lg:text-5xl xl:text-6xl font-bold text-navy-900 mb-6"
          >
            {title}
          </h2>
          <p 
            ref={subtitleRef}
            className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed"
          >
            {subtitle}
          </p>
        </div>

        {/* Showcase Grid */}
        <AdvancedShowcaseGrid caseStudies={caseStudies} />
      </div>
    </section>
  )
}
