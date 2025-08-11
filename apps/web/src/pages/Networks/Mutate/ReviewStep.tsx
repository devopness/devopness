import React from 'react'

import type { FormData } from '.'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { EMPTY_CONTENT } from 'src/constants/content'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { useEnvironment } from 'src/services/hooks/environment'
import int from 'src/utils/int'

function ReviewStep() {
  const { data: environment } = useEnvironment(
    int(
      new URL(window.location.href).pathname.match(/environments\/(\d+)/)?.[1]
    )
  )

  const {
    credential_provider: credentialType,
    region,
    zone,
    name,
    cidr_block: cidrBlock,
  } = useFormValues<FormData>()

  return (
    <>
      <Text
        title={`Review ${label.network} details`}
        subTitle="Check your settings"
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`${label.network} name: ${name || EMPTY_CONTENT}`}
          icon="network"
          iconBackgroundColor={getColor('cyan.300')}
          iconColor={getColor('white')}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`${label.environment}: ${environment?.name || EMPTY_CONTENT}`}
          icon="cubes"
          iconBackgroundColor={getColor('orange.600')}
          iconColor={getColor('white')}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`${label.cloudProvider}: ${credentialType?.label || EMPTY_CONTENT}`}
          icon={credentialType?.value}
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Region: ${region?.label || EMPTY_CONTENT}`}
          icon="mapPin"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Zone: ${zone || EMPTY_CONTENT}`}
          icon="globe"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`CIDR Block: ${cidrBlock || EMPTY_CONTENT}`}
          icon="storage"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
    </>
  )
}

export { ReviewStep }
