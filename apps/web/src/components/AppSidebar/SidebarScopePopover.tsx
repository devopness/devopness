import { useCallback, useMemo } from 'react'
import type { DropdownOption } from '@devopness/ui-react'
import { Dropdown, Tooltip } from '@devopness/ui-react'

import { SidebarSwitcherTooltipTarget } from './styled'

interface SidebarScopePopoverProps {
  id: string
  collapsed: boolean
  triggerLabel: string
  triggerAriaLabel: string
  trigger: React.ReactNode
  onToggle?: (isOpen: boolean) => void
  options: DropdownOption[]
}

export function SidebarScopePopover({
  id,
  collapsed,
  triggerLabel,
  triggerAriaLabel,
  trigger,
  onToggle,
  options,
}: SidebarScopePopoverProps) {
  const content = useMemo(() => {
    if (!collapsed) return trigger

    return (
      <Tooltip title={triggerLabel}>
        <SidebarSwitcherTooltipTarget>{trigger}</SidebarSwitcherTooltipTarget>
      </Tooltip>
    )
  }, [collapsed, trigger, triggerLabel])

  const handleToggle = useCallback(
    (popupState: { isOpen: boolean }) => {
      onToggle?.(popupState.isOpen)
    },
    [onToggle]
  )

  return (
    <Dropdown
      id={id}
      anchorType="content"
      options={options}
      popoverProps={{
        slotProps: {
          paper: {
            style: {
              marginTop: '6px',
              backgroundColor: '#FFF',
              minWidth: '220px',
              maxHeight: '320px',
              overflowY: 'auto',
              borderRadius: '8px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
              border: '1px solid rgba(0,0,0,0.04)',
            },
          },
        },
      }}
      content={content}
      onToggle={handleToggle}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      aria-label={triggerAriaLabel}
    />
  )
}
