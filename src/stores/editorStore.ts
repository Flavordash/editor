import { create } from 'zustand'
import { produce } from 'immer'
import type { Restaurant, MenuCategory, MenuItem, MenuTheme, CardStyle } from '@restaurant-menu/shared'

interface EditorState {
  restaurant: Restaurant | null
  isDirty: boolean
  selectedCategoryId: string | null
  selectedItemId: string | null
  selectedTemplateId: string

  // Restaurant
  setRestaurant: (restaurant: Restaurant) => void
  updateRestaurantInfo: (updates: Partial<Pick<Restaurant, 'name' | 'description' | 'logo'>>) => void

  // Categories
  addCategory: (category: MenuCategory) => void
  updateCategory: (categoryId: string, updates: Partial<MenuCategory>) => void
  deleteCategory: (categoryId: string) => void
  reorderCategories: (categoryIds: string[]) => void

  // Items
  addItem: (categoryId: string, item: MenuItem) => void
  updateItem: (categoryId: string, itemId: string, updates: Partial<MenuItem>) => void
  deleteItem: (categoryId: string, itemId: string) => void

  // Theme
  updateTheme: (updates: Partial<MenuTheme>) => void
  updateCardStyle: (updates: Partial<CardStyle>) => void
  applyPalette: (palette: { primaryColor: string; secondaryColor: string; backgroundColor: string }) => void

  // Selection
  selectCategory: (categoryId: string | null) => void
  selectItem: (categoryId: string | null, itemId: string | null) => void
  setTemplate: (templateId: string) => void

  // Persistence
  markClean: () => void
}

export const useEditorStore = create<EditorState>((set) => ({
  restaurant: null,
  isDirty: false,
  selectedCategoryId: null,
  selectedItemId: null,
  selectedTemplateId: 'classic-list',

  setRestaurant: (restaurant) =>
    set({ restaurant, isDirty: false, selectedCategoryId: null, selectedItemId: null }),

  updateRestaurantInfo: (updates) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      Object.assign(state.restaurant, updates)
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
    })),

  addCategory: (category) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      state.restaurant.categories.push(category)
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
    })),

  updateCategory: (categoryId, updates) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      const cat = state.restaurant.categories.find(c => c.id === categoryId)
      if (cat) {
        Object.assign(cat, updates)
        state.restaurant.updatedAt = new Date()
        state.isDirty = true
      }
    })),

  deleteCategory: (categoryId) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      state.restaurant.categories = state.restaurant.categories.filter(c => c.id !== categoryId)
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
      if (state.selectedCategoryId === categoryId) {
        state.selectedCategoryId = null
        state.selectedItemId = null
      }
    })),

  reorderCategories: (categoryIds) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      const categoryMap = new Map(state.restaurant.categories.map(c => [c.id, c]))
      state.restaurant.categories = categoryIds
        .map(id => categoryMap.get(id))
        .filter((c): c is MenuCategory => c !== undefined)
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
    })),

  addItem: (categoryId, item) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      const cat = state.restaurant.categories.find(c => c.id === categoryId)
      if (cat) {
        cat.items.push(item)
        state.restaurant.updatedAt = new Date()
        state.isDirty = true
      }
    })),

  updateItem: (categoryId, itemId, updates) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      const cat = state.restaurant.categories.find(c => c.id === categoryId)
      if (!cat) return
      const item = cat.items.find(i => i.id === itemId)
      if (item) {
        Object.assign(item, updates)
        state.restaurant.updatedAt = new Date()
        state.isDirty = true
      }
    })),

  deleteItem: (categoryId, itemId) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      const cat = state.restaurant.categories.find(c => c.id === categoryId)
      if (cat) {
        cat.items = cat.items.filter(i => i.id !== itemId)
        state.restaurant.updatedAt = new Date()
        state.isDirty = true
        if (state.selectedItemId === itemId) {
          state.selectedItemId = null
        }
      }
    })),

  updateTheme: (updates) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      Object.assign(state.restaurant.theme, updates)
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
    })),

  updateCardStyle: (updates) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      if (!state.restaurant.theme.cardStyle) {
        state.restaurant.theme.cardStyle = {
          borderRadius: 8,
          shadow: 'sm',
          padding: 16,
          gap: 12,
          imageAspectRatio: '4:3',
        }
      }
      Object.assign(state.restaurant.theme.cardStyle, updates)
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
    })),

  applyPalette: (palette) =>
    set(produce((state: EditorState) => {
      if (!state.restaurant) return
      state.restaurant.theme.primaryColor = palette.primaryColor
      state.restaurant.theme.secondaryColor = palette.secondaryColor
      state.restaurant.theme.backgroundColor = palette.backgroundColor
      state.restaurant.updatedAt = new Date()
      state.isDirty = true
    })),

  selectCategory: (categoryId) =>
    set({ selectedCategoryId: categoryId, selectedItemId: null }),

  selectItem: (categoryId, itemId) =>
    set({ selectedCategoryId: categoryId, selectedItemId: itemId }),

  setTemplate: (templateId) =>
    set(produce((state: EditorState) => {
      state.selectedTemplateId = templateId
      if (state.restaurant) {
        state.restaurant.theme.templateId = templateId
        state.restaurant.updatedAt = new Date()
        state.isDirty = true
      }
    })),

  markClean: () => set({ isDirty: false }),
}))
