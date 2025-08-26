# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with React, Vite, and Tailwind CSS. The project has been transformed from the original Cline landing page into a personal portfolio featuring a cosmic-themed design with purple gradients and space elements.

## Common Commands

### Development
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

### Key Files for Editing
- `src/data/projects.js` - Project data, skills, and personal information
- `src/components/` - All React components for different sections
- `tailwind.config.js` - Custom Tailwind theme with cosmic colors and animations

## Architecture

### Component Structure
The app follows a single-page application pattern with these main components:
- `App.jsx` - Main app container with cosmic background
- `StarField.jsx` - Animated star background effect
- `Header.jsx` - Navigation header
- `Hero.jsx` - Main hero section with personal introduction
- `About.jsx` - About section
- `Projects.jsx` - Project showcase with filtering
- `Skills.jsx` - Skills display with progress bars
- `Contact.jsx` - Contact information and form
- `Footer.jsx` - Site footer

### Data Layer
All dynamic content is centralized in `src/data/projects.js`:
- `projects` - Array of portfolio projects with tech stack, descriptions, links
- `skills` - Categorized skills (frontend, backend, tools) with proficiency levels
- `personalInfo` - Personal details, bio, social links, contact info
- `categories` - Project filtering categories

### Styling System
- **Framework**: Tailwind CSS with custom theme extension
- **Color Scheme**: Purple-based cosmic theme with gradient backgrounds
- **Animations**: Custom float, glow, and twinkle animations
- **Responsive Design**: Mobile-first approach with breakpoints
- **Typography**: Space Grotesk for headings, Inter for body text

### Build Setup
- **Bundler**: Vite for fast development and building
- **React**: Version 19.1.1 with JSX
- **PostCSS**: For Tailwind CSS processing
- **ESLint**: Code quality with React-specific rules

## Development Guidelines

When modifying content:
1. Update project data in `src/data/projects.js` rather than hardcoding in components
2. Follow the existing component pattern for consistency
3. Use the established cosmic color palette (purple variants)
4. Maintain responsive design principles
5. Test with `npm run dev` before building

When adding new features:
1. Create components in `src/components/` directory
2. Import and use in `App.jsx` following the existing pattern
3. Use Tailwind classes following the established design system
4. Ensure proper ESLint compliance with `npm run lint`