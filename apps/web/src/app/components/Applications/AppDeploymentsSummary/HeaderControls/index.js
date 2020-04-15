import React, { useState } from 'react'
import Popover from '@material-ui/core/Popover'
import PropTypes from 'prop-types'

import SubMenu from 'app/components/core/SubMenu'
import Edit from 'app/components/core/icons/Edit'
import { Container, MenuContainer, MenuOption } from './styled'
import { navigate } from '@reach/router'

const HeaderControls = ({ setDeployDialog }) => {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const menu = {
    titles: ['Last Deployments'],
    buttons: [
      {
        label: 'Edit App',
        icon: <Edit />,
        onClick: handleClick,
        variant: 'borderless'
      },
      {
        label: 'Deploy',
        onClick: () => setDeployDialog(true),
      }
    ]
  }

  return (
    <>
      <SubMenu menu={menu} />
      <Container>

        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          PaperProps={{
            style: {
              backgroundColor: '#0000',
              boxShadow: 'none',
            }
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center',
          }}
        >
          <MenuContainer>

            <MenuOption
              onClick={() => navigate('edit/')}
              small
            >
              General Settings
            </MenuOption>
            <MenuOption
              small
              onClick={() => navigate('deploy-settings/')}
            >
              Deploy Settings
            </MenuOption>
          </MenuContainer>
        </Popover>
      </Container>
    </>
  )
}

HeaderControls.propTypes = {
  setDeployDialog: PropTypes.func.isRequired,
}
export default HeaderControls
