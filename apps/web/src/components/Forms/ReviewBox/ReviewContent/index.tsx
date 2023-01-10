import React from 'react'

import {
  ContentIcon,
  DetailContentInformation,
  DetailContentValue,
} from './styled'
import iconLoader, { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

interface ReviewContentProps {
  content: string | JSX.Element
  fontWeightBold?: boolean
  icon?: IconType
  iconBackgroundColor?: string
  iconColor?: string
  iconSize?: number
}

const ReviewContentComponent = ({
  content,
  icon,
  iconBackgroundColor = 'transparent',
  iconColor = 'primary',
  iconSize = 16,
  fontWeightBold,
}: ReviewContentProps) => {
  return (
    <DetailContentInformation noIcon={!icon}>
      {icon && (
        <ContentIcon
          backgroundColor={getColor(iconBackgroundColor)}
          color={getColor(iconColor)}
        >
          {iconLoader(icon, iconSize)}
        </ContentIcon>
      )}
      <DetailContentValue fontWeightBold={fontWeightBold}>
        {content}
      </DetailContentValue>
    </DetailContentInformation>
  )
}

export default ReviewContentComponent
