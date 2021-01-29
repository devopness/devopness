import React, { useRef } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useNotifications } from 'src/hooks/notification'

import {
  Container,
  Text,
  ImageContainer,
  Image,
  Input,
  Button,
  ControlsContainer,
  ContentContainer,
} from './styled'

const toBase64 = file =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = error => reject(error)
  })

const validateImageDim = (file, dim = 512) =>
  new Promise((resolve, reject) => {
    const img = document.createElement('img')
    img.onload = function () {
      resolve(this.width === dim && this.height === dim)
    }
    img.onerror = error => reject(error)
    img.src = URL.createObjectURL(file)
  })

const ImageUploader = ({ maxSize, onChange, value, editMode }) => {
  const { notifyWarning, notifySuccess } = useNotifications()
  const inputRef = useRef()
  const warningMessage = `
    Image size isn't ${maxSize}px high or ${maxSize}px wide!
    Send a new one with proper dimensions.
  `
  const restrictionMessage = `
    The file must be a .JPG format with white background or
    .PNG transparent background in the size of ${maxSize}x${maxSize}px.
  `

  const handleChange = async event => {
    const file = event.target.files[0]
    const isValidImage = await validateImageDim(file, maxSize)
    if (!isValidImage) {
      return notifyWarning(warningMessage)
    }
    notifySuccess('Sucessfully uploaded new Image')
    const base64Image = await toBase64(file)
    onChange(base64Image)
  }
  const handleClick = event => {
    inputRef &&
      inputRef.current &&
      inputRef.current.click()
  }
  const handleCancel = () => {
    editMode
      ? window.location.reload()
      : navigate('/projects/')
  }

  return (
    <Container>
      <ImageContainer>
        <Image src={value} alt='' />
      </ImageContainer>

      <Input
        type='file'
        ref={inputRef}
        onChange={handleChange}
        accept='image/x-png,image/gif,image/jpeg'
      />

      <ContentContainer>
        <Text>
          {restrictionMessage}
        </Text>

        <ControlsContainer>
          <Button variant='outlined' onClick={handleCancel}>
            {editMode ? 'Cancel' : 'Skip'}
          </Button>

          <Button onClick={handleClick}>
            {editMode ? 'Upload logo' : 'Upload'}
          </Button>
        </ControlsContainer>

      </ContentContainer>
    </Container>
  )
}

ImageUploader.propTypes = {
  maxSize: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  editMode: PropTypes.bool,
}

export default ImageUploader
