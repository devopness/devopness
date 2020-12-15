import React, { Fragment, useMemo } from 'react'

import Dropdown, { DropdownOption, Variation } from '../Dropdown'
import Button, { ButtonProps, ButtonType } from '../Button'
import Navigate, { NavigateOptionProps } from './Navigate'

import {
  Container,
  NavigateWrapper,
  ButtonsWrapper
} from './styled'

export enum SubMenuButtonType {
  Link = "link",
  Dialog = "dialog",
  Dropdown = "dropdown",
}

export interface SubMenuButtonProps extends ButtonProps {
  /**
   * Supported action types
   * */
  typeAction: SubMenuButtonType;
  /**
   * Button description
   */
  label: string;
  /**
   * Action type: dropdown
   * Navigation options available from the drop-down menu
   */
  list?: DropdownOption[];
  /**
   * Display control
   */
  notAppear?: boolean;
}

interface SubMenuProps {
  /**
   * Navigation crumbs
   */
  navigateCrumbs?: NavigateOptionProps[];
  /**
   * Navigation buttons
   */
  navigateButtons?: SubMenuButtonProps[];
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
          ...restProps
        } = button

        if (notAppear) {
          return <Fragment />
        }

        switch (typeAction) {
          case 'dropdown':
            return (<Fragment>
              <Dropdown
                id={`dropdown${index}`}
                key={`dropdown${index}`}
                variation={Variation.DefaultButton}
                label={label}
                items={list}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                buttonProps={{
                  revertOrientation: true,
                  ...restProps
                }}
              />
            </Fragment>)
          default:
            return (
              <Button
                key={`button${index}`}
                noMargin
                onClick={onClick}
                typeSize={'medium'}
                {...restProps}
              >
                {label}
              </Button>
            )
        }
      })

      return buttons
    }

    return <Fragment />
  }

  const navigateElement = useMemo(() => {
    if (navigateCrumbs) {
      const navigateData: NavigateOptionProps[] = navigateCrumbs
      const navigateListSize = navigateData.length

      return navigateData.map((navigateOption: NavigateOptionProps, index: number) => {
        return (
          <Navigate
            key={index}
            index={index}
            isLastNavigate={((index + 1) === navigateListSize)}
            navigateOption={navigateOption}
          />
        )
      })
    }
    return []
  }, [navigateCrumbs])

  return (
    <Container>
      <NavigateWrapper>
        {navigateElement}
      </NavigateWrapper>
      <ButtonsWrapper>
        {handleButtons(navigateButtons)}
      </ButtonsWrapper>
    </Container>
  )
}

export default SubMenu
