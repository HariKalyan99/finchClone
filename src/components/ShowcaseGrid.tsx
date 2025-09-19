import React from 'react'
import { StaggerReveal } from './AnimatedReveal'
import { CaseCard, CaseCardFeatured, CaseCardGrid } from './CaseCard'
import { CaseStudy } from '../data/content'

interface ShowcaseGridProps {
  caseStudies: CaseStudy[]
  className?: string
}

export const ShowcaseGrid: React.FC<ShowcaseGridProps> = ({
  caseStudies,
  className = ''
}) => {
  const featuredCase = caseStudies[0]
  const regularCases = caseStudies.slice(1)

  return (
    <div className={`space-y-16 ${className}`}>
      {/* Featured Case Study */}
      <StaggerReveal
        stagger={0.2}
        className="w-full"
      >
        <CaseCardFeatured caseStudy={featuredCase} />
      </StaggerReveal>

      {/* Regular Case Studies Grid */}
      <StaggerReveal
        stagger={0.15}
        className="w-full"
      >
        <CaseCardGrid caseStudies={regularCases} />
      </StaggerReveal>
    </div>
  )
}

interface ShowcaseSectionProps {
  caseStudies: CaseStudy[]
  title?: string
  subtitle?: string
  className?: string
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  caseStudies,
  title = 'Our Work',
  subtitle = 'Explore our portfolio of successful projects and case studies',
  className = ''
}) => {
  return (
    <section id="work" className={`py-20 lg:py-32 bg-navy-50 ${className}`}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-navy-900 mb-6">
            {title}
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Showcase Grid */}
        <ShowcaseGrid caseStudies={caseStudies} />
      </div>
    </section>
  )
}

interface ShowcaseFilterProps {
  categories: string[]
  activeCategory: string
  onCategoryChange: (category: string) => void
  className?: string
}

export const ShowcaseFilter: React.FC<ShowcaseFilterProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
  className = ''
}) => {
  return (
    <div className={`flex flex-wrap justify-center gap-4 mb-12 ${className}`}>
      <button
        onClick={() => onCategoryChange('All')}
        className={`px-6 py-3 rounded-full font-medium transition-all duration-200 focus-ring ${
          activeCategory === 'All'
            ? 'bg-navy-900 text-white'
            : 'bg-white text-navy-700 hover:bg-navy-100'
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-200 focus-ring ${
            activeCategory === category
              ? 'bg-navy-900 text-white'
              : 'bg-white text-navy-700 hover:bg-navy-100'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

interface ShowcaseWithFilterProps {
  caseStudies: CaseStudy[]
  title?: string
  subtitle?: string
  className?: string
}

export const ShowcaseWithFilter: React.FC<ShowcaseWithFilterProps> = ({
  caseStudies,
  title = 'Our Work',
  subtitle = 'Explore our portfolio of successful projects and case studies',
  className = ''
}) => {
  const [activeCategory, setActiveCategory] = React.useState('All')
  
  const categories = React.useMemo(() => {
    const cats = Array.from(new Set(caseStudies.map(cs => cs.category)))
    return ['All', ...cats]
  }, [caseStudies])

  const filteredCaseStudies = React.useMemo(() => {
    if (activeCategory === 'All') return caseStudies
    return caseStudies.filter(cs => cs.category === activeCategory)
  }, [caseStudies, activeCategory])

  return (
    <section id="work" className={`py-20 lg:py-32 bg-navy-50 ${className}`}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-navy-900 mb-6">
            {title}
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Filter */}
        <ShowcaseFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Showcase Grid */}
        <ShowcaseGrid caseStudies={filteredCaseStudies} />
      </div>
    </section>
  )
}
