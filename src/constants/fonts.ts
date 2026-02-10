export interface FontPairing {
  id: string
  name: string
  heading: string
  body: string
  description: string
}

export const fontPairings: FontPairing[] = [
  {
    id: 'modern',
    name: 'Modern',
    heading: 'Inter',
    body: 'Inter',
    description: 'Clean and contemporary',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    heading: 'Playfair Display',
    body: 'Lato',
    description: 'Classic and refined',
  },
  {
    id: 'friendly',
    name: 'Friendly',
    heading: 'Poppins',
    body: 'Poppins',
    description: 'Soft and approachable',
  },
  {
    id: 'playful',
    name: 'Casual',
    heading: 'Pacifico',
    body: 'Lato',
    description: 'Fun and relaxed',
  },
  {
    id: 'serif',
    name: 'Serif',
    heading: 'Georgia',
    body: 'Georgia',
    description: 'Traditional and timeless',
  },
  {
    id: 'bold',
    name: 'Bold',
    heading: 'Inter',
    body: 'Lato',
    description: 'Strong and eye-catching',
  },
]
