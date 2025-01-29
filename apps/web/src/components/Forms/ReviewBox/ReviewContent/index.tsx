import React from 'react'

import {
  ContentIcon,
  DetailContentInformation,
  DetailContentValue,
  PrefixWrapper,
} from './styled'
import FlexContainer from 'src/components/Container/Flex'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType as Icon } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'

interface ReviewContentProps {
  content: string | JSX.Element
  fontWeightBold?: boolean
  icon?: Icon | Omit<string, Icon>
  iconBackgroundColor?: string
  iconColor?: string
  iconSize?: number
  prefix?: string
  backgroundColor?: string
  noPrefixMargin?: boolean
  isIconAfterLabel?: boolean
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
  noPrefixMargin = false,
  isIconAfterLabel = false,
}: ReviewContentProps) {
  const splitContent =
    typeof content === 'string' && isIconAfterLabel
      ? content.split(/:(.*)/s)
      : null
  const labelContent = splitContent ? splitContent[0] + ':' : content
  const valueContent = splitContent ? splitContent[1]?.trim() : ''

  return (
    <DetailContentInformation
      backgroundColor={backgroundColor}
      noIcon={!icon}
      isIconAfterLabel={isIconAfterLabel}
    >
      {!isIconAfterLabel && icon && (
        <ContentIcon backgroundColor={iconBackgroundColor}>
          {iconLoader(icon as Icon, iconSize, iconColor)}
        </ContentIcon>
      )}
      <FlexContainer
        gap="5px"
        align="center"
      >
        <DetailContentValue fontWeightBold={fontWeightBold}>
          <ConditionalComponent condition={Boolean(prefix)}>
            <PrefixWrapper showMarginRight={!noPrefixMargin}>
              <DetailContentValue fontWeightBold>{prefix}</DetailContentValue>
            </PrefixWrapper>
          </ConditionalComponent>
          {labelContent}
        </DetailContentValue>
        {isIconAfterLabel && icon && (
          <ContentIcon backgroundColor={iconBackgroundColor}>
            {iconLoader(icon as Icon, iconSize, iconColor)}
          </ContentIcon>
        )}
        {valueContent && (
          <DetailContentValue>{valueContent}</DetailContentValue>
        )}
      </FlexContainer>
    </DetailContentInformation>
  )
}

export default ReviewContentComponent
