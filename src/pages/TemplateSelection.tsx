import { useNavigate } from 'react-router-dom'
import { templates } from '../components/templates/registry'
import { saveRestaurantMenu } from '@restaurant-menu/firebase'
import { useEditorStore } from '../stores/editorStore'
import { addSavedMenu } from './Dashboard'
import type { Restaurant } from '@restaurant-menu/shared'
import type { TemplateDefinition } from '../components/templates/types'

function generateId() {
  return Math.random().toString(36).substring(2, 12)
}

function createNewRestaurant(template: TemplateDefinition): Restaurant {
  const now = new Date()
  return {
    id: generateId(),
    name: '',
    description: '',
    categories: [],
    theme: {
      primaryColor: template.defaultTheme.primaryColor || '#1a1a1a',
      secondaryColor: template.defaultTheme.secondaryColor || '#666666',
      backgroundColor: template.defaultTheme.backgroundColor || '#ffffff',
      fontFamily: template.defaultTheme.fontFamily || "'Inter', sans-serif",
      layout: template.defaultTheme.layout || 'list',
      deviceSize: 'phone',
      templateId: template.id,
      cardStyle: template.defaultCardStyle,
      badges: [],
    },
    createdAt: now,
    updatedAt: now,
  }
}

// Sample restaurant for template preview
function createSampleRestaurant(): Restaurant {
  return {
    id: 'sample',
    name: 'The Kitchen',
    description: 'Fresh ingredients, crafted with care',
    categories: [
      {
        id: 'cat1',
        name: 'Entrees',
        order: 0,
        items: [
          {
            id: 'item1',
            name: 'Grilled Salmon',
            description: 'Atlantic salmon with lemon butter sauce',
            price: 24,
            currency: '$',
            category: 'cat1',
            available: true,
            tags: ['popular'],
          },
          {
            id: 'item2',
            name: 'Filet Mignon',
            description: 'Prime beef tenderloin, herb-crusted',
            price: 38,
            currency: '$',
            category: 'cat1',
            available: true,
            tags: ['chef-pick'],
          },
        ],
      },
    ],
    theme: {
      primaryColor: '#1a1a1a',
      secondaryColor: '#666666',
      backgroundColor: '#ffffff',
      fontFamily: "'Inter', sans-serif",
      layout: 'list',
      deviceSize: 'phone',
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }
}

export default function TemplateSelection() {
  const navigate = useNavigate()
  const { setRestaurant, setTemplate } = useEditorStore()

  const handleSelect = async (template: TemplateDefinition) => {
    const restaurant = createNewRestaurant(template)
    setRestaurant(restaurant)
    setTemplate(template.id)

    addSavedMenu({
      id: restaurant.id,
      name: 'New Menu',
      createdAt: new Date().toISOString(),
    })

    // Save to Firebase immediately so the menu persists
    try {
      await saveRestaurantMenu(restaurant)
    } catch (err) {
      console.error('Failed to save new menu:', err)
    }

    navigate(`/edit/${restaurant.id}`)
  }

  const sampleRestaurant = createSampleRestaurant()

  return (
    <div className="min-h-screen bg-brand-almond/10">
      <header className="bg-white border-b border-brand-almond/30 px-8 py-6">
        <button
          onClick={() => navigate('/')}
          className="text-slate-500 hover:text-brand-orange mb-2 text-sm"
        >
          &larr; Back
        </button>
        <h1 className="text-2xl font-bold text-brand-cosmos">Choose a Template</h1>
        <p className="mt-1 text-slate-500">Pick a style that fits your restaurant</p>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((template) => {
            const Template = template.component
            const previewTheme = {
              ...sampleRestaurant.theme,
              ...template.defaultTheme,
            }

            return (
              <button
                key={template.id}
                onClick={() => handleSelect(template)}
                className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-brand-orange/50 hover:shadow-lg transition-all"
              >
                {/* Preview */}
                <div className="h-80 overflow-hidden border-b border-slate-100">
                  <div
                    style={{
                      transform: 'scale(0.55)',
                      transformOrigin: 'top left',
                      width: '182%',
                      height: '182%',
                      pointerEvents: 'none',
                    }}
                  >
                    <Template
                      restaurant={sampleRestaurant}
                      theme={previewTheme as typeof sampleRestaurant.theme}
                      cardStyle={template.defaultCardStyle}
                      badges={[
                        { id: 'popular', label: 'Popular', color: '#ef4444', icon: '🔥', matchTag: 'popular' },
                        { id: 'chef-pick', label: "Chef's Pick", color: '#a855f7', icon: '👨‍🍳', matchTag: 'chef-pick' },
                      ]}
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-800 group-hover:text-brand-orange transition-colors">
                    {template.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{template.description}</p>
                </div>
              </button>
            )
          })}
        </div>
      </main>
    </div>
  )
}
