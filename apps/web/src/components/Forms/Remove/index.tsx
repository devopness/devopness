import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'
import path from 'path'

import type { StepperDataProps } from '../Steppers'
import ConfirmationStep from './Steps/Confirmation'

import { Container, Steppers, Loading } from '..'

import { resourceTypeHumanReadable } from 'src/constants/resourceTypes'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import { DiskVolumesStep } from 'src/pages/Servers/Remove/Steps/DiskVolume'
import { useStaticCloudProviderServices } from 'src/services/hooks/staticCloudProviderServices'
import int from 'src/utils/int'
import { getResourceName, isResourceType } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

function getPipelineStep({
  stepId,
  resources,
  resourceType,
}: {
  stepId: number | undefined
  // TODO: change 'ResourceTypesInApp' to 'ResourceTypePlural', because is deprecated, also is needed fix types errors with this change
  resourceType: ResourceTypesInApp | 'steps'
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
  collection: 'teams' | 'roles'
  collectionId: number
  resourceType?:
    | 'applications'
    | 'cronjobs'
    | 'daemons'
    | 'network-rules'
    | 'services'
    | 'ssh-keys'
    | 'members'
    | 'team-memberships'
    | 'networks'
    | 'servers'
  resourceId?: number
  subResourceType?:
    | 'variables'
    | 'ssl-certificates'
    | 'pipelines'
    | 'files'
    | 'subnets'
  subResourceId?: number
  childSubResourceType?: 'pipelines' | 'steps'
  childSubResourceId?: number
  subChildSubResourceType?: 'steps'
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
  const { notifySuccess } = useNotifications()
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
  const resourceHumanReadable =
    resourceTypeHumanReadable[resourceTypeFromParams]

  const resources = useResource({
    resourceType: currentResourceType,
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

  const onSubmit = () => {
    type OnSuccess = NonNullable<Parameters<typeof remove>['1']>
    type OnError = NonNullable<Parameters<typeof remove>['2']>
    const onSuccess: OnSuccess = (response) => {
      const actionId = response?.actionId
      notifySuccess(`${resourceHumanReadable}: ${resourceName} removed`)
      if (actionId) navigate(`/actions/${actionId}`)
      else navigate('../..')
    }
    const onError: OnError = (response: any) => {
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
export default RemoveForm
