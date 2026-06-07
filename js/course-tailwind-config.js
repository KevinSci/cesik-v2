/* ═══════════════════════════════════════════
   TAILWIND CONFIG — Shared for all course pages
   ═══════════════════════════════════════════ */

tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface": "#ffffff",
        "on-surface": "#1a1c1c",
        "surface-dim": "#f8f9fa",
        "surface-variant": "#f1f3f4",
        "on-surface-variant": "#4a4d4e",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f8f9fa",
        "surface-container": "#f1f3f4",
        "surface-container-high": "#e8eaed",
        "surface-container-highest": "#dadce0",
        "kintsugi-gold": "#C9A84C",
        "kintsugi-gold-light": "#E2C76A",
        "background-obsidian": "#1a1c1c",
        "deep-teal": "#336666",
        "outline": "#d2d5d6",
        "outline-variant": "#bdc1c2",
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#410002",
        "primary": "#765a00",
        "on-primary": "#ffffff",
        "primary-container": "#ffdf95",
        "on-primary-container": "#251a00",
        "secondary": "#396665",
        "on-secondary": "#ffffff",
        "secondary-container": "#bceceb",
        "on-secondary-container": "#002020",
        "tertiary": "#73558f",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#f4daff",
        "on-tertiary-container": "#2c1148",
        "background": "#ffffff",
        "on-background": "#1a1c1c",
        "glass-surface": "rgba(255, 255, 255, 0.8)"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "section-gap": "120px",
        "gutter": "32px",
        "safe-margin-desktop": "80px",
        "content-max-width": "1440px",
        "safe-margin-mobile": "24px"
      },
      fontFamily: {
        "headline-md": ["Cormorant Garamond", "serif"],
        "body-md": ["Inter", "sans-serif"],
        "quote-italic": ["Cormorant Garamond", "serif"],
        "body-lg": ["Inter", "sans-serif"],
        "display-lg": ["Cormorant Garamond", "serif"],
        "display-lg-mobile": ["Cormorant Garamond", "serif"],
        "headline-sm": ["Cormorant Garamond", "serif"],
        "label-caps": ["Inter", "sans-serif"]
      },
      fontSize: {
        "headline-md": ["42px", { lineHeight: "1.2", fontWeight: "500" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "quote-italic": ["24px", { lineHeight: "1.4", fontWeight: "400", fontStyle: "italic" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "display-lg": ["72px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-lg-mobile": ["48px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-sm": ["32px", { lineHeight: "1.3", fontWeight: "500" }],
        "label-caps": ["12px", { lineHeight: "1", letterSpacing: "0.1em", fontWeight: "600" }]
      }
    }
  }
};
