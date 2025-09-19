import React, { useState, useEffect, useRef } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollLink } from './ScrollLink'
import { navigationItems } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export const AdvancedHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!headerRef.current) return

    // Header entrance animation
    const timeline = gsap.timeline()

    // Logo animation
    if (logoRef.current) {
      timeline.fromTo(logoRef.current, {
        opacity: 0,
        x: -50,
        scale: 0.8
      }, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        ease: 'power3.out'
      })
    }

    // Navigation animation
    if (navRef.current) {
      const navItems = navRef.current.children
      timeline.fromTo(navItems, {
        opacity: 0,
        y: -20,
        rotationX: 45
      }, {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.5')
    }

    // CTA animation
    if (ctaRef.current) {
      timeline.fromTo(ctaRef.current, {
        opacity: 0,
        x: 50,
        scale: 0.8
      }, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.3')
    }

    // Scroll-triggered header animation
    gsap.to(headerRef.current, {
      y: -100,
      duration: 0.3,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: 'body',
        start: 'top -100px',
        end: 'bottom top',
        toggleActions: 'play none reverse none'
      }
    })

    // Logo hover animation
    if (logoRef.current) {
      const handleMouseEnter = () => {
        gsap.to(logoRef.current, {
          scale: 1.1,
          rotation: 5,
          duration: 0.3,
          ease: 'power2.out'
        })
      }

      const handleMouseLeave = () => {
        gsap.to(logoRef.current, {
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'power2.out'
        })
      }

      logoRef.current.addEventListener('mouseenter', handleMouseEnter)
      logoRef.current.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        logoRef.current?.removeEventListener('mouseenter', handleMouseEnter)
        logoRef.current?.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)

    if (menuRef.current) {
      if (!isMenuOpen) {
        // Open menu animation
        gsap.fromTo(menuRef.current, {
          opacity: 0,
          y: -20,
          scale: 0.95
        }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        })

        // Animate menu items
        const menuItems = menuRef.current.querySelectorAll('.menu-item')
        gsap.fromTo(menuItems, {
          opacity: 0,
          x: -20
        }, {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.1
        })
      } else {
        // Close menu animation
        const menuItems = menuRef.current.querySelectorAll('.menu-item')
        gsap.to(menuItems, {
          opacity: 0,
          x: -20,
          duration: 0.2,
          stagger: 0.05,
          ease: 'power2.in'
        })

        gsap.to(menuRef.current, {
          opacity: 0,
          y: -20,
          scale: 0.95,
          duration: 0.3,
          ease: 'power2.in',
          delay: 0.1
        })
      }
    }
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div ref={logoRef} className="flex-shrink-0">
            <ScrollLink to="#hero" className="text-2xl font-bold text-gradient group flex items-center">
              <Sparkles className="w-6 h-6 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Finch
            </ScrollLink>
          </div>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <ScrollLink
                key={item.label}
                to={item.href}
                className="text-navy-700 hover:text-primary-600 transition-all duration-300 font-medium focus-ring rounded-md px-3 py-2 relative group"
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-purple-500 group-hover:w-full transition-all duration-300"></div>
              </ScrollLink>
            ))}
          </nav>

          {/* CTA Button */}
          <div ref={ctaRef} className="hidden lg:block">
            <ScrollLink
              to="#contact"
              className="bg-gradient-to-r from-primary-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-primary-600 hover:to-purple-700 transition-all duration-300 focus-ring transform hover:scale-105 hover:shadow-lg group"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </ScrollLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-md text-navy-700 hover:text-primary-600 hover:bg-navy-50 transition-all duration-300 focus-ring group"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu 
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                }`} 
              />
              <X 
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                }`} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          ref={menuRef}
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? 'max-h-96 opacity-100 visible'
              : 'max-h-0 opacity-0 invisible'
          } overflow-hidden`}
        >
          <nav className="py-4 space-y-2">
            {navigationItems.map((item) => (
              <ScrollLink
                key={item.label}
                to={item.href}
                className="menu-item block px-4 py-3 text-navy-700 hover:text-primary-600 hover:bg-navy-50 rounded-md transition-all duration-300 font-medium focus-ring group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </ScrollLink>
            ))}
            <div className="pt-4 border-t border-navy-200">
              <ScrollLink
                to="#contact"
                className="menu-item block mx-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-primary-600 hover:to-purple-700 transition-all duration-300 text-center focus-ring group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </ScrollLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
