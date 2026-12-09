import Drawer from '@mui/material/Drawer'
import { useParams } from '@tanstack/react-router'
import { useSidebar } from 'src/context/sidebar.context'
import { useOrganizationContext } from 'src/hooks/useOrganizationContext'
import int from 'src/utils/int'

import OrganizationSwitcher from './OrganizationSwitcher'
import SidebarBrand from './SidebarBrand'
import SidebarMobileMenuButton from './SidebarMobileMenuButton'
import SidebarNav from './SidebarNav'
import { RecentContext } from './RecentContext'
import { DrawerSidebarContent, SidebarOrgSection } from './styled'

function MobileSidebarDrawer() {
  const { isDesktop, isMobileOpen, setIsMobileOpen } = useSidebar()
  const { urlSlug } = useOrganizationContext()
  const params = useParams({ strict: false })
  const projectId = int(params.projectId)

  if (isDesktop) return null

  return (
    <Drawer
      anchor="left"
      open={isMobileOpen}
      onClose={() => setIsMobileOpen(false)}
      ModalProps={{ keepMounted: true }}
    >
      <DrawerSidebarContent
        role="navigation"
        aria-label="Organization navigation"
      >
        <SidebarBrand />
        <SidebarOrgSection $collapsed={false}>
          <OrganizationSwitcher collapsed={false} />
        </SidebarOrgSection>
        <SidebarNav
          collapsed={false}
          urlSlug={urlSlug}
        />
        <RecentContext
          collapsed={false}
          projectId={projectId}
          organizationSlug={urlSlug}
        />
      </DrawerSidebarContent>
    </Drawer>
  )
}

export { MobileSidebarDrawer, SidebarMobileMenuButton }
