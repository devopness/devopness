import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import { useParams } from '@reach/router'
import path from 'path'

import { ConfirmationStep } from './ConfirmationStep'
import { Container, Steppers, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { resourceTypePluralToHumanReadablePlural } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import { getPipelineIdFromParams } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import { NotFoundBannerContent as NotFound } from 'src/router/templates/NotFoundBanner'
import { DiskVolumesStep } from 'src/pages/Servers/Remove/Steps/DiskVolume'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import {
  isDefined,
  isObjectKeyValidator,
  isValidAction,
} from 'src/utils/type-guards'

type RemoveFormParams = Pick<
  RouteParams,
  | 'projectId'
  | 'collection'
  | 'collectionId'
  | 'resourceType'
  | 'resourceId'
  | 'subResourceType'
  | 'subResourceId'
  | 'childSubResourceType'
  | 'childSubResourceId'
  | 'subChildSubResourceType'
  | 'subChildSubResourceId'
>

/**
 * Use this value as a fallback for ids
 *
 * It will cause an error, but the request
 * will be validated by the API
 * and the error will be rendered on the UI
 */
const ID_INVALID = -1

function RemoveResource() {
  const { navigate } = useLocation()
  const params = useParams<RemoveFormParams>()
  const {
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
  } = params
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

  const resourceIdFromParams =
    subChildSubResourceId ??
    childSubResourceId ??
    subResourceId ??
    resourceId ??
    collectionId
  const resourceTypeFromParams =
    subChildSubResourceType ??
    childSubResourceType ??
    subResourceType ??
    resourceType ??
    collection
  const resourceHumanReadable =
    isDefined(resourceTypeFromParams) &&
    isObjectKeyValidator(resourceTypePluralToHumanReadablePlural)(
      resourceTypeFromParams
    )
      ? formatTextToSingular(
          resourceTypePluralToHumanReadablePlural[resourceTypeFromParams]
        )
      : String(resourceTypeFromParams)

  const resources = useResource({
    resourceTypePlural: resourceTypeFromParams,
    resourceId: int(resourceIdFromParams),
    teamId: int(collectionId),
    pipelineId: int(getPipelineIdFromParams({ params })),
  })
  const resource =
    isDefined(resourceTypeFromParams) &&
    isObjectKeyValidator(resources)(resourceTypeFromParams)
      ? resources[resourceTypeFromParams]
      : undefined
  const { data: staticData, isLoading: isLoadingStatic } =
    useStaticCloudProviderServices(
      resource?.data && 'cloud_service_code' in resource.data
        ? resource?.data.cloud_service_code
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

  const resourceName = getResourceName(resource?.data)
  const RESOURCES_WITHOUT_SUMMARY_PAGE: Array<typeof resourceTypeFromParams> = [
    'pipelines',
    'steps',
    'variables',
    'files',
  ]

  const onSubmit = () => {
    const onSuccess: NonNullable<
      Parameters<Extract<typeof resource, { remove: any }>['remove']>[1]
    > = (response) => {
      const actionId = response?.actionId
      if (isResourceTypePlural(resourceTypeFromParams)) {
        triggerNotification({
          resourceType: formatTextToSingular(resourceTypeFromParams),
          operation: 'remove',
        })
      }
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
          joinPaths([
            location.pathname as
              | '/:collection/:collectionId/remove'
              | '/:collection/:collectionId/:resourceType/:resourceId/remove'
              | '/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/remove'
              | '/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/remove'
              | '/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/:subChildSubResourceType/:subChildSubResourceId/remove',
            RESOURCES_WITHOUT_SUMMARY_PAGE.includes(resourceTypeFromParams)
              ? `../../../#${resourceTypeFromParams}`
              : '../../',
          ])
        )
    }
    const onError: NonNullable<
      Parameters<Extract<typeof resource, { remove: any }>['remove']>[2]
    > = (response: any) => {
      setError(response)
    }
    const isToDestroyServerDisk =
      useFormMethods.watch('deletePersistentDisks') === 'yes'

    if (!!resource && !('remove' in resource)) return

    resource?.remove(
      {
        resourceId: Number(resourceIdFromParams),
        subResourceId:
          int(subChildSubResourceId ?? childSubResourceId ?? collectionId) ??
          ID_INVALID,
        environmentId: int(collectionId) ?? ID_INVALID,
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
    resource?.data &&
    'provider_name_human_readable' in resource.data &&
    resource.data.provider_name_human_readable
  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName={providerNameHumanReadable || ''}
          resource={{
            id: int(resourceIdFromParams),
            name: resourceName,
            type: resourceTypeFromParams,
            baseUrl: path.join(
              '/projects',
              String(projectId),
              String(collection),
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

  const isLoading = resource?.isLoading || isLoadingStatic

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  if (resource?.isError) return <NotFound />

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          error={error}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={resource?.isSubmitting}
          confirmButton={{
            value: `${
              removeOperationSettings?.operation_human_readable || 'Remove'
            } ${resourceHumanReadable}`,
            backgroundColor: getColor('red.500'),
            borderColor: getColor('red.500'),
          }}
        />
      </FormProvider>
    </Container>
  )
}

export type { RemoveFormParams }
export { RemoveResource }
