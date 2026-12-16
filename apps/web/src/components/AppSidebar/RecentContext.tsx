/**
 * Scope-aware recent navigation for the sidebar.
 * Org pages show recent projects for the current organization.
 * Project and environment pages show recent environments for the current project.
 */
import { useLocation, useNavigate } from '@tanstack/react-router'
import { IconComponent } from '@devopness/ui-react'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'
import { useEnvironments } from 'src/services/hooks/environments'
import { useProjects } from 'src/services/hooks/projects'

import {
  SidebarBody,
  SidebarSectionLabel,
  SidebarNavLeadingSlot,
  SidebarRecentPlaceList,
  SidebarRecentPlaceRow,
  SidebarRecentPlaceLine,
  SidebarRecentPlaceIcon,
} from './styled'

type RecentContextProps = {
  collapsed: boolean
  projectId?: number
  organizationSlug?: string
}

type RecentPlace = {
  id: number
  name: string
  route: string
}

function RecentContext({
  collapsed,
  projectId,
  organizationSlug,
}: RecentContextProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isProjectScope = typeof projectId === 'number'

  const { data: recentProjects = [] } = useProjects({
    shouldFetch: !isProjectScope && !!organizationSlug,
    ownerSlug: organizationSlug,
    page: 1,
    perPage: 3,
  })

  const { data: recentEnvironments = [] } = useEnvironments({
    projectId,
    page: 1,
    perPage: 3,
  })

  const recentPlaces: RecentPlace[] = isProjectScope
    ? recentEnvironments.slice(0, 3).map((environment) => ({
        id: environment.id,
        name: environment.name ?? 'Environment',
        route: `/projects/${projectId}/environments/${environment.id}`,
      }))
    : recentProjects.slice(0, 3).map((project) => ({
        id: project.id,
        name: project.name ?? 'Project',
        route: `/projects/${project.id}`,
      }))

  if (collapsed || recentPlaces.length === 0) return null

  return (
    <SidebarBody $collapsed={collapsed}>
      <SidebarSectionLabel
        $collapsed={collapsed}
        aria-hidden={collapsed}
      >
        RECENT
      </SidebarSectionLabel>
      <SidebarRecentPlaceList>
        {recentPlaces.map((place) => {
          const isActive = pathname === place.route
          const iconName = isProjectScope
            ? resourceTypeToIcon.environment
            : resourceTypeToIcon.project

          return (
            <SidebarRecentPlaceRow
              key={place.id}
              $active={isActive}
              role="button"
              tabIndex={0}
              aria-current={isActive ? 'page' : undefined}
              aria-label={place.name}
              title={place.name}
              onClick={() => {
                navigate({ to: place.route })
              }}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return
                event.preventDefault()
                event.currentTarget.click()
              }}
            >
              <SidebarNavLeadingSlot $collapsed={collapsed}>
                <SidebarRecentPlaceIcon>
                  <IconComponent
                    name={iconName}
                    size={18}
                  />
                </SidebarRecentPlaceIcon>
              </SidebarNavLeadingSlot>
              <SidebarRecentPlaceLine title={place.name}>
                {place.name}
              </SidebarRecentPlaceLine>
            </SidebarRecentPlaceRow>
          )
        })}
      </SidebarRecentPlaceList>
    </SidebarBody>
  )
}

export { RecentContext }
