import React, { useRef } from 'react'
import PropTypes from 'prop-types'
import { useSnackbar } from 'notistack'

import { sendNotification } from 'app/helpers/notifications'
import { Container, Image, Input, Button } from './styled'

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
  const { enqueueSnackbar } = useSnackbar()
  const warningSender = sendNotification('warning', enqueueSnackbar)
  const inputRef = useRef()

  const handleChange = async event => {
    const file = event.target.files[0]
    const isValidImage = await validateImageDim(file, maxSize)
    if (!isValidImage) {
      return warningSender(`Image size isn't ${maxSize}px vs ${maxSize}px! \nSend a new one with proper dimensions.`)
    }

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

      <Input
        type='file'
        ref={inputRef}
        onChange={handleChange}
        accept='image/x-png,image/gif,image/jpeg'
      />

      <Button onClick={handleClick}>
        Add Image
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
