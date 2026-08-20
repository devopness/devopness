import React from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { FormText as Text } from '@devopness/ui-react'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getColor, getFont } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'

import type { ProviderStepFormData } from '../ProviderStep'

interface ProviderRedirectStepProps {
  authMethodSettings?: SdkModels.SourceProviderAuthMethodSettings
}

function ProviderRedirectStep({
  authMethodSettings,
}: ProviderRedirectStepProps) {
  const { provider } = useFormValues<ProviderStepFormData>()

  return (
    <>
      <Text
        title={`Complete your ${provider?.label} connection`}
        subTitle={`
          This allows your team to deploy applications directly from ${provider?.label}.
        `}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          fontFamily: getFont('roboto'),
          fontSize: '0.875rem',
          lineHeight: '1.5',
          color: getColor('blue.950'),
          marginTop: '1rem',
        }}
      >
        <div>
          When you click <strong>CONFIRM</strong>, you will be redirected to{' '}
          {provider?.label}.
        </div>
        <div>
          After approving the connection, you'll return here automatically to
          finish setup.
        </div>
      </div>
    </>
  )
}

export { ProviderRedirectStep }
