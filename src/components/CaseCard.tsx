import React from 'react'
import { ExternalLink, Calendar, Tag } from 'lucide-react'
import { HoverScale } from './AnimatedReveal'
import { CaseStudy } from '../data/content'

interface CaseCardProps {
  caseStudy: CaseStudy
  index?: number
  className?: string
}

export const CaseCard: React.FC<CaseCardProps> = ({
  caseStudy,
  index = 0,
  className = ''
}) => {
  return (
    <HoverScale
      scale={1.02}
      className={`group cursor-pointer ${className}`}
    >
      <article className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden card-hover">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <img
            src={caseStudy.image}
            alt={caseStudy.title}
            className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-navy-700 rounded-full">
              <Tag className="w-3 h-3 mr-1" />
              {caseStudy.category}
            </span>
          </div>

          {/* Year Badge */}
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-navy-700 rounded-full">
              <Calendar className="w-3 h-3 mr-1" />
              {caseStudy.year}
            </span>
          </div>

          {/* External Link Icon */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-navy-700" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
            {caseStudy.title}
          </h3>
          
          <p className="text-navy-600 mb-4 leading-relaxed">
            {caseStudy.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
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
      </article>
    </HoverScale>
  )
}

interface CaseCardGridProps {
  caseStudies: CaseStudy[]
  className?: string
}

export const CaseCardGrid: React.FC<CaseCardGridProps> = ({
  caseStudies,
  className = ''
}) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${className}`}>
      {caseStudies.map((caseStudy, index) => (
        <CaseCard
          key={caseStudy.id}
          caseStudy={caseStudy}
          index={index}
        />
      ))}
    </div>
  )
}

interface CaseCardFeaturedProps {
  caseStudy: CaseStudy
  className?: string
}

export const CaseCardFeatured: React.FC<CaseCardFeaturedProps> = ({
  caseStudy,
  className = ''
}) => {
  return (
    <HoverScale
      scale={1.01}
      className={`group cursor-pointer ${className}`}
    >
      <article className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover">
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative overflow-hidden">
            <img
              src={caseStudy.image}
              alt={caseStudy.title}
              className="w-full h-64 lg:h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="absolute top-6 left-6">
              <span className="inline-flex items-center px-4 py-2 bg-white/90 backdrop-blur-sm text-sm font-medium text-navy-700 rounded-full">
                <Tag className="w-4 h-4 mr-2" />
                {caseStudy.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <div className="mb-4">
              <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                <Calendar className="w-4 h-4 mr-1" />
                {caseStudy.year}
              </span>
            </div>

            <h3 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-6 group-hover:text-primary-600 transition-colors duration-200">
              {caseStudy.title}
            </h3>
            
            <p className="text-lg text-navy-600 mb-8 leading-relaxed">
              {caseStudy.description}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {caseStudy.tags.map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  className="inline-flex items-center px-3 py-1.5 bg-navy-100 text-navy-700 text-sm font-medium rounded-lg hover:bg-navy-200 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button className="inline-flex items-center text-navy-900 font-medium hover:text-primary-600 transition-colors duration-200 group/btn">
              View Project
              <ExternalLink className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </article>
    </HoverScale>
  )
}
