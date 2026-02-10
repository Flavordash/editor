import { useState } from 'react'
import { useEditorStore } from '../../stores/editorStore'
import { fontPairings } from '../../constants/fonts'

export default function FontSection() {
  const [open, setOpen] = useState(false)
  const { restaurant, updateTheme } = useEditorStore()

  if (!restaurant) return null

  const currentFont = restaurant.theme.fontFamily

  const handleSelect = (pairing: typeof fontPairings[0]) => {
    updateTheme({ fontFamily: `'${pairing.heading}', sans-serif` })
  }

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        <span>Font</span>
        <span className="text-xs text-slate-400 truncate max-w-32">{currentFont}</span>
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-1.5">
          {fontPairings.map((fp) => (
            <button
              key={fp.id}
              onClick={() => handleSelect(fp)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                currentFont.includes(fp.heading)
                  ? 'bg-brand-almond/50 text-brand-sinopia border border-brand-almond'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent'
              }`}
            >
              <span style={{ fontFamily: `'${fp.heading}', sans-serif` }} className="font-medium">
                {fp.name}
              </span>
              <span className="text-xs text-slate-400 ml-2">{fp.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
