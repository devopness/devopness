/**
 * LEGACY Variables Form Component (Reach Router)
 *
 * TODO: Remove this file after migrating Servers and Applications to TanStack Router
 *
 * Current Usage:
 * - ✅ Virtual-hosts variables: MIGRATED to TanStack Router (Phase 1B)
 * - ✅ Services variables: MIGRATED to TanStack Router (Phase 1B)
 * - ⏳ Servers variables: Still uses this legacy component (Phase 3A pending)
 * - ⏳ Applications variables: Still uses this legacy component (Phase 3B pending)
 *
 * New TanStack Router location:
 * - src/app/(client-router)/_routes/.../variables/-components/Form/index.tsx
 */
import React, { useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { Alert } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { paths, RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useStaticResource } from 'src/services/hooks/static'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

import type { DetailsStepFormData as FormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import {
  getTargetOption,
  SUCCESS_MESSAGE,
  SUPPORTED_RESOURCE_TYPES,
} from './utils'

type MutateVariableParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceId' | 'variableId'
> & {
  resourceType: Extract<
    ResourceTypePlural,
    'virtual-hosts' | 'services' | 'servers'
  >
}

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
        location.pathname as typeof paths.environments.variables.edit,
        '../',
      ])
    : joinPaths([
        location.pathname as typeof paths.environments.variables.add,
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
              ? (resourceData.version ?? undefined)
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

  const submitForm: SubmitHandler<FormData> = async (data) => {
    const handleMutate = hasVariableId ? update : add

    handleMutate(
      // 'Add' operation don't need 'id' and 'Edit' operation don't need 'resourceType/resourceId',
      // so this is a workaround, because API just ignore values that not belongs to Request Body schema (ignore additional properties)
      {
        ...data,
        id: int(variableId),
        target: data.target.value,
        type: SdkModels.VariableType.Variable,
        hidden: data.hidden.value,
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
          // Use window.location.href for navigation to ensure compatibility with TanStack Router
          // TODO: After migrating Variables to TanStack Router, use navigate() instead
          const variableDetailsPath = joinPaths([
            location.pathname as '/projects/:id/environments/:id/:resourceTypePlural/:resourceId/variables/add',
            '../',
            String(data.id) as ':variableId',
          ])
          window.location.href = variableDetailsPath
          return
        }

        // Use window.location.href for navigation to ensure compatibility with TanStack Router
        // TODO: After migrating Variables to TanStack Router, use navigate() instead
        window.location.href = resourceDetailsPath
      },
      (error) => {
        setFormError(error)
      }
    )
  }
  const onCancel = () => {
    // Use window.location.href for navigation to ensure compatibility with TanStack Router
    // TODO: After migrating Variables to TanStack Router, use navigate() instead
    window.location.href = resourceDetailsPath
  }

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
