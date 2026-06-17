import { Fragment } from 'react'
import { IconComponent, Tooltip } from '@devopness/ui-react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import {
  isCredentialsNavActive,
  isHomeNavActive,
  isProjectsNavActive,
  isRolesNavActive,
  isTeamsNavActive,
} from 'src/hooks/useOrganizationContext/isNavActive'

import {
  SidebarBody,
  SidebarNavLabel,
  SidebarNavLink,
  SidebarNavList,
  SidebarSectionLabel,
} from './styled'

type SidebarNavProps = {
  collapsed: boolean
  urlSlug: string | undefined
}

const ORG_NAV_ITEMS = [
  {
    id: 'home' as const,
    label: 'Home',
    tooltip: 'Organization home',
    icon: 'home' as const,
    route: '/@{$urlSlug}' as const,
    isActive: isHomeNavActive,
  },
  {
    id: 'projects' as const,
    label: 'Projects',
    tooltip: 'All projects in selected organization',
    icon: 'folder' as const,
    route: '/@{$urlSlug}/projects' as const,
    isActive: isProjectsNavActive,
  },
  {
    id: 'credentials' as const,
    label: 'Credentials',
    tooltip: 'All credentials in selected organization',
    icon: resourceTypeToIcon.credential,
    route: '/@{$urlSlug}/credentials' as const,
    isActive: isCredentialsNavActive,
  },
  {
    id: 'teams' as const,
    label: 'Teams',
    tooltip: 'All teams in selected organization',
    icon: resourceTypeToIcon.team,
    route: '/@{$urlSlug}/teams' as const,
    isActive: isTeamsNavActive,
  },
  {
    id: 'roles' as const,
    label: 'Roles',
    tooltip: 'All roles in selected organization',
    icon: resourceTypeToIcon.role,
    route: '/@{$urlSlug}/roles' as const,
    isActive: isRolesNavActive,
  },
] as const

function SidebarNav({ collapsed, urlSlug }: SidebarNavProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  if (!urlSlug) return null

  const handleNavClick = (itemId: (typeof ORG_NAV_ITEMS)[number]['id']) => {
    const item = ORG_NAV_ITEMS.find((navItem) => navItem.id === itemId)
    if (!item) return

    Analytics.trackActionEvent('Sidebar Nav Clicked', {
      item: itemId,
      organization_slug: urlSlug,
    })

    navigate({
      to: item.route,
      params: { urlSlug },
    })
  }

  return (
    <SidebarBody $collapsed={collapsed}>
      <SidebarSectionLabel
        $collapsed={collapsed}
        aria-hidden={collapsed}
      >
        Organization
      </SidebarSectionLabel>
      <SidebarNavList aria-label="Organization navigation">
        {ORG_NAV_ITEMS.map((item) => {
          const isActive = item.isActive(pathname, urlSlug)

          const navItem = (
            <SidebarNavLink
              $active={isActive}
              $collapsed={collapsed}
              aria-current={isActive ? 'page' : undefined}
              role="button"
              tabIndex={0}
              onClick={() => handleNavClick(item.id)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return
                event.preventDefault()
                event.currentTarget.click()
              }}
            >
              <IconComponent
                name={item.icon}
                size={18}
              />
              <SidebarNavLabel $collapsed={collapsed}>
                {item.label}
              </SidebarNavLabel>
            </SidebarNavLink>
          )

          if (!collapsed) {
            return <Fragment key={item.id}>{navItem}</Fragment>
          }

          return (
            <Tooltip
              key={item.id}
              title={item.tooltip}
            >
              {navItem}
            </Tooltip>
          )
        })}
      </SidebarNavList>
    </SidebarBody>
  )
}

export default SidebarNav
