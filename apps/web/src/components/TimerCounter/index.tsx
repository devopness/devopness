import React, { useState, useEffect } from 'react'
import moment from 'moment'

import Tooltip from '../../app/components/core/Tooltip'

import { Container } from './styled'

interface CounterProps {
  timerStartDate?: string | null;
  timerFinalDate?: string | null;
  resetTimer?: boolean;
  stopTimer?: boolean;
  startTimer?: boolean;
}

const Counter: React.FC<CounterProps> = ({ timerStartDate, timerFinalDate, resetTimer, stopTimer, startTimer }): JSX.Element => {
  const [intervalEventCounter, setIntervalEventCounter] = useState<number>(0)
  const [timerState, setTimerState] = useState<string>('—')

  const handleStopTimer = (): void => {
    clearInterval(intervalEventCounter)
  }

  const handleTimerState = (): void => {
    if (resetTimer === true || timerStartDate === null) {
      setTimerState('00:00')
      handleStopTimer()
    } else {
      const currentDate = moment()
      const finalDate: any = (timerFinalDate !== null) ? moment(timerFinalDate) : currentDate
      const startDate: any = moment(timerStartDate)

      const currentTimer = moment(finalDate - startDate).format('mm:ss')
      setTimerState(currentTimer)

      if (stopTimer === true) {
        handleStopTimer()
      }
    }
  }

  const handleStartTimerCounter = (): void => {
    const intervalIndex = setInterval(() => handleTimerState(), 1000)
    setIntervalEventCounter(intervalIndex)
  }

  const contentTimer = (): JSX.Element => {
    const formatDate = (valueDate?: string | null) => {
      return (valueDate ? moment.utc(valueDate).local().format('MMMM, DD, YYYY, HH:mm:ss') : '-')
    }

    return (
      <div>
        <div>Started at: {formatDate(timerStartDate)}</div>
        <div>Finished at: {formatDate(timerFinalDate)} </div>
      </div>
    )
  }

  useEffect(() => {
    handleTimerState()
  }, [
    intervalEventCounter,
    timerFinalDate,
    resetTimer,
    stopTimer,
  ])

  useEffect(() => {
    if (startTimer) {
      handleStartTimerCounter()
    }

    return () => {
      clearInterval(intervalEventCounter)
    }
  }, [startTimer])

  return (
    <Container>
      <Tooltip
        styles={{}}
        disabled={false}
        onlyWithEllipsisPoints={false}
        title={contentTimer()}
        simpleText
      >
        {timerState}
      </Tooltip>
    </Container>
  )
}

export default Counter
