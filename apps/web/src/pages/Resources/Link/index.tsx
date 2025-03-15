import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'

import { LinkStep } from './LinkStep'
import type { LinkStepFormData } from './LinkStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  formatResourceTypePluralToHumanReadable,
  resourceTypeToIcon,
  resourceTypePluralToHumanReadablePlural,
  MAX_RESOURCES_PER_PAGE,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { EmptyPage } from 'src/pages/Resources/Summary/emptyPage'
import { useEnvironment } from 'src/services/hooks/environments'
import { useResourceLink } from 'src/services/hooks/resourceLink'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'
import { useResourceList } from 'src/hooks/useResourceList'

type LinkResourcePageParams = Pick<
  RouteParams,
  'environmentId' | 'resourceType' | 'resourceId' | 'resourceTypeToBeLinked'
>
type LinkResourceFormData = LinkStepFormData

function LinkResource() {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const { location } = useLocation()
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { create: createLinkBetweenResources, isCreating: isSubmitting } =
    useResourceLink()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)
  const useFormMethods = useForm<LinkResourceFormData>({
    mode: 'onBlur',
  })
  const params = useParams<LinkResourcePageParams>()

  const resourceTypePlural = isResourceTypePlural(params.resourceType)
    ? params.resourceType
    : undefined
  const resourceTypeToBeLinkedPlural = isResourceTypePlural(
    params.resourceTypeToBeLinked
  )
    ? params.resourceTypeToBeLinked
    : undefined

  const { data: staticResourceTypeData, isLoading: isLoadingStaticData } =
    useStaticResourceType(resourceTypePlural)
  const resources = useResource({
    resourceTypePlural: resourceTypePlural ?? '',
    resourceId: int(params.resourceId),
  })
  const {
    data: resourceToBeLinkedList,
    isLoading: isLoadingResourceToBeLinkedList,
  } = useResourceList({
    /**
     * TODO: Remove this check after subnets are moved to environment resource type,
     * instead of being a network subresource type
     */
    resourceType:
      isResourceTypePlural(resourceTypeToBeLinkedPlural) &&
      resourceTypeToBeLinkedPlural !== 'subnets'
        ? resourceTypeToBeLinkedPlural
        : '',
    environmentId: int(params.environmentId),
    page: 1,
    perPage: MAX_RESOURCES_PER_PAGE,
  })[
    resourceTypeToBeLinkedPlural as Exclude<
      NonNullable<typeof resourceTypeToBeLinkedPlural>,
      'subnets'
    >
  ]
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(params.environmentId)
  )

  const {
    data: resourceData,
    isError,
    isLoading: isLoadingResourceData,
  } = isDefined(resourceTypePlural) &&
  isObjectKeyValidator(resources)(resourceTypePlural)
    ? resources[resourceTypePlural]
    : {
        data: undefined,
        isError: false,
        isLoading: false,
      }
  const basePath =
    location.pathname as '/projects/:projectId/environments/:environmentId/:resourceType/:resourceId/linked-resources/link/:resourceTypeToBeLinked'
  const pathToRedirect =
    location.state?.previous_pathname ??
    joinPaths([
      basePath,
      '../../..',
      `#${resourceTypeToBeLinkedPlural ?? 'details'}`,
    ])

  if (isError) return <NotFound />

  if (!isDefined(resourceTypePlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${params.resourceType}"`,
        }}
        replace
        to={joinPaths([
          basePath,
          '../../../../..',
        ])}
      />
    )
  }

  if (!isDefined(resourceTypeToBeLinkedPlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${params.resourceTypeToBeLinked}"`,
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const isLoading =
    isLoadingUserPermissions ||
    isLoadingResourceData ||
    isLoadingStaticData ||
    isLoadingEnvironment ||
    isLoadingResourceToBeLinkedList

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const resourceType = formatResourceTypePluralToSingular(resourceTypePlural)
  const readResourceTypePermission =
    `${resourceType}:read` as const satisfies Permission

  if (!isUserAllowedTo(readResourceTypePermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${readResourceTypePermission}"`,
          type: 'error',
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const resourceTypeToBeLinked = formatResourceTypePluralToSingular(
    resourceTypeToBeLinkedPlural
  )
  const readLinkResourceTypePermission =
    `${resourceTypeToBeLinked}:read` as const satisfies Permission

  if (!isUserAllowedTo(readLinkResourceTypePermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${readLinkResourceTypePermission}"`,
          type: 'error',
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  if (isDefined(staticResourceTypeData)) {
    const supportedLinkedResources = staticResourceTypeData.can_be_parent_of
      .concat(staticResourceTypeData.can_be_child_of)
      .filter(({ can_be_linked }) => can_be_linked)
      .map(({ resource_type }) => resource_type as ResourceType | undefined)
      .filter(isDefined)
    if (
      !supportedLinkedResources.includes(
        formatResourceTypePluralToSingular(resourceTypeToBeLinkedPlural)
      )
    ) {
      return (
        <Redirect
          alert={{
            message: `Access denied: resourceTypes "${params.resourceType}" and "${params.resourceTypeToBeLinked}" cannot be linked`,
            type: 'error',
          }}
          replace
          to={pathToRedirect}
        />
      )
    }
  }

  const submitForm: SubmitHandler<LinkResourceFormData> = async (formData) => {
    const { value: childId } = formData.resource
    const linkChildArgs = {
      resourceType,
      resourceId: int(params.resourceId),
      childType: formatResourceTypePluralToSingular(
        resourceTypeToBeLinkedPlural
      ),
      childId: childId === 'redirect' ? undefined : childId,
    }
    const linkParentArgs = {
      resourceType: linkChildArgs.childType,
      resourceId: linkChildArgs.childId,
      childType: linkChildArgs.resourceType,
      childId: linkChildArgs.resourceId,
    }
    const isChildLink = !!staticResourceTypeData?.can_be_parent_of
      .map(({ resource_type }) => resource_type as ResourceType | undefined)
      .filter(isDefined)
      .includes(linkChildArgs.childType)

    createLinkBetweenResources(
      isChildLink ? linkChildArgs : linkParentArgs,
      () => {
        triggerNotification({
          resourceType: formatTextToSingular(resourceTypeToBeLinkedPlural),
          operation: 'link',
        })
        navigate(pathToRedirect)
      },
      (response) => {
        setFormError(response)
      }
    )
  }

  const onCancel = () => navigate(pathToRedirect)

  const resourceName = getResourceName(resourceData)

  const steppers: StepperDataProps<LinkResourceFormData>[] = [
    {
      label: 'Link',
      component: (
        <LinkStep
          resourceTypePlural={resourceTypePlural}
          resourceName={resourceName}
          resourceTypeToBeLinkedPlural={resourceTypeToBeLinkedPlural}
          resourceToBeLinkedList={resourceToBeLinkedList}
        />
      ),
      validateFields: [],
    },
  ]

  if (resourceToBeLinkedList.length === 0) {
    const resourceHumanReadable = formatResourceTypePluralToHumanReadable(
      resourceTypeToBeLinkedPlural
    ).toLowerCase()
    const resourceHumanReadablePlural =
      resourceTypePluralToHumanReadablePlural[
        resourceTypeToBeLinkedPlural
      ].toLowerCase()
    const parentResourceHumanReadable =
      formatResourceTypePluralToHumanReadable(resourceTypePlural).toLowerCase()

    return (
      <EmptyPage
        icon={
          resourceTypeToIcon[formatTextToSingular(resourceTypeToBeLinkedPlural)]
        }
        title={`No ${resourceHumanReadablePlural} to link to this ${parentResourceHumanReadable}`}
        description={`
          To create your first ${resourceHumanReadable},
          click \`ADD ${resourceHumanReadable.toUpperCase()}\`.
        `}
        buttonProps={{
          label: `add ${resourceHumanReadable}`,
          url: joinPaths([
            basePath,
            '../../../../..',
            resourceTypeToBeLinkedPlural,
            'add',
          ]),
        }}
      />
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider<LinkResourceFormData> {...useFormMethods}>
        <Steppers<LinkResourceFormData>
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

export { LinkResource }
