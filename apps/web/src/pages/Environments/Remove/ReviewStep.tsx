import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Alert, Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'

interface ReviewStepProps {
  apiError?: string
}

const ReviewStep = ({ apiError }: ReviewStepProps) => {
  const { watch } = useFormContext()
  const watchName = watch('name')

  return (
    <>
      {apiError && <Alert alertDescription={apiError} type="error" />}
      <Alert alertDescription="This will permanently remove." type="warning" />
      <Text
        title="This action cannot be undone"
        subTitle="Are you sure you would like to permanently remove this item? This process removes all resources linked to that record."
      />
      <ReviewBoxComponent type="warning">
        <ReviewContentComponent
          content="You are about to remove this item:"
          icon="warning"
          iconColor="progress50"
        />
        <ReviewContentComponent
          content={`Environment: ${watchName}`}
          icon="error"
          iconColor="error"
          fontWeightBold
        />
      </ReviewBoxComponent>
    </>
  )
}

export default ReviewStep
