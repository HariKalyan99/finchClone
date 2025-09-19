import React, { useEffect, useRef } from 'react'
import { ExternalLink, Calendar, Tag, ArrowRight, Eye, Heart } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CaseStudy } from '../data/content'
import { createMagneticHover } from '../utils/advancedAnimations'

gsap.registerPlugin(ScrollTrigger)

interface AdvancedCaseCardProps {
  caseStudy: CaseStudy
  index?: number
  className?: string
  featured?: boolean
}

export const AdvancedCaseCard: React.FC<AdvancedCaseCardProps> = ({
  caseStudy,
  index = 0,
  className = '',
  featured = false
}) => {
  const cardRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const tagsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardRef.current) return

    // Magnetic hover effect
    const cleanupMagnetic = createMagneticHover(cardRef.current)

    // Scroll-triggered animation
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })

    // Initial state
    gsap.set(cardRef.current, {
      opacity: 0,
      y: 100,
      rotationX: 15,
      scale: 0.9
    })

    // Card entrance animation
    timeline.to(cardRef.current, {
      opacity: 1,
      y: 0,
      rotationX: 0,
      scale: 1,
      duration: 1.2,
      ease: 'power3.out',
      delay: index * 0.2
    })

    // Image animation
    if (imageRef.current) {
      timeline.fromTo(imageRef.current, {
        scale: 1.2,
        rotation: 5
      }, {
        scale: 1,
        rotation: 0,
        duration: 1.5,
        ease: 'power2.out'
      }, '-=0.8')
    }

    // Content animation
    if (contentRef.current) {
      const contentElements = contentRef.current.children
      timeline.fromTo(contentElements, {
        opacity: 0,
        y: 30
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.6')
    }

    // Tags animation
    if (tagsRef.current) {
      const tagElements = tagsRef.current.children
      timeline.fromTo(tagElements, {
        opacity: 0,
        scale: 0.8,
        rotation: -10
      }, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      }, '-=0.4')
    }

    // Hover animations
    const handleMouseEnter = () => {
      if (!cardRef.current || !imageRef.current || !overlayRef.current) return

      gsap.to(cardRef.current, {
        y: -10,
        scale: 1.02,
        duration: 0.4,
        ease: 'power2.out'
      })

      gsap.to(imageRef.current, {
        scale: 1.1,
        rotation: 2,
        duration: 0.6,
        ease: 'power2.out'
      })

      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3
      })

      // Animate tags
      if (tagsRef.current) {
        gsap.to(tagsRef.current.children, {
          scale: 1.05,
          duration: 0.3,
          stagger: 0.05,
          ease: 'power2.out'
        })
      }
    }

    const handleMouseLeave = () => {
      if (!cardRef.current || !imageRef.current || !overlayRef.current) return

      gsap.to(cardRef.current, {
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out'
      })

      gsap.to(imageRef.current, {
        scale: 1,
        rotation: 0,
        duration: 0.6,
        ease: 'power2.out'
      })

      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3
      })

      // Reset tags
      if (tagsRef.current) {
        gsap.to(tagsRef.current.children, {
          scale: 1,
          duration: 0.3,
          stagger: 0.05,
          ease: 'power2.out'
        })
      }
    }

    if (cardRef.current) {
      cardRef.current.addEventListener('mouseenter', handleMouseEnter)
      cardRef.current.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      if (cleanupMagnetic) cleanupMagnetic()
      if (cardRef.current) {
        cardRef.current.removeEventListener('mouseenter', handleMouseEnter)
        cardRef.current.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [index])

  if (featured) {
    return (
      <article
        ref={cardRef}
        className={`group cursor-pointer ${className}`}
      >
        <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative overflow-hidden">
              <div
                ref={imageRef}
                className="relative w-full h-64 lg:h-full bg-gradient-to-br from-primary-500 to-purple-600"
                style={{
                  backgroundImage: `url(${caseStudy.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div
                  ref={overlayRef}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0"
                />
                
                {/* Floating badges */}
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center px-4 py-2 bg-white/90 backdrop-blur-sm text-sm font-medium text-navy-700 rounded-full shadow-lg">
                    <Tag className="w-4 h-4 mr-2" />
                    {caseStudy.category}
                  </span>
                </div>

                <div className="absolute top-6 right-6">
                  <span className="inline-flex items-center px-4 py-2 bg-white/90 backdrop-blur-sm text-sm font-medium text-navy-700 rounded-full shadow-lg">
                    <Calendar className="w-4 h-4 mr-2" />
                    {caseStudy.year}
                  </span>
                </div>

                {/* Hover action button */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                    <ExternalLink className="w-6 h-6 text-navy-700" />
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div ref={contentRef} className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                  Featured Project
                </span>
              </div>

              <h3 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-6 group-hover:text-primary-600 transition-colors duration-300">
                {caseStudy.title}
              </h3>
              
              <p className="text-lg text-navy-600 mb-8 leading-relaxed">
                {caseStudy.description}
              </p>

              <div ref={tagsRef} className="flex flex-wrap gap-3 mb-8">
                {caseStudy.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="inline-flex items-center px-3 py-1.5 bg-navy-100 text-navy-700 text-sm font-medium rounded-lg hover:bg-navy-200 transition-colors duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button className="inline-flex items-center text-navy-900 font-medium hover:text-primary-600 transition-colors duration-200 group/btn">
                  View Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </button>

                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 text-navy-500 hover:text-red-500 transition-colors duration-200">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">24</span>
                  </button>
                  <button className="flex items-center space-x-1 text-navy-500 hover:text-blue-500 transition-colors duration-200">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">1.2k</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      ref={cardRef}
      className={`group cursor-pointer ${className}`}
    >
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden h-full">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <div
            ref={imageRef}
            className="relative w-full h-48 sm:h-56 bg-gradient-to-br from-primary-500 to-purple-600"
            style={{
              backgroundImage: `url(${caseStudy.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0"
            />
            
            {/* Floating badges */}
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-navy-700 rounded-full shadow-lg">
                <Tag className="w-3 h-3 mr-1" />
                {caseStudy.category}
              </span>
            </div>

            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-navy-700 rounded-full shadow-lg">
                <Calendar className="w-3 h-3 mr-1" />
                {caseStudy.year}
              </span>
            </div>

            {/* Hover action button */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                <ExternalLink className="w-5 h-5 text-navy-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div ref={contentRef} className="p-6 h-full flex flex-col">
          <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
            {caseStudy.title}
          </h3>
          
          <p className="text-navy-600 mb-4 leading-relaxed flex-grow">
            {caseStudy.description}
          </p>

          {/* Tags */}
          <div ref={tagsRef} className="flex flex-wrap gap-2">
            {caseStudy.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="inline-flex items-center px-2.5 py-1 bg-navy-100 text-navy-700 text-xs font-medium rounded-md hover:bg-navy-200 transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
