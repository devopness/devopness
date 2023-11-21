import React, { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'

import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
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
      name: name || '-',
      environment: openedEnvironment.data?.name || '-',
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
          content={`Cloud provider: ${cloudProvider?.label || '-'}`}
          icon={cloudProvider?.value?.code}
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Region: ${region?.label || '-'}`}
          icon="mapPinLine"
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Zone: ${zone || '-'}`}
          icon="faGlobe"
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`CIDR Block: ${cidrBlock || '-'}`}
          icon="storage"
          iconColor={getColor('gray')}
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
