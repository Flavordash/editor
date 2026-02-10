import type { Restaurant, MenuTheme, CardStyle, BadgeConfig } from '@restaurant-menu/shared'

export interface TemplateProps {
  restaurant: Restaurant
  theme: MenuTheme
  cardStyle: CardStyle
  badges: BadgeConfig[]
}

export interface TemplateDefinition {
  id: string
  name: string
  description: string
  defaultTheme: Partial<MenuTheme>
  defaultCardStyle: CardStyle
  component: React.ComponentType<TemplateProps>
  supportedLayouts: Array<'grid' | 'list' | 'carousel'>
}
