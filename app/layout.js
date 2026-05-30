// Import the global CSS stylesheet. This ensures Next.js bundles and loads your 
// custom brand fonts, glassmorphism templates, and luxury animations dynamically across all pages.
import './globals.css';

/**
 * Next.js 14 SEO Configuration
 * Define metadata for search engine crawlers (SEO). This sets titles and descriptions
 * natively, eliminating the need to write custom HTML head tag overrides manually.
 */
export const metadata = {
  title: 'AURELIAN | Luxury Event Management',
  description: 'Luxury weddings, exciting celebrations, and professionally managed sports events curated for the most discerning clients.',
};

/**
 * Next.js 14 Page Viewport Configuration
 * Establishes responsive dimensions and scale configurations across device profiles.
 */
export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

/**
 * Root Layout Component
 * The master wrapper for all pages. Next.js 14 uses this template to inject
 * custom layouts, fonts, script files, and metadata tags automatically.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Load luxury brand Google Fonts for layout-shift-free performance */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400..900;1,400..900&family=Manrope:wght@200..800&display=swap" 
          rel="stylesheet" 
        />
        {/* Load standard modern Google Icons used across active buttons and toast elements */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" 
          rel="stylesheet" 
        />
      </head>
      <body className="bg-background text-on-background font-body-md selection:bg-primary-container selection:text-on-primary-container">
        {/* Renders active child pages dynamically */}
        {children}
      </body>
    </html>
  );
}
