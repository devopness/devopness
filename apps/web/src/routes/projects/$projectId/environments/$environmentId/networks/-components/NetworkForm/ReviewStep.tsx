import { FormText, ReviewBox, Review } from '@devopness/ui-react'
import { EMPTY_CONTENT } from 'src/constants/content'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { useEnvironment } from 'src/services/hooks/environment'

import type { FormData } from './index'

type ReviewStepProps = {
  environmentId: number
}

function ReviewStep({ environmentId }: ReviewStepProps) {
  const { data: environment } = useEnvironment(environmentId)

  const {
    credential_provider: credentialType,
    region,
    zone,
    name,
    cidr_block: cidrBlock,
  } = useFormValuesV7<FormData>()

  return (
    <>
      <FormText
        title={`Review ${label.network} details`}
        subTitle="Check your settings"
      />
      <ReviewBox>
        <Review
          content={`${label.network} name: ${name || EMPTY_CONTENT}`}
          icon="network"
          iconBackgroundColor={getColor('cyan.300')}
          iconColor={getColor('white')}
          isBoldFontWeight
        />
        <Review
          content={`${label.environment}: ${environment?.name || EMPTY_CONTENT}`}
          icon="cubes"
          iconBackgroundColor={getColor('orange.600')}
          iconColor={getColor('white')}
          isBoldFontWeight
        />
      </ReviewBox>
      <ReviewBox type="default">
        <Review
          content={`${label.cloudProvider}: ${credentialType?.label || EMPTY_CONTENT}`}
          icon={credentialType?.value}
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>
      <ReviewBox type="default">
        <Review
          content={`Region: ${region?.label || EMPTY_CONTENT}`}
          icon="mapPin"
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>
      <ReviewBox type="default">
        <Review
          content={`Zone: ${zone || EMPTY_CONTENT}`}
          icon="globe"
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>
      <ReviewBox type="default">
        <Review
          content={`CIDR Block: ${cidrBlock || EMPTY_CONTENT}`}
          icon="storage"
          iconColor={getColor('slate.400')}
        />
      </ReviewBox>
    </>
  )
}

export { ReviewStep }
