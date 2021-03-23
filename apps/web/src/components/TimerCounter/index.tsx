import React, { useState, useEffect, useCallback, memo } from 'react'

import moment from 'moment'

import Tooltip from '../../components/Tooltip'
import { Container } from './styled'

interface CounterProps {
  timerStartDate?: string | null;
  timerFinalDate?: string | null;
  resetTimer?: boolean;
  stopTimer?: boolean;
  startTimer?: boolean;
}

const formatDate = (valueDate?: string | null) => {
  return (valueDate ? moment.utc(valueDate).local().format('MMMM, DD, YYYY, HH:mm:ss') : '-')
}

const Counter = ({
  timerStartDate,
  timerFinalDate,
  resetTimer,
  stopTimer,
  startTimer,
}: CounterProps): JSX.Element => {
  const [intervalEventCounter, setIntervalEventCounter] = useState<number>(0)
  const [timerState, setTimerState] = useState<string>('—')

  const handleStopTimer = (): void => {
    clearInterval(intervalEventCounter)
  }

  const handleTimerState = useCallback((): void => {
    if (resetTimer || timerStartDate === null) {
      setTimerState('00:00')
      handleStopTimer()
    } else {
      const currentDate = moment()
      const finalDate: any = (timerFinalDate !== null) ? moment(timerFinalDate) : currentDate
      const startDate: any = moment(timerStartDate)

      const currentTimer = moment(finalDate - startDate).format('mm:ss')
      setTimerState(currentTimer)

      if (stopTimer) {
        handleStopTimer()
      }
    }
  }, [
    stopTimer,
    resetTimer,
    timerStartDate,
    timerFinalDate,
  ])

  const handleStartTimerCounter = useCallback((): void => {
    const intervalIndex: any = setInterval(() => handleTimerState(), 1000)
    setIntervalEventCounter(intervalIndex)
  }, [])

  const contentTimer = useCallback((): JSX.Element => (
    <div>
      <div>Started at: {formatDate(timerStartDate)}</div>
      <div>Finished at: {formatDate(timerFinalDate)} </div>
    </div>
  ), [timerStartDate, timerFinalDate])

  useEffect(() => {
    handleTimerState()
  }, [
    intervalEventCounter,
    timerFinalDate,
    resetTimer,
    stopTimer,
  ])

  useEffect(() => {
    startTimer && handleStartTimerCounter()

    return () => {
      clearInterval(intervalEventCounter)
    }
  }, [startTimer])

  return (
    <Container>
      <Tooltip title={contentTimer()}>
        {timerState}
      </Tooltip>
    </Container>
  )
}

export default memo(Counter)
