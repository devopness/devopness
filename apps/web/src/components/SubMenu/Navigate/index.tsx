import React, { useState } from 'react'

import { Tooltip, IconComponent as Icon } from '@devopness/ui-react'
import type { PopoverOrigin } from '@material-ui/core'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import { NavigateContent, NavigateText, NavigateIcon } from './styled'
import Link from 'src/components/Link'
import Dropdown, {
  type DropdownOption as LocalDropdownOption,
  Variation,
} from 'src/components/Dropdown'
import type { DropdownOption as UIDropdownOption } from '@devopness/ui-react'

interface NavigateOptionProps {
  label: string
  list: (Omit<UIDropdownOption, 'onClick'> & { onClick?: () => void })[]
  onClick?: Function
  link?: {
    url: string
  }
}

interface NavigateProps {
  /**
   * Boolean indicates that it is the last navigation
   */
  isLastNavigate: boolean
  /**
   * Navigate option
   */
  navigateOption: NavigateOptionProps
}

const ANCHOR_ORIGIN: PopoverOrigin = { vertical: 'bottom', horizontal: 'left' }
const DROPDOWN_ICON_SIZE = 15
const DROPDOWN_ICON_COLOR = 'blue.950'

function Navigate({ isLastNavigate, navigateOption }: NavigateProps) {
  const [
    dropdownIcon,
    setDropdownIcon,
  ] = useState<'arrowDown' | 'arrowUp'>('arrowDown')
  const hasOptions = navigateOption.list.length > 0

  const mappedOptions: LocalDropdownOption[] = navigateOption.list.map(
    (option) => {
      const mappedOption: LocalDropdownOption = {
        label: option.label,
        onClick: option.onClick,
        tooltip: option.tooltip as string,
        color: option.color,
        url: option.url,
        brokenSequence: option.brokenSequence,
      }

      return mappedOption
    }
  )

  return (
    <NavigateContent
      breakNavigate={!isLastNavigate}
      cursorPointer={!!navigateOption.onClick}
    >
      {navigateOption?.link ? (
        <Link
          to={navigateOption?.link.url}
          isExternalUrl={false}
          color="blue.950"
          fontSize="14px"
          fontWeight={isLastNavigate ? 'bold' : 'normal'}
        >
          {navigateOption.label}
        </Link>
      ) : (
        <Tooltip
          title={navigateOption.label}
          enableOnlyWithEllipsisPoints
        >
          <NavigateText
            selected={!isLastNavigate}
            last={isLastNavigate}
            onClick={() => navigateOption.onClick?.()}
          >
            {navigateOption.label}
          </NavigateText>
        </Tooltip>
      )}
      {hasOptions && (
        <Dropdown
          id={`dropdown${navigateOption.label}`}
          key={`dropdown${navigateOption.label}`}
          variation={Variation.ClickableContainer}
          anchorOrigin={ANCHOR_ORIGIN}
          items={mappedOptions}
          handleGetPopupState={(popupState: PopupStateProps) =>
            setDropdownIcon(popupState.isOpen ? 'arrowUp' : 'arrowDown')
          }
          content={
            <Tooltip
              title="Resource options"
              disableTouchListener
            >
              <NavigateIcon>
                <Icon
                  name={dropdownIcon}
                  size={DROPDOWN_ICON_SIZE}
                  color={DROPDOWN_ICON_COLOR}
                />
              </NavigateIcon>
            </Tooltip>
          }
        />
      )}
    </NavigateContent>
  )
}

export type { NavigateOptionProps }
export default Navigate
