import { useCallback, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import { useParams } from '@reach/router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { resourceTypePluralToHumanReadablePlural } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import {
  getLastResourceTypeFromUrl,
  getResourceIdFromUrl,
} from 'src/helpers/resourceType'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import { DiskVolumesStep } from 'src/pages/Servers/Remove/Steps/DiskVolume'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import {
  isDefined,
  isObjectKeyValidator,
  isValidAction,
} from 'src/utils/type-guards'

import { ConfirmationStep } from './ConfirmationStep'

type RemoveFormParams = Pick<
  RouteParams,
  'projectId' | 'collection' | 'collectionId'
>

/**
 * Use this value as a fallback for ids
 *
 * It will cause an error, but the request
 * will be validated by the API
 * and the error will be rendered on the UI
 */
const INVALID_ID = -1

function RemoveResource() {
  const { navigate } = useLocation()
  const currentPath = location.pathname as
    | '/:collection/:collectionId/remove'
    | '/:collection/:collectionId/:resourceType/:resourceId/remove'
    | '/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/remove'
    | '/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/remove'
    | '/:collection/:collectionId/:resourceType/:resourceId/:subResourceType/:subResourceId/:childSubResourceType/:childSubResourceId/:subChildSubResourceType/:subChildSubResourceId/remove'

  const params = useParams<RemoveFormParams>()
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

  const resourceTypePlural = getLastResourceTypeFromUrl(location.pathname)
  const resourceIdFromUrl = getResourceIdFromUrl(
    resourceTypePlural,
    location.pathname
  )
  const teamId = getResourceIdFromUrl('teams', location.pathname)
  const environmentId = getResourceIdFromUrl('environments', location.pathname)
  const pipelineId = getResourceIdFromUrl('pipelines', location.pathname)

  const resourceHumanReadable =
    isDefined(resourceTypePlural) &&
    isObjectKeyValidator(resourceTypePluralToHumanReadablePlural)(
      resourceTypePlural
    )
      ? formatTextToSingular(
          resourceTypePluralToHumanReadablePlural[resourceTypePlural]
        )
      : String(resourceTypePlural)

  const resources = useResource({
    resourceTypePlural,
    resourceId:
      resourceTypePlural === 'invitations'
        ? // Invitation ID is a UUID
          resourceIdFromUrl
        : int(resourceIdFromUrl),
    teamId: int(teamId),
    pipelineId: int(pipelineId),
  })
  const resource =
    isDefined(resourceTypePlural) &&
    isObjectKeyValidator(resources)(resourceTypePlural)
      ? resources[resourceTypePlural]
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

  let resourceName = getResourceName(resource?.data)

  // If the resource is an invitation and its type is "public", override the resource name to "Public".
  // This is necessary because email invitations use the email to validate removal, but for public invitations
  // the email field is null — so we rely on the `type` field instead.
  if (
    resourceTypePlural === 'invitations' &&
    resource?.data &&
    'type' in resource.data &&
    resource.data.type === 'public'
  ) {
    resourceName = 'Public'
  }

  const RESOURCES_WITHOUT_SUMMARY_PAGE: Array<typeof resourceTypePlural> = [
    'pipelines',
    'steps',
    'variables',
    'files',
    'invitations',
    'members',
  ]

  const onSubmit = () => {
    const onSuccess: NonNullable<
      Parameters<Extract<typeof resource, { remove: any }>['remove']>[1]
    > = (response) => {
      if (
        isResourceTypePlural(resourceTypePlural) ||
        resourceTypePlural === 'invitations'
      ) {
        triggerNotification({
          resourceType: formatTextToSingular(resourceTypePlural),
          operation: 'remove',
        })
      }

      const actionId = response?.actionId
      if (isValidAction(actionId)) {
        navigate(
          joinPaths([
            '/',
            'actions',
            String(actionId) as ':actionId',
          ])
        )
      } else {
        navigate(
          joinPaths([
            currentPath,
            RESOURCES_WITHOUT_SUMMARY_PAGE.includes(resourceTypePlural)
              ? `../../../#${resourceTypePlural}`
              : '../../',
          ])
        )
      }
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
        resourceId: Number(resourceIdFromUrl),
        teamInvitationId: resourceIdFromUrl ?? String(INVALID_ID),
        subResourceId: int(teamId) ?? INVALID_ID,
        environmentId: int(environmentId) ?? INVALID_ID,
        destroyServerDisk: isToDestroyServerDisk,
      },
      onSuccess,
      onError
    )
  }

  const onCancel = useCallback(() => {
    navigate(
      joinPaths([
        currentPath,
        resourceTypePlural === 'invitations' ? '../../../#invitations' : '../',
      ])
    )
  }, [
    navigate,
    resourceTypePlural,
    currentPath,
  ])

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
            id: int(resourceIdFromUrl),
            name: resourceName,
            type: resourceTypePlural,
            baseUrl: joinPaths([
              '/',
              'projects',
              String(params.projectId) as ':projectId',
              String(params.collection) as
                | 'teams'
                | 'environments'
                | 'roles',
              String(params.collectionId) as ':resourceId',
            ]),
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

export { RemoveResource }
export type { RemoveFormParams }
