import React from 'react'
import { Container, Titles, Title, Buttons, Button } from './styled'

import PropTypes from 'prop-types'

const SubMenu = ({ menu }) => {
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
