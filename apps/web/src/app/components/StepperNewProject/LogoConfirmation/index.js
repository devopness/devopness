import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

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
  const handleBack = () => {
    props.resetImage()
    props.previousStep()
  }

  const subtext = `
    If the logo upload was a success please click on CONFIRM, 
    if you want to use another logo you can also go BACK.`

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

          <Link to={`/projects`}>
            <Button onClick={props.handleImageConfirm}>Confirm</Button>
          </Link>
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
