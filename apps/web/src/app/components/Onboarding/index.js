import React from 'react'
import PropTypes from 'prop-types'

import useOnboarding from 'app/redux/onboarding'
import { useWrappers } from 'app/helpers/redux'
// import { getColor, getFont } from 'app/helpers/theme'

import {
  Button,
  Manager,
  MessageCard,
} from './styled'

export const Tooltip = ({
  continuous,
  // index,
  step,
  // TooltipBody,
  // TooltipTitle,
  // TooltipContent,
  // TooltipFooter,
  // Button,
  // FormattedMessage,
  // backProps,
  // closeProps,
  primaryProps,
  tooltipProps,
  ...props
}) => (
  <div {...tooltipProps}>
    <MessageCard>
      <p>
        {step.content}
      </p>
    </MessageCard>

    {continuous && (
      <Button {...primaryProps} variant='text'>
        Next
      </Button>
    )}
  </div>
)

Tooltip.propTypes = {
  continuous: PropTypes.bool,
  step: PropTypes.object,
  tooltipProps: PropTypes.object,
  primaryProps: PropTypes.object,
}

const Onboarding = ({ onboarding }) => {
  const { steps } = onboarding
  return (
    <Manager
      disableCloseOnEsc
      disableOverlayClose
      spotlightClicks
      hideBackButton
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
    steps: PropTypes.array.isRequired,
  }),
}

export default useWrappers(
  useOnboarding,
)(Onboarding)
