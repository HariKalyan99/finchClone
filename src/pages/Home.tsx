import React, { useEffect } from 'react'
import { AdvancedHeader } from '../components/AdvancedHeader'
import { AdvancedHero } from '../components/AdvancedHero'
import { AdvancedShowcaseSection } from '../components/AdvancedShowcaseGrid'
import { SectionTitle } from '../components/SectionTitle'
import { Footer } from '../components/Footer'
import { caseStudies } from '../data/content'
import { setupReducedMotion, createLoadingAnimation, createPageTransition } from '../utils/advancedAnimations'

export const Home: React.FC = () => {
  useEffect(() => {
    // Setup reduced motion preferences
    setupReducedMotion()
    
    // Create loading animation
    createLoadingAnimation(document.body)
    
    // Create page transition
    createPageTransition(() => {
      console.log('Page loaded with advanced animations!')
    })
  }, [])

  return (
    <div className="min-h-screen">
      <AdvancedHeader />
      <AdvancedHero />
      
      {/* Work Section */}
      <AdvancedShowcaseSection
        caseStudies={caseStudies}
        title="Our Work"
        subtitle="Explore our portfolio of successful projects and case studies"
      />

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <SectionTitle
              title="We're passionate about creating exceptional digital experiences"
              subtitle="About Us"
              description="Our team of designers and developers work together to bring your vision to life. We combine creativity with technical expertise to deliver solutions that not only look great but also perform exceptionally."
              size="lg"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Design</h3>
              <p className="text-navy-600">
                Beautiful, intuitive designs that engage users and drive results.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Development</h3>
              <p className="text-navy-600">
                Fast, reliable, and scalable solutions built with modern technologies.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Strategy</h3>
              <p className="text-navy-600">
                Data-driven strategies that align with your business goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-32 bg-navy-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <SectionTitle
              title="Our Services"
              subtitle="What We Do"
              description="We offer a comprehensive range of services to help you succeed in the digital world."
              size="lg"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">UI/UX Design</h3>
              <p className="text-navy-600 mb-6">
                User-centered design that creates intuitive and engaging experiences.
              </p>
              <ul className="space-y-2 text-sm text-navy-600">
                <li>• User Research & Analysis</li>
                <li>• Wireframing & Prototyping</li>
                <li>• Visual Design & Branding</li>
                <li>• Usability Testing</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-xl">💻</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Web Development</h3>
              <p className="text-navy-600 mb-6">
                Custom web applications built with modern technologies and best practices.
              </p>
              <ul className="space-y-2 text-sm text-navy-600">
                <li>• Frontend Development</li>
                <li>• Backend Development</li>
                <li>• Database Design</li>
                <li>• API Integration</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Mobile Development</h3>
              <p className="text-navy-600 mb-6">
                Native and cross-platform mobile apps that deliver exceptional user experiences.
              </p>
              <ul className="space-y-2 text-sm text-navy-600">
                <li>• iOS Development</li>
                <li>• Android Development</li>
                <li>• Cross-platform Solutions</li>
                <li>• App Store Optimization</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">SEO & Analytics</h3>
              <p className="text-navy-600 mb-6">
                Data-driven strategies to improve your online visibility and performance.
              </p>
              <ul className="space-y-2 text-sm text-navy-600">
                <li>• Search Engine Optimization</li>
                <li>• Analytics Setup & Monitoring</li>
                <li>• Performance Optimization</li>
                <li>• Conversion Tracking</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Digital Strategy</h3>
              <p className="text-navy-600 mb-6">
                Strategic planning and consulting to help you achieve your digital goals.
              </p>
              <ul className="space-y-2 text-sm text-navy-600">
                <li>• Digital Transformation</li>
                <li>• Technology Consulting</li>
                <li>• Process Optimization</li>
                <li>• Team Training</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-xl">🛠️</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Maintenance & Support</h3>
              <p className="text-navy-600 mb-6">
                Ongoing support and maintenance to keep your digital products running smoothly.
              </p>
              <ul className="space-y-2 text-sm text-navy-600">
                <li>• Bug Fixes & Updates</li>
                <li>• Security Monitoring</li>
                <li>• Performance Optimization</li>
                <li>• 24/7 Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-32 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <SectionTitle
              title="Ready to start your project?"
              subtitle="Get In Touch"
              description="Let's discuss how we can help bring your ideas to life. We're here to answer any questions and provide a free consultation."
              size="lg"
            />

            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hello@finchdesign.com"
                className="inline-flex items-center justify-center px-8 py-4 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800 transition-colors duration-200 focus-ring"
              >
                Start a Project
              </a>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-navy-200 text-navy-700 rounded-lg font-medium hover:border-navy-300 hover:bg-navy-50 transition-colors duration-200 focus-ring"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
