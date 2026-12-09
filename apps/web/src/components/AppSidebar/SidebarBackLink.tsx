import { IconComponent, Tooltip } from '@devopness/ui-react'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import { getColor } from 'src/helpers/theme'

import { SidebarNavContent, SidebarNavLabel, SidebarNavLink } from './styled'

type SidebarBackLinkProps = {
  collapsed: boolean
  urlSlug: string | undefined
  label: string
}

function SidebarBackLink({ collapsed, urlSlug, label }: SidebarBackLinkProps) {
  const navigate = useNavigate()
  const { projectId } = useParams({ strict: false })
  const { pathname } = useLocation()

  if (!urlSlug) return null

  const isEnvironmentRoute = pathname.includes('/environments/')
  const targetRoute = isEnvironmentRoute
    ? `/projects/${projectId}`
    : `/@${urlSlug}`

  const link = (
    <SidebarNavLink
      $active={false}
      $collapsed={collapsed}
      role="button"
      tabIndex={0}
      onClick={() => navigate({ to: targetRoute })}
      // Keep keyboard parity with the button role so Back works with Enter and Space.
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        event.currentTarget.click()
      }}
      aria-label={label}
    >
      <SidebarNavContent>
        <IconComponent
          name="arrowLeft"
          size={18}
        />
        <SidebarNavLabel $collapsed={collapsed}>{label}</SidebarNavLabel>
      </SidebarNavContent>
    </SidebarNavLink>
  )

  return collapsed ? (
    <Tooltip
      placement="right"
      title={label}
    >
      {link}
    </Tooltip>
  ) : (
    link
  )
}

export { SidebarBackLink }
