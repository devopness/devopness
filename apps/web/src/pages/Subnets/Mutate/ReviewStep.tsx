import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { EMPTY_CONTENT } from 'src/constants/content'
import { getColor } from 'src/helpers/theme'

function ReviewStep() {
  const { watch } = useFormContext()

  const name = watch('name')
  const type = watch('type')
  const region = watch('region')
  const zone = watch('zone')
  const cidr_block = watch('cidr_block')

  return (
    <>
      <Text
        title="Review subnet details"
        subTitle="Check your subnet settings."
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Subnet name: ${name}`}
          icon="network"
          iconBackgroundColor={getColor('cyan.300')}
          iconColor={getColor('white')}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`Type: ${type?.label}`}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Region: ${region?.label || EMPTY_CONTENT}`}
          icon="mapPinLine"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Zone: ${zone?.label || EMPTY_CONTENT}`}
          icon="faGlobe"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`CIDR Block: ${cidr_block}`}
          icon="storage"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
