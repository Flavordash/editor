import { useEditorStore } from '../../stores/editorStore'

function generateId() {
  return Math.random().toString(36).substring(2, 12)
}

export default function CategoryTree() {
  const {
    restaurant,
    selectedCategoryId,
    selectedItemId,
    addCategory,
    deleteCategory,
    selectCategory,
    selectItem,
    addItem,
    deleteItem,
  } = useEditorStore()

  if (!restaurant) return null

  const handleAddCategory = () => {
    const id = generateId()
    addCategory({
      id,
      name: 'New Category',
      order: restaurant.categories.length,
      items: [],
    })
    selectCategory(id)
  }

  const handleAddItem = (categoryId: string) => {
    const id = generateId()
    addItem(categoryId, {
      id,
      name: 'New Item',
      description: '',
      price: 0,
      currency: '$',
      category: categoryId,
      available: true,
    })
    selectItem(categoryId, id)
  }

  return (
    <div className="p-4">
      {/* Restaurant info button */}
      <button
        onClick={() => selectCategory(null)}
        className={`w-full text-left px-3 py-2 rounded-lg text-sm mb-3 transition-colors ${
          !selectedCategoryId
            ? 'bg-brand-almond/50 text-brand-sinopia font-medium'
            : 'text-slate-600 hover:bg-slate-50'
        }`}
      >
        🏪 Restaurant Info
      </button>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Categories
        </span>
        <button
          onClick={handleAddCategory}
          className="text-xs text-brand-orange hover:text-brand-sinopia font-medium"
        >
          + Add
        </button>
      </div>

      {restaurant.categories.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-sm text-slate-400">No categories yet</p>
          <button
            onClick={handleAddCategory}
            className="mt-2 text-sm text-brand-orange hover:text-brand-sinopia"
          >
            + Add Category
          </button>
        </div>
      ) : (
        <div className="space-y-1">
          {restaurant.categories.map((category) => (
            <div key={category.id}>
              {/* Category */}
              <div className="flex items-center group">
                <button
                  onClick={() => selectCategory(category.id)}
                  className={`flex-1 text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategoryId === category.id && !selectedItemId
                      ? 'bg-brand-almond/50 text-brand-sinopia font-medium'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  📂 {category.name}
                </button>
                <button
                  onClick={() => deleteCategory(category.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 text-xs transition-opacity"
                  title="Delete"
                >
                  ✕
                </button>
              </div>

              {/* Items */}
              <div className="ml-4 mt-0.5 space-y-0.5">
                {category.items.map((item) => (
                  <div key={item.id} className="flex items-center group">
                    <button
                      onClick={() => selectItem(category.id, item.id)}
                      className={`flex-1 text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                        selectedItemId === item.id
                          ? 'bg-brand-almond/50 text-brand-sinopia font-medium'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {item.name || 'New Item'}
                      {item.price > 0 && (
                        <span className="ml-2 text-xs text-slate-400">
                          {item.currency}{item.price.toLocaleString()}
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => deleteItem(category.id, item.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 text-xs transition-opacity"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => handleAddItem(category.id)}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-400 hover:text-brand-orange rounded-md hover:bg-slate-50 transition-colors"
                >
                  + Add Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
