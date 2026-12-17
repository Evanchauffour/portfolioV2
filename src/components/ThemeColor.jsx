'use client'

import { useEffect } from 'react';

const themeColor = [
  { theme: 'theme1' },
  { theme: 'theme2' },
  { theme: 'theme3' },
];

export default function ThemeColor() {
  useEffect(() => {
    const stored = localStorage.getItem('themeColor');
    const index = stored ? Number(stored) : 0;
    document.documentElement.classList.remove('theme1', 'theme2', 'theme3');
    document.documentElement.classList.add(themeColor[index]?.theme ?? 'theme1');
  }, []);

  return null;
}
