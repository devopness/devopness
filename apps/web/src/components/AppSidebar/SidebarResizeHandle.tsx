import { useSidebar } from 'src/context/sidebar.context'

import { SidebarResizeHandleButton } from './styled'

function SidebarResizeHandle() {
  const { isResizing, onResizeHandlePointerDown } = useSidebar()

  return (
    <SidebarResizeHandleButton
      type="button"
      aria-label="Resize sidebar"
      $isResizing={isResizing}
      onPointerDown={onResizeHandlePointerDown}
    />
  )
}

export default SidebarResizeHandle
