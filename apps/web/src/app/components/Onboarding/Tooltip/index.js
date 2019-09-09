import React from 'react'
import PropTypes from 'prop-types'

import useProjects from 'app/redux/projects'
import { useWrappers } from 'app/helpers/redux'

import {
  Button,
  MessageCard,
} from './styled'

const Tooltip = ({
  continuous,
  index,
  projects,
  step,
  primaryProps,
  tooltipProps,
  ...props
}) => {
  const { openedProject } = projects
  const hasTitle = openedProject && openedProject.name
  const shouldShowNextButton = (
    index !== 2 && (
      step.canSkip ||
      (index === 0 && hasTitle)
    )
  )

  return (
    <div {...tooltipProps}>
      <MessageCard>
        <p>
          {step.content}
        </p>
      </MessageCard>

      {shouldShowNextButton && (
        <Button {...primaryProps} variant='text' color='white'>
          Next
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
  projects: PropTypes.shape({
    openedProject: PropTypes.object.isRequired,
  }),
}
export default useWrappers(
  useProjects,
)(Tooltip)
