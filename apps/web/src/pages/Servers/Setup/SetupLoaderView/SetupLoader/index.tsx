import React, { useCallback, useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { buildStyles } from 'react-circular-progressbar'

import LoaderGif from 'assets/images/loader.gif'
import LaunchGif from 'assets/images/launch.gif'

import { useActions } from '../../../../../app/redux/actions'

import { getColor } from '../../../../../app/helpers/theme'

import {
  ContentFlex,
  ContentButton,
  ProgressBarContainer,
  Img,
  CircularProgressBar,
  Button,
  ContentTextDescription,
  TextDescription,
} from './styled'

interface SetupLoader {
  onSuccessClick: Function;
  step?: number | null;
  maxSteps?: number | null;
  message?: string;
  stepsDescription?: string;
}

const SetupLoader = ({
  onSuccessClick,
  step,
  maxSteps,
  message,
  stepsDescription,
}: SetupLoader) => {
  const [setupCompleted, setSetupCompled] = useState(false)
  const [percentage, setPercentage] = useState<number>(0)

  const { openedAction } = useActions()

  const handleStepStatus = useCallback((stepStatus: string): boolean => {
    const [server]: SdkModels.ServerAction[] = openedAction.data?.servers || []

    if (server && server?.status === stepStatus) {
      const isLastStep = step === maxSteps
      setSetupCompled(isLastStep)
      return isLastStep
    }
    return false
  }, [openedAction.data])

  useEffect(() => {
    if (openedAction.data) {
      handleStepStatus('completed')
    }
  }, [openedAction.data])

  useEffect(() => {
    if (step && maxSteps) {
      const calcPercentage = (step / maxSteps) * 100
      setPercentage(calcPercentage)
    }
  }, [step])

  return (
    <ContentFlex>
      <ProgressBarContainer>
        <CircularProgressBar
          value={percentage}
          strokeWidth={5}
          styles={buildStyles({
            // Rotation of path and trail, in number of turns (0-1)
            rotation: 0.5,
            // Whether to use rounded or flat corners on the ends - can use 'butt' or 'round'
            strokeLinecap: 'round',
            // How long animation takes to go from one percentage to another, in seconds
            pathTransitionDuration: 0.5,
            // Colors
            pathColor: getColor('primary'),
            trailColor: getColor('stroke'),
          })}
        />
        <Img alt='Waiting...' src={setupCompleted ? LaunchGif : LoaderGif} />
      </ProgressBarContainer>
      <ContentTextDescription>
        {message && <TextDescription>{message}</TextDescription>}
        {stepsDescription && <TextDescription>{stepsDescription}</TextDescription>}
      </ContentTextDescription>
      {
        setupCompleted &&
        <ContentButton>
          <Button type='button' onClick={onSuccessClick} >Success</Button>
        </ContentButton>
      }
    </ContentFlex>
  )
}

export default SetupLoader
