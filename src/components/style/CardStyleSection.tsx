import { useState } from 'react'
import { useEditorStore } from '../../stores/editorStore'
import { getTemplate } from '../templates/registry'
import type { CardStyle } from '@restaurant-menu/shared'

export default function CardStyleSection() {
  const [open, setOpen] = useState(false)
  const { restaurant, selectedTemplateId, updateCardStyle } = useEditorStore()

  if (!restaurant) return null

  const template = getTemplate(selectedTemplateId)
  const cardStyle: CardStyle = restaurant.theme.cardStyle || template?.defaultCardStyle || {
    borderRadius: 8,
    shadow: 'sm',
    padding: 16,
    gap: 12,
    imageAspectRatio: '4:3',
  }

  const shadows: Array<{ value: CardStyle['shadow']; label: string }> = [
    { value: 'none', label: 'None' },
    { value: 'sm', label: 'Light' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Strong' },
  ]

  const ratios: Array<{ value: CardStyle['imageAspectRatio']; label: string }> = [
    { value: '1:1', label: '1:1' },
    { value: '4:3', label: '4:3' },
    { value: '16:9', label: '16:9' },
  ]

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        <span>Card Style</span>
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-4">
          {/* Border Radius */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-xs text-slate-500">Corner Radius</span>
              <span className="text-xs text-slate-400">{cardStyle.borderRadius}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={24}
              value={cardStyle.borderRadius}
              onChange={(e) => updateCardStyle({ borderRadius: Number(e.target.value) })}
              className="w-full accent-brand-orange"
            />
          </div>

          {/* Shadow */}
          <div>
            <span className="text-xs text-slate-500 block mb-1.5">Shadow</span>
            <div className="flex gap-1.5">
              {shadows.map((s) => (
                <button
                  key={s.value}
                  onClick={() => updateCardStyle({ shadow: s.value })}
                  className={`flex-1 py-1.5 text-xs rounded-md transition-colors ${
                    cardStyle.shadow === s.value
                      ? 'bg-brand-almond/50 text-brand-sinopia font-medium'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Padding */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-xs text-slate-500">Padding</span>
              <span className="text-xs text-slate-400">{cardStyle.padding}px</span>
            </div>
            <input
              type="range"
              min={8}
              max={32}
              value={cardStyle.padding}
              onChange={(e) => updateCardStyle({ padding: Number(e.target.value) })}
              className="w-full accent-brand-orange"
            />
          </div>

          {/* Gap */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-xs text-slate-500">Spacing</span>
              <span className="text-xs text-slate-400">{cardStyle.gap}px</span>
            </div>
            <input
              type="range"
              min={4}
              max={32}
              value={cardStyle.gap}
              onChange={(e) => updateCardStyle({ gap: Number(e.target.value) })}
              className="w-full accent-brand-orange"
            />
          </div>

          {/* Image Aspect Ratio */}
          <div>
            <span className="text-xs text-slate-500 block mb-1.5">Image Ratio</span>
            <div className="flex gap-1.5">
              {ratios.map((r) => (
                <button
                  key={r.value}
                  onClick={() => updateCardStyle({ imageAspectRatio: r.value })}
                  className={`flex-1 py-1.5 text-xs rounded-md transition-colors ${
                    cardStyle.imageAspectRatio === r.value
                      ? 'bg-brand-almond/50 text-brand-sinopia font-medium'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
