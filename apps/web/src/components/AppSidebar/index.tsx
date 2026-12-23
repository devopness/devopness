/**
 * Desktop navigation shell: brand, scope switcher, scope-specific nav, resize handle.
 * Org pages keep an org shell; project pages switch to a project shell so the sidebar
 * stays focused on one navigation level at a time.
 */
import { useParams } from '@tanstack/react-router'
import { useSidebar } from 'src/context/sidebar.context'
import { useOrganizationContext } from 'src/hooks/useOrganizationContext'
import int from 'src/utils/int'

import { DeployGuide } from './-components/DeployGuide'
import OrganizationSwitcher from './OrganizationSwitcher'
import SidebarNav from './SidebarNav'
import { RecentContext } from './RecentContext'
import SidebarResizeHandle from './SidebarResizeHandle'
import { SidebarArea, SidebarOrgSection } from './styled'

function AppSidebar() {
  const { isCollapsed, isDesktop, isResizing, sidebarWidth } = useSidebar()
  const {
    urlSlug,
    hasOrganizationContext,
    isLoading: isLoadingOrganizationContext,
  } = useOrganizationContext()
  const params = useParams({ strict: false })
  const projectId = int(params.projectId)

  if (!isDesktop) return null

  const isProjectRoute = !!projectId

  return (
    <SidebarArea
      $collapsed={isCollapsed}
      $isResizing={isResizing}
      $sidebarWidth={sidebarWidth}
      aria-label="Organization navigation"
    >
      <SidebarResizeHandle />
      <SidebarOrgSection
        $collapsed={isCollapsed}
        $alignWithSubmenu
      >
        <OrganizationSwitcher collapsed={isCollapsed} />
      </SidebarOrgSection>
      <DeployGuide
        collapsed={isCollapsed}
        hasOrganizationContext={hasOrganizationContext}
        isProjectRoute={isProjectRoute}
        isLoadingOrganizationContext={isLoadingOrganizationContext}
        urlSlug={urlSlug}
      />
      <SidebarNav
        collapsed={isCollapsed}
        urlSlug={urlSlug}
      />
      {!isCollapsed ? (
        <RecentContext
          collapsed={isCollapsed}
          projectId={isProjectRoute ? projectId : undefined}
          organizationSlug={isProjectRoute ? undefined : urlSlug}
        />
      ) : null}
    </SidebarArea>
  )
}

export default AppSidebar
