import type { TemplateProps } from '../types'
import type { MenuItem, BadgeConfig } from '@restaurant-menu/shared'

function ItemBadges({ item, badges }: { item: MenuItem; badges: BadgeConfig[] }) {
  const matched = badges.filter(b => item.tags?.includes(b.matchTag))
  if (matched.length === 0) return null
  return (
    <span style={{ display: 'inline-flex', gap: 4, marginLeft: 8 }}>
      {matched.map(b => (
        <span
          key={b.id}
          style={{
            fontSize: 11,
            padding: '1px 6px',
            borderRadius: 4,
            backgroundColor: b.color + '20',
            color: b.color,
            fontWeight: 600,
          }}
        >
          {b.icon} {b.label}
        </span>
      ))}
    </span>
  )
}

export default function ClassicListTemplate({ restaurant, theme, cardStyle, badges }: TemplateProps) {
  const { primaryColor, secondaryColor, backgroundColor, fontFamily } = theme
  const { padding, gap } = cardStyle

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
        <h1 style={{ fontSize: 28, fontWeight: 700, color: primaryColor, margin: 0 }}>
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
          {/* Category Header */}
          <div
            style={{
              borderBottom: `2px solid ${primaryColor}`,
              paddingBottom: 8,
              marginBottom: gap,
            }}
          >
            <h2 style={{ fontSize: 20, fontWeight: 600, color: primaryColor, margin: 0 }}>
              {category.name}
            </h2>
            {category.description && (
              <p style={{ fontSize: 13, color: secondaryColor, marginTop: 2 }}>
                {category.description}
              </p>
            )}
          </div>

          {/* Menu Items */}
          {category.items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: `${gap / 2}px 0`,
                borderBottom: `1px solid ${primaryColor}15`,
              }}
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: cardStyle.borderRadius / 2,
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
              )}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ fontSize: 16, fontWeight: 600, color: primaryColor }}>
                    {item.name}
                  </span>
                  <ItemBadges item={item} badges={badges} />
                </div>
                {item.description && (
                  <p style={{ fontSize: 13, color: secondaryColor, marginTop: 2, lineHeight: 1.4 }}>
                    {item.description}
                  </p>
                )}
              </div>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: primaryColor,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {item.currency || '$'}{item.price?.toLocaleString()}
              </span>
            </div>
          ))}

          {category.items.length === 0 && (
            <p style={{ fontSize: 14, color: secondaryColor, fontStyle: 'italic', padding: '12px 0' }}>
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
