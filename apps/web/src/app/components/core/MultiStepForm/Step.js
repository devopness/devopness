import React, { useMemo } from 'react'
import PropTypes from 'prop-types'

const Step = ({
  data,
  nextStep,
  shouldRun,
  children,
  className,
  StepItem,
}) => {
  useMemo(() => {
    shouldRun &&
    !shouldRun(data) &&
    nextStep()
  })

  return (
    <div className={className}>
      <StepItem >{children}</StepItem>
    </div>
  )
}

Step.propTypes = {
  data: PropTypes.object.isRequired,
  nextStep: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  StepItem: PropTypes.object.isRequired,
  shouldRun: PropTypes.func,
  className: PropTypes.string,
}

Step.defaultProps = {
  shouldRun: () => true,
}

export default Step
