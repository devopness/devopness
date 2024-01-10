import React, { memo } from 'react'

import type { PopoverOrigin } from '@material-ui/core/Popover'
import Popover from '@material-ui/core/Popover'
import type { InjectedProps as PopupStateProps } from 'material-ui-popup-state'
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state'

import iconLoader from '../../helpers/iconLoader'
import type { CrumbAvatar } from '../BreadCrumbs'
import type { ButtonProps } from '../Button'
import Button from '../Button'
import {
  MenuContainer,
  MenuOption,
  Text,
  ClickableContainer,
  ContentBadge,
} from './styled'
import Tooltip from 'src/components/Tooltip'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { isDefined } from 'src/utils/type-guards'

enum Colors {
  failed = '#FD595C',
  gray40 = '#2E374E',
  primary = '#786EFD',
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
   * Callback is triggered when the option is clicked.
   * */
  active?: boolean
  activeColor?: string
  onClick?: Function
  disabled?: boolean
  tooltip?: string
  color?: Colors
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
    const dropdownIcon = popupState.isOpen ? 'upArrow' : 'downArrow'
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
            {!props.hideLabel ? props?.label || 'Open Popover' : null}
            {isDefined(buttonProps?.icon) ? (
              <div
                style={{
                  width: 16,
                  height: 16,
                }}
              >
                {iconLoader(buttonProps.icon, 16)}
              </div>
            ) : null}
          </Button>
        </ConditionalWrapper>
      )
    } else if (props.variation === Variation.ClickableContainer) {
      return (
        <ClickableContainer {...popupTrigger}>{content}</ClickableContainer>
      )
    }
  }

  const setTooltipOfText = (value: string, color: Colors) => (
    <Tooltip
      title={value}
      enableOnlyWithEllipsisPoints
    >
      <Text color={color}>{value}</Text>
    </Tooltip>
  )

  return (
    <PopupState
      variant="popover"
      popupId="demo-popup-popover"
    >
      {(popupState: PopupStateProps) => {
        const popupTrigger = { ...bindTrigger(popupState) }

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
                  maxHeight: '420px',
                },
              }}
              {...bindPopover(popupState)}
              {...props}
            >
              {props.items && (
                <MenuContainer>
                  {props.items?.map((option: DropdownOption, index: number) => (
                    <Tooltip
                      title={option.tooltip || ''}
                      key={index}
                    >
                      <MenuOption
                        disabled={option.disabled}
                        key={`option${index}`}
                        active={option.active}
                        activeColor={option.activeColor}
                        brokenSequence={option?.brokenSequence}
                        onClick={(event) => {
                          event.stopPropagation()
                          handleOptionClicked && handleOptionClicked(option)
                          if (option?.onClick) {
                            option.onClick()
                            popupState.close()
                          }
                        }}
                      >
                        {option?.badge && (
                          <ContentBadge bgColor={option?.badge?.bgColor}>
                            {option.label && option.label[0]}
                          </ContentBadge>
                        )}
                        {option?.icon?.name && (
                          <ContentBadge bgColor={option.icon?.bgColor}>
                            {iconLoader(
                              option.icon.name,
                              option?.icon?.iconSize || 12
                            )}
                          </ContentBadge>
                        )}
                        {option?.label &&
                          setTooltipOfText(
                            option?.label,
                            option.color || Colors.gray40
                          )}
                      </MenuOption>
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
export { Colors, Variation }
export default memo(Dropdown)
