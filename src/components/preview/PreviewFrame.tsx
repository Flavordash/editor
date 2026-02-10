import { useRef, useState, useEffect } from 'react'
import { DEVICE_SIZES } from '@restaurant-menu/shared'
import { useUIStore } from '../../stores/uiStore'
import { useEditorStore } from '../../stores/editorStore'
import { getTemplate } from '../templates/registry'
import { defaultBadges } from '../../constants/badges'

export default function PreviewFrame() {
  const { devicePreview } = useUIStore()
  const { restaurant, selectedTemplateId } = useEditorStore()
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  const device = DEVICE_SIZES[devicePreview]
  const template = getTemplate(selectedTemplateId)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect
        const scaleX = (width - 48) / device.width
        const scaleY = (height - 48) / device.height
        setScale(Math.min(scaleX, scaleY, 1))
      }
    })

    observer.observe(container)
    return () => observer.disconnect()
  }, [device.width, device.height])

  if (!restaurant || !template) return null

  const Template = template.component
  const theme = restaurant.theme
  const cardStyle = theme.cardStyle || template.defaultCardStyle
  const badges = theme.badges?.length ? theme.badges : defaultBadges

  return (
    <div
      ref={containerRef}
      className="flex-1 flex items-center justify-center bg-slate-100 overflow-hidden p-6"
    >
      {/* Clean preview container — no device frame */}
      <div
        style={{
          width: device.width * scale,
          height: device.height * scale,
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.08)',
          position: 'relative',
        }}
      >
        {/* Content */}
        <div
          style={{
            width: device.width,
            height: device.height,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            overflow: 'auto',
          }}
        >
          <Template
            restaurant={restaurant}
            theme={theme}
            cardStyle={cardStyle}
            badges={badges}
          />
        </div>
      </div>
    </div>
  )
}
