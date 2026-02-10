import type { TemplateProps } from '../types'
import type { MenuItem, BadgeConfig } from '@restaurant-menu/shared'

const shadowMap = {
  none: 'none',
  sm: '0 1px 3px rgba(0,0,0,0.1)',
  md: '0 4px 12px rgba(0,0,0,0.1)',
  lg: '0 8px 24px rgba(0,0,0,0.12)',
}

function ItemBadges({ item, badges }: { item: MenuItem; badges: BadgeConfig[] }) {
  const matched = badges.filter(b => item.tags?.includes(b.matchTag))
  if (matched.length === 0) return null
  return (
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 6 }}>
      {matched.map(b => (
        <span
          key={b.id}
          style={{
            fontSize: 11,
            padding: '2px 8px',
            borderRadius: 12,
            backgroundColor: b.color,
            color: '#fff',
            fontWeight: 600,
          }}
        >
          {b.icon} {b.label}
        </span>
      ))}
    </div>
  )
}

export default function ModernGridTemplate({ restaurant, theme, cardStyle, badges }: TemplateProps) {
  const { primaryColor, secondaryColor, backgroundColor, fontFamily } = theme
  const { borderRadius, shadow, padding, gap, imageAspectRatio } = cardStyle

  const aspectRatioValue =
    imageAspectRatio === '1:1' ? '1/1' :
    imageAspectRatio === '4:3' ? '4/3' : '16/9'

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
      <div style={{ textAlign: 'center', marginBottom: gap * 2, paddingTop: padding }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: primaryColor, margin: 0 }}>
          {restaurant.name || 'Restaurant Name'}
        </h1>
        {restaurant.description && (
          <p style={{ fontSize: 14, color: secondaryColor, marginTop: 6 }}>
            {restaurant.description}
          </p>
        )}
      </div>

      {/* Categories */}
      {restaurant.categories.map((category) => (
        <div key={category.id} style={{ marginBottom: gap * 2 }}>
          <h2
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: primaryColor,
              margin: `0 0 ${gap}px 0`,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            {category.name}
          </h2>

          {/* Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: gap,
            }}
          >
            {category.items.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: theme.backgroundColor === '#0f172a' ? '#1e293b' : '#ffffff',
                  borderRadius,
                  boxShadow: shadowMap[shadow],
                  overflow: 'hidden',
                }}
              >
                {/* Image */}
                <div
                  style={{
                    width: '100%',
                    aspectRatio: aspectRatioValue,
                    backgroundColor: secondaryColor + '20',
                    overflow: 'hidden',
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
                        fontSize: 32,
                      }}
                    >
                      🍽️
                    </div>
                  )}
                </div>

                {/* Info */}
                <div style={{ padding: padding * 0.75 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: primaryColor, margin: 0 }}>
                    {item.name}
                  </h3>
                  {item.description && (
                    <p
                      style={{
                        fontSize: 12,
                        color: secondaryColor,
                        marginTop: 4,
                        lineHeight: 1.4,
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {item.description}
                    </p>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 8,
                    }}
                  >
                    <span style={{ fontSize: 15, fontWeight: 700, color: secondaryColor }}>
                      {item.currency || '$'}{item.price?.toLocaleString()}
                    </span>
                  </div>
                  <ItemBadges item={item} badges={badges} />
                </div>
              </div>
            ))}
          </div>

          {category.items.length === 0 && (
            <p style={{ fontSize: 14, color: secondaryColor, fontStyle: 'italic' }}>
              Add menu items to get started
            </p>
          )}
        </div>
      ))}

      {restaurant.categories.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: secondaryColor }}>
          <p style={{ fontSize: 16 }}>Add categories to build your menu</p>
        </div>
      )}
    </div>
  )
}
