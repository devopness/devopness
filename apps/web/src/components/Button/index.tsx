import type { ButtonProps } from '@devopness/ui-react'
import { Button } from '@devopness/ui-react'

enum ButtonType {
  Borderless = 'borderless',
  OutlinedSecondary = 'outlinedSecondary',
  OutlinedAuxiliary = 'outlinedAuxiliary',
  Primary = 'Default',
}

const DEFAULT_ICON_SIZE = 16

export type { ButtonProps }
export { DEFAULT_ICON_SIZE as DEFAULT_BUTTON_ICON_SIZE, Button, ButtonType }
export default Button
