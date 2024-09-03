import React, { useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'

import { SUPPORTED_RESOURCE_TYPES, getTargetOption } from '../utils'
import type { DetailsStepFormData as FormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import type { OptionProps } from 'src/components/Forms'
import { Alert, Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useStaticResource } from 'src/services/hooks/static'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

type MutateVariableParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceId' | 'variableId'
> & {
  resourceType: Extract<
    ResourceTypePlural,
    'virtual-hosts' | 'services' | 'servers'
  >
}

const SUCCESS_MESSAGE = {
  'virtual-host':
    'A new deployment is required for your changes to take effect.',
  service:
    'You need to restart or reload the service for your changes to take effect.',
  server:
    'You need to restart or reload the server for your changes to take effect.',
} as const

function MutateVariable() {
  const navigate = useNavigate()
  const {
    resourceType: resourceTypePlural,
    variableId,
    resourceId,
  } = useParams<MutateVariableParams>()

  const resourceType = formatResourceTypePluralToSingular(resourceTypePlural)
  const hasVariableId = Boolean(variableId)
  const resourceDetailsPath = hasVariableId
    ? joinPaths([
        location.pathname as '/projects/:id/environments/:id/:resourceTypePlural/:resourceId/variables/:id/edit',
        '../',
      ])
    : joinPaths([
        location.pathname as '/projects/:id/environments/:id/:resourceTypePlural/:resourceId/variables/add',
        '../..',
        '#variables',
      ])

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const useFormMethods = useForm<FormData>({
    defaultValues: {
      target: undefined,
      configurationFile: undefined,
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
    resourceId: int(resourceId),
    variableId: int(variableId),
  })
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource(resourceType)
  const resources = useResource({
    resourceTypePlural: resourceTypePlural,
    resourceId: int(resourceId),
  })
  const { data: resourceData, isLoading: isLoadingResource } =
    resources[resourceTypePlural]

  const targetOptions: OptionProps<SdkModels.VariableTarget | undefined>[] =
    useMemo(() => {
      if (!isDefined(staticResource)) return []
      if (!isDefined(resourceData)) return []

      return (
        getTargetOption({
          staticData: staticResource,
          variableResourceType: 'type' in resourceData ? resourceData.type : '',
          variableResourceVersion:
            'version' in resourceData
              ? resourceData.version ?? undefined
              : undefined,
        })?.map(({ name, name_human_readable }) => ({
          value: name,
          label: name_human_readable || '',
        })) ?? []
      )
    }, [
      staticResource,
      resourceData,
    ])

  const submitForm: SubmitHandler<FormData> = async (newData) => {
    const handleMutate = hasVariableId ? update : add

    handleMutate(
      // 'Add' operation don't need 'id' and 'Edit' operation don't need 'resourceType/resourceId',
      // so this is a workaround, because API just ignore values that not belongs to Request Body schema (ignore additional properties)
      {
        id: Number(variableId),
        target: newData.target.value,
        type: SdkModels.VariableType.Variable,
        key: newData?.key,
        value: newData?.value,
        hidden: false,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'variable',
          operation: hasVariableId ? 'edit' : 'add',
        })

        if (isObjectKeyValidator(SUCCESS_MESSAGE)(resourceType)) {
          notifySuccess(SUCCESS_MESSAGE[resourceType])
        }

        if (isDefined(data?.id)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/:resourceTypePlural/:resourceId/variables/add',
              '../',
              String(data.id) as ':variableId',
            ])
          )
          return
        }

        navigate(resourceDetailsPath)
      },
      (error) => {
        setFormError(error)
      }
    )
  }
  const onCancel = () => navigate(resourceDetailsPath)

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          variable={variable}
          targetOptions={targetOptions}
          isLoadingOptions={isLoadingStaticData}
        />
      ),
      validateFields: [
        'target',
        'key',
        'value',
      ],
    },
  ]

  const isLoading =
    isLoadingVariable ||
    isLoadingResource ||
    isLoadingUserPermissions ||
    isLoadingStaticData

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  if (!isUserAllowedTo(`${resourceType}:create`)) {
    return (
      <Redirect
        replace
        to={resourceDetailsPath}
      />
    )
  }

  if (!SUPPORTED_RESOURCE_TYPES.includes(resourceType)) {
    return (
      <Alert
        alertDescription="Resource does not support variables"
        type="error"
      />
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          submitting={isSubmitting}
          onCancel={onCancel}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { MutateVariable }
