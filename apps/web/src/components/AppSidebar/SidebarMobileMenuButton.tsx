import { useSidebar } from 'src/context/sidebar.context'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { MobileMenuButtonWrapper, MobileMenuLogoButton } from './styled'

const SYMBOL_SRC = getImageAssetURLFor('logo-symbol-devopness.svg')

function SidebarMobileMenuButton() {
  const { setIsMobileOpen } = useSidebar()

  return (
    <MobileMenuButtonWrapper>
      <MobileMenuLogoButton
        type="button"
        aria-label="Open organization menu"
        onClick={() => setIsMobileOpen(true)}
      >
        <img
          src={SYMBOL_SRC}
          alt=""
        />
      </MobileMenuLogoButton>
    </MobileMenuButtonWrapper>
  )
}

export default SidebarMobileMenuButton
