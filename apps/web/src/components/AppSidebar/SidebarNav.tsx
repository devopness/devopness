import { Fragment } from 'react'
import { IconComponent, Tooltip } from '@devopness/ui-react'
import type { Icon as ValidIcon } from '@devopness/ui-react'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import {
  isExactPath,
  isPathActiveOrDescendant,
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

type OrgSidebarItem = {
  id: 'home' | 'projects' | 'credentials' | 'teams' | 'roles' | 'settings'
  label: string
  tooltip: string
  icon: ValidIcon
  route: string
  isActive: (pathname: string, slug: string) => boolean
}

type ProjectSidebarItem = {
  id: 'home' | 'environments' | 'settings'
  label: string
  tooltip: string
  icon: ValidIcon
  route: string
  isActive: (pathname: string, projectId: string) => boolean
}

type EnvironmentSidebarItem = {
  id: 'home' | 'applications' | 'servers' | 'settings'
  label: string
  tooltip: string
  icon: ValidIcon
  route: string
  isActive: (
    pathname: string,
    projectId: string,
    environmentId: string
  ) => boolean
}

const ORG_NAV_ITEMS: OrgSidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    tooltip: 'Organization home',
    icon: 'home',
    route: '/@$urlSlug',
    isActive: (pathname, slug) => isExactPath(pathname, `/@${slug}`),
  },
  {
    id: 'projects',
    label: 'Projects',
    tooltip: 'All projects in selected organization',
    icon: 'folder',
    route: '/@$urlSlug/projects',
    isActive: (pathname, slug) =>
      isPathActiveOrDescendant(pathname, `/@${slug}/projects`) ||
      isPathActiveOrDescendant(pathname, '/projects'),
  },
  {
    id: 'credentials',
    label: 'Credentials',
    tooltip: 'All credentials in selected organization',
    icon: resourceTypeToIcon.credential,
    route: '/@$urlSlug/credentials',
    isActive: (pathname, slug) =>
      isPathActiveOrDescendant(pathname, `/@${slug}/credentials`),
  },
  {
    id: 'teams',
    label: 'Teams',
    tooltip: 'All teams in selected organization',
    icon: resourceTypeToIcon.team,
    route: '/@$urlSlug/teams',
    isActive: (pathname, slug) =>
      isPathActiveOrDescendant(pathname, `/@${slug}/teams`),
  },
  {
    id: 'roles',
    label: 'Roles',
    tooltip: 'All roles in selected organization',
    icon: resourceTypeToIcon.role,
    route: '/@$urlSlug/roles',
    isActive: (pathname, slug) =>
      isPathActiveOrDescendant(pathname, `/@${slug}/roles`),
  },
  {
    id: 'settings',
    label: 'Settings',
    tooltip: 'Organization settings',
    icon: 'settings',
    route: '/@$urlSlug/edit',
    isActive: (pathname, slug) =>
      isPathActiveOrDescendant(pathname, `/@${slug}/edit`),
  },
]

const PROJECT_NAV_ITEMS: ProjectSidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    tooltip: 'Project home',
    icon: 'home',
    route: '/projects/$projectId',
    isActive: (pathname, projectId) =>
      isExactPath(pathname, `/projects/${projectId}`),
  },
  {
    id: 'environments',
    label: 'Environments',
    tooltip: 'All environments in this project',
    icon: resourceTypeToIcon.environment,
    route: '/projects/$projectId/environments',
    isActive: (pathname, projectId) =>
      isExactPath(pathname, `/projects/${projectId}/environments`),
  },
  {
    id: 'settings',
    label: 'Settings',
    tooltip: 'Project settings',
    icon: 'settings',
    route: '/projects/$projectId/edit',
    isActive: (pathname, projectId) =>
      isPathActiveOrDescendant(pathname, `/projects/${projectId}/edit`),
  },
]

