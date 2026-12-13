// Decorative, theme-aware illustrations for the home page hero and feature sections.
// Colours are pulled from the active theme's CSS custom properties so the artwork follows
// light/dark mode and the nawishta/white/black theme switch automatically.

const HeroIllustration = (props) => (
  <svg viewBox="0 0 420 420" width="100%" height="100%" fill="none" {...props}>
    <circle cx="210" cy="210" r="200" fill="var(--gold-soft)" opacity="0.14" />
    <circle cx="210" cy="210" r="150" fill="var(--gold-soft)" opacity="0.18" />

    {/* crescent + stars flourish */}
    <path
      d="M210 58c-20 6-34 24-34 46 0 26 21 47 47 47 10 0 19-3 27-8-8 19-27 32-49 32-29 0-53-24-53-53s24-53 53-53c3 0 6 0 9 1z"
      fill="var(--gold)"
    />
    <circle cx="276" cy="70" r="5" fill="var(--gold)" />
    <circle cx="298" cy="92" r="3" fill="var(--gold)" />

    {/* open book */}
    <path
      d="M70 230c40-16 78-16 118 2v118c-40-18-78-18-118-2V230z"
      fill="var(--paper-card)"
      stroke="var(--spine)"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M350 230c-40-16-78-16-118 2v118c40-18 78-18 118-2V230z"
      fill="var(--paper-card)"
      stroke="var(--spine)"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path d="M188 232v118" stroke="var(--gold)" strokeWidth="4" />

    {/* nastaliq-ish page lines */}
    <path d="M92 258c26-8 54-8 78 2" stroke="var(--spine)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    <path d="M92 278c30-9 58-7 78 3" stroke="var(--spine)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    <path d="M92 298c22-6 50-5 78 4" stroke="var(--spine)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    <path d="M250 260c24-10 52-10 78-1" stroke="var(--spine)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    <path d="M250 280c26-9 54-7 78 2" stroke="var(--spine)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    <path d="M250 300c20-6 50-6 78 3" stroke="var(--spine)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />

    {/* feather quill resting on the right-hand page, nib touching the paper */}
    <g>
      <path d="M313 170L262 255" stroke="var(--ink-soft)" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M313 170c20-22 46-26 56-14 2 20-10 42-34 50-16 5-30-8-22-36z"
        fill="var(--oxblood)"
      />
      <path d="M317 176c12 10 20 24 20 38" stroke="var(--gold-soft)" strokeWidth="2" opacity="0.6" />
    </g>
  </svg>
);

const FloatingFeather = (props) => (
  <svg viewBox="0 0 40 40" width="100%" height="100%" {...props}>
    <path
      d="M4 36C2 20 12 6 28 4c0 18-10 30-24 32z"
      fill="var(--gold)"
    />
    <path d="M6 34C14 22 20 14 27 6" stroke="var(--paper-card)" strokeWidth="1.5" opacity="0.6" />
  </svg>
);

const FloatingBook = (props) => (
  <svg viewBox="0 0 40 40" width="100%" height="100%" {...props}>
    <path
      d="M4 8c8-4 16-4 16 0v26c0-4-8-4-16 0V8z"
      fill="var(--paper-card)"
      stroke="var(--spine)"
      strokeWidth="2.5"
    />
    <path
      d="M36 8c-8-4-16-4-16 0v26c0-4 8-4 16 0V8z"
      fill="var(--paper-card)"
      stroke="var(--spine)"
      strokeWidth="2.5"
    />
  </svg>
);

const FloatingStar = (props) => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" {...props}>
    <path
      d="M12 2l2.6 6.7L22 9l-5.4 4.8L18 22l-6-4-6 4 1.4-8.2L2 9l7.4-.3z"
      fill="var(--gold)"
    />
  </svg>
);

const ReadingIllustration = (props) => (
  <svg viewBox="0 0 320 260" width="100%" height="100%" fill="none" {...props}>
    <ellipse cx="160" cy="230" rx="130" ry="14" fill="var(--spine)" opacity="0.08" />

    {/* desk / stand */}
    <rect x="60" y="150" width="200" height="10" rx="4" fill="var(--gold)" />
    <rect x="80" y="160" width="12" height="46" fill="var(--gold)" opacity="0.6" />
    <rect x="228" y="160" width="12" height="46" fill="var(--gold)" opacity="0.6" />

    {/* open book on stand */}
    <path
      d="M70 150c30-20 60-20 90 0 30-20 60-20 90 0v-14c-30-20-60-20-90 0-30-20-60-20-90 0v14z"
      fill="var(--paper-card)"
      stroke="var(--spine)"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path d="M90 140c16-8 32-8 48 2" stroke="var(--spine)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    <path d="M90 128c16-8 32-8 48 2" stroke="var(--spine)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    <path d="M182 142c16-10 32-10 48-2" stroke="var(--spine)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    <path d="M182 130c16-10 32-10 48-2" stroke="var(--spine)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />

    {/* quill beside the book */}
    <g transform="translate(246 70) rotate(25)">
      <path d="M0 0c22-4 40 8 44 30-10-4-30-14-44-30z" fill="var(--oxblood)" />
      <path d="M42 28l22 30" stroke="var(--ink-soft)" strokeWidth="3.5" strokeLinecap="round" />
    </g>

    {/* ink well */}
    <ellipse cx="60" cy="150" rx="14" ry="6" fill="var(--spine-dark)" />
    <path d="M48 150v-10c0-7 24-7 24 0v10" fill="var(--spine-dark)" />

    {/* floating sparkles */}
    <circle cx="150" cy="40" r="4" fill="var(--gold)" />
    <circle cx="190" cy="30" r="3" fill="var(--gold)" opacity="0.7" />
    <circle cx="120" cy="60" r="2.5" fill="var(--gold)" opacity="0.6" />
  </svg>
);

const FlourishDivider = (props) => (
  <svg viewBox="0 0 240 24" width="160" height="16" fill="none" {...props}>
    <path d="M0 12h92" stroke="var(--gold)" strokeWidth="1.5" />
    <path d="M148 12h92" stroke="var(--gold)" strokeWidth="1.5" />
    <path
      d="M120 2c6 4 9 7 9 10 0 3-3 6-9 10-6-4-9-7-9-10 0-3 3-6 9-10z"
      fill="var(--gold)"
    />
  </svg>
);

export { HeroIllustration, FloatingFeather, FloatingBook, FloatingStar, ReadingIllustration, FlourishDivider };
