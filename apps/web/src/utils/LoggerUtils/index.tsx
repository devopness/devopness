import React from 'react'
import { LazyLog } from 'react-lazylog'

import { ContainerLazyLog } from './styled'

interface Props {
  text: string;
}

const calculateContainerHeight = (numberOfLines: number, rowHeight: number, heightSearchbar: number) => {
  return (numberOfLines * (rowHeight)) + heightSearchbar
}

const LoggerUtils = ({ text }: Props) => {
  const numberOfLinesDefault = 2
  const heightSearchbarDefault = 50
  const rowHeightDefault = 20

  const numberOfLines = (text && text?.length > 0) ? text.split('\n').length : numberOfLinesDefault
  const limitHeight = Math.min(numberOfLines, 17)
  const containerHeight = calculateContainerHeight(limitHeight, rowHeightDefault, heightSearchbarDefault)

  const defaultText = text.length === 0 && 'Loading...'

  return (
    <ContainerLazyLog heightSearchbar={heightSearchbarDefault}>
      <LazyLog
        height={containerHeight}
        text={text || defaultText}
        enableSearch
        caseInsensitive
        rowHeight={20}
        selectableLines='true'
        lineClassName='react-lazylog-line'
      />
    </ContainerLazyLog>
  )
}

export default LoggerUtils
