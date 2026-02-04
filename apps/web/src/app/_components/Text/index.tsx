'use client'

import { Suspense } from 'react'
import LoadStarship from 'src/app/_components/LoadStarship'
import { useUiReactUtilities } from 'src/context/uiReactUtilities.context'

import { Line, Paragraph, Title, Wrapper } from './styled'

interface TextProps {
  title: string
  subTitle?: React.ReactNode
}

function Text({ title = '', subTitle = '' }: TextProps) {
  const { isLoadingUtilities, getColor, getFont } = useUiReactUtilities()

  if (!getColor || !getFont || isLoadingUtilities) {
    return <Suspense fallback={<LoadStarship />}></Suspense>
  }

  return (
    <Wrapper>
      <Title
        className="translate"
        $mainColor={getColor('blue.950')}
        $fontFamily={getFont('montserrat')}
      >
        {title}
      </Title>
      <Paragraph
        className="translate"
        $mainColor={getColor('gray.800')}
        $complementaryColor={getColor('purple.800')}
        $fontFamily={getFont('roboto')}
      >
        {subTitle}
      </Paragraph>
      <Line />
    </Wrapper>
  )
}

export default Text
