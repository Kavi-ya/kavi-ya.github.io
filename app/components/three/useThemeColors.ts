'use client';

import { useEffect, useState } from 'react';

export type ThemeColors = {
  isDark: boolean;
  primary: string;
  secondary: string;
  accent: string;
  danger: string;
  dim: string;
};

const DARK: ThemeColors = {
  isDark: true,
  primary: '#00ff8c',
  secondary: '#4deeea',
  accent: '#74ee15',
  danger: '#ff5370',
  dim: '#0f3d2a',
};

const LIGHT: ThemeColors = {
  isDark: false,
  primary: '#059669',
  secondary: '#0891b2',
  accent: '#16a34a',
  danger: '#dc2626',
  dim: '#a7f3d0',
};

/** Follows the site's data-theme attribute (set by the Navbar toggle). */
export default function useThemeColors(): ThemeColors {
  const [colors, setColors] = useState<ThemeColors>(DARK);

  useEffect(() => {
    const read = () =>
      setColors(document.documentElement.getAttribute('data-theme') === 'light' ? LIGHT : DARK);
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  return colors;
}
