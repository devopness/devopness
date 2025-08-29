import React, { useState } from 'react'

import {
  Tooltip,
  Dropdown,
  IconComponent as Icon,
  getColor,
} from '@devopness/ui-react'
import type {
  DropdownOption as LocalDropdownOption,
  DropdownOption as UIDropdownOption,
} from '@devopness/ui-react'
import type { PopoverOrigin } from '@material-ui/core'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'

import { NavigateContent, NavigateText, NavigateIcon } from './styled'
import NavigationLink from 'src/components/NavigationLink'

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
   * Boolean indicates that it is the last navigation.
   */
  isLastNavigate: boolean
  /**
   * Navigate option
   */
  navigateOption: NavigateOptionProps
}

const ANCHOR_ORIGIN: PopoverOrigin = {
  vertical: 'bottom',
  horizontal: 'left',
}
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
        linkProps: {
          hideExternalUrlIcon: true,
        },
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
        <NavigationLink
          to={navigateOption?.link.url}
          isExternalUrl={false}
          style={{
            fontSize: '14px',
            color: getColor('blue.950'),
          }}
        >
          {navigateOption.label}
        </NavigationLink>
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
          options={mappedOptions}
          popoverProps={{
            slotProps: {
              paper: {
                style: {
                  marginTop: '10px',
                  backgroundColor: '#FFF',
                  minWidth: '200px',
                  borderRadius: '8px',
                  boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
                },
              },
            },
          }}
          onToggle={(popupState: PopupStateProps) =>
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
