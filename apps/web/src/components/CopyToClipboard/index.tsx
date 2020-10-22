import React, { ReactNode, useState } from 'react';

import iconLoader from '../../app/helpers/iconLoader';
import Tooltip from '../../app/components/core/Tooltip'

import { getColor } from '../../app/helpers/theme'

import {
  ContentMain,
  ContentChildren,
  ContentCopyAction,
  CopyAction
} from './styled';

interface CopyToClipboardProps {
  /**
   * Index unique
   */
  index: string;
  /**
   * Element to be copied
   */
  children: ReactNode;
}

const CopyToClipboard = (props: CopyToClipboardProps) => {
  const [copyMessage, setCopyMessage] = useState<string>('Copy to clipboard')
  const [isCopied, setIsCopied] = useState<boolean>(false)

  const handleClearActions = () => {
    setTimeout(() => {
      setCopyMessage('Copy to clipboard')
      setIsCopied(false)
    }, 200)
  }

  const handleCopyToClipboard = (index: string) => {
    // Identifies element
    const element = document.querySelector(`#copy_${index}`)

    if (window.getSelection && element) {
      // Identifies element
      const range = document.createRange()
      // Record the range
      range.selectNode(element)
      // Removes all ranges already created
      window.getSelection()?.removeAllRanges()
      // adds the current range to the window object
      window.getSelection()?.addRange(range)
    }

    try {
      /* Copy the text inside nodes range */
      if (document.execCommand('copy')) {
        setCopyMessage('Copied!')
        setIsCopied(true)
      }
    } catch (error) {
      throw new Error(`Oops, unable to copy: ${JSON.stringify(error)}`)
    }
  }

  return (
    <ContentMain>
      <ContentChildren id={`copy_${props.index}`}>{props.children}</ContentChildren>
      <ContentCopyAction>
        <Tooltip
          title={copyMessage}
          placement='top-start'
          styles={{ background: getColor('gray40') }}
          disabled={false}
          onlyWithEllipsisPoints={false}
          simpleText={false}
        >
          <CopyAction
            className='copyaction'
            onClick={() => handleCopyToClipboard(props.index)}
            onMouseOut={() => handleClearActions()}
          >
            {
              isCopied
                ? iconLoader('copy', 12)
                : iconLoader('regCopy', 12)
            }
          </CopyAction>
        </Tooltip>
      </ContentCopyAction>
    </ContentMain>
  );
}

export default CopyToClipboard;
