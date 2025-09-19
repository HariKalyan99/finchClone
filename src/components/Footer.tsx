import React from 'react'
import { Twitter, Linkedin, Dribbble, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { AnimatedReveal } from './AnimatedReveal'
import { ScrollLink } from './ScrollLink'
import { footerContent } from '../data/content'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <AnimatedReveal
                animation={{
                  from: { y: 30, opacity: 0 },
                  to: { y: 0, opacity: 1 },
                  delay: 0.1
                }}
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gradient mb-4">
                    {footerContent.company}
                  </h3>
                  <p className="text-navy-300 leading-relaxed">
                    {footerContent.description}
                  </p>
                </div>
              </AnimatedReveal>

              <AnimatedReveal
                animation={{
                  from: { y: 30, opacity: 0 },
                  to: { y: 0, opacity: 1 },
                  delay: 0.2
                }}
                className="space-y-4"
              >
                <div className="flex items-center text-navy-300">
                  <Mail className="w-5 h-5 mr-3" />
                  <a href="mailto:hello@finchdesign.com" className="hover:text-white transition-colors duration-200">
                    hello@finchdesign.com
                  </a>
                </div>
                <div className="flex items-center text-navy-300">
                  <Phone className="w-5 h-5 mr-3" />
                  <a href="tel:+1234567890" className="hover:text-white transition-colors duration-200">
                    +1 (234) 567-890
                  </a>
                </div>
                <div className="flex items-center text-navy-300">
                  <MapPin className="w-5 h-5 mr-3" />
                  <span>San Francisco, CA</span>
                </div>
              </AnimatedReveal>
            </div>

            {/* Work Links */}
            <div>
              <AnimatedReveal
                animation={{
                  from: { y: 30, opacity: 0 },
                  to: { y: 0, opacity: 1 },
                  delay: 0.3
                }}
              >
                <h4 className="text-lg font-semibold mb-6">Work</h4>
                <ul className="space-y-4">
                  {footerContent.links.work.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-navy-300 hover:text-white transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            </div>

            {/* Company Links */}
            <div>
              <AnimatedReveal
                animation={{
                  from: { y: 30, opacity: 0 },
                  to: { y: 0, opacity: 1 },
                  delay: 0.4
                }}
              >
                <h4 className="text-lg font-semibold mb-6">Company</h4>
                <ul className="space-y-4">
                  {footerContent.links.company.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-navy-300 hover:text-white transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            </div>

            {/* Services Links */}
            <div>
              <AnimatedReveal
                animation={{
                  from: { y: 30, opacity: 0 },
                  to: { y: 0, opacity: 1 },
                  delay: 0.5
                }}
              >
                <h4 className="text-lg font-semibold mb-6">Services</h4>
                <ul className="space-y-4">
                  {footerContent.links.services.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-navy-300 hover:text-white transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <AnimatedReveal
          animation={{
            from: { y: 30, opacity: 0 },
            to: { y: 0, opacity: 1 },
            delay: 0.6
          }}
          className="py-12 border-t border-navy-800"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-bold mb-4">Stay Updated</h4>
            <p className="text-navy-300 mb-8">
              Get the latest insights and updates from our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-navy-800 border border-navy-700 rounded-lg text-white placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-navy-900">
                Subscribe
              </button>
            </div>
          </div>
        </AnimatedReveal>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-navy-800">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <AnimatedReveal
              animation={{
                from: { y: 20, opacity: 0 },
                to: { y: 0, opacity: 1 },
                delay: 0.7
              }}
            >
              <p className="text-navy-400 text-sm">
                © {currentYear} {footerContent.company}. All rights reserved.
              </p>
            </AnimatedReveal>

            <AnimatedReveal
              animation={{
                from: { y: 20, opacity: 0 },
                to: { y: 0, opacity: 1 },
                delay: 0.8
              }}
              className="flex items-center space-x-6"
            >
              <a
                href={footerContent.social.twitter}
                className="text-navy-400 hover:text-white transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={footerContent.social.linkedin}
                className="text-navy-400 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={footerContent.social.dribbble}
                className="text-navy-400 hover:text-white transition-colors duration-200"
                aria-label="Dribbble"
              >
                <Dribbble className="w-5 h-5" />
              </a>
              <a
                href={footerContent.social.instagram}
                className="text-navy-400 hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </AnimatedReveal>
          </div>
        </div>
      </div>
    </footer>
  )
}
