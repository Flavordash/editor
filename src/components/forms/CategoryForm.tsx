import { useEditorStore } from '../../stores/editorStore'
import type { MenuCategory } from '@restaurant-menu/shared'

interface Props {
  category: MenuCategory
}

export default function CategoryForm({ category }: Props) {
  const { updateCategory } = useEditorStore()

  return (
    <div className="p-4 space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Category Name</label>
        <input
          type="text"
          value={category.name}
          onChange={(e) => updateCategory(category.id, { name: e.target.value })}
          placeholder="e.g. Entrees, Sides, Drinks"
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Description (optional)</label>
        <textarea
          value={category.description || ''}
          onChange={(e) => updateCategory(category.id, { description: e.target.value })}
          placeholder="Describe this category"
          rows={2}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
        />
      </div>

      <div className="pt-2 border-t border-slate-100">
        <p className="text-xs text-slate-400">
          {category.items.length} {category.items.length === 1 ? 'item' : 'items'}
        </p>
      </div>
    </div>
  )
}
