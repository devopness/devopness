import React from 'react'

import type { PopoverOrigin } from '@material-ui/core/Popover'
import Popover from '@material-ui/core/Popover'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state'

import {
  MenuContainer,
  MenuOption,
  Text,
  ClickableContainer,
  ContentBadge,
} from './styled'
import type { ButtonProps } from 'src/components/Button'
import Button, { DEFAULT_BUTTON_ICON_SIZE } from 'src/components/Button'
import Link from 'src/components/Link'
import Tooltip from 'src/components/Tooltip'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import iconLoader from 'src/helpers/iconLoader'
import type { IconType } from 'src/helpers/iconLoader'
import type { Color, getColor, getMiniCardBackground } from 'src/helpers/theme'
import { isDefined, typedMemo } from 'src/utils/type-guards'

const DEFAULT_ICON_MARGIN = 10

interface CrumbAvatar {
  /**
   * icon name
   */
  name?: IconType
  /**
   * Style background color
   */
  bgColor?:
    | ReturnType<typeof getMiniCardBackground>
    | ReturnType<typeof getColor>
  /**
   * Style text color
   */
  textColor?: string
  /**
   * Style icon size
   */
  iconSize?: number
}

interface DropdownOption {
  /**
   * Used only to separate items
   * */
  brokenSequence?: boolean
  /**
   * Icon of the option.
   * */
  icon?: CrumbAvatar
  /**
   * Badge with first letter of label
   */
  badge?: CrumbAvatar
  /**
   * Description of the option.
   * */
  label?: string

  /**
   * Style of the option.
   * */
  style?: React.CSSProperties
  /**
   * Callback is triggered when the option is clicked.
   * */
  active?: boolean
  activeColor?: string
  onClick?: Function
  url?: string
  disabled?: boolean
  tooltip?: string
  color?: Color
}

enum Variation {
  DefaultButton = 'defaultButton',
  ClickableContainer = 'clickableContainer',
}

interface DropdownProps {
  /**
   * This is the point on the anchor where the popover's
   * `anchorEl` will attach to. This is not used when the
   * anchorReference is 'anchorPosition'.
   *
   * Options:
   * vertical: [top, center, bottom];
   * horizontal: [left, center, right].
   *
   * help: https://material-ui.com/components/popover/#anchor-playground
   */
  anchorOrigin?: PopoverOrigin
  /**
   * This is the point on the popover which
   * will attach to the anchor's origin.
   *
   * Options:
   * vertical: [top, center, bottom, x(px)];
   * horizontal: [left, center, right, x(px)].
   *
   * help: https://material-ui.com/components/popover/#anchor-playground
   */
  transformOrigin?: PopoverOrigin
  /**
   * The id attribute is used to identify the element that activated the component.
   * */
  id: string
  /**
   * Options listed in the component.
   * */
  items?: DropdownOption[]
  /**
   * Variation of trigger elements.
   * */
  variation: Variation
  /** Use only with the variation equal to 'DefaultButton'
   *
   * Button label will be clicked when using the 'DefaultButton' variation.
   * Default value: 'Open Popover'
   * */
  label?: string | JSX.Element
  /** Use only with the variation equal to 'DefaultButton'
   *
   * Modify the button style from its available properties.
   * */
  buttonProps?: ButtonProps
  /** Use only with the variation equal to 'ClickableContainer'
   *
   * Element that will be used as anchor when clicked.
   */
  content?: React.ReactNode
  /**
   * Get popup state.
   */
  handleGetPopupState?: (popupState: PopupStateProps) => void
  /**
   * Get item clicked.
   */
  handleOptionClicked?: (itemClicked: DropdownOption) => void
  hideDropdownIcon?: boolean
  hideLabel?: boolean
  tooltip?: { value: string }
}

