import { useEditorStore } from '../../stores/editorStore'
import type { MenuItem } from '@restaurant-menu/shared'
import { defaultBadges } from '../../constants/badges'

interface Props {
  categoryId: string
  item: MenuItem
}

export default function MenuItemForm({ categoryId, item }: Props) {
  const { updateItem } = useEditorStore()

  const update = (updates: Partial<MenuItem>) => {
    updateItem(categoryId, item.id, updates)
  }

  const toggleTag = (tag: string) => {
    const tags = item.tags || []
    if (tags.includes(tag)) {
      update({ tags: tags.filter(t => t !== tag) })
    } else {
      update({ tags: [...tags, tag] })
    }
  }

  return (
    <div className="p-4 space-y-4">
      {/* Name */}
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Item Name</label>
        <input
          type="text"
          value={item.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="Item name"
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>

      {/* Price */}
      <div className="flex gap-2">
        <div className="w-16">
          <label className="block text-xs font-medium text-slate-500 mb-1">Currency</label>
          <select
            value={item.currency}
            onChange={(e) => update({ currency: e.target.value })}
            className="w-full px-2 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
          >
            <option value="$">$</option>
            <option value="€">€</option>
            <option value="£">£</option>
            <option value="¥">¥</option>
            <option value="₩">₩</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-500 mb-1">Price</label>
          <input
            type="number"
            value={item.price || ''}
            onChange={(e) => update({ price: Number(e.target.value) })}
            placeholder="0"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
        <textarea
          value={item.description}
          onChange={(e) => update({ description: e.target.value })}
          placeholder="Describe this item"
          rows={3}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
        />
      </div>

      {/* Image URL (placeholder for upload) */}
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Image URL</label>
        <input
          type="text"
          value={item.image || ''}
          onChange={(e) => update({ image: e.target.value })}
          placeholder="Enter image URL"
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            className="mt-2 w-full h-32 object-cover rounded-lg border border-slate-200"
          />
        )}
      </div>

      {/* Tags / Badges */}
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-2">Badges</label>
        <div className="flex flex-wrap gap-2">
          {defaultBadges.map((badge) => {
            const active = item.tags?.includes(badge.matchTag)
            return (
              <button
                key={badge.id}
                onClick={() => toggleTag(badge.matchTag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                style={active ? { backgroundColor: badge.color } : undefined}
              >
                {badge.icon} {badge.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Available toggle */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <span className="text-sm text-slate-600">Available</span>
        <button
          onClick={() => update({ available: !item.available })}
          className={`w-10 h-6 rounded-full transition-colors relative ${
            item.available ? 'bg-brand-lime' : 'bg-slate-300'
          }`}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
              item.available ? 'left-[18px]' : 'left-0.5'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
