import React from 'react'
import PropTypes from 'prop-types'
import Joyride from 'react-joyride'

import useProfile from 'app/redux/profile'
import { useWrappers } from 'app/helpers/redux'

import { getColor } from 'app/helpers/theme'

import Tooltip from './Tooltip'

const Onboarding = ({ profile }) => {
  const { onboardingSteps } = profile
  return (
    <Joyride
      disableCloseOnEsc
      disableOverlayClose
      spotlightClicks
      hideBackButton
      disableScrolling
      continuous
      steps={onboardingSteps}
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
  profile: PropTypes.shape({
    onboardingSteps: PropTypes.array,
  }),
}

export default useWrappers(
  useProfile,
)(Onboarding)
