import { Fragment } from 'react'
import { IconComponent, Tooltip } from '@devopness/ui-react'
import type { Icon as ValidIcon } from '@devopness/ui-react'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import {
  isCredentialsNavActive,
  isHomeNavActive,
  isProjectsNavActive,
  isRolesNavActive,
  isTeamsNavActive,
} from 'src/hooks/useOrganizationContext/isNavActive'
import int from 'src/utils/int'

import {
  SidebarBody,
  SidebarNavLeadingSlot,
  SidebarNavContent,
  SidebarNavLabel,
  SidebarNavLink,
  SidebarNavList,
} from './styled'

type SidebarNavProps = {
  collapsed: boolean
  urlSlug: string | undefined
}

type SidebarItem = {
  id: 'home' | 'projects' | 'credentials' | 'teams' | 'roles' | 'settings' | 'environments' | 'applications' | 'servers'
  label: string
  tooltip: string
  icon: ValidIcon
  route: string
}

const ORG_NAV_ITEMS: SidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    tooltip: 'Organization home',
    icon: 'home',
    route: '/@$urlSlug',
  },
  {
    id: 'projects',
    label: 'Projects',
    tooltip: 'All projects in selected organization',
    icon: 'folder',
    route: '/@$urlSlug/projects',
  },
  {
    id: 'credentials',
    label: 'Credentials',
    tooltip: 'All credentials in selected organization',
    icon: resourceTypeToIcon.credential,
    route: '/@$urlSlug/credentials',
  },
  {
    id: 'teams',
    label: 'Teams',
    tooltip: 'All teams in selected organization',
    icon: resourceTypeToIcon.team,
    route: '/@$urlSlug/teams',
  },
  {
    id: 'roles',
    label: 'Roles',
    tooltip: 'All roles in selected organization',
    icon: resourceTypeToIcon.role,
    route: '/@$urlSlug/roles',
  },
  {
    id: 'settings',
    label: 'Settings',
    tooltip: 'Organization settings',
    icon: 'settings',
    route: '/@$urlSlug/edit',
  },
]

const PROJECT_NAV_ITEMS: SidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    tooltip: 'Project home',
    icon: 'home',
    route: '/projects/$projectId',
  },
  {
    id: 'environments',
    label: 'Environments',
    tooltip: 'All environments in this project',
    icon: resourceTypeToIcon.environment,
    route: '/projects/$projectId/environments',
  },
  {
    id: 'settings',
    label: 'Settings',
    tooltip: 'Project settings',
    icon: 'settings',
    route: '/projects/$projectId/edit',
  },
]

const ENVIRONMENT_NAV_ITEMS: SidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    tooltip: 'Environment home',
    icon: 'home',
    route: '/projects/$projectId/environments/$environmentId',
  },
  {
    id: 'applications',
    label: 'Applications',
    tooltip: 'All applications in this environment',
    icon: resourceTypeToIcon.application,
    route: '/projects/$projectId/environments/$environmentId/applications',
  },
  {
    id: 'servers',
    label: 'Servers',
    tooltip: 'All servers in this environment',
    icon: resourceTypeToIcon.server,
    route: '/projects/$projectId/environments/$environmentId/servers',
  },
  {
    id: 'settings',
    label: 'Settings',
    tooltip: 'Environment settings',
    icon: 'settings',
    route: '/projects/$projectId/environments/$environmentId/edit',
  },
]


function renderSidebarItem({
  item,
  collapsed,
  isActive,
  onClick,
}: {
  item: SidebarItem
  collapsed: boolean
  isActive: boolean
  onClick: () => void
}) {
  return (
    <Tooltip
      placement="right"
      title={item.tooltip}
    >
      <SidebarNavLink
        $active={isActive}
        $collapsed={collapsed}
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          event.currentTarget.click()
        }}
        aria-current={isActive ? 'page' : undefined}
        aria-label={item.label}
      >
        <SidebarNavContent>
          <SidebarNavLeadingSlot $collapsed={collapsed}>
            <IconComponent
              name={item.icon}
              size={18}
            />
          </SidebarNavLeadingSlot>
          <SidebarNavLabel $collapsed={collapsed}>
            {item.label}
          </SidebarNavLabel>
        </SidebarNavContent>
      </SidebarNavLink>
    </Tooltip>
  )
}

