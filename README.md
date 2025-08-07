# HotelAI Voice Assistant Landing Page

A modern, responsive React landing page showcasing an AI voice assistant solution for hotels. Built with TypeScript, Tailwind CSS, and Framer Motion for smooth animations.

## Quick Start

```bash
# Clone and install
git clone <repository-url>
cd hotel-ui
npm install

# Start development
npm start

# Build for production
npm run build
```

## Features

- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)
- **Multi-language Support**: English and Russian language switching
- **Modern UI/UX**: Professional design with smooth animations
- **Interactive Elements**: "Talk to the Assistant" button with visual feedback
- **Accessibility**: Built with accessibility best practices
- **Performance**: Optimized with modern React patterns

## Technology Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Heroicons** for beautiful icons
- **Headless UI** for accessible components

## Current Status

✅ **Production Ready** - Optimized build with clean code structure  
✅ **Multi-language** - English and Russian support  
✅ **Responsive Design** - Works on all devices  
✅ **Quality Assured** - ESLint, Prettier, and TypeScript  
✅ **Performance Optimized** - 100.1 kB gzipped bundle  
✅ **Clean Architecture** - Modular components and hooks

## Code Quality Tools

- **ESLint** with TypeScript support for code quality
- **Prettier** for consistent code formatting
- **TypeScript** for type safety and better development experience
- **Custom Hooks** for reusable state management
- **Component Architecture** following React best practices

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd hotel-ui
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Development Workflow

1. **Code Quality**: Run `npm run quality` to check linting, formatting, and types
2. **Formatting**: Run `npm run format` to automatically format code
3. **Type Checking**: Run `npm run type-check` to verify TypeScript types
4. **Build Testing**: Run `npm run build` to test production build

### Troubleshooting

**Build Issues:**

```bash
# Clear cache and reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Linting Issues:**

```bash
# Fix auto-fixable issues
npm run lint:fix
```

**Formatting Issues:**

```bash
# Format all files
npm run format
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Check code quality
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Verify TypeScript types
- `npm run quality` - Run all quality checks
- `npm run serve` - Serve production build locally

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header/         # Header component with language switcher
│   ├── Hero/           # Hero section component
│   ├── Features/       # Features showcase component
│   ├── HowItWorks/     # Process explanation component
│   ├── Benefits/       # Benefits section component
│   ├── CTA/           # Call-to-action component
│   ├── Footer/        # Footer component
│   └── index.ts       # Component exports
├── constants/          # Application constants
│   └── content.ts     # Multi-language content data
├── hooks/             # Custom React hooks
│   ├── useLanguage.ts # Language management hook
│   └── useAssistant.ts # Assistant functionality hook
├── types/             # TypeScript type definitions
│   └── index.ts       # All type definitions
├── utils/             # Utility functions
│   └── assistant.ts   # Assistant-related utilities
├── App.tsx            # Main application component
├── index.tsx          # Application entry point
├── index.css          # Global styles with Tailwind
└── react-app-env.d.ts # TypeScript environment declarations
```

## Key Features Implemented

### 1. Language Switching

- Toggle between English and Russian
- All content dynamically updates
- Maintains state across page interactions

### 2. Interactive Assistant Button

- "Talk to the Assistant" button with visual feedback
- Simulated listening state with animations
- Ready for future Twilio integration

### 3. Responsive Sections

- Hero section with compelling copy
- Features showcase with icons
- How it works process flow
- Benefits and use cases
- Call-to-action sections

### 4. Modern Design Elements

- Gradient backgrounds
- Smooth scroll animations
- Hover effects and transitions
- Professional color scheme
- Typography hierarchy

## Customization

### Colors

The project uses a custom hotel-themed color palette defined in `tailwind.config.js`:

```javascript
hotel: {
  50: '#f0f9ff',
  100: '#e0f2fe',
  // ... more shades
}
```

### Content

All text content is stored in the `CONTENT` object in `src/constants/content.ts`. To add new languages or modify content:

1. Add new language object to the `CONTENT` object
2. Update the `Language` type in `src/types/index.ts`
3. Add language switcher button to the Header component

### Styling

- Uses Tailwind CSS utility classes
- Custom component classes defined in `index.css`
- Responsive breakpoints: sm, md, lg, xl

## Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy Options

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your repository for automatic deployments
- **AWS S3**: Upload the `build` folder to an S3 bucket
- **GitHub Pages**: Use `gh-pages` package

## Future Enhancements

- [ ] Add more languages (Spanish, French, etc.)
- [ ] Integrate with Twilio for actual voice functionality
- [ ] Add contact forms and lead capture
- [ ] Implement analytics tracking
- [ ] Add dark mode support
- [ ] Create component library for reusability

## Performance

- Optimized bundle size (100.1 kB gzipped)
- Efficient re-renders with React hooks
- Tailwind CSS for optimized styles
- Framer Motion for smooth animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please reach out to the development team.

---

**Note**: This is a frontend-only implementation. Backend integration with Twilio or other voice services would require additional development.
