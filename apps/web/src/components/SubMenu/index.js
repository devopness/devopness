import React from 'react'
import PropTypes from 'prop-types'

import Popover from './Popover'
import Dropdown from '../Dropdown'
import Button from '../Buttons'

import {
  Container,
  Titles,
  Title,
  Buttons,
} from './styled'

const SubMenu = ({ menu, storybook }) => {
  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleClick = (event) => setAnchorEl(event.currentTarget)

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleDropdownClosure = (callback) => {
    handleClose()
    if (callback) {
      callback()
    }
  }

  const handleButtons = (buttons) => {
    const marginOnTheFirstBtn = buttons.length === 2

    return buttons.map((button, index) => {
      const { onClick, label, type, list, notAppear, ...restProps } = button

      if (notAppear) {
        return <></>
      }

      switch (type) {
        case 'dropdown':
          return (<>
            <Button
              key={`button${index}`}
              aria-describedby={id}
              noMargin
              onClick={handleClick}
              typeSize={'medium'}
              revertOrientation
              icon={open ? 'upArrow' : 'downArrow'}
              marginOnTheFirstBtn={marginOnTheFirstBtn}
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
              handleClickItem={handleDropdownClosure}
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
          </>)
        default:
          return (
            <Button
              key={`button${index}`}
              noMargin
              onClick={onClick}
              typeSize={'medium'}
              marginOnTheFirstBtn={marginOnTheFirstBtn}
              {...restProps}
            >
              {label}
            </Button>
          )
      }
    })
  }

  return (
    menu &&
    <Container>
      {
        menu.titles &&
        <Titles>
          { menu.titles.map((title, index) => <Title key={index}>{title}</Title>) }
        </Titles>
      }
      { (!storybook) && <Popover menu={menu} /> }
      { menu.buttons && <Buttons>{ handleButtons(menu.buttons) }</Buttons> }
    </Container>
  )
}

SubMenu.propTypes = {
  menu: PropTypes.object,
  storybook: PropTypes.bool
}

export default SubMenu
