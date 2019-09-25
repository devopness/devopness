import React from 'react'
import Joyride from 'react-joyride'

import { useProfile } from 'app/redux/profile'

import { getColor } from 'app/helpers/theme'

import Tooltip from './Tooltip'

const Onboarding = () => {
  const { onboardingSteps } = useProfile()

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
        },
        spotlight: {
          borderRadius: 40
        }
      }}
    />
  )
}

export default Onboarding
