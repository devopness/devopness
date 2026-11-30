import type { SdkModels } from '@devopness/sdk-js'
import { FormProvider, useForm, useWatch } from 'react-hook-form-v7'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import { SourceStep } from './SourceStep'
import type { SourceStepFormData } from './SourceStep'

const firstTag = { name: 'v1.0.0' } as SdkModels.RepositoryTag
const secondTag = { name: 'v2.0.0' } as SdkModels.RepositoryTag
const branch = { name: 'main' } as SdkModels.RepositoryBranch
const secondBranch = { name: 'develop' } as SdkModels.RepositoryBranch

function SourceRefValue() {
  const sourceRef = useWatch<SourceStepFormData, 'source_ref'>({
    name: 'source_ref',
  })

  return (
    <output data-testid="source-ref">
      {typeof sourceRef === 'object' && sourceRef !== null
        ? sourceRef.label
        : sourceRef}
    </output>
  )
}

type SourceStepWrapperProps = {
  sourceType: 'branch' | 'commit' | 'tag'
  sourceRef: SourceStepFormData['source_ref']
}

function SourceStepWrapper({ sourceType, sourceRef }: SourceStepWrapperProps) {
  const methods = useForm<SourceStepFormData>({
    defaultValues: {
      pipeline: {
        label: 'Deploy: Pipeline',
        value: {
          id: 1,
          name: 'Pipeline',
          operation: 'deploy',
          operation_human_readable: 'Deploy',
        },
      },
      source_type: {
        label: sourceType,
        value: sourceType,
      },
      source_ref: sourceRef,
    },
  })

  return (
    <FormProvider {...methods}>
      <SourceStep
        formTitlePrefix="Deploy"
        showSourceFields
        pipelines={[]}
        loading={{
          pipelines: false,
          variables: false,
        }}
        branches={[branch, secondBranch]}
        tags={[firstTag, secondTag]}
      />
      <SourceRefValue />
    </FormProvider>
  )
}

describe('SourceStep', () => {
  it('selects the first branch when switching from commit to branch', async () => {
    const { user } = render(
      <SourceStepWrapper
        sourceType="commit"
        sourceRef="abc123"
      />
    )

    await user.click(screen.getByLabelText('source_type'))
    await user.click(screen.getByText('Branch'))

    await waitFor(() => {
      expect(screen.getByTestId('source-ref')).toHaveTextContent('main')
    })
  })

  it('selects the first tag when switching from commit to tag', async () => {
    const { user } = render(
      <SourceStepWrapper
        sourceType="commit"
        sourceRef="abc123"
      />
    )

    await user.click(screen.getByLabelText('source_type'))
    await user.click(screen.getByText('Tag'))

    await waitFor(() => {
      expect(screen.getByTestId('source-ref')).toHaveTextContent('v1.0.0')
    })
  })

  it('clears the reference when switching from tag to manual commit', async () => {
    const { user } = render(
      <SourceStepWrapper
        sourceType="tag"
        sourceRef={{
          label: firstTag.name,
          value: firstTag,
        }}
      />
    )

    await user.click(screen.getByLabelText('source_type'))
    await user.click(screen.getByText('Commit'))

    await waitFor(() => {
      expect(screen.getByTestId('source-ref')).toBeEmptyDOMElement()
    })
  })
})
