import type { BadgeConfig } from '@restaurant-menu/shared'

export const defaultBadges: BadgeConfig[] = [
  { id: 'popular', label: 'Popular', color: '#ef4444', icon: '🔥', matchTag: 'popular' },
  { id: 'new', label: 'New', color: '#3b82f6', icon: '✨', matchTag: 'new' },
  { id: 'spicy', label: 'Spicy', color: '#f97316', icon: '🌶️', matchTag: 'spicy' },
  { id: 'chef-pick', label: "Chef's Pick", color: '#a855f7', icon: '👨‍🍳', matchTag: 'chef-pick' },
  { id: 'vegetarian', label: 'Vegetarian', color: '#22c55e', icon: '🥬', matchTag: 'vegetarian' },
  { id: 'vegan', label: 'Vegan', color: '#16a34a', icon: '🌱', matchTag: 'vegan' },
]
