import React from 'react'
import { Container, Titles, Title, Buttons, Button } from './styled'
import Popover from './Popover'
import PropTypes from 'prop-types'

import { useUI } from 'app/redux/ui'

const SubMenu = ({ menu }) => {
  const { ui, setAppDeployDialog, setAnchorEditApp } = useUI()
  const { appDeployDialog, anchorEditApp } = ui
  console.log(ui)

  console.log('################')
  console.log('appDeployDialog')
  console.log(appDeployDialog)
  console.log('setAppDeployDialog')
  console.log(setAppDeployDialog)
  console.log('################')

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
                  key={button?.label}
                  variant={button.variant}
                  onClick={button.onClick}
                  icon={button.icon}
                  {...button}
                >
                  {button.label}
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
