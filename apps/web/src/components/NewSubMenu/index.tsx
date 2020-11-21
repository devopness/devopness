import React, { memo, Fragment } from 'react'

import { SubMenuButtonProps } from '../../app/hooks/submenu'

import Dropdown, { Variation } from '../Dropdown'
import Button from '../Button'
import Navigate, { NavigateOptionProps } from './Navigate'

import {
  Container,
  NavigateWrapper,
  ButtonsWrapper
} from './styled'

interface SubMenuProps {
  navigateOptions?: NavigateOptionProps[];
  navigateButtons?: SubMenuButtonProps[];
}

const SubMenu = ({ navigateOptions, navigateButtons }: SubMenuProps) => {
  const handleButtons = (subMenuButtons: SubMenuButtonProps[] = []) => {
    if (subMenuButtons) {
      const buttons = subMenuButtons.map((button, index) => {
        const {
          onClick,
          label,
          type,
          list,
          notAppear,
          ...restProps
        } = button

        if (notAppear) {
          return <Fragment />
        }

        switch (type) {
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
                onClick={() => onClick && onClick()}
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

  const handleNavigate = (navigateOptions: NavigateOptionProps[] = []) => {
    return navigateOptions.map((navigateOption: NavigateOptionProps, index: number) => {
      const listSize = navigateOptions.length

      return (
        <Navigate
          key={index}
          index={index}
          listSize={listSize}
          navigateOption={navigateOption}
        />
      )
    })
  }

  return (
    <Container>
      <NavigateWrapper>
        {handleNavigate(navigateOptions)}
      </NavigateWrapper>
      <ButtonsWrapper>
        {handleButtons(navigateButtons)}
      </ButtonsWrapper>
    </Container>
  )
}

export default memo(SubMenu)
