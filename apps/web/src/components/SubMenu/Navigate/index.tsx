'use client'

import type {
  DropdownOption as LocalDropdownOption,
  DropdownOption as UIDropdownOption,
} from '@devopness/ui-react'
import {
  Dropdown,
  IconComponent as Icon,
  Tooltip,
  getColor,
} from '@devopness/ui-react'
import type { PopoverOrigin } from '@material-ui/core'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import DevopnessLink from 'src/app/_components/NavigationLink'
import NavigationLink from 'src/components/NavigationLink'
import { NavigateContent, NavigateIcon, NavigateText } from './styled'

interface CustomNavigationOptionProps extends Omit<
  UIDropdownOption,
  'onClick'
> {
  onClick?: () => void
  usingNextJS?: boolean
}

interface NavigateOptionProps {
  label: string
  list: CustomNavigationOptionProps[]
  onClick?: Function
  usingNextJS?: boolean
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

/* This component handles both legacy webapp navigation (reach/router) and Next.js App Router (useRouter.push)
navigation by checking the `usingNextJS` prop in the `navigateOption` object.
This is necessary to maintain compatibility across different parts of the application that use different and
incompatible routing mechanisms.

TODO: This component may be removed once the entire application has been migrated to Next.js App Router.
*/
function LegacyCompatibleLink({
  navigateOption,
}: {
  navigateOption: NavigateOptionProps
}) {
  if (!navigateOption.link) return

  if (!navigateOption?.usingNextJS) {
    return (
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
    )
  }

  return (
    <DevopnessLink
      to={navigateOption.link.url}
      target="_self"
      hideExternalUrlIcon
      hideUnderline
      hideUnderlineOnHover
      style={{
        fontSize: '14px',
        color: getColor('blue.950'),
      }}
    >
      {navigateOption.label}
    </DevopnessLink>
  )
}

function Navigate({ isLastNavigate, navigateOption }: NavigateProps) {
  const [
    dropdownIcon,
    setDropdownIcon,
  ] = useState<'arrowDown' | 'arrowUp'>('arrowDown')
  const hasOptions = navigateOption.list.length > 0
  const routerNavigation = useRouter()

  const handleOptionClick = (option: CustomNavigationOptionProps) => {
    if (option.usingNextJS && !!option?.url) {
      routerNavigation.push(option.url)
      return
    }

    if (option?.onClick) {
      option.onClick()
    }
  }

  const mappedOptions: LocalDropdownOption[] = navigateOption.list.map(
    (option) => {
      const mappedOption: LocalDropdownOption = {
        label: option.label,
        onClick: () => handleOptionClick(option),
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
      $breakNavigate={!isLastNavigate}
      $cursorPointer={!!navigateOption.onClick}
    >
      {navigateOption?.link ? (
        <LegacyCompatibleLink navigateOption={navigateOption} />
      ) : (
        <Tooltip
          title={navigateOption.label}
          enableOnlyWithEllipsisPoints
        >
          <NavigateText
            selected={!isLastNavigate}
            $last={isLastNavigate}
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
