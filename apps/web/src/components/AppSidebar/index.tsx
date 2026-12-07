/**
 * Desktop organization sidebar column: org switcher, org-scoped nav, resize handle.
 * Brand/logo and collapse toggle live in AppTopBar (SidebarBrandToggle), not here.
 */
import { useSidebar } from 'src/context/sidebar.context'
import { useOrganizationContext } from 'src/hooks/useOrganizationContext'

import OrganizationSwitcher from './OrganizationSwitcher'
import SidebarNav from './SidebarNav'
import SidebarResizeHandle from './SidebarResizeHandle'
import { SidebarArea, SidebarOrgSection } from './styled'

function AppSidebar() {
  const { isCollapsed, isDesktop, isResizing, sidebarWidth } = useSidebar()
  const { urlSlug } = useOrganizationContext()

  if (!isDesktop) return null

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
      <SidebarNav
        collapsed={isCollapsed}
        urlSlug={urlSlug}
      />
    </SidebarArea>
  )
}

export default AppSidebar
