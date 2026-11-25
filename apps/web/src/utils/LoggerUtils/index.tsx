import { useEffect, useRef, useState } from 'react'
import { LazyLog } from '@melloware/react-logviewer'
import { isDefined } from 'src/utils/type-guards'

import { CopyLogButton } from './CopyLogButton'
import { ContainerLazyLog } from './styled'

const LOADING_MESSAGE = 'Loading...'
const EMPTY_LOG_MESSAGE = `Devopness could not find log entries for this action.

We're sorry! :-(
This is very likely a problem on our side.

Please try again in a minute.

If the action fails again:
1. Copy the URL of this page
2. Ask for help on https://github.com/devopness/devopness/discussions
`

const DEFAULT_NUMBER_OF_LINES = 2
const MIN_NUMBER_OF_VISIBLE_LINES = 17

const DEFAULT_SEARCHBAR_HEIGHT = 50
const DEFAULT_ROW_HEIGHT = 20

const getContainerHeight = (
  numberOfLines: number,
  rowHeight: number = DEFAULT_ROW_HEIGHT,
  heightSearchbar: number = DEFAULT_SEARCHBAR_HEIGHT
) => numberOfLines * rowHeight + heightSearchbar

interface LoggerUtilsProps {
  text?: string
}

function LoggerUtils({ text }: LoggerUtilsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [searchBar, setSearchBar] = useState<HTMLElement | null>(null)
  const logText = isDefined(text) ? text || EMPTY_LOG_MESSAGE : LOADING_MESSAGE

  const logLineCount =
    logText.length > 0 ? logText.split('\n').length : DEFAULT_NUMBER_OF_LINES

  const visibleLineCount = Math.min(logLineCount, MIN_NUMBER_OF_VISIBLE_LINES)

  const containerHeight = getContainerHeight(visibleLineCount)

  // LazyLog renders the SearchBar itself and does not expose its element, so
  // find it in the DOM after mount to give CopyLogButton a portal target.
  // Re-run when the log changes because LazyLog can rebuild its search bar.
  useEffect(() => {
    setSearchBar(
      containerRef.current?.querySelector<HTMLElement>(
        '.react-lazylog-searchbar'
      ) ?? null
    )
  }, [text])

  return (
    <ContainerLazyLog
      ref={containerRef}
      $heightSearchbar={DEFAULT_SEARCHBAR_HEIGHT}
    >
      <LazyLog
        overscanRowCount={logLineCount}
        height={containerHeight}
        text={logText}
        enableSearch
        enableLinks
        wrapLines
        caseInsensitive
        rowHeight={20}
        selectableLines
        lineClassName="react-lazylog-line"
      />
      <CopyLogButton
        searchBar={searchBar}
        text={text}
        logText={logText}
      />
    </ContainerLazyLog>
  )
}

export default LoggerUtils
