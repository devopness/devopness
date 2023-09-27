import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'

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
        title="Review network details"
        subTitle="Check your settings"
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Subnet name: ${name}`}
          icon="network"
          iconBackgroundColor="network"
          iconColor="white"
          fontWeightBold
        />
        <ReviewContentComponent
          content={`Type: ${type?.label}`}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Region: ${region?.label || '-'}`}
          icon="mapPinLine"
          iconColor="gray"
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Zone: ${zone?.label || '-'}`}
          icon="faGlobe"
          iconColor="gray"
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`CIDR Block: ${cidr_block}`}
          icon="storage"
          iconColor="gray"
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
