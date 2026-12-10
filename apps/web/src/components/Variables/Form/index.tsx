import { useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import {
  Alert,
  Container,
  type OptionProps,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import type { DetailsStepFormData as FormData } from 'src/components/Forms/Variables/DetailsStep'
import { DetailsStep } from 'src/components/Forms/Variables/DetailsStep'
import {
  getTargetOption,
  SUCCESS_MESSAGE,
  SUPPORTED_RESOURCE_TYPES,
} from 'src/components/Forms/Variables/utils'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useStaticResource } from 'src/services/hooks/static'
import { useVariable } from 'src/services/hooks/variables'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

interface VariableFormProps {
  mode: 'add' | 'edit'
  variableId?: number
  resourceId: number
  resourceType: ResourceTypePlural
  projectId: number
  environmentId: number
}

function VariableForm({
  mode,
  variableId,
  resourceId,
  resourceType: resourceTypePlural,
  projectId,
  environmentId,
}: VariableFormProps) {
  const navigate = useNavigate()
  const returnTo = new URLSearchParams(window.location.search).get('returnTo')

  const resourceType = formatResourceTypePluralToSingular(resourceTypePlural)

  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)

  const useFormMethods = useForm<FormData>({
    defaultValues: {
      target: undefined,
      key: undefined,
      value: undefined,
    },
    mode: 'onBlur',
  })

  const { notifySuccess, triggerNotification } = useNotifications()

  const {
    data: variable,
    update,
    add,
    isSubmitting,
    isLoading: isLoadingVariable,
  } = useVariable({
    resourceType: resourceTypePlural,
    resourceId,
    variableId,
  })

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({ environmentId })

  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource(resourceType as any)

  const resources = useResource({
    resourceTypePlural: resourceTypePlural,
    resourceId,
  })

  const { data: resourceData, isLoading: isLoadingResource } =
    resources[resourceTypePlural]

  const targetOptions: OptionProps<SdkModels.VariableTarget>[] = useMemo(() => {
    if (!isDefined(staticResource)) return []
    if (!isDefined(resourceData)) return []

    return (
      getTargetOption({
        staticData: staticResource,
        variableResourceType: 'type' in resourceData ? resourceData.type : '',
        variableResourceVersion:
          'version' in resourceData
            ? (resourceData.version ?? undefined)
            : undefined,
      })?.flatMap(({ name, name_human_readable }) =>
        isDefined(name)
          ? [{ value: name, label: name_human_readable || '' }]
          : []
      ) ?? []
    )
  }, [staticResource, resourceData])

  const isLoading =
    isLoadingVariable ||
    isLoadingResource ||
    isLoadingUserPermissions ||
    isLoadingStaticData

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const isSupported = SUPPORTED_RESOURCE_TYPES.includes(resourceType as any)
  if (!isSupported) {
    return (
      <Container>
        <Alert
          type="error"
          alertDescription={`Variables are not supported for ${resourceType}`}
        />
      </Container>
    )
  }

  const resourceDetails = `/projects/${projectId}/environments/${environmentId}/${resourceTypePlural}/${resourceId}`

  const mutatePermission = `${resourceType}:update` as const

  if (!isUserAllowedTo(mutatePermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${mutatePermission}"`,
          type: 'error',
        }}
        replace
        to={resourceDetails as any}
      />
    )
  }

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    const handleMutate = mode === 'add' ? add : update

    handleMutate(
      {
        ...data,
        id: variableId,
        target: data.target.value,
        type: SdkModels.VariableType.Variable,
        hidden: data.hidden.value,
      },
      (response) => {
        triggerNotification({
          resourceType: 'variable',
          operation: mode === 'add' ? 'add' : 'edit',
        })

        if (isObjectKeyValidator(SUCCESS_MESSAGE)(resourceType)) {
          notifySuccess(SUCCESS_MESSAGE[resourceType])
        }

        const variableIdToNavigate =
          mode === 'add' ? (response.data?.id as number) : variableId

        if (returnTo) {
          navigate({ to: returnTo })
          return
        }

        navigate({
          to: `${resourceDetails}/variables/${variableIdToNavigate}`,
        })
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => {
    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    const navigateProps: Parameters<typeof navigate>[0] =
      mode === 'add'
        ? {
            to: `${resourceDetails}`,
            hash: 'variables',
          }
        : {
            to: `${resourceDetails}/variables/${variableId}`,
          }

    navigate(navigateProps)
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          variable={variable}
          targetOptions={targetOptions}
          isLoadingOptions={isLoadingStaticData}
        />
      ),
      validateFields: ['target', 'key', 'value'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <MultiStepForm<FormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { VariableForm }
