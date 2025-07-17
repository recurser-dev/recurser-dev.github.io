import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function hexToHsl(hex: string): string | null {
  if (!hex || !hex.startsWith('#')) {
    return null;
  }

  let H = hex;

  // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
  if (H.length === 4) {
    H = `#${H[1]}${H[1]}${H[2]}${H[2]}${H[3]}${H[3]}`;
  }

  if (H.length !== 7) {
    return null; // Invalid hex code
  }
  
  let r = 0, g = 0, b = 0;
  r = parseInt(H.substring(1, 3), 16);
  g = parseInt(H.substring(3, 5), 16);
  b = parseInt(H.substring(5, 7), 16);

  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  
  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `${h} ${s}% ${l}%`;
}
