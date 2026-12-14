/**
 * BannerShell is the shared frame for banner-style error screens.
 *
 * Use it when a banner should look like the same product family. Keep the
 * default page, card, and text styles here. Only override them when a banner
 * truly needs a different surface or layout.
 */
import type { CSSProperties, ReactNode } from 'react'
import { getColor, getFont } from '@devopness/ui-react'

interface BannerShellProps {
  /** Content rendered inside the shared banner card */
  children: ReactNode
  /** Optional overrides for the page wrapper */
  outerStyle?: CSSProperties
  /** Optional overrides for the card surface */
  cardStyle?: CSSProperties
  /** Optional overrides for the content area inside the card */
  contentStyle?: CSSProperties
}

const CONTENT_BASE_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  color: getColor('blue.800'),
  fontFamily: getFont('roboto'),
  fontSize: '1rem',
  lineHeight: '1.75rem',
  overflowY: 'auto',
} as const satisfies CSSProperties

const OUTER_BASE_STYLE = {
  display: 'flex',
  flex: '1',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem 1.5rem',
  boxSizing: 'border-box',
  background: `linear-gradient(180deg, ${getColor('blue.750')} 0%, ${getColor('gray.200')} 100%)`,
  fontFamily: getFont('roboto'),
} as const satisfies CSSProperties

const CARD_BASE_STYLE = {
  width: '100%',
  maxWidth: '720px',
  backgroundColor: getColor('white'),
  border: `1px solid ${getColor('gray.300')}`,
  borderRadius: '8px',
  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.18)',
  padding: '2rem',
  boxSizing: 'border-box',
  overflow: 'hidden',
} as const satisfies CSSProperties

/**
 * Render one banner inside the shared shell.
 *
 * Keep the shell defaults stable so banner screens stay visually consistent.
 * Pass overrides only when the banner has a real layout need.
 */
function BannerShell({
  children,
  outerStyle,
  cardStyle,
  contentStyle,
}: BannerShellProps) {
  return (
    <div
      style={{
        ...OUTER_BASE_STYLE,
        ...outerStyle,
      }}
    >
      <div
        style={{
          ...CARD_BASE_STYLE,
          ...cardStyle,
        }}
      >
        <div
          style={{
            ...CONTENT_BASE_STYLE,
            ...contentStyle,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export { BannerShell }
