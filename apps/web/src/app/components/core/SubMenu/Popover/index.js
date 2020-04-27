import React from 'react'
import Popover from '@material-ui/core/Popover'
import PropTypes from 'prop-types'
import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'
import DialogAddDeploymentBranch from 'app/components/Applications/DialogAddDeployment'

import { Container, MenuContainer, MenuOption } from './styled'
import { navigate } from '@reach/router'

const HeaderControls = ({ anchorEl, setAnchorEl, deployDialogOpen, setDeployDialog }) => {
  console.log('################################')
  console.log('deployDialogOpen')
  console.log(deployDialogOpen)
  console.log('################################')

  const {
    addDeployment,
    fetchDeploymentsByAppId,
  } = useDeployments()
  const { openedApplication } = useApplications()

  const open = Boolean(anchorEl)

  const onDeploy = (repositoryInfo) => {
    const data = {
      'type': 'deploy',
      'branch': repositoryInfo.branch,
      'hash': repositoryInfo.commit.hash
    }
    addDeployment(data, openedApplication.id)
    fetchDeploymentsByAppId()
    setDeployDialog(false)
  }

  const closeDeployDialog = () => {
    setDeployDialog(false)
  }
  const id = open ? 'simple-popover' : undefined

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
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

        <DialogAddDeploymentBranch
          handleClose={closeDeployDialog}
          modalIsVisible={deployDialogOpen}
          onConfirmClick={onDeploy}
        />

      </Container>
    </>
  )
}

HeaderControls.propTypes = {
  setAnchorEl: PropTypes.func.isRequired,
  anchorEl: PropTypes.object,
  deployDialogOpen: PropTypes.bool,
  setDeployDialog: PropTypes.func.isRequired,
}

export default HeaderControls
