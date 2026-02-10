import { useParams, useNavigate } from 'react-router-dom'
import { useEditorStore } from '../stores/editorStore'
import { useUIStore } from '../stores/uiStore'
import { useRestaurant } from '../hooks/useRestaurant'
import { useAutoSave } from '../hooks/useAutoSave'
import Toolbar from '../components/layout/Toolbar'
import Sidebar from '../components/layout/Sidebar'
import PropertiesPanel from '../components/layout/PropertiesPanel'
import PreviewFrame from '../components/preview/PreviewFrame'

export default function Editor() {
  const { restaurantId } = useParams()
  const navigate = useNavigate()
  const { restaurant } = useEditorStore()
  const { showPreviewOnly } = useUIStore()
  const { loading, error } = useRestaurant(restaurantId)
  const saveStatus = useAutoSave()

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-500">Loading menu...</p>
      </div>
    )
  }

  if (error && !restaurant) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-100 gap-4">
        <p className="text-red-500">{error}</p>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-brand-orange text-white rounded-lg text-sm"
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  if (!restaurant) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-100 gap-4">
        <p className="text-slate-500">Menu not found</p>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-brand-orange text-white rounded-lg text-sm"
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden">
      <Toolbar saveStatus={saveStatus} />
      <div className="flex-1 flex overflow-hidden">
        {!showPreviewOnly && <Sidebar />}
        <PreviewFrame />
        {!showPreviewOnly && <PropertiesPanel />}
      </div>
    </div>
  )
}
