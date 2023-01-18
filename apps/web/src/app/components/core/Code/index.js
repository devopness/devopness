import React, { useRef } from 'react'
import PropTypes from 'prop-types'

import Copy from 'app/components/core/icons/Copy'

import { CodeHighlight, Button, Container } from './styled'

const Code = ({ children, lang, onCopySuccess, onCopyError, ...props }) => {
  const codeRef = useRef()
  const copyToClipboard = () => {
    // select Component content
    const element = codeRef.current.el.querySelector('code')
    if (document.selection) { // IE
      const range = document.body.createTextRange()
      range.moveToElementText(element)
      range.select()
    } else if (window.getSelection) {
      const range = document.createRange()
      range.selectNode(element)

      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
    }

    try {
      // Now that we've selected the anchor text, execute the copy command
      document.execCommand('copy')
        ? onCopySuccess()
        : onCopyError()
    } catch (error) {
      onCopyError(error)
    }
  }

  return (
    <Container>
      <CodeHighlight ref={codeRef} {...props} language={lang} >
        {children}
      </CodeHighlight>

      {children && <Button
        variant='icon'
        icon={<Copy />}
        onClick={copyToClipboard}
        small
      >
        COPY CODE
      </Button>}
    </Container>
  )
}

Code.propTypes = {
  className: PropTypes.string,
  children: PropTypes.string,
  lang: PropTypes.string.isRequired,
  onCopySuccess: PropTypes.func.isRequired,
  onCopyError: PropTypes.func.isRequired,
}

export default Code
