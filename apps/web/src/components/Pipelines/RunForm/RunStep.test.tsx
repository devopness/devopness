import { useMediaQuery } from '@mui/material'
import { render, screen } from '@testing-library/react'
import { FormProvider, useForm } from 'react-hook-form-v7'

import { RunStep } from './RunStep'

jest.mock('@mui/material', () => ({
  useMediaQuery: jest.fn(),
}))

const mockedUseMediaQuery = useMediaQuery as jest.MockedFunction<
  typeof useMediaQuery
>

function RunStepWrapper({
  supportsTriggerComment,
}: {
  supportsTriggerComment: boolean
}) {
  const methods = useForm<{ trigger_comment?: string }>({
    defaultValues: {},
  })

  return (
    <FormProvider<{ trigger_comment?: string }> {...methods}>
      <RunStep
        environmentUrl="/projects/:projectId/environments/:environmentId"
        formTitlePrefix="Deploy"
        lastDeployedCommit={undefined}
        operationName="deploy"
        resourceName="Example Resource"
        resourceTypePlural="virtual-hosts"
        supportsTriggerComment={supportsTriggerComment}
      />
    </FormProvider>
  )
}

function renderRunStep(supportsTriggerComment: boolean) {
  return render(
    <RunStepWrapper supportsTriggerComment={supportsTriggerComment} />
  )
}

describe('RunStep', () => {
  beforeEach(() => {
    mockedUseMediaQuery.mockReturnValue(false)
  })

  it('shows trigger_comment when the operation supports comments', () => {
    renderRunStep(true)

    expect(screen.getByText('Comment (Optional)')).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText(
        'Example: Redeploying to apply updated environment variables.'
      )
    ).toBeInTheDocument()
  })

  it('hides trigger_comment when the operation does not support comments', () => {
    renderRunStep(false)

    expect(screen.queryByText('Comment (Optional)')).not.toBeInTheDocument()
    expect(
      screen.queryByPlaceholderText(
        'Example: Redeploying to apply updated environment variables.'
      )
    ).not.toBeInTheDocument()
  })
})
