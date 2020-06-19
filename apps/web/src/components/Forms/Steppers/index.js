import React, { useState } from 'react'
import PropTypes from 'prop-types'

import { FiChevronLeft } from 'react-icons/fi'

import clsx from 'clsx'
import Step from '@material-ui/core/Step'
import Typography from '@material-ui/core/Typography'

import {
  GridButtons,
  Stepper,
  StepLabel,
  BackButtons,
  FirstNextButton,
  SecondNextButton,
  Button,

  useStylesMain,
  useStyleStepIconStyles,
  useStylesStep
} from './styled'

const StyleStepIcon = ({ active, icon }) => {
  const classes = useStyleStepIconStyles()

  return (
    <div className={clsx(classes.root, { [classes.active]: active })}>
      {icon}
    </div>
  )
}

StyleStepIcon.propTypes = {
  active: PropTypes.bool,
  icon: PropTypes.any
}

const StepForm = ({ steppersData, disabledNext, disabledConfirm, onSubmit, onCancel }) => {
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()

  // Step controls
  const [steps, setSteps] = useState(0)

  // Go back to nex step
  const handleNext = () => setSteps(steps + 1)
  // Go back to prev step
  const handlePrev = () => setSteps(steps - 1)
  // Enables and disables steps
  const handleActiveSteps = (steps) => {
    try {
      if (steppersData.length > 6) {
        throw new Error('This component has a limit of 6 steps')
      }

      return steps
    } catch (error) {
      return error
    }
  }
  // Shows the component and buttons
  const handleStepsBody = (step) => {
    return (<>
      { steppersData[step] && steppersData[step].component }

      <GridButtons>
        <BackButtons>
          <Button btnForm small type='outlined' onClick={handlePrev} disabled={step === 0} >
            <FiChevronLeft fontSize={13} /> <span>Back</span>
          </Button>
        </BackButtons>
        <FirstNextButton>
          <Button btnForm small type='outlined' onClick={onCancel} >Cancel</Button>
        </FirstNextButton>
        <SecondNextButton>
          {
            (step === (steppersData.length - 1) || steppersData.length === 1)
              ? <Button btnForm small onClick={onSubmit} disabled={disabledConfirm} >Confirm</Button>
              : <Button btnForm small onClick={handleNext} disabled={disabledNext}>Next</Button>
          }
        </SecondNextButton>
      </GridButtons>
    </>)
  }

  return (
    <div className={classesMain.root}>
      {
        (steppersData.length > 1) &&
        <Stepper activeStep={handleActiveSteps(steps)}>
          {
            steppersData.map((item, index) => (
              <Step
                key={item.label}
                className={
                  clsx(classesStep.root, { [classesStep.active]: (index === steps) })
                }
              >
                <StepLabel
                  alternativeLabel
                  StepIconComponent={StyleStepIcon}
                >
                  <Typography
                    className={
                      clsx(classesMain.labelContainer, { [classesMain.active]: (index === steps) })
                    }
                  >
                    {item.label}
                  </Typography>
                </StepLabel>
              </Step>
            ))
          }
        </Stepper>
      }
      {
        handleStepsBody(steps)
      }
    </div>
  )
}

StepForm.defaultProps = {
  steppersData: [],
  disabledNext: false,
  disabledConfirm: false,
  onSubmit: () => { /** is a callback */ },
  onCancel: () => { /** is a callback */ }
}

StepForm.propTypes = {
  steppersData: PropTypes.array,
  disabledNext: PropTypes.bool,
  disabledConfirm: PropTypes.bool,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func
}

export default StepForm
