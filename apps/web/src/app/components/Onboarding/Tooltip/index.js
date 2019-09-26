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

  const isLastStep = index === 2 // TODO: check if (index === steps.length - 1)
  const canGoNext = step.validate(openedProject)

  const handleClick = isLastStep
    ? profile.setOnboardingFinished
    : primaryProps.onClick

  return (
    <div {...tooltipProps}>
      <MessageCard>
        <p>
          {step.content}
        </p>
      </MessageCard>

      {step.canSkip && !canGoNext && (
        <Button
          {...primaryProps}
          color='white'
          variant='outlined'
        >
          Skip
        </Button>
      )}

      {canGoNext && (
        <Button
          {...primaryProps}
          color='white'
          onClick={handleClick}
        >
          {step.buttonText}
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
