import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRestaurantMenu, deleteRestaurantMenu } from '@restaurant-menu/firebase'
import type { Restaurant } from '@restaurant-menu/shared'

interface SavedMenuRef {
  id: string
  name: string
  createdAt: string
}

function getSavedMenuRefs(): SavedMenuRef[] {
  const raw = localStorage.getItem('menubar_menus')
  return raw ? JSON.parse(raw) : []
}

export function addSavedMenu(menu: SavedMenuRef) {
  const menus = getSavedMenuRefs()
  const exists = menus.find(m => m.id === menu.id)
  if (!exists) {
    menus.unshift(menu)
  } else {
    // Update name if changed
    exists.name = menu.name
  }
  localStorage.setItem('menubar_menus', JSON.stringify(menus))
}

function removeSavedMenu(id: string) {
  const menus = getSavedMenuRefs().filter(m => m.id !== id)
  localStorage.setItem('menubar_menus', JSON.stringify(menus))
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [menuRefs, setMenuRefs] = useState<SavedMenuRef[]>([])
  const [restaurants, setRestaurants] = useState<Map<string, Restaurant>>(new Map())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const refs = getSavedMenuRefs()
    setMenuRefs(refs)

    // Try to load fresh data from Firebase
    async function loadFromFirebase() {
      const loaded = new Map<string, Restaurant>()
      await Promise.all(
        refs.map(async (ref) => {
          try {
            const data = await getRestaurantMenu(ref.id)
            if (data) {
              loaded.set(ref.id, data)
              // Update local ref with latest name
              ref.name = data.name || ref.name
            }
          } catch {
            // Firebase not configured or offline — use local refs
          }
        })
      )
      setRestaurants(loaded)
      setLoading(false)
    }

    loadFromFirebase()
  }, [])

  const getMenuName = (ref: SavedMenuRef) => {
    const restaurant = restaurants.get(ref.id)
    return restaurant?.name || ref.name || 'New Menu'
  }

  const getMenuCategories = (ref: SavedMenuRef) => {
    const restaurant = restaurants.get(ref.id)
    return restaurant?.categories?.length || 0
  }

  const handleDelete = async (e: React.MouseEvent, ref: SavedMenuRef) => {
    e.stopPropagation()
    const name = getMenuName(ref)
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return

    // Remove from localStorage
    removeSavedMenu(ref.id)
    setMenuRefs(prev => prev.filter(m => m.id !== ref.id))

    // Remove from Firebase
    try {
      await deleteRestaurantMenu(ref.id)
    } catch {
      console.error('Failed to delete from Firebase')
    }
  }

  return (
    <div className="min-h-screen bg-brand-almond/10">
      <header className="bg-white border-b border-brand-almond/30 px-8 py-6">
        <h1 className="text-3xl font-bold text-brand-cosmos">MenuBar</h1>
        <p className="mt-1 text-slate-500">Create beautiful menus for your restaurant</p>
      </header>

      <main className="max-w-5xl mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-slate-800">My Menus</h2>
          <button
            onClick={() => navigate('/new')}
            className="px-5 py-2.5 bg-brand-orange text-white rounded-lg font-medium hover:bg-brand-sinopia transition-colors"
          >
            + Create New Menu
          </button>
        </div>

        {menuRefs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-brand-almond">
            <div className="text-5xl mb-4">🍽️</div>
            <h3 className="text-lg font-medium text-slate-700">No menus yet</h3>
            <p className="mt-2 text-slate-500">Create a menu to share with your customers</p>
            <button
              onClick={() => navigate('/new')}
              className="mt-6 px-5 py-2.5 bg-brand-orange text-white rounded-lg font-medium hover:bg-brand-sinopia transition-colors"
            >
              + Create New Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuRefs.map((ref) => (
              <div
                key={ref.id}
                className="relative group text-left p-5 bg-white rounded-xl border border-slate-200 hover:border-brand-orange/40 hover:shadow-md transition-all cursor-pointer"
                onClick={() => navigate(`/edit/${ref.id}`)}
              >
                <button
                  onClick={(e) => handleDelete(e, ref)}
                  className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                  title="Delete menu"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M2 4h12M5.33 4V2.67a1.33 1.33 0 011.34-1.34h2.66a1.33 1.33 0 011.34 1.34V4m2 0v9.33a1.33 1.33 0 01-1.34 1.34H4.67a1.33 1.33 0 01-1.34-1.34V4h9.34z" />
                  </svg>
                </button>
                <h3 className="text-xl font-bold text-slate-800">
                  {loading ? ref.name || 'New Menu' : getMenuName(ref)}
                </h3>
                {!loading && getMenuCategories(ref) > 0 && (
                  <p className="mt-1 text-xs text-slate-400">
                    {getMenuCategories(ref)} {getMenuCategories(ref) === 1 ? 'category' : 'categories'}
                  </p>
                )}
                <p className="mt-1 text-sm text-slate-400">
                  {new Date(ref.createdAt).toLocaleDateString('en-US')}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
