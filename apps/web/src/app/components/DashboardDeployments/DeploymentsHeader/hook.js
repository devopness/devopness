import { useEffect, useState } from 'react'
import random from 'lodash/random'
import range from 'lodash/range'
import sample from 'lodash/sample'

import { useDeployments } from 'app/redux/deployments'
import { SUCCESS_STATUS, RUNNING_STATUS, ERROR_STATUS } from 'app/redux/deployments/constants'

export const deployMock = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [maxSteps, setMaxSteps] = useState(0)
  const [step, setStep] = useState(0)

  const { deployments, updateDeployment } = useDeployments()

  useEffect(() => {
    if (maxSteps && step !== null) {
      step === maxSteps && setTimeout(
        () => setStep(step + 1),
        1000
      )

      // change deployments to success or error
      if (step > maxSteps) {
        setStep(null)
        setIsLoading(false)
        updateDeployment(0, {
          highlight: false,
          status: sample([SUCCESS_STATUS, ERROR_STATUS]),
        })
      }
    }
  }, [step])

  useEffect(() => {
    // startup loader
    const deploymentsList = deployments.data
    if (
      !isLoading &&
      deploymentsList.length &&
      deploymentsList[0].status === RUNNING_STATUS
    ) {
      const newMaxSteps = random(2, 3)
      // const newMaxSteps = random(5, 10)
      setMaxSteps(newMaxSteps)
      setIsLoading(true)
    }
  }, [deployments.data])

  useEffect(() => {
    // update project steps each 3s
    maxSteps && range(maxSteps + 1).map(i => {
      setTimeout(
        () => setStep(step + i),
        i * 3000
      )
    })
  }, [maxSteps])

  return {
    step,
    maxSteps,
    isLoading,
  }
}
