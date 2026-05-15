import { useMemo } from 'react'
import { Label } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { Controller, FormProvider, useForm, useWatch } from 'react-hook-form'
import { Container, Select, Steppers, Text } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { OptionProps } from 'src/components/Forms/Select'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useCredential } from 'src/services/hooks/credentials'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials/credentialEnvironmentLink'
import { useEnvironments } from 'src/services/hooks/environments'
import { useProjects } from 'src/services/hooks/projects'
import int from 'src/utils/int'

type LinkCredentialFormData = {
  project_id: OptionProps<string>
  environment_id: OptionProps<string>
}

interface LinkCredentialFormProps {
  credentialId: number
  urlSlug: string
}

export function LinkCredentialForm({
  credentialId,
  urlSlug,
}: LinkCredentialFormProps) {
  const navigate = useNavigate()
  const { notifySuccess, notifyError } = useNotifications()
  const { link, isLinking } = useCredentialEnvironmentLink()

  const { data: credential, isLoading: isLoadingCredential } =
    useCredential(credentialId)

  const form = useForm<LinkCredentialFormData>({
    mode: 'onChange',
  })

  const projectsQuery = useProjects({
    shouldFetch: true,
    ownerSlug: urlSlug,
  })

  const selectedProjectId = useWatch({
    name: 'project_id',
    control: form.control,
  })

  const isSelectOption = (value: unknown): value is { value: string } =>
    typeof value === 'object' &&
    value !== null &&
    'value' in value &&
    typeof (value as { value: unknown }).value === 'string'

  const projectId = isSelectOption(selectedProjectId)
    ? int(selectedProjectId.value)
    : undefined

  const environmentsQuery = useEnvironments({ projectId })

  const projectOptions: OptionProps<string>[] = useMemo(
    () =>
      projectsQuery.data?.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })) ?? [],
    [
      projectsQuery.data,
    ]
  )

  const environmentOptions: OptionProps<string>[] = useMemo(
    () =>
      environmentsQuery.data?.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })) ?? [],
    [
      environmentsQuery.data,
    ]
  )

  const navigateToCredentialDetails = () => {
    navigate({
      to: `/@${urlSlug}/credentials/${credentialId}#environments`,
    })
  }

  const handleSubmit = (data: LinkCredentialFormData) => {
    const environmentId = Number(data.environment_id.value)

    link(
      { credentialId, environmentId },
      () => {
        notifySuccess('Credential linked to environment successfully')
        navigateToCredentialDetails()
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
        subTitle={`Select an environment to link the credential "${credential?.name ?? ''}" to`}
      />

      <Label value="Project" />
      <Controller
        control={form.control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            placeholder="Select a project"
            options={projectOptions}
            isLoading={projectsQuery.isLoading}
            error={form.formState.errors?.project_id}
            {...controllerProps}
          />
        )}
        name="project_id"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label value="Environment" />
      <Controller
        control={form.control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            placeholder="Select an environment"
            options={environmentOptions}
            isLoading={environmentsQuery.isLoading}
            isDisabled={!projectId}
            error={form.formState.errors?.environment_id}
            {...controllerProps}
          />
        )}
        name="environment_id"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )

  if (isLoadingCredential || !credential) {
    return <LoadingForm />
  }

  const steps: StepperDataProps<LinkCredentialFormData>[] = [
    {
      label: 'Select Environment',
      component: renderConfigStep(),
      validateFields: [
        'project_id',
        'environment_id',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...form}>
        <Steppers<LinkCredentialFormData>
          useFormMethods={form}
          steppersData={steps}
          onSubmit={handleSubmit}
          onCancel={navigateToCredentialDetails}
          submitting={isLinking}
        />
      </FormProvider>
    </Container>
  )
}
