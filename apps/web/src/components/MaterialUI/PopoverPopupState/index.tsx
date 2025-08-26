import { Button } from '@devopness/ui-react'
import Popover from '@mui/material/Popover'
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state'

type PropoverPopupState = {
  trigger: React.ReactNode
  children: React.ReactNode
}

export default function PopoverPopupState({
  trigger,
  children,
}: PropoverPopupState) {
  return (
    <PopupState
      variant="popover"
      popupId="demo-popup-popover"
    >
      {(popupState) => (
        <div>
          <Button
            {...bindTrigger(popupState)}
            noMargin={true}
            buttonType="borderless"
          >
            {trigger}
          </Button>
          <Popover
            {...bindPopover(popupState)}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'center',
            }}
          >
            {children}
          </Popover>
        </div>
      )}
    </PopupState>
  )
}
