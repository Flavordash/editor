import ColorSection from './ColorSection'
import FontSection from './FontSection'
import CardStyleSection from './CardStyleSection'
import TemplateSection from './TemplateSection'

export default function StylePanel() {
  return (
    <div className="p-4 space-y-1">
      <TemplateSection />
      <ColorSection />
      <FontSection />
      <CardStyleSection />
    </div>
  )
}
