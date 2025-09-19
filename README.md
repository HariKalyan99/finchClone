# Finch Design Clone

A pixel-faithful clone of [thefinch.design](https://thefinch.design/) built with React, TypeScript, Vite, TailwindCSS, and GSAP. This project recreates the visual style, layout, and animation feel of the original site while using placeholder content and assets.

## 🚀 Features

- **Modern Tech Stack**: React 19 + TypeScript + Vite
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Smooth Animations**: GSAP + ScrollTrigger for engaging interactions
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Performance**: Lazy loading, code splitting, and optimized assets
- **Developer Experience**: ESLint, Prettier, and comprehensive documentation

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with custom design tokens
- **Animations**: GSAP + ScrollTrigger
- **Icons**: Lucide React
- **Linting**: ESLint + Prettier
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd finch-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🏗️ Build & Deploy

### Development
```bash
npm run dev          # Start development server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
```

### Production
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

## 🎨 Design System

### Colors
- **Primary**: Navy (#0f172a) and Purple (#7c3aed) palette
- **Accent**: Light background (#f8fafc) with dark accents
- **Text**: Navy-900 for headings, Navy-600 for body text

### Typography
- **Font Family**: Inter (primary), Manrope (display)
- **Scale**: Responsive from 16px to 64px
- **Weights**: 300-800 with proper hierarchy

### Spacing
- **Scale**: 4px base unit (0.25rem to 36rem)
- **Container**: Max-width 88rem with responsive padding

## 🎭 Animations

### GSAP Components
- **AnimatedReveal**: Scroll-triggered reveal animations
- **StaggerReveal**: Staggered animations for multiple elements
- **Parallax**: Parallax scrolling effects
- **HoverScale**: Hover scale animations

### Animation Features
- **ScrollTrigger**: Intersection-based animations
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **Performance**: Optimized for 60fps
- **Debug Mode**: Toggle markers and time scale controls

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnimatedReveal.tsx
│   ├── CaseCard.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ScrollLink.tsx
│   ├── SectionTitle.tsx
│   └── ShowcaseGrid.tsx
├── data/               # Content and configuration
│   └── content.ts
├── pages/              # Page components
│   └── Home.tsx
├── styles/             # Global styles
│   └── globals.css
├── utils/              # Utility functions
│   └── animation.ts
├── App.tsx
└── main.tsx
```

## 🎯 Key Components

### AnimatedReveal
Reusable component for scroll-triggered animations with configurable properties:
- `from`/`to`: Animation start/end states
- `delay`/`stagger`: Timing controls
- `once`: Play once or on every scroll
- `trigger`/`start`/`end`: ScrollTrigger configuration

### CaseCard
Portfolio card component with hover effects and responsive design:
- Image lazy loading
- Tag system
- Hover animations
- Accessibility features

### Hero
Landing section with text reveal and parallax effects:
- Animated title with word-by-word reveal
- Parallax background elements
- Call-to-action buttons
- Statistics display

## 🔧 Customization

### Changing Colors
Update the color palette in `tailwind.config.js`:
```javascript
colors: {
  primary: { /* your colors */ },
  navy: { /* your colors */ },
  purple: { /* your colors */ }
}
```

### Modifying Animations
Adjust animation timings in `src/utils/animation.ts`:
```typescript
export const createRevealAnimation = (config: AnimationConfig = {}) => {
  const {
    duration = 0.8,    // Change default duration
    stagger = 0.1,     // Change stagger timing
    ease = 'power2.out' // Change easing
  } = config
  // ...
}
```

### Adding Content
Update `src/data/content.ts` with your content:
```typescript
export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Your Project',
    description: 'Project description',
    image: 'your-image-url',
    tags: ['Tag1', 'Tag2'],
    category: 'Category',
    year: '2024'
  }
]
```

## 🚀 Performance

### Optimizations
- **Lazy Loading**: Images load only when needed
- **Code Splitting**: Components loaded on demand
- **Tree Shaking**: Unused code eliminated
- **Minification**: Production builds are minified
- **Caching**: Static assets cached efficiently

### Bundle Analysis
```bash
npm run build
# Check dist/ folder for optimized assets
```

## ♿ Accessibility

### Features
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Reduced Motion**: Respects user motion preferences

### Testing
```bash
# Use browser dev tools to test accessibility
# Check for proper heading hierarchy
# Verify keyboard navigation works
# Test with screen reader
```

## 🐛 Debugging

### GSAP Debug Tools
Enable debug mode in development:
```typescript
import { enableScrollTriggerMarkers, createMasterTimeScale } from './utils/animation'

// Show ScrollTrigger markers
enableScrollTriggerMarkers()

// Add time scale control
createMasterTimeScale('.debug-control')
```

### Common Issues
1. **Animations not working**: Check if ScrollTrigger is properly registered
2. **Performance issues**: Reduce animation complexity or enable reduced motion
3. **Layout shifts**: Ensure proper image dimensions are set

## 📱 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS 14+, Android 8+
- **Features**: CSS Grid, Flexbox, ES2020, Web Animations API

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is for educational purposes. The original design belongs to [thefinch.design](https://thefinch.design/).

## 🙏 Acknowledgments

- Original design inspiration from [thefinch.design](https://thefinch.design/)
- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📞 Support

For questions or support, please open an issue or contact the development team.

---

**Note**: This is a clone project created for educational purposes. All placeholder content and assets should be replaced with original content before use in production.