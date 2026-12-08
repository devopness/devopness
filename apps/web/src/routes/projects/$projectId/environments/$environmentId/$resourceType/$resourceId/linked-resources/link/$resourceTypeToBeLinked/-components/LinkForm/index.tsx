import { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { Container } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm } from 'react-hook-form-v7'
import {
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  MAX_RESOURCES_PER_PAGE,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { useResourceList } from 'src/hooks/useResourceList'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { BannerNotFoundContent as NotFound } from 'src/routing/templates/BannerNotFound'
import { useEnvironment } from 'src/services/hooks/environments'
import { useResourceLink } from 'src/services/hooks/resourceLink'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

import type { LinkStepFormData } from './LinkStep'
import { LinkStep } from './LinkStep'

type LinkFormProps = {
  projectId: number
  environmentId: number
  resourceType: string
  resourceId: number
  resourceTypeToBeLinked: string
}

type LinkResourceFormData = LinkStepFormData

function LinkForm({
  projectId,
  environmentId,
  resourceType: resourceTypeParam,
  resourceId: resourceIdParam,
  resourceTypeToBeLinked: resourceTypeToBeLinkedParam,
}: LinkFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({ environmentId })
  const { create: createLinkBetweenResources, isCreating: isSubmitting } =
    useResourceLink()
  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)
  const useFormMethods = useForm<LinkResourceFormData>({
    mode: 'onBlur',
  })

  const resourceTypePlural = isResourceTypePlural(resourceTypeParam)
    ? resourceTypeParam
    : undefined
  const resourceTypeToBeLinkedPlural = isResourceTypePlural(
    resourceTypeToBeLinkedParam
  )
    ? resourceTypeToBeLinkedParam
    : undefined

  const environmentBasePath =
    `/projects/${projectId}/environments/${environmentId}` as const

  const { data: staticResourceTypeData, isLoading: isLoadingStaticData } =
    useStaticResourceType(resourceTypePlural)
  const resources = useResource({
    resourceTypePlural: resourceTypePlural ?? '',
    resourceId: resourceIdParam,
  })
  const {
    data: resourceToBeLinkedList,
    isLoading: isLoadingResourceToBeLinkedList,
  } = useResourceList({
    resourceType: isResourceTypePlural(resourceTypeToBeLinkedPlural)
      ? resourceTypeToBeLinkedPlural
      : '',
    environmentId,
    page: 1,
    perPage: MAX_RESOURCES_PER_PAGE,
  })[
    resourceTypeToBeLinkedPlural as Exclude<
      NonNullable<typeof resourceTypeToBeLinkedPlural>,
      'subnets'
    >
  ]
  const { isLoading: isLoadingEnvironment } = useEnvironment(environmentId)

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

  const pathToRedirect = isDefined(resourceTypePlural)
    ? `${environmentBasePath}/${resourceTypePlural}/${resourceIdParam}#${resourceTypeToBeLinkedPlural ?? 'details'}`
    : `${environmentBasePath}`

  if (isError) return <NotFound />

  if (!isDefined(resourceTypePlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${resourceTypeParam}"`,
        }}
        replace
        to={environmentBasePath}
      />
    )
  }

  if (!isDefined(resourceTypeToBeLinkedPlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${resourceTypeToBeLinkedParam}"`,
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
        <FormLoading />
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
            message: `Access denied: resourceTypes "${resourceTypeParam}" and "${resourceTypeToBeLinkedParam}" cannot be linked`,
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
      resourceId: resourceIdParam,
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
        navigate({ to: pathToRedirect })
      },
      (response) => {
        setFormError(response)
      }
    )
  }

  const onCancel = () => navigate({ to: pathToRedirect })

  const resourceName = getResourceName(resourceData)

  const steppers: StepperDataProps[] = [
    {
      label: 'Link',
      component: (
        <LinkStep
          resourceTypePlural={resourceTypePlural}
          resourceName={resourceName}
          resourceTypeToBeLinkedPlural={resourceTypeToBeLinkedPlural}
          resourceToBeLinkedList={resourceToBeLinkedList}
          environmentBasePath={environmentBasePath}
          resourceType={resourceTypeParam}
          resourceId={resourceIdParam}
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
          url: `${environmentBasePath}/${resourceTypeToBeLinkedPlural}/add`,
        }}
      />
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<LinkResourceFormData> {...useFormMethods}>
        <MultiStepForm<LinkResourceFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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

export { LinkForm }
