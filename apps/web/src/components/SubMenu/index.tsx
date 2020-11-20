import React, { memo, Fragment } from 'react'

import { MenuProps, SubMenuButtonProps } from '../../app/hooks/submenu'

import Popover from './Popover'
import Dropdown, { Variation } from '../Dropdown'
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
              <Dropdown
                id={`dropdown${index}`}
                key={`dropdown${index}`}
                variation={Variation.DefaultButton}
                label={label}
                items={list}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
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
            props.menu.titles.map((title, index) => (<Title key={index} className='translate'>{title}</Title>))
          }
        </Titles>
      }
      { (!props.storybook) && <Popover menu={props.menu} />}
      { handleButtons(props.menu.buttons)}
    </Container>
  )
}

export default memo(SubMenu)
