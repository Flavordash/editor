import { useEditorStore } from '../../stores/editorStore'

export default function RestaurantForm() {
  const { restaurant, updateRestaurantInfo } = useEditorStore()
  if (!restaurant) return null

  return (
    <div className="p-4 space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Restaurant Name</label>
        <input
          type="text"
          value={restaurant.name}
          onChange={(e) => updateRestaurantInfo({ name: e.target.value })}
          placeholder="Enter restaurant name"
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
        <textarea
          value={restaurant.description || ''}
          onChange={(e) => updateRestaurantInfo({ description: e.target.value })}
          placeholder="A brief description of your restaurant"
          rows={3}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
        />
      </div>
    </div>
  )
}
