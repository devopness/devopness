import React from 'react'
import { LazyLog } from 'react-lazylog'

import { ContainerLazyLog } from './styled'
import { isDefined } from 'src/utils/type-guards'

interface Props {
  text?: string
}

const calculateContainerHeight = (
  numberOfLines: number,
  rowHeight: number,
  heightSearchbar: number
) => numberOfLines * rowHeight + heightSearchbar

function LoggerUtils({ text }: Props) {
  const numberOfLinesDefault = 2
  const heightSearchbarDefault = 50
  const rowHeightDefault = 20
  const defaultNumberOfVisibleLines = 17

  const numberOfLines =
    text && text?.length > 0 ? text.split('\n').length : numberOfLinesDefault
  const numberOfVisibleLines = Math.min(
    numberOfLines,
    defaultNumberOfVisibleLines
  )
  const containerHeight = calculateContainerHeight(
    numberOfVisibleLines,
    rowHeightDefault,
    heightSearchbarDefault
  )

  const loadingMessage = 'Loading...'
  const emptyLogMessage = 'No log was found'
  const logText = isDefined(text) ? text || emptyLogMessage : loadingMessage

  return (
    <ContainerLazyLog heightSearchbar={heightSearchbarDefault}>
      <LazyLog
        overscanRowCount={numberOfLines}
        height={containerHeight}
        text={logText}
        enableSearch
        caseInsensitive
        rowHeight={20}
        selectableLines
        lineClassName="react-lazylog-line"
      />
    </ContainerLazyLog>
  )
}

export default LoggerUtils
