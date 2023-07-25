import React, { useState, useEffect, useCallback, memo } from 'react'

import Tooltip from '../../components/Tooltip'
import { Container } from './styled'
import { formatDateTime, formatDurationTime } from 'src/utils/timeFormatters'

interface CounterProps {
  timerStartDate?: string | null
  timerFinalDate?: string | null
  resetTimer?: boolean
  stopTimer?: boolean
  startTimer?: boolean
}

const Counter = ({
  timerStartDate,
  timerFinalDate,
  resetTimer,
  stopTimer,
  startTimer,
}: CounterProps): JSX.Element => {
  const [
    intervalEventCounter,
    setIntervalEventCounter,
  ] = useState<number>(0)
  const [
    timerState,
    setTimerState,
  ] = useState<string>('—')

  const handleStopTimer = (): void => {
    clearInterval(intervalEventCounter)
  }

  const handleTimerState = (): void => {
    setTimerState(formatDurationTime(timerStartDate, timerFinalDate))
  }

  const contentTimer = useCallback(
    (): JSX.Element => (
      <div>
        <div>Started at: {formatDateTime(timerStartDate)}</div>
        <div>Finished at: {formatDateTime(timerFinalDate)} </div>
      </div>
    ),
    [
      timerStartDate,
      timerFinalDate,
    ]
  )

  useEffect(() => {
    handleTimerState()
  }, [
    intervalEventCounter,
    timerFinalDate,
    resetTimer,
    stopTimer,
  ])

  useEffect(() => {
    if (!startTimer) setTimerState('00:00')
    if (resetTimer || timerStartDate == null) {
      setTimerState('00:00')
      handleStopTimer()
    } else {
      if (stopTimer) {
        handleStopTimer()
        handleTimerState()
      } else {
        const intervalIndex: any = setInterval(() => {
          handleTimerState()
        }, 1000)

        setIntervalEventCounter(intervalIndex)
      }
    }

    return () => {
      handleStopTimer()
    }
  }, [
    startTimer,
  ])

  return (
    <Container>
      <Tooltip title={contentTimer()}>{timerState}</Tooltip>
    </Container>
  )
}

export default memo(Counter)
