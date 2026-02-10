import { useNavigate } from 'react-router-dom'
import { useEditorStore } from '../../stores/editorStore'
import { useUIStore } from '../../stores/uiStore'
import type { DeviceSize } from '@restaurant-menu/shared'
import type { SaveStatus } from '../../hooks/useAutoSave'

const devices: { id: DeviceSize; label: string; icon: string }[] = [
  { id: 'phone', label: 'Phone', icon: '📱' },
  { id: 'tablet', label: 'Tablet', icon: '📲' },
  { id: 'ipad', label: 'iPad', icon: '💻' },
]

const saveStatusText: Record<SaveStatus, { text: string; className: string }> = {
  idle: { text: '', className: '' },
  saving: { text: 'Saving...', className: 'text-brand-orange' },
  saved: { text: 'Saved', className: 'text-brand-lime' },
  error: { text: 'Save failed', className: 'text-red-500' },
}

interface Props {
  saveStatus?: SaveStatus
}

export default function Toolbar({ saveStatus = 'idle' }: Props) {
  const navigate = useNavigate()
  const { restaurant, isDirty } = useEditorStore()
  const { devicePreview, setDevicePreview, showPreviewOnly, togglePreviewOnly } = useUIStore()

  return (
    <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="text-slate-400 hover:text-slate-600 text-sm"
        >
          &larr; Back
        </button>
        <div className="w-px h-5 bg-slate-200" />
        <span className="text-sm font-medium text-slate-700 truncate max-w-48">
          {restaurant?.name || 'New Menu'}
        </span>
        {saveStatus !== 'idle' ? (
          <span className={`text-xs ${saveStatusText[saveStatus].className}`}>
            {saveStatusText[saveStatus].text}
          </span>
        ) : isDirty ? (
          <span className="text-xs text-amber-500">Modified</span>
        ) : null}
      </div>

      {/* Center - Device Switcher */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
        {devices.map((d) => (
          <button
            key={d.id}
            onClick={() => setDevicePreview(d.id)}
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              devicePreview === d.id
                ? 'bg-white text-slate-800 shadow-sm font-medium'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {d.icon} {d.label}
          </button>
        ))}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          onClick={togglePreviewOnly}
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            showPreviewOnly
              ? 'bg-brand-almond/50 text-brand-sinopia'
              : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          {showPreviewOnly ? 'Edit' : 'Preview'}
        </button>
        <button
          onClick={() => restaurant && navigate(`/publish/${restaurant.id}`)}
          className="px-4 py-1.5 bg-brand-orange text-white text-sm rounded-lg font-medium hover:bg-brand-sinopia transition-colors"
        >
          Publish
        </button>
      </div>
    </div>
  )
}
