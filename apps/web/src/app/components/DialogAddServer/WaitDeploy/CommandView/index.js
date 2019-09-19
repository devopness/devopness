import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'
import Code from 'app/components/core/Code'

import {
  Loader,
  WaitContainer,
} from './styled'
import { getColor } from 'app/helpers/theme'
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
      <WaitContainer onClick={goToLastStep}>
        <Loader color={getColor('secondaryVariant')} size={4} />

        <Text small>
          Waiting connection...
        </Text>
      </WaitContainer>
    </>
  )
}

CommandView.propTypes = {
  goToLastStep: PropTypes.func,
  connectionCommand: PropTypes.string,
}

export default CommandView
