import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import imagePlaceholder from 'assets/images/uploadlogo_placeholder.jpeg'

import ImageUploader from 'app/components/core/ImageUploader'
import { Step, Header, SubText, ImageStepItem } from '../styled'

const ImageUploadStep = (props) => {
  useEffect(() => {
    props.currentImage &&
      props.currentImage !== imagePlaceholder &&
      props.nextStep()
  }, [props.currentImage])

  return (
    <Step StepItem={ImageStepItem} {...props} >

      <Header color='secondary' variant='h4'>
        Upload your logo
      </Header>
      <SubText>
        Please follow the image restrictions.
      </SubText>

      <ImageUploader
        maxSize={512}
        value={props.currentImage}
        onChange={props.handleImageSubmit}
      />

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
