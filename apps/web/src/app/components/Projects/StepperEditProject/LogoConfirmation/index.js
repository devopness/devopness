import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useNotifications } from 'app/hooks/notification'

import {
  Step,
  SubText,
  Header,
  Button,
  ContentContainer,
  ControlsContainer,
  UserLogoImage,
  UserLogoContainer,
  LogoStepItem,
} from '../styled'

const ConfirmLogo = (props) => {
  const { notifySuccess } = useNotifications()
  const { successResponse, setRequestSuccess } = useProjects()

  const handleBack = () => {
    props.resetImage()
    props.previousStep()
  }
  const subtext = `
    If the logo upload was a success please click on CONFIRM, 
    if you want to use another logo you can also go BACK.`

  useEffect(() => {
    if (successResponse) {
      notifySuccess('Project edited with sucess!')
      setRequestSuccess(null)
      window.location.reload()
    }
  }, [successResponse])

  return (
    <Step StepItem={LogoStepItem} {...props} >
      <Header variant='h4'>
        Confirm your project logo
      </Header>

      <UserLogoContainer>
        <UserLogoImage src={props.currentImage} />
      </UserLogoContainer>

      <ContentContainer>
        <SubText>
          {subtext}
        </SubText>

        <ControlsContainer>
          <Button variant='outlined' onClick={handleBack}>
            Back
          </Button>

          <Button onClick={props.handleImageConfirm}>Confirm</Button>
        </ControlsContainer>
      </ContentContainer>

    </Step>
  )
}

ConfirmLogo.propTypes = {
  previousStep: PropTypes.func.isRequired,
  resetImage: PropTypes.func.isRequired,
  handleImageConfirm: PropTypes.func.isRequired,
  currentImage: PropTypes.string,
  data: PropTypes.object,
}

export default ConfirmLogo
