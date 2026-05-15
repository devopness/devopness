import { useMemo } from 'react'
import { Label } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { Container, Select, Steppers, Text } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { OptionProps } from 'src/components/Forms/Select'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useCredentials } from 'src/services/hooks/credentials'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials/credentialEnvironmentLink'
import { useEnvironment } from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'

type LinkCredentialToEnvironmentFormData = {
  credential_id: OptionProps<string>
}

interface LinkCredentialToEnvironmentFormProps {
  projectId: number
  environmentId: number
}

export function LinkCredentialToEnvironmentForm({
  projectId,
  environmentId,
}: LinkCredentialToEnvironmentFormProps) {
  const navigate = useNavigate()
  const { notifySuccess, notifyError } = useNotifications()
  const { link, isLinking } = useCredentialEnvironmentLink({ environmentId })

  const { data: project, isLoading: isLoadingProject } = useProject(projectId)
  const { data: environment, isLoading: isLoadingEnvironment } =
    useEnvironment(environmentId)

  const urlSlug = project?.organization?.url_slug ?? ''

  const credentialsQuery = useCredentials({
    organizationId: urlSlug,
  })

  const form = useForm<LinkCredentialToEnvironmentFormData>({
    mode: 'onChange',
  })

  const credentialOptions: OptionProps<string>[] = useMemo(
    () =>
      credentialsQuery.data?.map(({ name: label, id, provider }) => ({
        label,
        value: String(id),
        icon: provider.code,
      })) ?? [],
    [
      credentialsQuery.data,
    ]
  )

  const navigateToEnvironmentCredentials = () => {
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
        navigateToEnvironmentCredentials()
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
      <Text
        title="Link Credential to Environment"
        subTitle={`Select a credential from your organization to link to the environment "${environment?.name ?? ''}"`}
      />

      <Label value="Credential" />
      <Controller
        control={form.control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            placeholder="Select a credential"
            options={credentialOptions}
            isLoading={credentialsQuery.isLoading}
            error={form.formState.errors?.credential_id}
            {...controllerProps}
          />
        )}
        name="credential_id"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )

  if (isLoadingProject || isLoadingEnvironment) {
    return <LoadingForm />
  }

  const steps: StepperDataProps<LinkCredentialToEnvironmentFormData>[] = [
    {
      label: 'Select Credential',
      component: renderConfigStep(),
      validateFields: [
        'credential_id',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...form}>
        <Steppers<LinkCredentialToEnvironmentFormData>
          useFormMethods={form}
          steppersData={steps}
          onSubmit={handleSubmit}
          onCancel={navigateToEnvironmentCredentials}
          submitting={isLinking}
        />
      </FormProvider>
    </Container>
  )
}
