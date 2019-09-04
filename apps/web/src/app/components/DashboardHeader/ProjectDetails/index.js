import React, { useState, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'

import Logo from 'app/components/core/Logo'
import Text from 'app/components/core/Text'
import Button from 'app/components/core/Button'
import DialogAddProjectImage from 'app/components/DialogAddProjectImage'
import useProjects from 'app/redux/projects'
import { useWrappers } from 'app/helpers/redux'

import imagePlaceholder from 'assets/images/box_logo.png'

import { GridContainer, Grid, Input } from './styled'

const ProjectDetails = ({ openedProject, changeCurrentProject }) => {
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const [isEditingTitle, setEditingTitle] = useState(false)
  const inputRef = useRef()
  const openModal = () => setModalIsVisible(true)
  const toggleTitleEditing = () => setEditingTitle(!isEditingTitle)
  const handleChange = event => {
    changeCurrentProject({ name: event.target.value })
  }
  const handleSubmit = event => {
    (
      event.type === 'blur' ||
      event.keyCode === 13
    ) &&
    setEditingTitle(false)
  }

  useEffect(() => {
    isEditingTitle &&
    inputRef.current &&
    inputRef.current.focus()
  }, [isEditingTitle])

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
  openedProject: PropTypes.object.isRequired,
  changeCurrentProject: PropTypes.func.isRequired,
}

export default useWrappers(
  useProjects,
)(ProjectDetails)
