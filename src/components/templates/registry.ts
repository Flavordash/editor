import ClassicListTemplate from './classic-list/ClassicListTemplate'
import ModernGridTemplate from './modern-grid/ModernGridTemplate'
import ElegantCardTemplate from './elegant-card/ElegantCardTemplate'
import type { TemplateDefinition } from './types'

export const templates: TemplateDefinition[] = [
  {
    id: 'classic-list',
    name: 'Classic List',
    description: 'Clean traditional menu style',
    defaultTheme: {
      primaryColor: '#1a1a1a',
      secondaryColor: '#666666',
      backgroundColor: '#ffffff',
      fontFamily: "'Inter', sans-serif",
      layout: 'list',
    },
    defaultCardStyle: {
      borderRadius: 0,
      shadow: 'none',
      padding: 20,
      gap: 10,
      imageAspectRatio: '4:3',
    },
    component: ClassicListTemplate,
    supportedLayouts: ['list'],
  },
  {
    id: 'modern-grid',
    name: 'Modern Grid',
    description: 'Photo-focused card layout',
    defaultTheme: {
      primaryColor: '#0f172a',
      secondaryColor: '#3b82f6',
      backgroundColor: '#f8fafc',
      fontFamily: "'Inter', sans-serif",
      layout: 'grid',
    },
    defaultCardStyle: {
      borderRadius: 12,
      shadow: 'md',
      padding: 12,
      gap: 12,
      imageAspectRatio: '1:1',
    },
    component: ModernGridTemplate,
    supportedLayouts: ['grid'],
  },
  {
    id: 'elegant-card',
    name: 'Elegant Card',
    description: 'Large images with elegant typography',
    defaultTheme: {
      primaryColor: '#292524',
      secondaryColor: '#a16207',
      backgroundColor: '#fefce8',
      fontFamily: "'Playfair Display', serif",
      layout: 'list',
    },
    defaultCardStyle: {
      borderRadius: 16,
      shadow: 'lg',
      padding: 20,
      gap: 20,
      imageAspectRatio: '16:9',
    },
    component: ElegantCardTemplate,
    supportedLayouts: ['list', 'grid'],
  },
]

export function getTemplate(id: string): TemplateDefinition | undefined {
  return templates.find(t => t.id === id)
}
