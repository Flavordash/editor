import { useEffect, useRef, useState } from 'react'
import { saveRestaurantMenu } from '@restaurant-menu/firebase'
import { useEditorStore } from '../stores/editorStore'

const DEBOUNCE_MS = 2000

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export function useAutoSave() {
  const [status, setStatus] = useState<SaveStatus>('idle')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { restaurant, isDirty, markClean } = useEditorStore()

  useEffect(() => {
    if (!isDirty || !restaurant) return

    // Clear previous timer
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }

    timerRef.current = setTimeout(async () => {
      try {
        setStatus('saving')
        await saveRestaurantMenu(restaurant)
        markClean()
        setStatus('saved')

        // Reset status after 2s
        setTimeout(() => setStatus('idle'), 2000)
      } catch (err) {
        console.error('Auto-save failed:', err)
        setStatus('error')
      }
    }, DEBOUNCE_MS)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [isDirty, restaurant, markClean])

  return status
}
