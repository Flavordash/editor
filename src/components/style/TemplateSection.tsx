import { useState } from 'react'
import { useEditorStore } from '../../stores/editorStore'
import { templates, getTemplate } from '../templates/registry'

export default function TemplateSection() {
  const [open, setOpen] = useState(false)
  const { selectedTemplateId, setTemplate, updateTheme, updateCardStyle } = useEditorStore()
  const current = getTemplate(selectedTemplateId)

  const handleSelect = (templateId: string) => {
    const t = getTemplate(templateId)
    if (!t) return
    setTemplate(templateId)
    if (t.defaultTheme.layout) {
      updateTheme({ layout: t.defaultTheme.layout })
    }
    updateCardStyle(t.defaultCardStyle)
  }

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        <span>Template</span>
        <span className="text-xs text-slate-400">{current?.name}</span>
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-2">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => handleSelect(t.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedTemplateId === t.id
                  ? 'bg-brand-almond/50 text-brand-sinopia font-medium border border-brand-almond'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent'
              }`}
            >
              <div className="font-medium">{t.name}</div>
              <div className="text-xs text-slate-400 mt-0.5">{t.description}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
