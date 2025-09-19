import React from 'react'
import { AnimatedReveal } from './AnimatedReveal'

interface SectionTitleProps {
  title: string
  subtitle?: string
  description?: string
  align?: 'left' | 'center' | 'right'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  description,
  align = 'center',
  size = 'lg',
  className = ''
}) => {
  const sizeClasses = {
    sm: {
      title: 'text-2xl lg:text-3xl',
      subtitle: 'text-lg',
      description: 'text-base'
    },
    md: {
      title: 'text-3xl lg:text-4xl',
      subtitle: 'text-xl',
      description: 'text-lg'
    },
    lg: {
      title: 'text-4xl lg:text-5xl xl:text-6xl',
      subtitle: 'text-xl lg:text-2xl',
      description: 'text-lg lg:text-xl'
    },
    xl: {
      title: 'text-5xl lg:text-6xl xl:text-7xl',
      subtitle: 'text-2xl lg:text-3xl',
      description: 'text-xl lg:text-2xl'
    }
  }

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  const currentSize = sizeClasses[size]
  const currentAlign = alignClasses[align]

  return (
    <div className={`${currentAlign} ${className}`}>
      {subtitle && (
        <AnimatedReveal
          animation={{
            from: { y: 20, opacity: 0 },
            to: { y: 0, opacity: 1 },
            delay: 0.1
          }}
        >
          <p className={`${currentSize.subtitle} font-medium text-primary-600 mb-4`}>
            {subtitle}
          </p>
        </AnimatedReveal>
      )}

      <AnimatedReveal
        animation={{
          from: { y: 30, opacity: 0 },
          to: { y: 0, opacity: 1 },
          delay: 0.2
        }}
      >
        <h2 className={`${currentSize.title} font-bold text-navy-900 mb-6 leading-tight`}>
          {title}
        </h2>
      </AnimatedReveal>

      {description && (
        <AnimatedReveal
          animation={{
            from: { y: 20, opacity: 0 },
            to: { y: 0, opacity: 1 },
            delay: 0.3
          }}
        >
          <p className={`${currentSize.description} text-navy-600 leading-relaxed max-w-4xl ${
            align === 'center' ? 'mx-auto' : ''
          }`}>
            {description}
          </p>
        </AnimatedReveal>
      )}
    </div>
  )
}

interface SectionTitleWithLineProps extends SectionTitleProps {
  showLine?: boolean
  lineColor?: string
}

export const SectionTitleWithLine: React.FC<SectionTitleWithLineProps> = ({
  showLine = true,
  lineColor = 'primary-500',
  ...props
}) => {
  return (
    <div className={props.className}>
      <SectionTitle {...props} />
      
      {showLine && (
        <AnimatedReveal
          animation={{
            from: { scaleX: 0, opacity: 0 },
            to: { scaleX: 1, opacity: 1 },
            delay: 0.4
          }}
          className={`mt-8 ${
            props.align === 'center' ? 'mx-auto' : 
            props.align === 'right' ? 'ml-auto' : ''
          }`}
        >
          <div className={`w-24 h-1 bg-${lineColor} rounded-full`}></div>
        </AnimatedReveal>
      )}
    </div>
  )
}

interface SectionTitleWithIconProps extends SectionTitleProps {
  icon: React.ReactNode
  iconPosition?: 'top' | 'left'
}

export const SectionTitleWithIcon: React.FC<SectionTitleWithIconProps> = ({
  icon,
  iconPosition = 'top',
  ...props
}) => {
  if (iconPosition === 'left') {
    return (
      <div className={`flex items-start gap-6 ${props.className}`}>
        <AnimatedReveal
          animation={{
            from: { scale: 0, opacity: 0 },
            to: { scale: 1, opacity: 1 },
            delay: 0.1
          }}
          className="flex-shrink-0"
        >
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600">
            {icon}
          </div>
        </AnimatedReveal>
        
        <div className="flex-1">
          <SectionTitle {...props} />
        </div>
      </div>
    )
  }

  return (
    <div className={props.className}>
      <AnimatedReveal
        animation={{
          from: { scale: 0, opacity: 0 },
          to: { scale: 1, opacity: 1 },
          delay: 0.1
        }}
        className={`${props.align === 'center' ? 'mx-auto' : 
          props.align === 'right' ? 'ml-auto' : ''} w-fit mb-6`}
      >
        <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 mx-auto">
          {icon}
        </div>
      </AnimatedReveal>
      
      <SectionTitle {...props} />
    </div>
  )
}
