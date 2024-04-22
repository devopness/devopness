import type { ReactNode } from 'react'
import React, { useState } from 'react'

import {
  ContentMain,
  ContentChildren,
  ContentCopyAction,
  CopyAction,
} from './styled'
import Tooltip from 'src/components/Tooltip'
import iconLoader from 'src/helpers/iconLoader'

interface CopyToClipboardProps {
  /**
   * Unique identifier to find content to be copied
   *
   * WARNING: Must be a valid HTML identifier (id)
   *
   * @see {https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id}
   */
  id: string
  /**
   * Element to be copied
   */
  children: ReactNode
}

const ICON_SIZE = 12

function CopyToClipboard(props: CopyToClipboardProps) {
  const contentId = `copy_${props.id}`

  const [
    tooltipMessage,
    setTooltipMessage,
  ] = useState('Copy to clipboard')
  const [
    isCopied,
    setIsCopied,
  ] = useState(false)

  const handleResetCopyState = () => {
    setTimeout(() => {
      setTooltipMessage('Copy to clipboard')
      setIsCopied(false)
    }, 200)
  }

  const handleCopyToClipboard = () => {
    const textToCopy = document.getElementById(contentId)?.innerHTML ?? ''

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setTooltipMessage('Copied!')
        setIsCopied(true)
      })
      .catch((error) => {
        throw new Error(
          `CopyToClipboard: unable to copy: ${JSON.stringify(error)}`
        )
        setTooltipMessage('Error!')
      })
  }

  return (
    <ContentMain>
      <ContentChildren id={contentId}>{props.children}</ContentChildren>
      <ContentCopyAction>
        <Tooltip
          title={tooltipMessage}
          placement="top-start"
        >
          <CopyAction
            className="copyaction"
            onClick={handleCopyToClipboard}
            onMouseOut={handleResetCopyState}
          >
            {isCopied
              ? iconLoader('copy', ICON_SIZE)
              : iconLoader('outlineCopy', ICON_SIZE)}
          </CopyAction>
        </Tooltip>
      </ContentCopyAction>
    </ContentMain>
  )
}

export default CopyToClipboard
