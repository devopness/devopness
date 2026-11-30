import type { SdkModels } from '@devopness/sdk-js'
import { FormProvider, useForm, useWatch } from 'react-hook-form-v7'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import { TargetStep } from './TargetStep'
import type { TargetStepFormData } from './TargetStep'

const server = {
  id: 1,
  name: 'Web server',
  provider_name: 'aws',
  region: 'us-east-1',
  region_human_readable: 'US East (N. Virginia)',
} as SdkModels.ServerRelation
const servers = [server]

function TargetsValue() {
  const targets = useWatch<TargetStepFormData>({
    name: 'targets',
  })

  return (
    <output data-testid="targets-count">
      {Array.isArray(targets) ? targets.length : 'not-an-array'}
    </output>
  )
}

function TargetStepWrapper() {
  const methods = useForm<TargetStepFormData>({
    defaultValues: {},
  })

  return (
    <FormProvider<TargetStepFormData> {...methods}>
      <TargetStep
        defaultTargets={[]}
        environmentUrl="/projects/:projectId/environments/:environmentId"
        formTitlePrefix="Deploy Daemon"
        servers={servers}
      />
      <TargetsValue />
    </FormProvider>
  )
}

describe('TargetStep', () => {
  it('stores an automatically selected server as a targets array', async () => {
    render(<TargetStepWrapper />)

    await waitFor(() => {
      expect(screen.getByTestId('targets-count')).toHaveTextContent('1')
    })
  })
})