// TODO - Migrate all uses of this dropdown to the dropdown component from devopness-ui.
// To do this, create a variation of the dropdown(in devopness-ui) that supports only an icon and an optional text label,
// without border or background, making only the icon clickable.
function Dropdown({
  handleGetPopupState,
  handleOptionClicked,
  buttonProps,
  content,
  ...props
}: DropdownProps) {
  const handleElementAnchor = (
    popupTrigger: any,
    popupState: PopupStateProps
  ) => {
    const dropdownIcon = popupState.isOpen ? 'arrowUp' : 'arrowDown'
    if (props.variation === Variation.DefaultButton) {
      return (
        <ConditionalWrapper
          condition={props.tooltip?.value}
          wrapper={(children) => (
            <Tooltip title={props.tooltip?.value as string}>{children}</Tooltip>
          )}
        >
          <Button
            noMargin
            noIconMargin={isDefined(buttonProps?.icon)}
            typeSize="medium"
            {...buttonProps}
            icon={!props.hideDropdownIcon ? dropdownIcon : null}
            {...popupTrigger}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: DEFAULT_ICON_MARGIN,
              }}
            >
              {isDefined(buttonProps) && isDefined(buttonProps.icon) ? (
                <div
                  style={{
                    width: buttonProps.iconSize ?? DEFAULT_BUTTON_ICON_SIZE,
                    height: buttonProps.iconSize ?? DEFAULT_BUTTON_ICON_SIZE,
                  }}
                >
                  {iconLoader(
                    buttonProps.icon,
                    buttonProps.iconSize ?? DEFAULT_BUTTON_ICON_SIZE
                  )}
                </div>
              ) : null}
              {!props.hideLabel ? props?.label || 'Open Popover' : null}
            </div>
          </Button>
        </ConditionalWrapper>
      )
    } else if (props.variation === Variation.ClickableContainer) {
      return (
        <ClickableContainer {...popupTrigger}>{content}</ClickableContainer>
      )
    }
  }

  return (
    <PopupState
      variant="popover"
      popupId="demo-popup-popover"
    >
      {(popupState: PopupStateProps) => {
        const popupTrigger = {
          ...bindTrigger(popupState),
        }

        if (popupState.anchorEl) {
          handleGetPopupState && handleGetPopupState(popupState)
        }
        return (
          <React.Fragment>
            {handleElementAnchor(popupTrigger, popupState)}
            <Popover
              PaperProps={{
                style: {
                  marginTop: '10px',
                  backgroundColor: '#FFF',
                  width: '200px',
                  borderRadius: '8px',
                  boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
                },
              }}
              {...bindPopover(popupState)}
              {...props}
            >
              {props.items && (
                <MenuContainer id={props.id}>
                  {props.items?.map((option: DropdownOption, index: number) => (
                    <Tooltip
                      title={option.tooltip || ''}
                      key={index}
                    >
                      <ConditionalWrapper
                        condition={isDefined(option.url)}
                        wrapper={(children) => (
                          <Link
                            to={option.url}
                            isExternalUrl={option.url?.startsWith('http')}
                            style={
                              option.style || {
                                display: 'block',
                                marginRight: 'auto',
                              }
                            }
                            hideUnderline
                          >
                            {children}
                          </Link>
                        )}
                      >
                        <MenuOption
                          id={`option_${index}`}
                          disabled={option.disabled}
                          key={`option${index}`}
                          active={option.active}
                          activeColor={option.activeColor}
                          brokenSequence={option.brokenSequence}
                          onClick={(event) => {
                            handleOptionClicked && handleOptionClicked(option)
                            if (option.onClick) {
                              event.preventDefault()
                              event.stopPropagation()
                              option.onClick()
                              popupState.close()
                            }
                          }}
                        >
                          {isDefined(option.badge) && (
                            <ContentBadge bgColor={option.badge.bgColor}>
                              {option.label && option.label[0]}
                            </ContentBadge>
                          )}
                          {isDefined(option.icon) && (
                            <ContentBadge bgColor={option.icon.bgColor}>
                              {iconLoader(
                                option.icon.name,
                                option.icon.iconSize || 12
                              )}
                            </ContentBadge>
                          )}
                          {isDefined(option.label) && (
                            <Tooltip
                              title={option.label}
                              enableOnlyWithEllipsisPoints
                            >
                              <Text color={option.color}>{option.label}</Text>
                            </Tooltip>
                          )}
                        </MenuOption>
                      </ConditionalWrapper>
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
export { Variation }
export default typedMemo(Dropdown)
