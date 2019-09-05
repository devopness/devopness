import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import useOnboarding from 'app/redux/onboarding'
import { useWrappers } from 'app/helpers/redux'

import {
  Container,
  MessageCard,
} from './styled'

const Onboarding = ({ onboarding }) => {
  const { steps } = onboarding
  const [step, setStep] = useState(0)
  const [currentElement, setCurrentElement] = useState(
    document.getElementById(steps[step].id)
  )

  // When change element, set it z-index
  useEffect(() => {
    currentElement.style('z-index', '2')
  }, [currentElement])

  // When change step, remove previous element and set new one
  useEffect(() => {
    currentElement.style('z-index', 'unset')
    setCurrentElement(document.getElementById(steps[step].id))
  }, [step])

  const incrementStep = () => setStep(Math.min(step + 1, steps.length))
  const decrementStep = () => setStep(Math.max(step - 1, 0))

  return (
    <Container>
      <MessageCard>
        {steps[step].text}
      </MessageCard>

      <button onClick={incrementStep}>
        next
      </button>
      <button onClick={decrementStep}>
        back
      </button>

    </Container>
  )
}

Onboarding.propTypes = {
  onboarding: PropTypes.shape({
    steps: PropTypes.string.isRequired,
  }),
}

export default useWrappers(
  useOnboarding,
)(Onboarding)
