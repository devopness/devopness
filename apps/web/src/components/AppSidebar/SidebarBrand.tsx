import { getImageAssetURLFor } from 'src/helpers/assets'

import { SidebarBrandRow, SidebarBrandWordmark } from './styled'

/** Static wordmark for the mobile drawer (no collapse toggle on mobile). */
function SidebarBrand() {
  return (
    <SidebarBrandRow>
      <SidebarBrandWordmark
        src={getImageAssetURLFor('logo-devopness-primary.svg')}
        alt="Devopness"
      />
    </SidebarBrandRow>
  )
}

export default SidebarBrand
