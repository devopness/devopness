import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import type { RouteComponentProps } from '@reach/router'
import path from 'path'

import ConfirmationStep from './Steps/Confirmation'
import { Container, Steppers, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { resourceTypePluralToHumanReadablePlural } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import { DiskVolumesStep } from 'src/pages/Servers/Remove/Steps/DiskVolume'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceType } from 'src/utils/resourceType'
import { isDefined, isValidAction } from 'src/utils/type-guards'

function getPipelineStep({
  stepId,
  resources,
  resourceType,
}: {
  stepId: number | undefined
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  resources: ReturnType<typeof useResource>
}) {
  if (!isDefined(stepId)) return undefined
  if (!isResourceType('pipelines')(resourceType)) return undefined
  if (!isDefined(resources)) return undefined

  return resources['pipelines']?.data?.steps.find(
    (step: SdkModels.Step) => step.id === stepId
  )
}

type RemoveFormProps = {
  projectId: string
  collection: Extract<DevopnessResourceTypePlural, 'teams' | 'roles'>
  collectionId: number
  resourceType?:
    | Extract<
        ResourceTypePlural,
        | 'applications'
        | 'cronjobs'
        | 'daemons'
        | 'network-rules'
        | 'services'
        | 'ssh-keys'
        | 'networks'
        | 'servers'
        | 'ssl-certificates'
      >
    | Extract<DevopnessResourceTypePlural, 'members' | 'team-memberships'>
  resourceId?: number
  subResourceType?:
    | Extract<ResourceTypePlural, 'subnets'>
    | Extract<DevopnessResourceTypePlural, 'variables' | 'pipelines' | 'files'>
  subResourceId?: number
  childSubResourceType?: Extract<
    DevopnessResourceTypePlural,
    'pipelines' | 'steps'
  >
  childSubResourceId?: number
  subChildSubResourceType?: Extract<DevopnessResourceTypePlural, 'steps'>
  subChildSubResourceId?: number
} & Required<RouteComponentProps>

function RemoveForm({
  projectId,
  collection,
  collectionId,
  resourceType,
  resourceId,
  subResourceType,
  subResourceId,
  childSubResourceType,
  childSubResourceId,
  subChildSubResourceType,
  subChildSubResourceId,
  navigate,
}: RemoveFormProps) {
  const useFormMethods = useForm({
    defaultValues: {
      deletePersistentDisks: 'no',
      confirmCheckbox: false,
      resourceName: '',
    },
    mode: 'onSubmit',
  })
  const { triggerNotification } = useNotifications()
  const [
    error,
    setError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const currentResourceType =
    childSubResourceType === 'pipelines'
      ? 'pipelines'
      : subResourceType || resourceType || collection
  const currentResourceId =
    childSubResourceType === 'pipelines'
      ? childSubResourceId
      : subResourceId || resourceId || collectionId
  const resourceTypeFromParams =
    subChildSubResourceType || childSubResourceType || currentResourceType
  const resourceHumanReadable = formatTextToSingular(
    resourceTypePluralToHumanReadablePlural[resourceTypeFromParams]
  )

  const resources = useResource({
    resourceTypePlural: currentResourceType,
    resourceId: currentResourceId,
    teamId: collectionId,
  })
  const {
    data: resourceData,
    isError,
    isLoading: isLoadingResourceType,
    remove,
    ...useResourceMethods
  } = resources[resourceTypeFromParams]
  const { data: staticData, isLoading: isLoadingStatic } =
    useStaticCloudProviderServices(
      resourceData && 'cloud_service_code' in resourceData
        ? resourceData.cloud_service_code
        : undefined
    )

  const resourceTypeData = staticData?.data.resource_types?.find(
    (resourceTypeData) =>
      resourceTypeData?.devopness_resource_type ===
      SdkModels.ResourceType.Server
  )
  const removeOperationSettings = resourceTypeData?.operation_custom_settings
  const isDeleteOperation =
    removeOperationSettings?.operation_human_readable === 'Delete'

  const pipelineStepIdFromParams = int(
    subChildSubResourceId || childSubResourceId
  )
  const pipelineStep = getPipelineStep({
    resources,
    resourceType: resourceTypeFromParams,
    stepId: pipelineStepIdFromParams,
  })
  const resourceName = pipelineStep?.name || getResourceName(resourceData)
  const RESOURCES_WITHOUT_SUMMARY_PAGE: Array<typeof resourceTypeFromParams> = [
    'pipelines',
    'variables',
    'files',
  ]

  const onSubmit = () => {
    const onSuccess: NonNullable<Parameters<typeof remove>[1]> = (response) => {
      const actionId = response?.actionId
      triggerNotification({
        resourceType: formatTextToSingular(resourceTypeFromParams),
        operation: 'remove',
      })
      if (isValidAction(actionId))
        navigate(
          joinPaths([
            '/',
            'actions',
            String(actionId) as ':actionId',
          ])
        )
      else
        navigate(
          path.join(
            '..',
            '..',
            RESOURCES_WITHOUT_SUMMARY_PAGE.includes(resourceTypeFromParams)
              ? '..'
              : ''
          )
        )
    }
    const onError: NonNullable<Parameters<typeof remove>[2]> = (
      response: any
    ) => {
      setError(response)
    }
    const isToDestroyServerDisk =
      useFormMethods.watch('deletePersistentDisks') === 'yes'
    remove(
      {
        resourceId: Number(currentResourceId),
        subResourceId:
          subChildSubResourceId || childSubResourceId || collectionId,
        environmentId: collectionId,
        destroyServerDisk: isToDestroyServerDisk,
      },
      onSuccess,
      onError
    )
  }
  const onCancel = () => {
    navigate('../')
  }

  const providerNameHumanReadable =
    resourceData &&
    'provider_name_human_readable' in resourceData &&
    resourceData.provider_name_human_readable
  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName={providerNameHumanReadable || ''}
          resource={{
            id: currentResourceId,
            name: resourceName,
            type: currentResourceType,
            baseUrl: path.join(
              '/projects',
              projectId,
              collection,
              String(collectionId)
            ),
            humanReadableType: resourceHumanReadable,
          }}
          isDeleteOperation={isDeleteOperation}
        />
      ),
      validateFields: [
        'resourceName',
        'confirmCheckbox',
      ],
    },
  ]

  if (isDeleteOperation)
    steppers.unshift({
      label: 'Options',
      component: (
        <DiskVolumesStep
          cspName={providerNameHumanReadable || ''}
          canKeepPersistentDisks={Boolean(
            resourceTypeData?.can_keep_disk_after_delete_server
          )}
        />
      ),
      validateFields: [],
    })

  const isLoading = isLoadingResourceType || isLoadingStatic
  const isSubmitting = useResourceMethods.isSubmitting

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )
  if (isError) return <NotFound subject="resource not found" />

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          error={error}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          confirmButton={{
            value: `${
              removeOperationSettings?.operation_human_readable || 'Remove'
            } ${resourceHumanReadable}`,
            backgroundColor: getColor('tailwind.red.500'),
            borderColor: getColor('tailwind.red.500'),
          }}
        />
      </FormProvider>
    </Container>
  )
}
export type { RemoveFormProps }
export { RemoveForm as RemoveResource }
