import React, { useState } from 'react'
import Popover from '@material-ui/core/Popover'
import PropTypes from 'prop-types'

import CoreButton from 'app/components/core/Button'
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
  return (
    <Container>
      <CoreButton
        variant='icon'
        onClick={handleClick}
        small
      >
        Edit App
      </CoreButton>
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

      <CoreButton onClick={() => setDeployDialog(true)} small >
        Deploy
      </CoreButton>
    </Container>
  )
}

HeaderControls.propTypes = {
  setDeployDialog: PropTypes.func.isRequired,
}
export default HeaderControls
