import React from 'react'
import PropTypes from 'prop-types'

import { useProjects } from 'app/redux/projects'
import { useProfile } from 'app/redux/profile'

import {
  Button,
  MessageCard,
} from './styled'

const Tooltip = ({
  continuous,
  index,
  step,
  primaryProps,
  tooltipProps,
  ...props
}) => {
  const { openedProject } = useProjects()
  const profile = useProfile()
  const hasTitle = openedProject && openedProject.isNameValid
  const firstStep = index === 0

  const shouldShowNextButton = (
    step.canSkip || (firstStep && hasTitle)
  )

  return (
    <div {...tooltipProps}>
      <MessageCard>
        <p>
          {step.content}
        </p>
      </MessageCard>

      {shouldShowNextButton && (
        <Button
          {...primaryProps}
          variant={step.buttomVariant}
          color='white'
          outlined={step.buttomVariant === 'outlined'}
          onClick={index === 2 ? profile.setOnboardingFinished : primaryProps.onClick}
        >
          {step.buttomText}
        </Button>
      )}
    </div>
  )
}

Tooltip.propTypes = {
  continuous: PropTypes.bool,
  index: PropTypes.number,
  step: PropTypes.object,
  tooltipProps: PropTypes.object,
  primaryProps: PropTypes.object,
}
export default Tooltip
