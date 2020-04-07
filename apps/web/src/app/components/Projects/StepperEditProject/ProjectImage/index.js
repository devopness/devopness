import React from 'react'
import PropTypes from 'prop-types'

import ImageUploader from 'app/components/core/ImageUploader'
import { Step, Header, SubText, ImageStepItem } from '../styled'
import { ImageContainer } from './styled'

const ImageUploadStep = (props) => {
  const onChange = (data) => {
    props.handleImageSubmit(data)
    props.nextStep()
  }

  return (
    <Step StepItem={ImageStepItem} {...props} >

      <Header color='secondary' variant='h4'>
        Upload your logo
      </Header>
      <SubText>
        Please follow the image restrictions.
      </SubText>

      <ImageContainer>
        <ImageUploader
          maxSize={512}
          value={props.currentImage}
          onChange={onChange}
          editMode
        />

      </ImageContainer>
    </Step>
  )
}

ImageUploadStep.propTypes = {
  previousStep: PropTypes.func.isRequired,
  handleImageSubmit: PropTypes.func.isRequired,
  nextStep: PropTypes.func.isRequired,
  currentImage: PropTypes.string,
}

export default ImageUploadStep
