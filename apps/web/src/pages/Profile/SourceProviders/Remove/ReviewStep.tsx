import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Alert, Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { getColor } from 'src/helpers/theme'

const ReviewStep: React.FC = () => {
  const { watch } = useFormContext()
  const watchSourceProviderName = watch('sourceProviderName')

  return (
    <>
      <Alert
        alertDescription="This will permanently remove."
        type="warning"
      />
      <Text
        title="This action cannot be undone"
        subTitle="Are you sure you would like to permanently remove this item? This process removes all resources linked to that record."
      />
      <ReviewBoxComponent type="warning">
        <ReviewContentComponent
          content="You are about to remove this item:"
          icon="warning"
          iconColor={getColor('progress50')}
        />
        <ReviewContentComponent
          content={`Source provider: ${watchSourceProviderName}`}
          icon="error"
          iconColor={getColor('error')}
          fontWeightBold
        />
      </ReviewBoxComponent>
    </>
  )
}

export default ReviewStep
