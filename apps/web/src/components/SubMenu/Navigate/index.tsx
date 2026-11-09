import { useState } from 'react'
import type {
  DropdownOption as LocalDropdownOption,
  DropdownOption as UIDropdownOption,
} from '@devopness/ui-react'
import {
  Dropdown,
  getColor,
  getFont,
  IconComponent as Icon,
  Tooltip,
} from '@devopness/ui-react'
import type { PopoverOrigin } from '@mui/material'
import { Link } from '@tanstack/react-router'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'
import NavigationLink from 'src/components/NavigationLink'

import { NavigateContent, NavigateIcon, NavigateText } from './styled'

interface CustomNavigationOptionProps extends Omit<
  UIDropdownOption,
  'onClick'
> {
  onClick?: () => void
}

interface NavigateOptionProps {
  label: string
  list: CustomNavigationOptionProps[]
  onClick?: () => void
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
  const [dropdownIcon, setDropdownIcon] = useState<'arrowDown' | 'arrowUp'>(
    'arrowDown'
  )
  const hasOptions = navigateOption.list.length > 0

  const mappedOptions: LocalDropdownOption[] = navigateOption.list.map(
    (option) => {
      const mappedOption: LocalDropdownOption = {
        label: option.label,
        url: option.url,
        linkProps: {
          as: Link,
          target: '_self',
          hideExternalUrlIcon: true,
        },
        onClick: option.onClick,
        tooltip: option.tooltip as string,
        color: option.color,
        brokenSequence: option.brokenSequence,
      }

      return mappedOption
    }
  )

  return (
    <NavigateContent
      $breakNavigate={!isLastNavigate}
      $cursorPointer={!!navigateOption.onClick}
    >
      {navigateOption?.link ? (
        <NavigationLink
          to={navigateOption.link.url}
          style={{
            fontSize: '14px',
            color: getColor('blue.950'),
            fontFamily: getFont('roboto'),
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
            $last={isLastNavigate}
            $clickable={!!navigateOption.onClick}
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
          onToggle={(popupState: PopupStateProps) => {
            // Defer state update to avoid updating during render
            setTimeout(() => {
              setDropdownIcon(popupState.isOpen ? 'arrowUp' : 'arrowDown')
            }, 0)
          }}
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
