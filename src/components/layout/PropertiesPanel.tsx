import { useEditorStore } from '../../stores/editorStore'
import RestaurantForm from '../forms/RestaurantForm'
import CategoryForm from '../forms/CategoryForm'
import MenuItemForm from '../forms/MenuItemForm'

export default function PropertiesPanel() {
  const { restaurant, selectedCategoryId, selectedItemId } = useEditorStore()

  if (!restaurant) return null

  // Show item form if an item is selected
  if (selectedCategoryId && selectedItemId) {
    const category = restaurant.categories.find(c => c.id === selectedCategoryId)
    const item = category?.items.find(i => i.id === selectedItemId)
    if (item) {
      return (
        <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto shrink-0 h-full">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700">Edit Menu Item</h3>
          </div>
          <MenuItemForm
            categoryId={selectedCategoryId}
            item={item}
          />
        </div>
      )
    }
  }

  // Show category form if a category is selected
  if (selectedCategoryId) {
    const category = restaurant.categories.find(c => c.id === selectedCategoryId)
    if (category) {
      return (
        <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto shrink-0 h-full">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700">Edit Category</h3>
          </div>
          <CategoryForm category={category} />
        </div>
      )
    }
  }

  // Default: show restaurant form
  return (
    <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto shrink-0 h-full">
      <div className="p-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-700">Restaurant Info</h3>
      </div>
      <RestaurantForm />
    </div>
  )
}
