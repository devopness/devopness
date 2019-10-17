import React, { useRef } from 'react'
import PropTypes from 'prop-types'
import { useNotifications } from 'app/hooks/notification'

import { Container, Text, Image, Input, Button } from './styled'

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
      console.log(this.width, this.height)
      resolve(this.width === dim && this.height === dim)
    }
    img.onerror = error => reject(error)
    img.src = URL.createObjectURL(file)
  })

const ImageUploader = ({ maxSize, onChange, value }) => {
  const { notifyWarning, notifySuccess } = useNotifications()
  const inputRef = useRef()
  const warningMessage = `
    Image size isn't ${maxSize}x${maxSize}px!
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

  return (
    <Container>
      <Image src={value} alt='' />

      <Text>
        {restrictionMessage}
      </Text>

      <Input
        type='file'
        ref={inputRef}
        onChange={handleChange}
        accept='image/x-png,image/gif,image/jpeg'
      />

      <Button onClick={handleClick}>
        Select your image
      </Button>
    </Container>
  )
}

ImageUploader.propTypes = {
  maxSize: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
}

export default ImageUploader
