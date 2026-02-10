import { useState } from 'react'
import { useEditorStore } from '../../stores/editorStore'
import { palettes } from '../../constants/palettes'

export default function ColorSection() {
  const [open, setOpen] = useState(false)
  const { restaurant, applyPalette, updateTheme } = useEditorStore()

  if (!restaurant) return null
  const { primaryColor, secondaryColor, backgroundColor } = restaurant.theme

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        <span>Color</span>
        <div className="flex gap-1">
          <span className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: primaryColor }} />
          <span className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: secondaryColor }} />
          <span className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor }} />
        </div>
      </button>
      {open && (
        <div className="px-3 pb-3">
          {/* Preset Palettes */}
          <p className="text-xs font-medium text-slate-500 mb-2">Preset Palettes</p>
          <div className="grid grid-cols-5 gap-2 mb-4">
            {palettes.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPalette(p)}
                className="flex flex-col items-center gap-1 p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                title={p.name}
              >
                <div className="flex gap-0.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.primaryColor }} />
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.secondaryColor }} />
                  <span className="w-3 h-3 rounded-full border border-slate-200" style={{ backgroundColor: p.backgroundColor }} />
                </div>
                <span className="text-[10px] text-slate-400">{p.name}</span>
              </button>
            ))}
          </div>

          {/* Custom Colors */}
          <p className="text-xs font-medium text-slate-500 mb-2">Custom Colors</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0"
              />
              <span className="text-xs text-slate-500 flex-1">Primary</span>
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="w-20 px-2 py-1 text-xs border border-slate-200 rounded"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={secondaryColor}
                onChange={(e) => updateTheme({ secondaryColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0"
              />
              <span className="text-xs text-slate-500 flex-1">Secondary</span>
              <input
                type="text"
                value={secondaryColor}
                onChange={(e) => updateTheme({ secondaryColor: e.target.value })}
                className="w-20 px-2 py-1 text-xs border border-slate-200 rounded"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={backgroundColor}
                onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0"
              />
              <span className="text-xs text-slate-500 flex-1">Background</span>
              <input
                type="text"
                value={backgroundColor}
                onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                className="w-20 px-2 py-1 text-xs border border-slate-200 rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
