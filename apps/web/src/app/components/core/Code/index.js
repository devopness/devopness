import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

import Copy from 'app/components/core/icons/Copy'

import { CodeHighlight, Button, Container } from './styled'

const Code = ({ children, lang, onCopySuccess, onCopyError, ...props }) => {
  const copyToClipboard = () => {
    // eslint-disable-next-line no-debugger
    debugger
    const textArea = document.createElement('textarea')
    textArea.value = children
    document.body.appendChild(textArea)
    textArea.select()

    try {
      // Now that we've selected the anchor text, execute the copy command
      document.execCommand('copy')
        ? onCopySuccess()
        : onCopyError()
    } catch (error) {
      onCopyError(error)
    }

    document.body.removeChild(textArea)
  }

  return (
    <Container>
      <CodeHighlight {...props} className={classNames(
        props.className,
        lang,
      )}>
        {children}
      </CodeHighlight>

      {children && <Button
        variant='icon'
        icon={<Copy />}
        onClick={copyToClipboard}
        small
      >
        copy code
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
