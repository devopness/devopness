import React from 'react'

import type { ProviderStepFormData } from './ProviderStep'
import { Text } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getColor, getFont } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'

function RedirectStep() {
  const { provider } = useFormValues<ProviderStepFormData>()

  return (
    <>
      <Text
        title={`Link a ${provider?.label} account to this environment`}
        subTitle={`
          This will allow you and your teams to build and deploy
          ${label.applications} using code from the repositories
          in that account.
        `}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontFamily: getFont('robotoDefault'),
          fontSize: '0.875rem',
          lineHeight: '1.5',
          color: getColor('tailwind.blue.950'),
        }}
      >
        <p>
          You will be redirected to the authentication screen of{' '}
          {provider?.label}.
        </p>

        <p>
          Please log in to your {provider?.label} account and authorize access
          from this environment.
        </p>

        <p>Click the `CONFIRM` button below to proceed.</p>
      </div>
    </>
  )
}

export { RedirectStep }
