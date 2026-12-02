import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form-v7'
import type { OptionProps } from '@devopness/ui-react'
import type { SdkModels } from '@devopness/sdk-js'
import userEvent from '@testing-library/user-event'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import { AuthMethodStep } from './AuthMethodStep'

interface FormValues {
  auth_method?: string | OptionProps<string>
}

const authMethods = [
  {
    auth_type: 'oauth',
    auth_type_human_readable: 'OAuth',
    hint: 'Authorize with OAuth',
    recommended: true,
  },
  {
    auth_type: 'token',
    auth_type_human_readable: 'Access token',
    hint: 'Connect with an access token',
    recommended: false,
  },
] as SdkModels.SourceProviderAuthMethodSettings[]

const bitbucketAuthMethods = [
  {
    auth_type: 'bitbucket-personal-login',
    auth_type_human_readable: 'Bitbucket Personal Login',
    hint: 'Connect with a Bitbucket personal login',
    recommended: true,
  },
] as SdkModels.SourceProviderAuthMethodSettings[]

const gitlabAuthMethods = [
  {
    auth_type: 'gitlab-oauth',
    auth_type_human_readable: 'GitLab OAuth',
    hint: 'Authorize with GitLab',
    recommended: true,
  },
] as SdkModels.SourceProviderAuthMethodSettings[]

function AuthMethodStepWrapper({
  initialAuthMethod,
}: {
  initialAuthMethod?: string
}) {
  const methods = useForm<FormValues>({
    defaultValues: {
      auth_method: initialAuthMethod,
    },
  })
  const authMethod = useWatch({
    control: methods.control,
    name: 'auth_method',
  })

  const selectedAuthType =
    typeof authMethod === 'string' ? authMethod : authMethod?.value

  return (
    <FormProvider {...methods}>
      <AuthMethodStep
        providerCode="github"
        authMethods={authMethods}
      />
      <span data-testid="selected-auth-type">{selectedAuthType}</span>
      {selectedAuthType && <span>Authentication</span>}
      <button
        type="button"
        onClick={() => methods.setValue('auth_method', '')}
      >
        Clear auth method
      </button>
    </FormProvider>
  )
}

function ProviderSwitchWrapper() {
  const [providerCode, setProviderCode] = useState('bitbucket')
  const methods = useForm<FormValues>({
    defaultValues: {
      auth_method: {
        label: 'Bitbucket Personal Login',
        value: 'bitbucket-personal-login',
      },
    },
  })
  const authMethod = useWatch({
    control: methods.control,
    name: 'auth_method',
  })
  const selectedAuthType =
    typeof authMethod === 'string' ? authMethod : authMethod?.value

  return (
    <FormProvider {...methods}>
      <AuthMethodStep
        providerCode={providerCode}
        authMethods={
          providerCode === 'bitbucket'
            ? bitbucketAuthMethods
            : gitlabAuthMethods
        }
      />
      <span data-testid="selected-auth-type">{selectedAuthType}</span>
      <button
        type="button"
        onClick={() => setProviderCode('gitlab')}
      >
        Switch to GitLab
      </button>
    </FormProvider>
  )
}

describe('AuthMethodStep', () => {
  it('stores the recommended auth method in form state', async () => {
    render(<AuthMethodStepWrapper />)

    await waitFor(() =>
      expect(screen.getByTestId('selected-auth-type')).toHaveTextContent(
        'oauth'
      )
    )
  })

  it('adds Authentication for a selected method and removes it when cleared', async () => {
    const user = userEvent.setup()

    render(<AuthMethodStepWrapper initialAuthMethod="" />)

    expect(screen.queryByText('Authentication')).not.toBeInTheDocument()

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByText('OAuth'))

    expect(await screen.findByText('Authentication')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear auth method' }))

    await waitFor(() =>
      expect(screen.queryByText('Authentication')).not.toBeInTheDocument()
    )
  })

  it('correctly selects the correct auth method for the new provider when switched', async () => {
    const user = userEvent.setup()

    render(<ProviderSwitchWrapper />)

    await user.click(screen.getByRole('button', { name: 'Switch to GitLab' }))

    await waitFor(() =>
      expect(screen.getByTestId('selected-auth-type')).toHaveTextContent(
        'gitlab-oauth'
      )
    )
    expect(
      screen.queryByText('Bitbucket Personal Login')
    ).not.toBeInTheDocument()
    expect(screen.queryByText('GitLab OAuth')).toBeInTheDocument()
  })
})
