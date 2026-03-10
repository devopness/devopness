import { useEffect, useMemo } from 'react'
import { Input } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import ProjectHeader from 'src/components/Projects/Header'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useOrganizations } from 'src/services/hooks/organizations'

interface FormStepProps {
  showOrganizationSelector?: boolean
}

function FormStep({ showOrganizationSelector = true }: FormStepProps) {
  const navigate = useNavigate()
  const { register, control, formState, setValue } = useFormContext()
  const { data: organizations, isLoading: isLoadingOrganizations } =
    useOrganizations({})

  const urlSearchParams = new URL(location.href).searchParams
  const preselectedOrganizationId = urlSearchParams.get('organization-id')

  const organizationIdValue = useWatch({
    name: 'organizationId',
    control,
  }) as { value: string | number } | undefined

  const addNewOrganizationOption = buildAddNewResourceTypeOption({
    resourceType: 'organization',
  })

  const organizationOptions = useMemo(
    () => [
      ...organizations.map((organization) => ({
        label: organization.name,
        value: String(organization.id),
      })),
      addNewOrganizationOption,
    ],
    [
      organizations,
      addNewOrganizationOption,
    ]
  )

  useEffect(() => {
    if (!showOrganizationSelector) return
    if (!organizationIdValue?.value) return
    if (organizationIdValue.value !== addNewOrganizationOption.value) return

    navigate({
      to: '/organizations/add',
      search: { returnTo: '/projects/add' },
    })
  }, [
    showOrganizationSelector,
    organizationIdValue,
    addNewOrganizationOption.value,
    navigate,
  ])

  useEffect(() => {
    if (!showOrganizationSelector) return
    if (!preselectedOrganizationId) return
    if (organizations.length === 0) return

    const organization = organizations.find(
      (org) => String(org.id) === preselectedOrganizationId
    )

    if (!organization) return

    setValue('organizationId', {
      label: organization.name,
      value: String(organization.id),
    })

    window.history.replaceState(
      {},
      '',
      window.location.pathname + window.location.hash
    )
  }, [
    showOrganizationSelector,
    preselectedOrganizationId,
    organizations,
    setValue,
  ])

  return (
    <>
      <ProjectHeader />
      {showOrganizationSelector && (
        <>
          <Label
            value="Organization"
            helpValue="Select which organization will own and manage this project. All team members with access to this organization can be granted roles in this project."
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={organizationOptions}
                error={formState.errors?.organizationId}
                isLoading={isLoadingOrganizations}
                placeholder="Select an organization"
                {...controllerProps}
              />
            )}
            key="organizationId"
            name="organizationId"
            rules={{
              required: true,
            }}
          />
        </>
      )}

      <Label
        value="Name"
        helpValue="A descriptive name that identifies this project. Examples: 'E-commerce Platform', 'Mobile Backend API', 'Marketing Website', 'Data Pipeline', 'Internal Tools'."
      />
      <Input
        key="project_name"
        name="name"
        type="text"
        placeholder="Company X Project"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
      />
    </>
  )
}

export default FormStep
