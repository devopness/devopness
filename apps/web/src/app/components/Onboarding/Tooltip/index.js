import React from 'react'
import PropTypes from 'prop-types'

import { useProjects } from 'app/redux/projects'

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
  const hasTitle = openedProject && openedProject.isNameValid
  const firstStep = index === 0

  const shouldShowNextButton = (
    (firstStep && hasTitle)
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
          variant={firstStep ? 'contained' : 'outlined'}
          color='white'
          outlined={!firstStep}
        >
          {firstStep
            ? 'Next'
            : (index === 2
              ? 'Skip'
              : 'Finish Onboarding'
            )}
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
