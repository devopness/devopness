import React, { useRef } from 'react'

import type { PopoverOrigin, PopoverProps } from '@mui/material/Popover'
import Popover from '@mui/material/Popover'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state'

import {
  MenuContainer,
  MenuOption,
  Text,
  ClickableContainer,
  ContentBadge,
  ExternalUrlIcon,
} from './Dropdown.styled'
import type { Color } from 'src/colors'
import type { ButtonProps } from 'src/components/Primitives/Button'
import { Button } from 'src/components/Primitives/Button'
import { ConditionalWrapper } from 'src/components/helpers'
import type { IconProps } from 'src/components/Primitives/Icon'
import { Icon } from 'src/components/Primitives/Icon'
import type { NavigationLinkProps } from 'src/components/Primitives/NavigationLink'
import { NavigationLink } from 'src/components/Primitives/NavigationLink'
import type { TooltipProps } from 'src/components/Primitives/Tooltip'
import { Tooltip } from 'src/components/Primitives/Tooltip'
import type { Unwrap } from 'src/components/types'

const DEFAULT_BUTTON_ICON_SIZE = 10
const DEFAULT_ICON_MARGIN = 10
const DEFAULT_ANCHOR_ORIGIN: PopoverOrigin = {
  vertical: 'bottom',
  horizontal: 'left',
}
const DEFAULT_TRANSFORM_ORIGIN: PopoverOrigin = {
  vertical: 'top',
  horizontal: 'left',
}

type DropdownOptionIcon = Unwrap<
  IconProps & Pick<React.CSSProperties, 'backgroundColor'>
> & { icon: true }

type DropdownOptionLetter = Unwrap<
  Pick<React.CSSProperties, 'backgroundColor' | 'color'>
> & {
  icon?: never
}

type DropdownOption = {
  /**
   * Background Color to use when option is active
   */
  activeBackgroundColor?: Color
  /**
   * Option Badge configuration
   *
   * An option badge can be an icon or the label's first letter
   */
  badge?: DropdownOptionIcon | DropdownOptionLetter
  /**
   * Add separator from previous options
   */
  brokenSequence?: boolean
  /**
   * Label text color
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS/color}
   */
  color?: Color
  /**
   * Highlight option
   */
  isActive?: boolean
  /**
   * Disables option
   */
  isDisabled?: boolean
  /**
   * Option description
   */
  label?: string
  /**
   * NavigationLink properties
   *
   * @see {NavigationLink}
   */
  linkProps?: NavigationLinkProps
  /**
   * Event handler called when this option is clicked.
   */
  onClick?: () => void | Promise<void>
  /**
   * Tooltip's title
   *
   * @see {Tooltip}
   */
  tooltip?: TooltipProps['title']
  /**
   * Transforms label to a NavigationLink and point user to this url
   *
   * @see {NavigationLink}
   */
  url?: string
}

type DropdownSharedProps = {
  /**
   * This is the point on the anchor where the popover's
   * `anchorEl` will attach to. This is not used when the
   * anchorReference is 'anchorPosition'.
   *
   * Options:
   * vertical: [top, center, bottom];
   * horizontal: [left, center, right].
   *
   * help: https://mui.com/material-ui/react-popover/#anchor-playground
   */
  anchorOrigin?: PopoverOrigin
  /**
   * The unique id to identify the dropdown anchor element.
   */
  id: string
  /**
   * Event handler called when a dropdown option is selected.
   *
   * This prop can be overriden using option.onClick
   *
   * @see {DropdownOption}
   */
  onSelect?: (itemClicked: DropdownOption) => void | Promise<void>
  /**
   * Event handler called when the dropdown is opened or closed.
   */
  onToggle?: (popupState: PopupStateProps) => void
  /**
   * Options listed in the Dropdown menu popup.
   *
   * @see {DropdownOption}
   */
  options: DropdownOption[] | undefined
  /**
   * Tooltip's title
   *
   * @see {Tooltip}
   */
  tooltip?: TooltipProps['title']
  /**
   * This is the point on the popover which
   * will attach to the anchor's origin.
   *
   * Options:
   * vertical: [top, center, bottom, x(px)];
   * horizontal: [left, center, right, x(px)].
   *
   * @see {@link https://mui.com/material-ui/react-popover/#anchor-playground}
   */
  transformOrigin?: PopoverOrigin

  /**
   * Allow passing custom props to the Popover, including slotProps, style, etc.
   */
  popoverProps?: Partial<PopoverProps>
}

type DropdownVariationButtonProps = DropdownSharedProps & {
  /**
   * Anchors dropdown to Button
   *
   * @see {Button}
   */
  anchorType: 'button'
  /**
   * Button properties
   *
   * @see {Button}
   */
  buttonProps?: ButtonProps
  content?: never
  /**
   * Hide dropdown arrow icon
   */
  hideDropdownIcon?: boolean
  /**
   * Hide dropdown label text
   */
  hideLabel?: boolean
  /**
   * Button label
   *
   * Default value: 'Open Popover'
   */
  label?: string | React.JSX.Element
}

