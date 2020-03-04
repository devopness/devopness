import React, { useState, useRef, useEffect } from 'react'

import Logo from 'app/components/core/Logo'
import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useServers } from 'app/redux/servers'
import { useNotifications } from 'app/hooks/notification'

import imagePlaceholder from 'assets/images/uploadlogo_placeholder.jpeg'

import {
  GridContainer,
  Grid,
  Input,
  Button,
  IndicatorCircle,
  DialogAddProjectImage
} from './styled'

const ProjectDetails = () => {
  const { openedServer } = useServers()
  const {
    openedProject,
    changeCurrentProject,
    upsertProject,
    errorResponse,
    setRequestErrors,
  } = useProjects()

  const { applications, upsertApplication } = useApplications()

  const inputRef = useRef()
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const [isEditingTitle, setEditingTitle] = useState(false)
  const openUserPage = () => {
    window.open(`http://${openedServer.ip_address}`, '_blank')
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

  useEffect(() => {
    hasTitle &&
      openedProject.id &&
      !applications.data.length &&
      upsertApplication({
        project_id: openedProject.id,
        name: openedProject.name,
        framework: 'laravel',
        programming_language: 'php',
      })
  }, [openedProject.id])

  return (
    <GridContainer container>
      <DialogAddProjectImage
        currentImage={currentImage}
        handleImageChange={handleImageSubmit}
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />

      <Grid item md={5} xs={12}>
        <div id='project-logo' className='logo'>
          <Logo onClick={openModal} src={currentImage} />

          {currentImage === imagePlaceholder && (
            <Button onClick={openModal} small>
              Insert Logo
            </Button>
          )}
        </div>
      </Grid>

      <Grid item md={7} xs={12}>
        <div className='title'>
          <div>
            <div id='project-title' onClick={toggleTitleEditing}>

              <IndicatorCircle statusName={hasTitle}>
                {hasTitle ? 'ON' : 'OFF'}
              </IndicatorCircle>

              <Input
                autoFocus={openedProject.name === null}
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
          onClick={openUserPage}
          disabled={!serverIsActive}
          className={serverIsActive ? 'on' : 'off'}
          variant={!serverIsActive ? 'outlined' : 'contained'}
        >
          Your Page
        </Button>
      </Grid>
    </GridContainer>
  )
}

export default ProjectDetails