function SidebarNav({ collapsed, urlSlug }: SidebarNavProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const params = useParams({ strict: false })
  const projectId = int(params.projectId)
  const environmentId = int(params.environmentId)
  const isEnvironmentRoute = !!environmentId
  const isProjectRoute = !!projectId && !isEnvironmentRoute

  if (!urlSlug && !isProjectRoute && !isEnvironmentRoute) return null

  const renderBackLink = () => {
    if (!isProjectRoute && !isEnvironmentRoute) return null

    const targetRoute = isEnvironmentRoute
      ? `/projects/${projectId}`
      : `/@${urlSlug}`

    const label = isEnvironmentRoute ? 'Project' : 'Organization'

    return (
      <SidebarNavLink
        $active={false}
        $collapsed={collapsed}
        role="button"
        tabIndex={0}
        onClick={() => navigate({ to: targetRoute })}
        // Keep keyboard parity with the button role so the parent link works with Enter and Space.
        onKeyDown={(event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          event.currentTarget.click()
        }}
        aria-label={label}
        style={collapsed ? { display: 'none' } : undefined}
      >
        <SidebarNavContent>
          <SidebarNavLeadingSlot
            $collapsed={collapsed}
            aria-hidden={collapsed}
          >
            <IconComponent
              name="arrowLeft"
              size={18}
            />
          </SidebarNavLeadingSlot>
          <SidebarNavLabel
            $collapsed={collapsed}
            style={{ display: collapsed ? 'none' : undefined }}
          >
            {label}
          </SidebarNavLabel>
        </SidebarNavContent>
      </SidebarNavLink>
    )
  }

  const renderSidebarList = (
    items: SidebarItem[],
    getIsActive: (item: SidebarItem) => boolean,
    onClick: (item: SidebarItem) => void
  ) => (
    <SidebarNavList>
      {items.map((item) => {
        const isActive = getIsActive(item)

        return (
          <Fragment key={item.id}>
            {renderSidebarItem({
              item,
              collapsed,
              isActive,
              onClick: () => {
                if (!isActive) {
                  onClick(item)
                } else {
                  onClick(item)
                }
              },
            })}
          </Fragment>
        )
      })}
    </SidebarNavList>
  )

  const activeNavItems = isEnvironmentRoute
    ? ENVIRONMENT_NAV_ITEMS
    : isProjectRoute
      ? PROJECT_NAV_ITEMS
      : ORG_NAV_ITEMS

  return (
    <SidebarBody $collapsed={collapsed}>
      <div style={{ minHeight: '42px' }}>{renderBackLink()}</div>
      {renderSidebarList(
        activeNavItems,
        (item) => {
          if (isEnvironmentRoute) {
            return (
              pathname ===
              `/projects/${projectId}/environments/${environmentId}`
                ? item.id === 'home'
                : pathname ===
                  `/projects/${projectId}/environments/${environmentId}/applications`
                    ? item.id === 'applications'
                    : pathname ===
                      `/projects/${projectId}/environments/${environmentId}/servers`
                        ? item.id === 'servers'
                        : pathname ===
                          `/projects/${projectId}/environments/${environmentId}/edit`
                            ? item.id === 'settings'
                            : false
            )
          }

          if (isProjectRoute) {
            return (
              pathname === `/projects/${projectId}`
                ? item.id === 'home'
                : pathname === `/projects/${projectId}/environments`
                  ? item.id === 'environments'
                  : pathname === `/projects/${projectId}/edit`
                    ? item.id === 'settings'
                    : false
            )
          }

          return (
            pathname === `/@${urlSlug}`
              ? item.id === 'home'
              : pathname === `/@${urlSlug}/projects`
                ? item.id === 'projects'
                : pathname === `/@${urlSlug}/credentials`
                  ? item.id === 'credentials'
                  : pathname === `/@${urlSlug}/teams`
                    ? item.id === 'teams'
                    : pathname === `/@${urlSlug}/roles`
                      ? item.id === 'roles'
                      : pathname === `/@${urlSlug}/edit`
                        ? item.id === 'settings'
                        : false
          )
        },
        (item) => {
          if (isEnvironmentRoute) {
            navigate({
              to: item.route
                .replace('$projectId', String(projectId))
                .replace('$environmentId', String(environmentId)),
            })
            return
          }

          if (isProjectRoute) {
            navigate({
              to: item.route.replace('$projectId', String(projectId)),
            })
            return
          }

          Analytics.trackActionEvent('Sidebar Nav Clicked', {
            item: item.id,
            organization_slug: urlSlug ?? '',
          })
          navigate({
            to: item.route.replace('$urlSlug', urlSlug ?? ''),
          })
        }
      )}
    </SidebarBody>
  )
}

export default SidebarNav
