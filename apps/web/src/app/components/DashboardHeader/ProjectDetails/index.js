import React, { useState, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'

import Logo from 'app/components/core/Logo'
import Text from 'app/components/core/Text'
import Button from 'app/components/core/Button'
import DialogAddProjectImage from 'app/components/DialogAddProjectImage'
import useProjects from 'app/redux/projects'
import { useWrappers } from 'app/helpers/redux'
import { useNotifications } from 'app/hooks/notification'

import imagePlaceholder from 'assets/images/box_logo.png'

import { GridContainer, Grid, Input } from './styled'

const ProjectDetails = ({ projects }) => {
  const {
    openedProject,
    changeCurrentProject,
    upsertProject,
    errorResponse,
    setRequestErrors,
  } = projects
  const inputRef = useRef()

  const [modalIsVisible, setModalIsVisible] = useState(false)
  const [isEditingTitle, setEditingTitle] = useState(false)

  const { notifyResponseErrors } = useNotifications()

  const openModal = () => setModalIsVisible(true)
  const toggleTitleEditing = () => setEditingTitle(!isEditingTitle)
  const handleChange = event => {
    changeCurrentProject({ name: event.target.value })
  }

  const handleSubmit = event => {
    if (
      event.type === 'blur' ||
      event.keyCode === 13
    ) {
      setEditingTitle(false)
      upsertProject(openedProject)
    }
  }

  const handleImageSubmit = data => {
    changeCurrentProject({ logo_image: data })
    upsertProject({
      ...openedProject,
      logo_image: data,
      logo_url: null,
    })
  }

  useEffect(() => {
    isEditingTitle &&
    inputRef.current &&
    inputRef.current.focus()
  }, [isEditingTitle])

  useEffect(() => {
    if (errorResponse) {
      notifyResponseErrors(errorResponse)
      setRequestErrors(null)
    }
  }, [errorResponse])

  return (
    <GridContainer container>
      <DialogAddProjectImage
        currentImage={openedProject.logo_image || openedProject.logo_url}
        handleImageChange={handleImageSubmit}
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />

      <Grid item xs={5}>
        <div className='logo'>
          {/* TODO: use profile */}
          <Logo onClick={openModal} src={openedProject.logo_url || imagePlaceholder} />

          {!openedProject.logo_url && <Button onClick={openModal} small>
            Insert Logo
          </Button>}
        </div>
      </Grid>

      <Grid item xs={7}>
        <div className='title'>
          <div className='state on'>on</div>
          <div onClick={toggleTitleEditing}>
            {isEditingTitle
              ? (
                <Input
                  ref={inputRef}
                  type='text'
                  variant='outlined'
                  value={openedProject.name}
                  onChange={handleChange}
                  onKeyUp={handleSubmit}
                  onBlur={handleSubmit}
                />
              )
              : (
                <Text
                  variant='h5'
                  color='secondary'
                >
                  {openedProject.name}
                </Text>
              )
            }
          </div>
        </div>
        <Button className='on'>View page</Button>
      </Grid>
    </GridContainer>
  )
}

ProjectDetails.propTypes = {
  projects: PropTypes.object.isRequired,
}

export default useWrappers(
  useProjects,
)(ProjectDetails)
