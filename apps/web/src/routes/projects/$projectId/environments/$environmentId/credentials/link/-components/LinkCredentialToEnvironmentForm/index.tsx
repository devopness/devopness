import { useMemo } from 'react'
import {
  Label,
  FormText,
  Container,
  Select,
  type OptionProps,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { Controller, FormProvider, useForm, useWatch } from 'react-hook-form'
import { useNotifications } from 'src/hooks/notification'
import { useCredentials } from 'src/services/hooks/credentials'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials/credentialEnvironmentLink'
import { useEnvironment } from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { Redirect } from 'src/utils/routerRedirect'

type LinkCredentialToEnvironmentFormData = {
  credential_id: OptionProps<string>
}

interface LinkCredentialToEnvironmentFormProps {
  projectId: number
  environmentId: number
}

const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
  resourceType: 'credential',
})

export function LinkCredentialToEnvironmentForm({
  projectId,
  environmentId,
}: LinkCredentialToEnvironmentFormProps) {
  const navigate = useNavigate()
  const returnTo = new URLSearchParams(window.location.search).get('returnTo')

  const { notifySuccess, notifyError } = useNotifications()
  const { link, isLinking } = useCredentialEnvironmentLink({ environmentId })

  const { data: project, isLoading: isLoadingProject } = useProject(projectId)
  const { data: environment, isLoading: isLoadingEnvironment } =
    useEnvironment(environmentId)

  const credentialsQuery = useCredentials({
    organizationId: project?.organization?.url_slug,
  })

  const form = useForm<LinkCredentialToEnvironmentFormData>({
    mode: 'onChange',
  })

  const credentialIdValue = useWatch({
    name: 'credential_id',
    control: form.control,
  }) as { value: string } | undefined

  const credentialOptions: OptionProps<string>[] = useMemo(
    () => [
      ...(credentialsQuery.data?.map(({ name: label, id, provider }) => ({
        label,
        value: String(id),
        icon: provider.code,
      })) ?? []),
      ADD_NEW_CREDENTIAL,
    ],
    [credentialsQuery.data]
  )

  const navigateToDestination = () => {
    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    navigate({
      to: `/projects/${projectId}/environments/${environmentId}#credentials`,
    })
  }

  const handleSubmit = (data: LinkCredentialToEnvironmentFormData) => {
    const credentialId = Number(data.credential_id.value)

    link(
      { credentialId, environmentId },
      () => {
        notifySuccess('Credential linked to environment successfully')
        navigateToDestination()
      },
      (error) => {
        notifyError(
          error?.message || 'Failed to link credential to environment'
        )
      }
    )
  }

  const renderConfigStep = () => (
    <>
      <FormText
        title="Link Credential to Environment"
        subTitle={`Select a credential from your organization to link to the environment "${environment?.name ?? ''}"`}
      />

      <Label value="Credential" />
      <Controller
        control={form.control}
        render={({ field }) => (
          <Select
            placeholder="Select a credential"
            options={credentialOptions}
            isLoading={credentialsQuery.isLoading}
            error={form.formState.errors?.credential_id}
            {...field}
          />
        )}
        name="credential_id"
        rules={{ required: true }}
      />
    </>
  )

  if (isLoadingProject || isLoadingEnvironment) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  if (credentialIdValue?.value === ADD_NEW_CREDENTIAL.value) {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/credentials/add`}
      />
    )
  }

  const steps: StepperDataProps[] = [
    {
      label: 'Select Credential',
      component: renderConfigStep(),
      validateFields: ['credential_id'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...form}>
        <MultiStepForm<LinkCredentialToEnvironmentFormData>
          getValues={form.getValues}
          trigger={form.trigger}
          setError={form.setError}
          errors={form.formState.errors}
          clearErrors={form.clearErrors}
          handleSubmit={form.handleSubmit}
          steppersData={steps}
          onSubmit={handleSubmit}
          onCancel={navigateToDestination}
          submitting={isLinking}
        />
      </FormProvider>
    </Container>
  )
}
