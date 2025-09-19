export interface CaseStudy {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  category: string
  year: string
  link?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Digital Transformation Platform',
    description: 'A comprehensive platform that revolutionized how enterprises manage their digital workflows and processes.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
    tags: ['Web App', 'Enterprise', 'React'],
    category: 'Web Development',
    year: '2024',
    link: '#'
  },
  {
    id: '2',
    title: 'E-commerce Experience',
    description: 'Redesigned shopping experience that increased conversion rates by 40% through intuitive user flows.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    tags: ['E-commerce', 'UX/UI', 'Mobile'],
    category: 'Product Design',
    year: '2024',
    link: '#'
  },
  {
    id: '3',
    title: 'Brand Identity System',
    description: 'Complete visual identity overhaul for a tech startup, establishing a cohesive brand presence.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e927a9?w=800&h=600&fit=crop',
    tags: ['Branding', 'Identity', 'Strategy'],
    category: 'Brand Design',
    year: '2023',
    link: '#'
  },
  {
    id: '4',
    title: 'Mobile Banking App',
    description: 'Secure and user-friendly mobile banking solution with advanced financial management features.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
    tags: ['Mobile', 'Fintech', 'Security'],
    category: 'Mobile Development',
    year: '2023',
    link: '#'
  },
  {
    id: '5',
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard that provides real-time insights and data visualization for business metrics.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['SaaS', 'Analytics', 'Dashboard'],
    category: 'Web Development',
    year: '2024',
    link: '#'
  },
  {
    id: '6',
    title: 'Healthcare Platform',
    description: 'Patient management system that streamlines healthcare workflows and improves patient outcomes.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
    tags: ['Healthcare', 'Platform', 'Management'],
    category: 'Web Development',
    year: '2023',
    link: '#'
  }
]

export const heroContent = {
  title: 'We craft digital experiences that matter',
  subtitle: 'Transforming ideas into exceptional digital products through thoughtful design and cutting-edge technology.',
  cta: 'View Our Work',
  secondaryCta: 'Get in Touch'
}

export const navigationItems = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' }
]

export const footerContent = {
  company: 'Finch Design',
  description: 'Crafting exceptional digital experiences through thoughtful design and innovative technology.',
  links: {
    work: ['Portfolio', 'Case Studies', 'Process'],
    company: ['About', 'Team', 'Careers'],
    services: ['Design', 'Development', 'Strategy'],
    contact: ['Get in Touch', 'Newsletter', 'Social']
  },
  social: {
    twitter: '#',
    linkedin: '#',
    dribbble: '#',
    instagram: '#'
  }
}
