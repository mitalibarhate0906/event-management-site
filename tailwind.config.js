/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./public/**/*.html",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-background": "#1c1b1b",
        "on-tertiary-container": "#47453d",
        "surface": "#fcf9f8",
        "surface-container-lowest": "#ffffff",
        "primary-container": "#d4af37",
        "on-secondary-container": "#636451",
        "on-tertiary": "#ffffff",
        "inverse-surface": "#313030",
        "surface-container-high": "#eae7e7",
        "surface-dim": "#dcd9d9",
        "on-secondary-fixed": "#1b1d0e",
        "tertiary-container": "#b7b3a9",
        "on-tertiary-fixed": "#1d1c15",
        "error-container": "#ffdad6",
        "primary-fixed-dim": "#e9c349",
        "inverse-on-surface": "#f3f0ef",
        "surface-container-highest": "#e5e2e1",
        "on-error-container": "#93000a",
        "on-primary": "#ffffff",
        "surface-bright": "#fcf9f8",
        "outline-variant": "#d0c5af",
        "tertiary-fixed-dim": "#cbc6bc",
        "tertiary": "#615e56",
        "on-surface-variant": "#4d4635",
        "surface-variant": "#e5e2e1",
        "surface-container": "#f0eded",
        "background": "#fcf9f8",
        "primary": "#735c00",
        "on-primary-fixed-variant": "#574500",
        "surface-tint": "#735c00",
        "inverse-primary": "#e9c349",
        "secondary-fixed-dim": "#c8c8b0",
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "primary-fixed": "#ffe088",
        "secondary-container": "#e1e1c9",
        "on-primary-fixed": "#241a00",
        "surface-container-low": "#f6f3f2",
        "secondary": "#5e604d",
        "on-primary-container": "#554300",
        "secondary-fixed": "#e4e4cc",
        "on-secondary": "#ffffff",
        "outline": "#7f7663",
        "on-surface": "#1c1b1b",
        "on-secondary-fixed-variant": "#474836",
        "tertiary-fixed": "#e7e2d7",
        "on-tertiary-fixed-variant": "#49473f"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      spacing: {
        "gutter": "32px",
        "margin-mobile": "20px",
        "container-max": "1440px",
        "margin-desktop": "80px",
        "unit": "8px"
      },
      fontFamily: {
        "body-md": ["var(--font-manrope)"],
        "label-sm": ["var(--font-manrope)"],
        "body-lg": ["var(--font-manrope)"],
        "headline-lg": ["var(--font-bodoni-moda)"],
        "headline-lg-mobile": ["var(--font-bodoni-moda)"],
        "display-lg": ["var(--font-bodoni-moda)"],
        "headline-md": ["var(--font-bodoni-moda)"]
      },
      fontSize: {
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.1em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "headline-lg": ["48px", { lineHeight: "56px", fontWeight: "600" }],
        "headline-lg-mobile": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "display-lg": ["80px", { lineHeight: "90px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "40px", fontWeight: "500" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms')
  ],
}
