import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'

import { UnlinkStep } from './UnlinkStep'
import type { UnlinkStepFormData } from './UnlinkStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  resourceTypePluralOptions,
  formatResourceTypePluralToSingular,
  formatResourceTypePluralToHumanReadable,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import { useResourceLink } from 'src/services/hooks/resourceLink'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type UnlinkResourcePageProps = Pick<
  RouteParams,
  'parentResourceType' | 'parentResourceId' | 'resourceType' | 'resourceId'
>
type UnlinkResourceFormData = UnlinkStepFormData

function UnlinkResource() {
  const navigate = useNavigate()
  const { location } = useLocation()
  const { notifySuccess } = useNotifications()
  const { remove: removeLinkBetweenResources, isRemoving: isSubmitting } =
    useResourceLink()
  const params = useParams<UnlinkResourcePageProps>()

  const resourceTypePlural = resourceTypePluralOptions.includes(
    params.parentResourceType
  )
    ? params.parentResourceType
    : undefined
  const resourceId = params.parentResourceId
  const childResourceTypePlural = resourceTypePluralOptions.includes(
    params.resourceType
  )
    ? params.resourceType
    : undefined
  const childResourceId = params.resourceId
  const basePath =
    location.pathname as '/projects/:projectId/environments/:environmentId/:parentResourceType/:parentResourceId/linked-resources/:resourceType/:resourceId/unlink'
  const pathToRedirect =
    location.state?.previous_pathname ??
    joinPaths([
      basePath,
      '../../../..',
      `#${resourceTypePlural ?? 'details'}`,
    ])

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)
  const useFormMethods = useForm<UnlinkResourceFormData>({
    mode: 'onBlur',
  })
  const resources = useResource({
    resourceTypePlural: resourceTypePlural ?? '',
    resourceId: int(resourceId),
  })
  const {
    data: staticResourceData,
    isError: hasStaticResourceError,
    isLoading: isLoadingStaticResource,
  } = useStaticResourceType(resourceTypePlural)

  if (!isDefined(resourceTypePlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${params.parentResourceType}"`,
        }}
        replace
        to={joinPaths([
          basePath,
          '../../../../../..',
        ])}
      />
    )
  }

  if (!isDefined(childResourceTypePlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${params.resourceType}"`,
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const {
    data: resourceData,
    isError: hasResourceError,
    isLoading: isLoadingResource,
  } = resources[resourceTypePlural]

  const hasError = hasResourceError || hasStaticResourceError
  const isLoading = isLoadingResource || isLoadingStaticResource

  if (hasError) return <NotFound subject="resource not found" />

  // staticResourceData is validated here to remove undefined from type
  if (isLoading || !isDefined(staticResourceData))
    return (
      <Container>
        <Loading />
      </Container>
    )

  const resourceName = getResourceName(resourceData)
  const resourceTypeHumanReadable =
    formatResourceTypePluralToHumanReadable(resourceTypePlural)

  const submitForm: SubmitHandler<UnlinkResourceFormData> = () => {
    const unlinkChildArgs = {
      resourceType: formatResourceTypePluralToSingular(resourceTypePlural),
      resourceId: int(resourceId),
      childType: formatResourceTypePluralToSingular(childResourceTypePlural),
      childId: int(childResourceId),
    }
    const unlinkParentArgs = {
      resourceType: unlinkChildArgs.childType,
      resourceId: unlinkChildArgs.childId,
      childType: unlinkChildArgs.resourceType,
      childId: unlinkChildArgs.resourceId,
    }
    const isChildLink = staticResourceData.can_be_parent_of
      .map(({ resource_type }) => resource_type as ResourceType | undefined)
      .filter(isDefined)
      .includes(unlinkChildArgs.childType)

    removeLinkBetweenResources(
      isChildLink ? unlinkChildArgs : unlinkParentArgs,
      () => {
        notifySuccess(`${resourceTypeHumanReadable}: ${resourceName} unlinked`)
        navigate(pathToRedirect)
      },
      (response) => {
        setFormError(response)
      }
    )
  }

  const onCancel = () => navigate(pathToRedirect)

  const steppers: StepperDataProps<UnlinkResourceFormData>[] = [
    {
      label: 'Unlink',
      component: (
        <UnlinkStep
          resourceTypePlural={resourceTypePlural}
          resourceName={resourceName}
        />
      ),
      validateFields: [],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<UnlinkResourceFormData> {...useFormMethods}>
        <Steppers<UnlinkResourceFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          submitting={isSubmitting}
          onCancel={onCancel}
          error={formError}
          confirmButton={{
            backgroundColor: getColor('tailwind.red.450'),
            borderColor: getColor('tailwind.white'),
            value: 'unlink',
          }}
        />
      </FormProvider>
    </Container>
  )
}

export { UnlinkResource }
