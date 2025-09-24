---
title: "Building My Portfolio Website"
date: "2024-01-10"
topics: ["react", "typescript", "web-development"]
excerpt: "The technical decisions and challenges faced while building this portfolio."
readTime: "5 min read"
---

# Building My Portfolio Website

Creating a personal portfolio is more than just showcasing your work—it's an opportunity to demonstrate your technical skills, design sensibilities, and attention to detail. Here's how I approached building this site and the key decisions I made along the way.

## Tech Stack Decisions

When building this portfolio, I wanted to balance modern development practices with performance and maintainability.

### Frontend Framework: React + TypeScript

I chose React with TypeScript for several reasons:

- **Type Safety**: Catches errors at compile time, reducing bugs in production
- **Component Reusability**: Easy to maintain and extend as the site grows
- **Rich Ecosystem**: Great tooling, libraries, and community support
- **Industry Standard**: Demonstrates familiarity with widely-used technologies

### Styling Approach

Instead of using a CSS framework like Bootstrap or Tailwind, I opted for custom CSS with CSS variables for theming:

```css
:root {
  --primary-color: #4F46E5;
  --background-color: #ffffff;
  --text-color: #1f2937;
  --border-color: #e5e7eb;
}

[data-theme="dark"] {
  --background-color: #0f172a;
  --text-color: #f8fafc;
  --border-color: #374151;
}
```

This approach gives me:
- **Full Control**: No fighting against framework defaults
- **Performance**: No unused CSS bloating the bundle
- **Flexibility**: Easy to customize and extend
- **Learning**: Deeper understanding of CSS fundamentals

## Animation Strategy

I used **Framer Motion** for smooth, performant animations:

```typescript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};
```

Key benefits:
- **Declarative**: Animations defined alongside components
- **Performance**: Hardware-accelerated transforms
- **Accessibility**: Respects user's motion preferences
- **Developer Experience**: Intuitive API and great documentation

## Project Structure

I organized the code for maintainability:

```
src/
├── components/       # Reusable UI components
├── pages/           # Route-level components
├── hooks/           # Custom React hooks
├── utils/           # Helper functions
├── styles/          # Global styles and variables
└── data/            # Static content and configuration
```

## Performance Optimizations

### Code Splitting

Routes are lazy-loaded to reduce initial bundle size:

```typescript
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
```

### Image Optimization

- **WebP Format**: Modern format with better compression
- **Responsive Images**: Different sizes for different screen sizes
- **Lazy Loading**: Images load as they enter the viewport

### Bundle Analysis

Regular monitoring with webpack-bundle-analyzer to catch bloat:

```bash
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

## Deployment Pipeline

The site deploys automatically using GitHub Actions:

1. **Push to main** triggers the workflow
2. **Build** the React application
3. **Deploy** to GitHub Pages
4. **Cache** dependencies for faster builds

```yaml
- name: Deploy to GitHub Pages
  uses: peaceiris/actions-gh-pages@v3
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    publish_dir: ./build
```

## Accessibility Considerations

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Color Contrast**: Meets WCAG AA standards
- **Screen Readers**: Descriptive alt text and ARIA labels
- **Motion Preferences**: Respects `prefers-reduced-motion`

## Lessons Learned

### What Went Well

- **TypeScript** caught many bugs before they reached production
- **Component-driven development** made the UI consistent and reusable
- **CSS variables** made theming trivial to implement
- **Automated deployment** saved time and reduced errors

### What I'd Do Differently

- **Start with a design system** earlier in the process
- **Add more comprehensive testing** from the beginning
- **Consider using a headless CMS** for easier content management
- **Implement better error boundaries** for more graceful failures

## What's Next?

Future improvements I'm planning:

1. **Blog System**: Auto-discovery of markdown posts ✅ (Done!)
2. **Interactive Demos**: Embedded examples of projects
3. **Performance Monitoring**: Real user metrics dashboard
4. **CMS Integration**: Easier content management
5. **PWA Features**: Offline support and app-like experience

## Technical Metrics

Final build stats:
- **Bundle Size**: 245KB gzipped
- **Lighthouse Score**: 98/100
- **First Contentful Paint**: 1.2s
- **Time to Interactive**: 1.8s

## Conclusion

Building this portfolio was an excellent exercise in balancing technical requirements with user experience. Every decision was made with performance, maintainability, and scalability in mind.

The most valuable lesson was that **simple solutions often work best**. While it's tempting to use the latest and greatest tools, sometimes vanilla CSS and thoughtful architecture deliver better results than complex frameworks.

---

*The source code for this portfolio is available on [GitHub](https://github.com/your-username/portfolio). Feel free to explore and use it as inspiration for your own projects!*
