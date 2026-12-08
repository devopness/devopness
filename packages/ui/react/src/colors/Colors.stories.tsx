/**
 * Storybook documentation for the Devopness color palette used by styled-components and apps/web.
 */

import type { Meta, StoryObj } from '@storybook/react'
import type { CSSProperties, ReactNode } from 'react'

import { devopnessColorPalette, getColor, type Color } from './getColor'
import {
  actionStatusThemeColors,
  resourceThemeColors,
} from './productThemeMappings'

const pageStyle: CSSProperties = {
  fontFamily: 'Roboto, sans-serif',
  maxWidth: 960,
  margin: '0 auto',
  padding: '24px',
  textAlign: 'left',
}

const sectionStyle: CSSProperties = {
  marginBottom: 40,
}

const headingStyle: CSSProperties = {
  fontSize: 24,
  fontWeight: 600,
  margin: '0 0 8px',
}

const subheadingStyle: CSSProperties = {
  fontSize: 18,
  fontWeight: 600,
  margin: '24px 0 12px',
}

const bodyStyle: CSSProperties = {
  fontSize: 14,
  lineHeight: 1.5,
  color: getColor('gray.900'),
  margin: '0 0 16px',
}

const swatchGridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
  gap: 12,
}

const Swatch = ({
  token,
  hex,
  bordered,
}: {
  token: string
  hex: string
  bordered?: boolean
}) => (
  <div
    style={{
      border: `1px solid ${getColor('slate.300')}`,
      borderRadius: 6,
      overflow: 'hidden',
      background: getColor('white'),
    }}
  >
    <div
      style={{
        height: 56,
        backgroundColor: hex,
        borderBottom: bordered
          ? `1px solid ${getColor('slate.300')}`
          : undefined,
      }}
    />
    <div style={{ padding: '8px 10px', fontSize: 12 }}>
      <div style={{ fontWeight: 600 }}>{token}</div>
      <div style={{ color: getColor('gray.800'), marginTop: 4 }}>{hex}</div>
    </div>
  </div>
)

const ResourceSwatch = ({
  label,
  iconToken,
  backgroundToken,
}: {
  label: string
  iconToken: Color
  backgroundToken: Color
}) => (
  <div
    style={{
      border: `1px solid ${getColor(iconToken)}`,
      borderRadius: 8,
      padding: 12,
      backgroundColor: getColor(backgroundToken),
      minWidth: 140,
    }}
  >
    <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
      {label}
    </div>
    <div style={{ fontSize: 12, lineHeight: 1.6 }}>
      <div>Icon / border: {iconToken}</div>
      <div>Background: {backgroundToken}</div>
    </div>
  </div>
)

const ModeledChip = ({
  token,
  subtitle,
}: {
  token: Color
  subtitle: string
}) => {
  const hex = getColor(token)
  return (
    <div>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 10px',
          borderRadius: 6,
          backgroundColor: hex,
          border: `1px solid ${getColor('slate.300')}`,
          minWidth: 100,
          fontSize: 11,
        }}
      >
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: 4,
            backgroundColor: hex,
            border: `1px solid ${getColor('gray.500')}`,
            flexShrink: 0,
          }}
        />
        <span>
          <div style={{ fontWeight: 600 }}>{token}</div>
          <div>{hex}</div>
        </span>
      </div>
      <div style={{ fontSize: 11, color: getColor('gray.800'), marginTop: 4 }}>
        {subtitle}
      </div>
    </div>
  )
}

const ActionStatusRow = ({
  label,
  icon,
  border,
  statusTab,
  cell,
}: {
  label: string
  icon: Color
  border: Color
  statusTab: Color
  cell: Color
}) => (
  <tr>
    <td
      style={{ padding: '10px 8px', fontWeight: 600, verticalAlign: 'middle' }}
    >
      {label}
    </td>
    {(
      [
        ['Icon', icon],
        ['Border', border],
        ['Status tab', statusTab],
        ['Header / cell', cell],
      ] as const
    ).map(([role, token]) => (
      <td
        key={role}
        style={{ padding: 8, verticalAlign: 'middle' }}
      >
        <ModeledChip
          token={token}
          subtitle={role}
        />
      </td>
    ))}
  </tr>
)

