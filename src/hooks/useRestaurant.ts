import { useState, useEffect, useCallback } from 'react'
import { getRestaurantMenu, saveRestaurantMenu } from '@restaurant-menu/firebase'
import { useEditorStore } from '../stores/editorStore'

interface UseRestaurantResult {
  loading: boolean
  error: string | null
  save: () => Promise<void>
  saving: boolean
}

export function useRestaurant(restaurantId: string | undefined): UseRestaurantResult {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { restaurant, setRestaurant, markClean } = useEditorStore()

  // Load restaurant from Firebase
  useEffect(() => {
    if (!restaurantId) {
      setLoading(false)
      return
    }

    // If already loaded in store (from template selection), skip fetch
    if (restaurant?.id === restaurantId) {
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        setError(null)
        const data = await getRestaurantMenu(restaurantId!)
        if (cancelled) return

        if (data) {
          setRestaurant(data)
        } else {
          setError('Menu not found')
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to load restaurant:', err)
          setError('Failed to load menu')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [restaurantId, restaurant?.id, setRestaurant])

  // Manual save
  const save = useCallback(async () => {
    if (!restaurant) return
    try {
      setSaving(true)
      await saveRestaurantMenu(restaurant)
      markClean()
    } catch (err) {
      console.error('Failed to save:', err)
      setError('Failed to save')
    } finally {
      setSaving(false)
    }
  }, [restaurant, markClean])

  return { loading, error, save, saving }
}
