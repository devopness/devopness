import React, { useCallback, useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { buildStyles } from 'react-circular-progressbar'

import { useActions } from '../../../../../app/redux/actions'
import { useServers } from '../../../../../redux/servers'

import { getColor } from '../../../../../helpers/theme'
import { getImageAssetURLFor } from '../../../../../helpers/assets'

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

const LOADER_GIF = getImageAssetURLFor('loader.gif')
const LAUNCH_GIF = getImageAssetURLFor('launch.gif')

interface SetupLoaderProps {
  onCompletedStepsClick: Function;
  step?: number | null;
  maxSteps?: number | null;
  message?: string;
  stepsDescription?: string;
}

const SetupLoader = ({
  onCompletedStepsClick,
  step,
  maxSteps,
  message,
  stepsDescription,
}: SetupLoaderProps) => {
  const [setupCompleted, setSetupCompled] = useState<boolean>(false)

  const { openedAction } = useActions()
  const { fetchServerById } = useServers()

  const handleStatusCompleted = (stepStatus: string, server: SdkModels.ServerAction): void => {
    if ((server?.status === stepStatus) && (step === maxSteps)) {
      setSetupCompled(true)

      if (server?.server_id) {
        fetchServerById(server?.server_id)
      }
    } else {
      setSetupCompled(false)
    }
  }

  useEffect(() => {
    const servers: SdkModels.ServerAction[] = openedAction.data?.servers

    if (Array.isArray(servers) && servers.length) {
      handleStatusCompleted('completed', servers[0])
    }
  }, [openedAction.data, step])

  const getPercentage = useCallback((): number => (
    (step && maxSteps) ? ((step / maxSteps) * 100) : 0
  ), [step, maxSteps])

  return (
    <ContentFlex>
      <ProgressBarContainer>
        <CircularProgressBar
          value={getPercentage()}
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
        <Img alt='Waiting...' src={setupCompleted ? LAUNCH_GIF : LOADER_GIF} />
      </ProgressBarContainer>
      {
        setupCompleted
          ? <ContentButton>
            <Button
              type='button'
              onClick={onCompletedStepsClick}
            >
              Completed
            </Button>
          </ContentButton>
          : <ContentTextDescription>
            {message && <TextDescription>{message}</TextDescription>}
            {stepsDescription && <TextDescription>{stepsDescription}</TextDescription>}
          </ContentTextDescription>
      }
    </ContentFlex>
  )
}

export default SetupLoader
