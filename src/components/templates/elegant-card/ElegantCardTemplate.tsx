import type { TemplateProps } from '../types'
import type { MenuItem, BadgeConfig } from '@restaurant-menu/shared'

const shadowMap = {
  none: 'none',
  sm: '0 1px 3px rgba(0,0,0,0.1)',
  md: '0 4px 12px rgba(0,0,0,0.1)',
  lg: '0 10px 30px rgba(0,0,0,0.15)',
}

function ItemBadges({ item, badges }: { item: MenuItem; badges: BadgeConfig[] }) {
  const matched = badges.filter(b => item.tags?.includes(b.matchTag))
  if (matched.length === 0) return null
  return (
    <div style={{ display: 'flex', gap: 6, position: 'absolute', top: 12, left: 12 }}>
      {matched.map(b => (
        <span
          key={b.id}
          style={{
            fontSize: 12,
            padding: '3px 10px',
            borderRadius: 20,
            backgroundColor: b.color,
            color: '#fff',
            fontWeight: 600,
            backdropFilter: 'blur(4px)',
          }}
        >
          {b.icon} {b.label}
        </span>
      ))}
    </div>
  )
}

export default function ElegantCardTemplate({ restaurant, theme, cardStyle, badges }: TemplateProps) {
  const { primaryColor, secondaryColor, backgroundColor, fontFamily } = theme
  const { borderRadius, shadow, padding, gap } = cardStyle

  return (
    <div
      style={{
        backgroundColor,
        fontFamily,
        minHeight: '100%',
        padding: padding,
      }}
    >
      {/* Restaurant Header */}
      <div style={{ textAlign: 'center', marginBottom: gap * 2, paddingTop: padding * 1.5 }}>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: primaryColor,
            margin: 0,
            letterSpacing: -0.5,
          }}
        >
          {restaurant.name || 'Restaurant Name'}
        </h1>
        {restaurant.description && (
          <p style={{ fontSize: 15, color: secondaryColor, marginTop: 8, fontStyle: 'italic' }}>
            {restaurant.description}
          </p>
        )}
        <div
          style={{
            width: 60,
            height: 2,
            backgroundColor: secondaryColor,
            margin: '16px auto 0',
          }}
        />
      </div>

      {/* Categories */}
      {restaurant.categories.map((category) => (
        <div key={category.id} style={{ marginBottom: gap * 3 }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: primaryColor,
              margin: `0 0 ${gap}px 0`,
              textAlign: 'center',
              fontStyle: 'italic',
            }}
          >
            {category.name}
          </h2>

          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
            {category.items.map((item) => (
              <div
                key={item.id}
                style={{
                  borderRadius,
                  boxShadow: shadowMap[shadow],
                  overflow: 'hidden',
                  backgroundColor: theme.backgroundColor === '#0f172a' ? '#1e293b' : '#ffffff',
                  position: 'relative',
                }}
              >
                {/* Hero Image */}
                <div
                  style={{
                    width: '100%',
                    height: 180,
                    backgroundColor: secondaryColor + '15',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 48,
                        opacity: 0.5,
                      }}
                    >
                      🍽️
                    </div>
                  )}
                  <ItemBadges item={item} badges={badges} />
                </div>

                {/* Content */}
                <div style={{ padding: padding * 1.2 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: primaryColor,
                        margin: 0,
                      }}
                    >
                      {item.name}
                    </h3>
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: secondaryColor,
                        whiteSpace: 'nowrap',
                        marginLeft: 12,
                      }}
                    >
                      {item.currency || '$'}{item.price?.toLocaleString()}
                    </span>
                  </div>
                  {item.description && (
                    <p
                      style={{
                        fontSize: 14,
                        color: secondaryColor,
                        marginTop: 8,
                        lineHeight: 1.6,
                      }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {category.items.length === 0 && (
            <p
              style={{
                fontSize: 14,
                color: secondaryColor,
                fontStyle: 'italic',
                textAlign: 'center',
                padding: '20px 0',
              }}
            >
              Add menu items to get started
            </p>
          )}
        </div>
      ))}

      {restaurant.categories.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: secondaryColor }}>
          <p style={{ fontSize: 16, fontStyle: 'italic' }}>Add categories to build your menu</p>
        </div>
      )}
    </div>
  )
}
