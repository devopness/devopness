import React, { Fragment } from 'react'

import Button, { ButtonProps } from '../Button'
import Dropdown, { DropdownOption, Variation } from '../Dropdown'
import Tooltip from '../Tooltip'
import Navigate, { NavigateOptionProps } from './Navigate'
import {
  Container,
  NavigateWrapper,
  ButtonsWrapper,
  TooltipButtonWrapper,
} from './styled'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'

export enum SubMenuButtonType {
  Link = 'link',
  Dialog = 'dialog',
  Dropdown = 'dropdown',
}

export interface SubMenuButtonProps extends ButtonProps {
  /**
   * Supported action types
   * */
  typeAction: SubMenuButtonType
  /**
   * Button description
   */
  label?: string | JSX.Element
  /**
   * Action type: dropdown
   * Navigation options available from the drop-down menu
   */
  list?: DropdownOption[]
  /**
   * Display control
   */
  notAppear?: boolean
  hideDropdownIcon?: boolean
  tooltip?: { value: string }
}

interface SubMenuProps {
  /**
   * Navigation crumbs
   */
  navigateCrumbs?: NavigateOptionProps[]
  /**
   * Navigation buttons
   */
  navigateButtons?: SubMenuButtonProps[]
}

const SubMenu = ({ navigateCrumbs, navigateButtons }: SubMenuProps) => {
  const handleButtons = (subMenuButtons: SubMenuButtonProps[] = []) => {
    if (subMenuButtons) {
      const buttons: JSX.Element[] = subMenuButtons.map((button, index) => {
        const {
          onClick,
          label,
          typeAction,
          list,
          notAppear,
          hideDropdownIcon,
          ...restProps
        } = button
        if (notAppear) {
          return <Fragment />
        }

        switch (typeAction) {
          case 'dropdown':
            return (
              <TooltipButtonWrapper
                cursor={restProps.disabled ? 'not-allowed' : 'auto'}
                margin="0 0 0 15px"
              >
                <Dropdown
                  tooltip={restProps.tooltip}
                  id={`dropdown_submenu${index}`}
                  key={`dropdown_submenu${index}`}
                  variation={Variation.DefaultButton}
                  label={label}
                  items={list}
                  hideDropdownIcon={hideDropdownIcon}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                  }}
                  buttonProps={{
                    revertOrientation: true,
                    ...restProps,
                  }}
                />
              </TooltipButtonWrapper>
            )
          default:
            if (restProps?.title)
              return (
                <Button
                  id={`button_submenu_${index}`}
                  key={`button_submenu_${index}`}
                  noMargin
                  onClick={onClick}
                  typeSize="medium"
                  {...restProps}
                >
                  <Tooltip title={restProps.title}>{label}</Tooltip>
                </Button>
              )
            return (
              <ConditionalWrapper
                condition={restProps?.tooltip?.value}
                wrapper={(children) => (
                  <Tooltip
                    title={restProps.tooltip?.value as string}
                    style={{ marginLeft: '15px' }}
                  >
                    {children}
                  </Tooltip>
                )}
              >
                <TooltipButtonWrapper
                  cursor={restProps.disabled ? 'not-allowed' : 'auto'}
                  margin={restProps?.tooltip?.value ? 'auto' : '0 0 0 15px'}
                >
                  <Button
                    id={`button_submenu_${index}`}
                    key={`button_submenu_${index}`}
                    noMargin
                    onClick={onClick}
                    typeSize="medium"
                    noPointerEvents={!!restProps?.tooltip?.value}
                    {...restProps}
                  >
                    {label}
                  </Button>
                </TooltipButtonWrapper>
              </ConditionalWrapper>
            )
        }
      })

      return buttons
    }

    return <Fragment />
  }

  return (
    <Container>
      <NavigateWrapper>
        {navigateCrumbs &&
          navigateCrumbs.map(
            (navigateOption: NavigateOptionProps, index: number) => {
              return (
                <Navigate
                  key={navigateOption.label}
                  isLastNavigate={index + 1 === navigateCrumbs.length}
                  navigateOption={navigateOption}
                />
              )
            }
          )}
      </NavigateWrapper>
      <ButtonsWrapper>{handleButtons(navigateButtons)}</ButtonsWrapper>
    </Container>
  )
}

export default SubMenu
