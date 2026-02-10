import { useUIStore } from '../../stores/uiStore'
import CategoryTree from '../sidebar/CategoryTree'
import StylePanel from '../style/StylePanel'

export default function Sidebar() {
  const { sidebarTab, setSidebarTab } = useUIStore()

  return (
    <div className="w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 h-full">
      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setSidebarTab('data')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            sidebarTab === 'data'
              ? 'text-brand-orange border-b-2 border-brand-orange'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Menu Data
        </button>
        <button
          onClick={() => setSidebarTab('style')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            sidebarTab === 'style'
              ? 'text-brand-orange border-b-2 border-brand-orange'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Style
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {sidebarTab === 'data' ? <CategoryTree /> : <StylePanel />}
      </div>
    </div>
  )
}
