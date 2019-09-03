import React, { useState } from 'react'
import PropTypes from 'prop-types'

import Logo from 'app/components/core/Logo'
import Text from 'app/components/core/Text'
import Button from 'app/components/core/Button'
import DialogAddProjectImage from 'app/components/DialogAddProjectImage'
import useProjects from 'app/redux/projects'
import { useWrappers } from 'app/helpers/redux'

import imagePlaceholder from 'assets/images/box_logo.png'

import { GridContainer, Grid } from './styled'

const ProjectDetails = ({ openedProject, changeCurrentProject }) => {
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const openModal = () => setModalIsVisible(true)

  return (
    <GridContainer container>
      <DialogAddProjectImage
        currentImage={openedProject.avatar}
        handleImageChange={avatar => changeCurrentProject({ avatar })}
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />

      <Grid item xs={5}>
        <div className='logo'>
          {/* TODO: use profile */}
          <Logo onClick={openModal} src={openedProject.avatar || imagePlaceholder} />

          {!openedProject.avatar && <Button onClick={openModal} small>
            Insert Logo
          </Button>}
        </div>
      </Grid>

      <Grid item xs={7}>
        <div className='title'>
          <div className='state on'>on</div>
          <Text variant='h5' color='secondary'>Devopness</Text>
        </div>
        <Button className='on'>View page</Button>
      </Grid>
    </GridContainer>
  )
}

ProjectDetails.propTypes = {
  openedProject: PropTypes.object.isRequired,
  changeCurrentProject: PropTypes.func.isRequired,
}

export default useWrappers(
  useProjects,
)(ProjectDetails)
