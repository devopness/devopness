import React from 'react'
import PropTypes from 'prop-types'
import Joyride from 'react-joyride'

import useOnboarding from 'app/redux/onboarding'
import { useWrappers } from 'app/helpers/redux'

import { getColor } from 'app/helpers/theme'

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
          arrowColor: getColor('alert'),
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
