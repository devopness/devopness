import React from 'react'
import PropTypes from 'prop-types'

import ImageUploader from 'app/components/core/ImageUploader'

import { Text, Container } from './styled'
import imagePlaceholder from 'assets/images/uploadlogo_placeholder.jpeg'

const ProjectImgMenu = ({ currentImage, handleImageChange }) => (
  <Container>
    <Text color='secondary' variant='h4'>
        Please follow the image restrictions.
    </Text>

    <ImageUploader
      maxSize={512}
      value={currentImage || imagePlaceholder}
      onChange={handleImageChange}
    />
  </Container>
)

ProjectImgMenu.propTypes = {
  handleImageChange: PropTypes.func.isRequired,
  currentImage: PropTypes.string,
}

export default ProjectImgMenu