const FamilySection = ({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) => (
  <div style={{ marginBottom: 20 }}>
    <h3 style={subheadingStyle}>{title}</h3>
    {children}
  </div>
)

const countPaletteTokens = () =>
  Object.entries(devopnessColorPalette).reduce((count, [, shades]) => {
    if (typeof shades === 'string') return count + 1
    return count + Object.keys(shades).length
  }, 0)

const PaletteByFamily = () => {
  const families = Object.keys(devopnessColorPalette).sort()

  return (
    <>
      {families.map((family) => {
        const value =
          devopnessColorPalette[family as keyof typeof devopnessColorPalette]
        const tokens =
          typeof value === 'string'
            ? [{ token: family, hex: getColor(family as Color) }]
            : Object.keys(value)
                .sort((a, b) => Number(a) - Number(b))
                .map((shade) => {
                  const token = `${family}.${shade}` as Color
                  return { token, hex: getColor(token) }
                })

        return (
          <FamilySection
            key={family}
            title={family}
          >
            <div style={swatchGridStyle}>
              {tokens.map(({ token, hex }) => (
                <Swatch
                  key={token}
                  token={token}
                  hex={hex}
                  bordered={token === 'white'}
                />
              ))}
            </div>
          </FamilySection>
        )
      })}
    </>
  )
}

const ColorsPage = () => (
  <div style={pageStyle}>
    <section style={sectionStyle}>
      <h1 style={headingStyle}>Devopness color palette</h1>
      <p style={bodyStyle}>
        Token-based colors for the Devopness web app and styled-components in
        this package. Resolve values with{' '}
        <code>getColor(&apos;family.shade&apos;)</code> and apply alpha with{' '}
        <code>getOpacity(hex, 0.5)</code> instead of hard-coding hex values in
        components.
      </p>
    </section>

    <section style={sectionStyle}>
      <h2 style={subheadingStyle}>Brand</h2>
      <p style={bodyStyle}>
        Primary brand purple and secondary navy used across marketing and
        product chrome.
      </p>
      <div style={swatchGridStyle}>
        <Swatch
          token="purple.800"
          hex={getColor('purple.800')}
        />
        <Swatch
          token="blue.950"
          hex={getColor('blue.950')}
        />
      </div>
    </section>

    <section style={sectionStyle}>
      <h2 style={subheadingStyle}>Full palette</h2>
      <p style={bodyStyle}>
        Every token defined in <code>getColor.ts</code> ({countPaletteTokens()}{' '}
        tokens), grouped by family.
      </p>
      <PaletteByFamily />
    </section>

    <section style={sectionStyle}>
      <h2 style={subheadingStyle}>Resource theme colors</h2>
      <p style={bodyStyle}>
        Breadcrumb and navigation chips pair an icon/border token with a
        background token per resource type. Mappings mirror{' '}
        <code>apps/web/src/constants/resourceTypes.ts</code>.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 12,
        }}
      >
        {Object.entries(resourceThemeColors).map(([type, colors]) => (
          <ResourceSwatch
            key={type}
            label={type}
            iconToken={colors.icon}
            backgroundToken={colors.background}
          />
        ))}
      </div>
    </section>

    <section style={sectionStyle}>
      <h2 style={subheadingStyle}>Action status colors</h2>
      <p style={bodyStyle}>
        Icon colors come from <code>actionStatusToColor</code> in this package.
        Border, focused status tab, and header/cell backgrounds match{' '}
        <code>ProgressViewerHeader</code> in apps/web.
      </p>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: 13,
        }}
      >
        <thead>
          <tr
            style={{
              textAlign: 'left',
              borderBottom: `2px solid ${getColor('slate.300')}`,
            }}
          >
            <th style={{ padding: '8px' }}>Status group</th>
            <th style={{ padding: '8px' }}>Icon</th>
            <th style={{ padding: '8px' }}>Border</th>
            <th style={{ padding: '8px' }}>Status tab</th>
            <th style={{ padding: '8px' }}>Header / cell</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(actionStatusThemeColors).map(([group, colors]) => (
            <ActionStatusRow
              key={group}
              label={group}
              icon={colors.icon}
              border={colors.border}
              statusTab={colors.statusTab}
              cell={colors.cell}
            />
          ))}
        </tbody>
      </table>
    </section>
  </div>
)

const meta: Meta = {
  title: 'Colors',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Devopness design tokens for apps/web and styled-components. Use getColor and getOpacity from @devopness/ui-react.',
      },
    },
  },
}

export default meta

export const Palette: StoryObj = {
  render: () => <ColorsPage />,
}
