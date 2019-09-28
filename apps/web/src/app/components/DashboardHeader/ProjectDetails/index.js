import React, { useState, useRef, useEffect } from 'react'

import Logo from 'app/components/core/Logo'
import DialogAddProjectImage from 'app/components/DialogAddProjectImage'
import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { useNotifications } from 'app/hooks/notification'

import imagePlaceholder from 'assets/images/box_logo.png'

import { GridContainer, Grid, Input, Button, IndicatorCircle } from './styled'

const ProjectDetails = () => {
  const { openedServer } = useServers()
  const {
    openedProject,
    changeCurrentProject,
    upsertProject,
    errorResponse,
    setRequestErrors,
  } = useProjects()

  const inputRef = useRef()
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const [isEditingTitle, setEditingTitle] = useState(false)
  const openUserPage = () => {
    window.open(`https://${openedServer.ip_address}`, '_blank')
  }
  const { notifyResponseErrors } = useNotifications()
  const serverIsActive = openedServer.ip_address
  const hasTitle = openedProject && openedProject.isNameValid

  const openModal = () => setModalIsVisible(true)
  const toggleTitleEditing = () => setEditingTitle(!isEditingTitle)
  const handleChange = event => {
    changeCurrentProject({ name: event.target.value })
  }
  const currentImage = (
    openedProject.logo_image ||
    openedProject.logo_url ||
    imagePlaceholder
  )

  const handleSubmit = event => {
    if (event.keyCode === 13) {
      inputRef.current.blur()
    }

    if (
      event.type === 'blur' &&
      document.activeElement !== inputRef.current
      // this is a blur that isn't a window blur
    ) {
      setEditingTitle(false)
      upsertProject(openedProject)
    }
  }

  const handleImageSubmit = data => {
    changeCurrentProject({
      logo_image: data,
    })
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
        currentImage={currentImage}
        handleImageChange={handleImageSubmit}
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />

      <Grid item xs={5}>
        <div id='project-logo' className='logo'>
          {/* TODO: use profile */}
          <Logo onClick={openModal} src={currentImage} />

          {currentImage === imagePlaceholder && (
            <Button onClick={openModal} small>
              Insert Logo
            </Button>
          )}
        </div>
      </Grid>

      <Grid item xs={7}>
        <div className='title'>
          <div>
            <div id='project-title' onClick={toggleTitleEditing}>

              <IndicatorCircle statusName={hasTitle}>
                {hasTitle ? 'ON' : 'OFF'}
              </IndicatorCircle>

              <Input
                type='text'
                variant='outlined'
                ref={inputRef}
                value={openedProject.name === null ? 'Your Project' : openedProject.name}
                onChange={handleChange}
                onKeyUp={handleSubmit}
                onBlur={handleSubmit}
              />
            </div>
          </div>
        </div>
        <Button
          className={serverIsActive && 'on'}
          onClick={openUserPage}
          variant={!serverIsActive && 'outlined'}
          disabled={!serverIsActive}
        >
          Your Page
        </Button>
      </Grid>
    </GridContainer>
  )
}

export default ProjectDetails
