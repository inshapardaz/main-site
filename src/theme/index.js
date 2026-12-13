import { Card, Divider, Menu, Paper, Popover, Skeleton, Badge, Tabs, createTheme } from '@mantine/core';
import { makeAccentPalette, THEME_ACCENT, DEFAULT_ACCENT } from './accent';

// The site offers five looks, picked in the footer's theme menu and kept in local storage:
//   nawishta  - the paper/spine design shared with the library app (warm paper, spine green, gold);
//               follows the visitor's OS light/dark preference automatically
//   white     - light theme modelled on vajehyab.com's روشن (White)
//   dark      - dark theme modelled on vajehyab.com's تیرہ (Dark)
//   sunny     - warm paper/sepia theme modelled on vajehyab.com's آفتابی (Sunny)
//   solarised - dark teal theme modelled on vajehyab.com's مہتابی (Solarised)
// Each of the four non-nawishta themes fixes its own colour scheme, so there is no separate
// light/dark toggle — picking a theme picks its scheme too. The surface colours are CSS custom
// properties per theme (styles/appearance.css); the Mantine theme here only supplies the accent
// palette, type and shape.

export const THEMES = ['nawishta', 'white', 'dark', 'sunny', 'solarised'];
export const DEFAULT_THEME = 'nawishta';

export const FORCED_COLOR_SCHEME = {
    nawishta: undefined,
    white: 'light',
    dark: 'dark',
    sunny: 'light',
    solarised: 'dark',
};

const FONT_FALLBACK = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const FONT = `"Open Sans Variable", "Open Sans", ${FONT_FALLBACK}`;

const SPINE = ['#eaf1ee', '#cfe0d9', '#a9c9bd', '#7fb09d', '#5a9882', '#3d7f69', '#2a6654', '#1f4a40', '#163831', '#0f2621'];

export const createAppTheme = (variant = DEFAULT_THEME) => createTheme({
    scale: 0.94,
    primaryColor: 'accent',
    primaryShade: { light: 6, dark: 5 },
    colors: {
        accent: makeAccentPalette(THEME_ACCENT[variant] ?? DEFAULT_ACCENT),
        spine: SPINE,
    },
    fontFamily: FONT,
    headings: {
        fontFamily: FONT,
        fontWeight: '700',
        sizes: {
            h1: { fontSize: '2.125rem', lineHeight: '1.25' },
            h2: { fontSize: '1.625rem', lineHeight: '1.3' },
            h3: { fontSize: '1.25rem', lineHeight: '1.3' },
            h4: { fontSize: '1.125rem', lineHeight: '1.35' },
            h5: { fontSize: '1rem', lineHeight: '1.4' },
            h6: { fontSize: '0.875rem', lineHeight: '1.4' },
        },
    },
    defaultRadius: 'sm',
    radius: { xs: '2px', sm: '4px', md: '8px', lg: '16px', xl: '32px' },
    components: {
        Card: Card.extend({
            defaultProps: { radius: 'md', withBorder: true },
            styles: { root: { backgroundColor: 'var(--paper-card)', borderColor: 'var(--nw-line)' } },
        }),
        Paper: Paper.extend({ styles: { root: { backgroundColor: 'var(--paper-card)', borderColor: 'var(--nw-line)' } } }),
        Badge: Badge.extend({ defaultProps: { radius: 'xl' } }),
        Tabs: Tabs.extend({ defaultProps: { color: 'accent' } }),
        Menu: Menu.extend({ styles: { dropdown: { backgroundColor: 'var(--paper-card)', borderColor: 'var(--nw-line)' } } }),
        Popover: Popover.extend({ styles: { dropdown: { backgroundColor: 'var(--paper-card)', borderColor: 'var(--nw-line)' } } }),
        Divider: Divider.extend({ styles: { root: { borderColor: 'var(--nw-line)' } } }),
        Skeleton: Skeleton.extend({ styles: { root: { '--skeleton-color': 'var(--paper-deep)' } } }),
    },
});
