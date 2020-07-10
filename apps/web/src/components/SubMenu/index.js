import React from 'react'
import {
  Container,
  Titles,
  Title,
  Buttons,
  Button
} from './styled'
import Popover from './Popover'
import PropTypes from 'prop-types'

import { useUI } from 'app/redux/ui'

const SubMenu = ({ menu, storybook }) => {
  const {
    ui,
    setAppDeployDialog,
    setAnchorEditApp
  } = useUI()

  return (
    menu &&
    <Container>
      {
        menu.titles &&
        <Titles>
          { menu.titles.map((title, index) => (<Title key={index}>{title}</Title>)) }
        </Titles>
      }
      {
        (!storybook) && <Popover
          setDeployDialog={setAppDeployDialog}
          setAnchorEl={setAnchorEditApp}
          deployDialogOpen={ui.appDeployDialog}
          anchorEl={ui.anchorEditApp}
        />
      }

      {
        menu.buttons &&
        <Buttons>
          {
            menu.buttons
              .map(button => {
                const {
                  buttonType,
                  onClick,
                  color,
                  backgroundColor,
                  borderColor,
                  icon,
                  label
                } = button

                return (
                  <Button
                    noMargin
                    typeSize={'medium'}
                    buttonType={buttonType}
                    onClick={onClick}
                    icon={icon}

                    color={color}
                    backgroundColor={backgroundColor}
                    borderColor={borderColor}
                  >
                    {label}
                  </Button>
                )
              })
          }
        </Buttons>
      }
    </Container>
  )
}

SubMenu.propTypes = {
  menu: PropTypes.object,
  storybook: PropTypes.bool
}

export default SubMenu
