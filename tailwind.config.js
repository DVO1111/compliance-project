/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand green ramp. These are static hexes rather than var(--primary-N)
        // because Tailwind's slash-opacity syntax (bg-primary-500/20) cannot
        // apply an alpha to a var() colour, and the behance-* entries below are
        // used that way ~70 times. They therefore duplicate the ramp in
        // src/styles/tokens.css and MUST be changed together with it.
        primary: {
          100: '#d7efe6',
          200: '#9ad6bf',
          300: '#46a480',
          400: '#2f745a',
          500: '#1e4d3b',
          700: '#123025',
        },
        danger: {
          DEFAULT: '#fb3748',
          hover: '#fa0511',
          active: '#c8040e',
        },
        ink: {
          primary: '#070808',
          secondary: '#525252',
          placeholder: '#9ba2a6',
          disabled: '#b6bbbe',
        },
        stroke: {
          subtle: '#ecedee',
          strong: '#d1d4d6',
        },
        brand: {
          50: '#e6f0ff',
          100: '#b3d1ff',
          200: '#80b3ff',
          300: '#4d94ff',
          400: '#1a75ff',
          500: '#004A99',
          600: '#003d7a',
          700: '#002D62',
          800: '#001f42',
          900: '#001029',
        },
        accent: {
          50: '#e6fff5',
          100: '#b3ffe0',
          200: '#80ffcc',
          300: '#4dffb8',
          400: '#1affa3',
          500: '#00D084',
          600: '#00A86B',
          700: '#008054',
          800: '#00573a',
          900: '#002e1f',
        },
        // Marketing website ("Website — UI" canvas). These point at the
        // custom properties in src/styles/website.css, which is the source of
        // truth — unlike the `primary` ramp above, nothing here is duplicated.
        //
        // That works because none of these is used with Tailwind's
        // slash-opacity syntax: `bg-wb-navy/20` cannot resolve an alpha
        // against a var() and would silently render nothing. The one
        // translucent value the design uses carries its own alpha as
        // `wb-rule`, so there is never a reason to reach for the slash here.
        wb: {
          navy: 'var(--wb-navy)',
          'navy-raised': 'var(--wb-navy-raised)',
          white: 'var(--wb-white)',
          cream: 'var(--wb-cream)',
          ink: 'var(--wb-ink)',
          'ink-muted': 'var(--wb-ink-muted)',
          body: 'var(--wb-body)',
          'green-tint': 'var(--wb-green-tint)',
          sand: 'var(--wb-sand)',
          amber: 'var(--wb-amber)',
          'on-navy': 'var(--wb-on-navy)',
          'on-navy-muted': 'var(--wb-on-navy-muted)',
          rule: 'var(--wb-rule-on-navy)',
          'rule-on-white': 'var(--wb-rule-on-white)',
          green: 'var(--wb-green)',
          'green-hover': 'var(--wb-green-hover)',
          mint: 'var(--wb-mint)',
          stop: 'var(--wb-stop)',
          'stop-ring': 'var(--wb-stop-ring)',
          'amber-ring': 'var(--wb-amber-ring)',
          'chip-border': 'var(--wb-chip-border)',
          'dash-border': 'var(--wb-dash-border)',
          'block-tint': 'var(--wb-block-tint)',
          'block-ink': 'var(--wb-block-ink)',
          'warn-tint': 'var(--wb-warn-tint)',
          'warn-ink': 'var(--wb-warn-ink)',
        },
        // Legacy palette from the starter template, being migrated out one tab
        // at a time. The Dashboard no longer uses any of it.
        //
        // The previous comment here claimed `blue` pointed at the Figma primary
        // "so existing bg-behance-blue usages theme correctly". It did not:
        // these are literal hexes, so the class never responded to the theme at
        // all, and it only looked right because the value happened to equal the
        // old primary-500. Now that the brand is green, that coincidence is
        // gone and the name is accurate again — this really is a blue.
        //
        // `behance-amber-*` is referenced 187 times across the app but has
        // never been defined here, so every one of those classes is dead and
        // renders no colour. Left alone deliberately: none are in the Dashboard,
        // and fixing them means deciding what colour they should have been.
        behance: {
          blue: '#2563eb',
          purple: '#8145CD',
          pink: '#CD45A2',
          green: '#13CD3C',
          dark: '#0F172A',
          surface: '#1E293B',
          'surface-light': '#334155'
        }
      },
      fontFamily: {
        // Mulish is the typeface specified by the Figma style guide. The
        // previous value named Inter, but no font was ever loaded — no link
        // tag, no @font-face — so the whole app fell back to the system sans.
        sans: ['Mulish Variable', 'Mulish', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Marketing-site families. The app keeps Mulish; these are used by
        // the landing pages via the --lp-font-* tokens.
        //
        // DISPLAY IS SORA, NOT BRICOLAGE GROTESQUE. The design moved the
        // headings onto the body face across both surfaces — the website
        // H1s now read Sora SemiBold in the file, as does the app chrome.
        // Bricolage had become the house face of every generated design on
        // the web this year, which is the whole reason for the move.
        //
        // Display and body naming the same family is deliberate, and the
        // two tokens are kept apart rather than collapsed: they carry
        // different weights and tracking, and keeping the seam means the
        // headings can be moved again without touching every call site.
        display: ['Sora Variable', 'Sora', 'system-ui', 'sans-serif'],
        body: ['Sora Variable', 'Sora', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      // Type scale from the Figma style guide. Pairs each size with its
      // designed line height, so `text-heading-04` sets both.
      fontSize: {
        'heading-01': ['0.875rem', { lineHeight: '1.125rem', fontWeight: '600' }],
        'heading-02': ['1rem', { lineHeight: '1.375rem', fontWeight: '600' }],
        'heading-03': ['1.25rem', { lineHeight: '1.625rem', fontWeight: '500' }],
        'heading-04': ['1.75rem', { lineHeight: '2.125rem', fontWeight: '500' }],
        'heading-05': ['2rem', { lineHeight: '2.5rem', fontWeight: '500' }],
        'heading-06': ['2.625rem', { lineHeight: '3.125rem', fontWeight: '500' }],
        'heading-07': ['3.375rem', { lineHeight: '4rem', fontWeight: '500' }],
        'body-short-01': ['0.875rem', { lineHeight: '1.125rem' }],
        'body-long-01': ['0.875rem', { lineHeight: '1.25rem' }],
        'body-short-02': ['1rem', { lineHeight: '1.375rem' }],
        'body-long-02': ['1rem', { lineHeight: '1.5rem' }],
        'label-01': ['0.75rem', { lineHeight: '1rem' }],
        'label-02': ['0.875rem', { lineHeight: '1.125rem' }],
        'caption-01': ['0.75rem', { lineHeight: '1rem' }],
        'helper-text-01': ['0.75rem', { lineHeight: '1rem' }],
      },
      // Control heights from the Button component sheet.
      height: {
        'control-sm': '32px',
        'control-md': '40px',
        'control': '48px',
        'control-lg': '56px',
      },
      animation: {
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'count-up': 'count-up 0.6s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
