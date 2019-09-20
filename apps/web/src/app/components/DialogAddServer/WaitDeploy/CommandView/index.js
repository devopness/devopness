import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'
import Code from 'app/components/core/Code'
import Loader from 'app/components/core/Loader'

import { useNotifications } from 'app/hooks/notification'

const CommandView = ({ connectionCommand, goToLastStep }) => {
  const { notifySuccess, notifyError } = useNotifications()

  return (
    <>
      <Text color='secondary'>
        Copy/paste the command above in your server to connect it with Devopness.
      </Text>

      <Code
        lang='bash'
        onCopySuccess={() => notifySuccess('Copied to clipboard!')}
        onCopyError={error => notifyError(error
          ? `Oops, unable to copy: ${JSON.stringify(error)}`
          : 'Command copied successfully!'
        )}
      >
        {connectionCommand}
      </Code>

      {/* TODO: remove onClick */}
      <Loader
        variant='bar'
        text='Waiting connection...'
        onClick={goToLastStep}
      />
    </>
  )
}

CommandView.propTypes = {
  goToLastStep: PropTypes.func,
  connectionCommand: PropTypes.string,
}

export default CommandView