const ENVIRONMENT_NAV_ITEMS: EnvironmentSidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    tooltip: 'Environment home',
    icon: 'home',
    route: '/projects/$projectId/environments/$environmentId',
    isActive: (pathname, projectId, environmentId) =>
      isExactPath(
        pathname,
        `/projects/${projectId}/environments/${environmentId}`
      ),
  },
  {
    id: 'applications',
    label: 'Applications',
    tooltip: 'All applications in this environment',
    icon: resourceTypeToIcon.application,
    route: '/projects/$projectId/environments/$environmentId/applications',
    isActive: (pathname, projectId, environmentId) =>
      isPathActiveOrDescendant(
        pathname,
        `/projects/${projectId}/environments/${environmentId}/applications`
      ),
  },
  {
    id: 'servers',
    label: 'Servers',
    tooltip: 'All servers in this environment',
    icon: resourceTypeToIcon.server,
    route: '/projects/$projectId/environments/$environmentId/servers',
    isActive: (pathname, projectId, environmentId) =>
      isPathActiveOrDescendant(
        pathname,
        `/projects/${projectId}/environments/${environmentId}/servers`
      ),
  },
  {
    id: 'settings',
    label: 'Settings',
    tooltip: 'Environment settings',
    icon: 'settings',
    route: '/projects/$projectId/environments/$environmentId/edit',
    isActive: (pathname, projectId, environmentId) =>
      isPathActiveOrDescendant(
        pathname,
        `/projects/${projectId}/environments/${environmentId}/edit`
      ),
  },
]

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

  const renderOrgNav = () => (
    <SidebarNavList>
      {ORG_NAV_ITEMS.map((item) => {
        const isActive = item.isActive(pathname, urlSlug ?? '')

        return (
          <Fragment key={item.id}>
            <Tooltip
              placement="right"
              title={item.tooltip}
            >
              <SidebarNavLink
                $active={isActive}
                $collapsed={collapsed}
                role="button"
                tabIndex={0}
                onClick={() => {
                  Analytics.trackActionEvent('Sidebar Nav Clicked', {
                    item: item.id,
                    organization_slug: urlSlug ?? '',
                  })
                  navigate({
                    to: item.route.replace('$urlSlug', urlSlug ?? ''),
                  })
                }}
                aria-current={isActive ? 'page' : undefined}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return
                  event.preventDefault()
                  event.currentTarget.click()
                }}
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
          </Fragment>
        )
      })}
    </SidebarNavList>
  )

  const renderProjectNav = () => (
    <SidebarNavList>
      {PROJECT_NAV_ITEMS.map((item) => {
        const isActive = item.isActive(pathname, String(projectId))

        return (
          <Fragment key={item.id}>
            <Tooltip
              placement="right"
              title={item.tooltip}
            >
              <SidebarNavLink
                $active={isActive}
                $collapsed={collapsed}
                role="button"
                tabIndex={0}
                onClick={() =>
                  navigate({
                    to: item.route.replace('$projectId', String(projectId)),
                  })
                }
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
          </Fragment>
        )
      })}
    </SidebarNavList>
  )

  const renderEnvironmentNav = () => (
    <SidebarNavList>
      {ENVIRONMENT_NAV_ITEMS.map((item) => {
        const isActive = item.isActive(
          pathname,
          String(projectId),
          String(environmentId)
        )

        return (
          <Fragment key={item.id}>
            <Tooltip
              placement="right"
              title={item.tooltip}
            >
              <SidebarNavLink
                $active={isActive}
                $collapsed={collapsed}
                role="button"
                tabIndex={0}
                onClick={() =>
                  navigate({
                    to: item.route
                      .replace('$projectId', String(projectId))
                      .replace('$environmentId', String(environmentId)),
                  })
                }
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
          </Fragment>
        )
      })}
    </SidebarNavList>
  )

  return (
    <SidebarBody $collapsed={collapsed}>
      <div style={{ minHeight: '42px' }}>{renderBackLink()}</div>
      {isEnvironmentRoute
        ? renderEnvironmentNav()
        : isProjectRoute
          ? renderProjectNav()
          : renderOrgNav()}
    </SidebarBody>
  )
}

export default SidebarNav
