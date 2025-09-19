import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { ScrollLink } from './ScrollLink'
import { AnimatedReveal } from './AnimatedReveal'
import { navigationItems } from '../data/content'

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <AnimatedReveal
            animation={{ from: { x: -30, opacity: 0 }, to: { x: 0, opacity: 1 } }}
            className="flex-shrink-0"
          >
            <ScrollLink to="#hero" className="text-2xl font-bold text-gradient">
              Finch
            </ScrollLink>
          </AnimatedReveal>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item, _index) => (
              <AnimatedReveal
                key={item.label}
                animation={{
                  from: { y: -20, opacity: 0 },
                  to: { y: 0, opacity: 1 },
                  delay: _index * 0.1
                }}
              >
                <ScrollLink
                  to={item.href}
                  className="text-navy-700 hover:text-primary-600 transition-colors duration-200 font-medium focus-ring rounded-md px-2 py-1"
                >
                  {item.label}
                </ScrollLink>
              </AnimatedReveal>
            ))}
          </nav>

          {/* CTA Button */}
          <AnimatedReveal
            animation={{ from: { x: 30, opacity: 0 }, to: { x: 0, opacity: 1 } }}
            className="hidden lg:block"
          >
            <ScrollLink
              to="#contact"
              className="bg-navy-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-navy-800 transition-colors duration-200 focus-ring"
            >
              Get Started
            </ScrollLink>
          </AnimatedReveal>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-md text-navy-700 hover:text-primary-600 hover:bg-navy-50 transition-colors duration-200 focus-ring"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? 'max-h-96 opacity-100 visible'
              : 'max-h-0 opacity-0 invisible'
          } overflow-hidden`}
        >
          <nav className="py-4 space-y-2">
            {navigationItems.map((item, _index) => (
              <ScrollLink
                key={item.label}
                to={item.href}
                className="block px-4 py-3 text-navy-700 hover:text-primary-600 hover:bg-navy-50 rounded-md transition-colors duration-200 font-medium focus-ring"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </ScrollLink>
            ))}
            <div className="pt-4 border-t border-navy-200">
              <ScrollLink
                to="#contact"
                className="block mx-4 bg-navy-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-navy-800 transition-colors duration-200 text-center focus-ring"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </ScrollLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