type DropdownVariationContainerProps = DropdownSharedProps & {
  /**
   * Anchors dropdown to React.ReactNode content element
   *
   * @see {React.ReactNode}
   */
  anchorType: 'content'
  /**
   * Element to be used as anchor, to toggle dropdown when clicked.
   */
  content: React.ReactNode
}

type DropdownProps =
  | DropdownVariationContainerProps
  | DropdownVariationButtonProps

type ElementAnchorProps = {
  popupState: PopupStateProps
  popupTrigger: object
} & Pick<DropdownProps, 'anchorType'> &
  Pick<
    DropdownVariationButtonProps,
    'buttonProps' | 'hideDropdownIcon' | 'hideLabel' | 'label' | 'tooltip'
  > &
  Pick<DropdownVariationContainerProps, 'content'>

const ElementAnchor = ({
  buttonProps,
  content,
  popupState,
  popupTrigger,
  tooltip,
  ...props
}: ElementAnchorProps) => {
  if (props.anchorType === 'content') {
    return <ClickableContainer {...popupTrigger}>{content}</ClickableContainer>
  }

  const dropdownIcon = popupState.isOpen ? 'arrowUp' : 'arrowDown'

  return (
    <ConditionalWrapper
      condition={!!tooltip}
      wrapper={(children) => <Tooltip title={tooltip}>{children}</Tooltip>}
    >
      <Button
        data-testid="dropdown-button"
        noIconMargin={!!buttonProps?.icon}
        typeSize="medium"
        {...buttonProps}
        icon={!props.hideDropdownIcon ? dropdownIcon : undefined}
        {...popupTrigger}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: DEFAULT_ICON_MARGIN,
          }}
        >
          <Icon
            name={buttonProps?.icon}
            size={buttonProps?.iconSize ?? DEFAULT_BUTTON_ICON_SIZE}
          />
          {!props.hideLabel ? (props.label ?? 'Open Popover') : null}
        </div>
      </Button>
    </ConditionalWrapper>
  )
}

/**
 * Display a menu with a list of options
 */
