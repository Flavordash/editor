export interface Palette {
  id: string
  name: string
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
}

export const palettes: Palette[] = [
  {
    id: 'monochrome',
    name: 'Monochrome',
    primaryColor: '#1a1a1a',
    secondaryColor: '#6b7280',
    backgroundColor: '#ffffff',
  },
  {
    id: 'warm',
    name: 'Warm',
    primaryColor: '#78350f',
    secondaryColor: '#d97706',
    backgroundColor: '#fffbeb',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    primaryColor: '#0c4a6e',
    secondaryColor: '#0284c7',
    backgroundColor: '#f0f9ff',
  },
  {
    id: 'forest',
    name: 'Forest',
    primaryColor: '#14532d',
    secondaryColor: '#16a34a',
    backgroundColor: '#f0fdf4',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    primaryColor: '#7c2d12',
    secondaryColor: '#ea580c',
    backgroundColor: '#fff7ed',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    primaryColor: '#292524',
    secondaryColor: '#a16207',
    backgroundColor: '#fefce8',
  },
  {
    id: 'modern-dark',
    name: 'Modern Dark',
    primaryColor: '#f8fafc',
    secondaryColor: '#3b82f6',
    backgroundColor: '#0f172a',
  },
  {
    id: 'rose',
    name: 'Rose',
    primaryColor: '#881337',
    secondaryColor: '#e11d48',
    backgroundColor: '#fff1f2',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    primaryColor: '#3b0764',
    secondaryColor: '#9333ea',
    backgroundColor: '#faf5ff',
  },
  {
    id: 'mint',
    name: 'Mint',
    primaryColor: '#134e4a',
    secondaryColor: '#14b8a6',
    backgroundColor: '#f0fdfa',
  },
]
