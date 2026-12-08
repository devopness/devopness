import React from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import { DetailsStep } from './DetailsStep'
import type { DetailsStepFormData } from './DetailsStep'

type DetailsStepProps = React.ComponentProps<typeof DetailsStep>

function FormWrapper({ children }: { children: React.ReactNode }) {
  const methods = useForm<DetailsStepFormData>()

  return <FormProvider {...methods}>{children}</FormProvider>
}

describe('DetailsStep', () => {
  it('auto selects the only target option when adding a variable', async () => {
    render(
      <FormWrapper>
        <DetailsStep
          variable={undefined}
          isLoadingOptions={false}
          targetOptions={[
            {
              label: 'Environment variable',
              value: 'os_env_var' as SdkModels.VariableTarget,
            },
          ]}
        />
      </FormWrapper>
    )

    await waitFor(() => {
      expect(screen.getByText('Environment variable')).toBeInTheDocument()
    })
  })

  it('keeps the existing target selection when editing a variable', async () => {
    render(
      <FormWrapper>
        <DetailsStep
          variable={
            {
              target: 'os_env_var',
            } as unknown as NonNullable<DetailsStepProps['variable']>
          }
          isLoadingOptions={false}
          targetOptions={[
            {
              label: 'Environment variable',
              value: 'os_env_var' as SdkModels.VariableTarget,
            },
          ]}
        />
      </FormWrapper>
    )

    await waitFor(() => {
      expect(screen.getByText('Environment variable')).toBeInTheDocument()
    })
  })
})