const Dropdown = ({
  anchorType,
  content,
  onSelect,
  onToggle,
  ...props
}: DropdownProps) => {
  const anchorOrigin = props.anchorOrigin ?? DEFAULT_ANCHOR_ORIGIN
  const transformOrigin = props.transformOrigin ?? DEFAULT_TRANSFORM_ORIGIN
  const menuRef = useRef<HTMLDivElement>(null)

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return
    }

    const enabledOptions = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        '[data-dropdown-option]:not([aria-disabled="true"])'
      ) ?? []
    )

    if (enabledOptions.length === 0) return

    event.preventDefault()

    const currentIndex = enabledOptions.indexOf(
      event.currentTarget.ownerDocument.activeElement as HTMLElement
    )
    const direction = event.key === 'ArrowDown' ? 1 : -1
    const nextIndex =
      currentIndex === -1
        ? direction === 1
          ? 0
          : enabledOptions.length - 1
        : (currentIndex + direction + enabledOptions.length) %
          enabledOptions.length

    enabledOptions[nextIndex].focus()
  }

  const handleDropdownOptionClick = async (
    option: DropdownOption,
    onSelect: DropdownProps['onSelect'],
    popupState: PopupStateProps
  ) => {
    if (option.isDisabled) return

    try {
      /**
       * We use Promise.resolve() here to handle both sync and async callbacks (onClick/onSelect),
       * which are typed as `void | Promise<void>`.
       *
       * This makes the component flexible and reusable, allowing consumers to implement
       * either a simple sync action (e.g. logging, UI updates) or an async one (e.g. API call).
       *
       * By using Promise.resolve(), we ensure any value is treated as a Promise,
       * which simplifies the logic and avoids errors in runtime while maintaining type safety.
       */
      if (option.onClick) {
        await Promise.resolve(option.onClick())
      } else if (onSelect) {
        await Promise.resolve(onSelect(option))
      }
    } catch (error) {
      console.error('Dropdown option click error:', error)
    } finally {
      popupState.close()
    }
  }

  return (
    <PopupState
      variant="popover"
      popupId="demo-popup-popover"
    >
      {(popupState: PopupStateProps) => {
        if (popupState.anchorEl) {
          onToggle?.(popupState)
        }

        return (
          <React.Fragment>
            <ElementAnchor
              {...props}
              popupTrigger={{ ...bindTrigger(popupState) }}
              popupState={popupState}
              content={content}
              anchorType={anchorType}
            />
            <Popover
              slotProps={{
                paper: {
                  style: {
                    marginTop: '10px',
                    backgroundColor: '#FFF',
                    width: '200px',
                    borderRadius: '8px',
                    boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
                  },
                },
              }}
              anchorOrigin={anchorOrigin}
              transformOrigin={transformOrigin}
              {...bindPopover(popupState)}
              {...props.popoverProps}
              onKeyDown={(event) => {
                props.popoverProps?.onKeyDown?.(event)
                if (!event.defaultPrevented) handleMenuKeyDown(event)
              }}
            >
              {props.options && (
                <MenuContainer
                  ref={menuRef}
                  id={props.id}
                  role="menu"
                >
                  {props.options.map((option, index) => (
                    <Tooltip
                      title={option.tooltip ?? ''}
                      key={index}
                    >
                      {option.url ? (
                        <NavigationLink
                          to={option.url}
                          hideUnderline
                          {...option.linkProps}
                          data-dropdown-option
                          role="menuitem"
                          aria-disabled={option.isDisabled || undefined}
                          tabIndex={
                            option.isDisabled ? -1 : option.linkProps?.tabIndex
                          }
                          hideExternalUrlIcon
                          style={{
                            display: 'block',
                            marginRight: 'auto',
                            ...option.linkProps?.style,
                          }}
                          onClick={(event) => {
                            if (option.isDisabled) {
                              event.preventDefault()
                              event.stopPropagation()
                              return
                            }
                            const hasHandler = !!option.onClick || !!onSelect
                            if (hasHandler) {
                              void handleDropdownOptionClick(
                                option,
                                onSelect,
                                popupState
                              )
                            }
                            option.linkProps?.onClick?.(event)
                          }}
                          onKeyDown={(event) => {
                            option.linkProps?.onKeyDown?.(event)
                            if (
                              event.defaultPrevented ||
                              event.key !== 'Enter'
                            ) {
                              return
                            }
                            event.preventDefault()
                            event.currentTarget.click()
                          }}
                        >
                          <MenuOption
                            id={`option_${index.toString()}`}
                            disabled={option.isDisabled}
                            key={`option${index.toString()}`}
                            $isActive={option.isActive}
                            $activeBackgroundColor={
                              option.activeBackgroundColor
                            }
                            $brokenSequence={option.brokenSequence}
                            $hasExternalIcon={
                              !option.linkProps?.hideExternalUrlIcon
                            }
                          >
                            {option.badge && (
                              <ContentBadge
                                data-testid={`option-${index.toString()}-badge`}
                                $backgroundColor={option.badge.backgroundColor}
                              >
                                {option.badge.icon ? (
                                  <Icon
                                    {...option.badge}
                                    size={option.badge.size ?? 12}
                                  />
                                ) : (
                                  option.label?.at(0)
                                )}
                              </ContentBadge>
                            )}
                            {option.label && (
                              <Tooltip
                                title={option.label}
                                enableOnlyWithEllipsisPoints
                              >
                                <Text $color={option.color}>
                                  {option.label}
                                </Text>
                              </Tooltip>
                            )}
                            {!option.linkProps?.hideExternalUrlIcon && (
                              <ExternalUrlIcon>
                                <Icon
                                  name="openInNewWindow"
                                  {...option.linkProps?.iconProps}
                                />
                              </ExternalUrlIcon>
                            )}
                          </MenuOption>
                        </NavigationLink>
                      ) : (
                        <MenuOption
                          id={`option_${index.toString()}`}
                          data-dropdown-option
                          role="menuitem"
                          aria-disabled={option.isDisabled || undefined}
                          tabIndex={option.isDisabled ? -1 : 0}
                          disabled={option.isDisabled}
                          key={`option${index.toString()}`}
                          $isActive={option.isActive}
                          $activeBackgroundColor={option.activeBackgroundColor}
                          $brokenSequence={option.brokenSequence}
                          onClick={() =>
                            void handleDropdownOptionClick(
                              option,
                              onSelect,
                              popupState
                            )
                          }
                          onKeyDown={(event) => {
                            if (event.key !== 'Enter' && event.key !== ' ') {
                              return
                            }
                            event.preventDefault()
                            event.currentTarget.click()
                          }}
                        >
                          {option.badge && (
                            <ContentBadge
                              data-testid={`option-${index.toString()}-badge`}
                              $backgroundColor={option.badge.backgroundColor}
                            >
                              {option.badge.icon ? (
                                <Icon
                                  {...option.badge}
                                  size={option.badge.size ?? 12}
                                />
                              ) : (
                                option.label?.at(0)
                              )}
                            </ContentBadge>
                          )}
                          {option.label && (
                            <Tooltip
                              title={option.label}
                              enableOnlyWithEllipsisPoints
                            >
                              <Text $color={option.color}>{option.label}</Text>
                            </Tooltip>
                          )}
                        </MenuOption>
                      )}
                    </Tooltip>
                  ))}
                </MenuContainer>
              )}
            </Popover>
          </React.Fragment>
        )
      }}
    </PopupState>
  )
}

export type { DropdownOption, DropdownProps }
export { Dropdown }
