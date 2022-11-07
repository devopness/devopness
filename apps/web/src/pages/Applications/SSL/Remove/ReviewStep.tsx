import React from 'react'
import { useFormContext } from 'react-hook-form'

import {
  ContentDetail,
  ContentIcon,
  DetailContentInformation,
  DetailContentValue,
} from './styled'
import { Alert, Text } from 'src/components/Forms'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

const ReviewStep: React.FC = () => {
  const { watch } = useFormContext()
  const sslCertificateName = watch('sslCertificateName')

  return (
    <>
      <Alert alertDescription="This will permanently remove." type="warning" />
      <Text
        title="This action cannot be undone"
        subTitle="Are you sure you would like to permanently remove this item? This process removes all resources linked to that record."
      />
      <ContentDetail hasWarning={false}>
        <DetailContentInformation>
          <ContentIcon
            backgroundColor={getColor('transparent')}
            color={getColor('progress50')}
          >
            {iconLoader('warning', 16)}
          </ContentIcon>
          <DetailContentValue>
            You are about to remove this item:
          </DetailContentValue>
        </DetailContentInformation>
        <DetailContentInformation>
          <ContentIcon
            backgroundColor={getColor('transparent')}
            color={getColor('error')}
          >
            {iconLoader('error', 16)}
          </ContentIcon>
          <DetailContentValue fontWeightBold>
            SSL Certificate: {sslCertificateName}
          </DetailContentValue>
        </DetailContentInformation>
      </ContentDetail>
    </>
  )
}

export default ReviewStep
