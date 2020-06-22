import React from 'react'
import { Container, Titles, Title, Buttons } from './styled'
import Popover from './Popover'
import PropTypes from 'prop-types'

import { useUI } from 'app/redux/ui'
import Button from '../../../../components/Buttons'

const SubMenu = ({ menu }) => {
  const { ui, setAppDeployDialog, setAnchorEditApp } = useUI()
  const { appDeployDialog, anchorEditApp } = ui
  return (
    menu &&
    <Container>
      {
        menu.titles &&
        <Titles>
          {
            menu.titles
              .map(title =>
                <Title key={title}>
                  {title}
                </Title>
              )
          }
        </Titles>
      }
      <Popover
        anchorEl={anchorEditApp}
        deployDialogOpen={appDeployDialog}
        setDeployDialog={setAppDeployDialog}
        setAnchorEl={setAnchorEditApp} />
      {
        menu.buttons &&
        <Buttons>
          {
            menu.buttons
              .map(button =>
                <Button
                  typeSize={'medium'}
                  typeButton={button.typeButton}
                  key={button?.label}
                  onClick={button.onClick}
                  color={button.color}
                  backgroundColor={button.backgroundColor}
                  borderColor={button.borderColor}
                  icon={button.icon}
                  {...button}
                >
                  { button.label }
                </Button>
              )
          }
        </Buttons>
      }

    </Container>
  )
}

SubMenu.propTypes = {
  menu: PropTypes.object,
}

export default SubMenu
