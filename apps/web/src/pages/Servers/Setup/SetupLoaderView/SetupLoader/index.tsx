import React, { useEffect, useState } from 'react'
import find from 'lodash/find'
import { buildStyles } from 'react-circular-progressbar'

import LoaderGif from 'assets/images/loader.gif'
import LaunchGif from 'assets/images/launch.gif'

import { useServers } from '../../../../../redux/servers'
import { useActions } from '../../../../../app/redux/actions'

import { getColor } from '../../../../../app/helpers/theme'

import {
  ContentFlex,
  ContentButton,
  ProgressBarContainer,
  Img,
  CircularProgressBar,
  TextDescription,
  Button,
} from './styled'

interface SetupLoader {
  onSuccessClick: Function;
  step?: number | null;
  maxSteps?: number | null;
  message?: string;
}

const SetupLoader = ({ onSuccessClick, step, maxSteps, message }: SetupLoader) => {
  const [percentage, setPercentage] = useState<number>(0)

  const { getActionsByResourceType } = useActions()
  const { openedServer } = useServers()

  const openedServerActions = find(
    getActionsByResourceType('server'),
    action => {
      const [firstServer] = action.servers
      return firstServer.server_id === openedServer.data?.id
    }
  )

  const handleStepStatus = (stepStatus: string): boolean => {
    if (openedServerActions?.servers[0].status === stepStatus) {
      return step === maxSteps
    }

    return false
  }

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
        <Img alt='Waiting...' src={handleStepStatus('completed') ? LaunchGif : LoaderGif} />
      </ProgressBarContainer>
      <TextDescription variant className>{message || ''}</TextDescription>
      {
        handleStepStatus('completed') &&
        <ContentButton>
          <Button type='button' onClick={onSuccessClick} >Success</Button>
        </ContentButton>
      }
    </ContentFlex>
  )
}

export default SetupLoader
