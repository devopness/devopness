import React from 'react'
import PropTypes from 'prop-types'
import Joyride from 'react-joyride'

import useOnboarding from 'app/redux/onboarding'
import { useWrappers } from 'app/helpers/redux'

import Tooltip from './Tooltip'

const Onboarding = ({ onboarding }) => {
  const { steps } = onboarding
  return (
    <Joyride
      disableCloseOnEsc
      disableOverlayClose
      spotlightClicks
      hideBackButton
      disableScrolling
      continuous
      steps={steps}
      tooltipComponent={Tooltip}
      styles={{
        options: {
          arrowColor: 'transparent',
          overlayColor: 'rgba(255, 255, 255, 0.8)',
        }
      }}
    />
  )
}

Onboarding.propTypes = {
  onboarding: PropTypes.shape({
    steps: PropTypes.array,
  }),
}

export default useWrappers(
  useOnboarding,
)(Onboarding)
