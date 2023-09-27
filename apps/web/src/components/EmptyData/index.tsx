import React from 'react'

import { EmptyDataContainer, EmptyDataText, ImgContainer, Img } from './styled'

const defaultMessageEmptyTable = `
  You do not have any items created for this module.
  To create use the Add button above.
`

export interface EmptyDataProps {
  /**
   * Enables style settings for small containers
   */
  smallContainer?: boolean
  /**
   * Image to be displayed
   */
  image?: string
  /**
   * message to be displayed
   */
  message?: string
}

const EmptyData = ({ smallContainer, image, message }: EmptyDataProps) => (
  <EmptyDataContainer>
    {image && (
      <ImgContainer smallContainer={Boolean(smallContainer)}>
        <Img
          src={image}
          alt="Empty data logo"
          loading="lazy"
        />
      </ImgContainer>
    )}
    <EmptyDataText>{message || defaultMessageEmptyTable}</EmptyDataText>
  </EmptyDataContainer>
)

export default EmptyData
