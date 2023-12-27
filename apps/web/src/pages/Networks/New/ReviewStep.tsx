import React, { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'

import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { EMPTY_CONTENT } from 'src/constants/content'
import { getColor } from 'src/helpers/theme'
import { useEnvironments } from 'src/redux/environments'

function ReviewStep() {
  const { openedEnvironment } = useEnvironments()

  const { watch } = useFormContext()

  const cloudProvider = watch('cloudProvider')
  const region = watch('region')
  const zone = watch('zone')
  const name = watch('name')
  const cidrBlock = watch('cidr_block')
  const headerInformation = useMemo(
    () => ({
      name: name || EMPTY_CONTENT,
      environment: openedEnvironment.data?.name || EMPTY_CONTENT,
    }),
    [
      name,
      openedEnvironment.data,
    ]
  )

  return (
    <>
      <Text
        title="Review network details"
        subTitle="Check your settings"
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Network name: ${headerInformation.name}`}
          icon="network"
          iconBackgroundColor={getColor('tailwind.cyan.350')}
          iconColor={getColor('white')}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`Environment: ${headerInformation.environment}`}
          icon="cubes"
          iconBackgroundColor={getColor('tailwind.orange.600')}
          iconColor={getColor('white')}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Cloud provider: ${cloudProvider?.label || EMPTY_CONTENT}`}
          icon={cloudProvider?.value?.code}
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Region: ${region?.label || EMPTY_CONTENT}`}
          icon="mapPinLine"
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Zone: ${zone || EMPTY_CONTENT}`}
          icon="faGlobe"
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`CIDR Block: ${cidrBlock || EMPTY_CONTENT}`}
          icon="storage"
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
