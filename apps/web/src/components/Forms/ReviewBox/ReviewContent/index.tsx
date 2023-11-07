import React from 'react'

import {
  ContentIcon,
  DetailContentInformation,
  DetailContentValue,
  PrefixWrapper,
} from './styled'
import FlexContainer from 'src/components/Container/Flex'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'

interface ReviewContentProps {
  content: string | JSX.Element
  fontWeightBold?: boolean
  icon?: IconType
  iconBackgroundColor?: string
  iconColor?: string
  iconSize?: number
  prefix?: string
  backgroundColor?: string
}

function ReviewContentComponent({
  content,
  icon,
  iconBackgroundColor = 'transparent',
  iconColor,
  iconSize = 16,
  fontWeightBold,
  prefix,
  backgroundColor,
}: ReviewContentProps) {
  return (
    <DetailContentInformation
      backgroundColor={backgroundColor}
      noIcon={!icon}
    >
      {icon && (
        <ContentIcon backgroundColor={iconBackgroundColor}>
          {iconLoader(icon, iconSize, iconColor)}
        </ContentIcon>
      )}
      <FlexContainer
        gap="5px"
        align="center"
      >
        <DetailContentValue fontWeightBold={fontWeightBold}>
          <ConditionalComponent condition={Boolean(prefix)}>
            <PrefixWrapper>
              <DetailContentValue fontWeightBold>{prefix}</DetailContentValue>
            </PrefixWrapper>
          </ConditionalComponent>
          {content}
        </DetailContentValue>
      </FlexContainer>
    </DetailContentInformation>
  )
}

export default ReviewContentComponent
