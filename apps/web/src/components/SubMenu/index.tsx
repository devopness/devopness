import React, { useState, MouseEvent, memo, Fragment } from 'react'

import { MenuProps, SubMenuButtonProps } from '../../app/hooks/submenu'

import Popover from './Popover'
import Dropdown from '../Dropdown'
import Button from '../Button'

import {
  Container,
  Titles,
  Title,
  Buttons,
} from './styled'

interface SubMenuProps {
  /**
   * menu of data to be worked on in the component
   * */
  menu: MenuProps;
  /**
   * removes interactions with the redux store
   * */
  storybook: boolean;
}

const SubMenu = (props: SubMenuProps) => {
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : ''

  const handleButtons = (subMenuButtons?: SubMenuButtonProps[]) => {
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
              <Button
                type='button'
                key={`button${index}`}
                aria-describedby={id}
                noMargin
                onClick={handleClick}
                typeSize='medium'
                revertOrientation
                icon={open ? 'upArrow' : 'downArrow'}
                {...restProps}
              >
                {label}
              </Button>

              <Dropdown
                key={`dropdown${index}`}
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                items={list}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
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

      return <Buttons>{buttons}</Buttons>
    }

    return <Fragment />
  }

  return (
    <Container>
      {
        props.menu.titles &&
        <Titles>
          {
            props.menu.titles.map((title, index) => (<Title key={index}>{title}</Title>))
          }
        </Titles>
      }
      { (!props.storybook) && <Popover menu={props.menu} />}
      { handleButtons(props.menu.buttons)}
    </Container>
  )
}

export default memo(SubMenu)
