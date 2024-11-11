import React, { useState } from 'react'

import type { DropdownOption } from '@devopness/ui-react'
import { Dropdown, Tooltip, IconComponent as Icon } from '@devopness/ui-react'
import type { PopoverOrigin } from '@material-ui/core'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import { NavigateContent, NavigateText, NavigateIcon } from './styled'
import Link from 'src/components/Link'

interface NavigateOptionProps {
  label: string
  list: (Omit<DropdownOption, 'onClick'> & { onClick?: () => void })[]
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
  ] = useState<'downArrow' | 'upArrow'>('downArrow')
  const hasOptions = navigateOption.list.length > 0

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
          anchorType="content"
          anchorOrigin={ANCHOR_ORIGIN}
          // @ts-expect-error
          options={navigateOption.list}
          onToggle={(popupState: PopupStateProps) =>
            setDropdownIcon(popupState.isOpen ? 'upArrow' : 'downArrow')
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
