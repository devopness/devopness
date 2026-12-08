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
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralOptions,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { BannerNotFoundContent as NotFound } from 'src/routing/templates/BannerNotFound'
import { useResourceLink } from 'src/services/hooks/resourceLink'
import { getResourceName } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined } from 'src/utils/typeGuards'

import { UnlinkStep } from './UnlinkStep'
import type { UnlinkStepFormData } from './UnlinkStep'

type UnlinkFormProps = {
  projectId: number
  environmentId: number
  resourceType: string
  resourceId: number
  parentResourceType: string
  parentResourceId: number
}

type UnlinkResourceFormData = UnlinkStepFormData

function UnlinkForm({
  projectId,
  environmentId,
  resourceType: resourceTypeParam,
  resourceId: resourceIdParam,
  parentResourceType: parentResourceTypeParam,
  parentResourceId: parentResourceIdParam,
}: UnlinkFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const { remove: removeLinkBetweenResources, isRemoving: isSubmitting } =
    useResourceLink()

  const environmentBasePath =
    `/projects/${projectId}/environments/${environmentId}` as const

  const resourceTypePlural = resourceTypePluralOptions.includes(
    parentResourceTypeParam
  )
    ? parentResourceTypeParam
    : undefined
  const resourceId = parentResourceIdParam
  const childResourceTypePlural = resourceTypePluralOptions.includes(
    resourceTypeParam
  )
    ? resourceTypeParam
    : undefined
  const childResourceId = resourceIdParam

  const pathToRedirect = isDefined(childResourceTypePlural)
    ? `${environmentBasePath}/${childResourceTypePlural}/${childResourceId}#${resourceTypePlural ?? 'details'}`
    : environmentBasePath

  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)
  const useFormMethods = useForm<UnlinkResourceFormData>({
    mode: 'onBlur',
  })
  const resources = useResource({
    resourceTypePlural: resourceTypePlural ?? '',
    resourceId,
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
          message: `Unsupported resourceType "${parentResourceTypeParam}"`,
        }}
        replace
        to={environmentBasePath}
      />
    )
  }

  if (!isDefined(childResourceTypePlural)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${resourceTypeParam}"`,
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

  if (hasError) return <NotFound />

  // staticResourceData is validated here to remove undefined from type
  if (isLoading || !isDefined(staticResourceData))
    return (
      <Container>
        <FormLoading />
      </Container>
    )

  const resourceName = getResourceName(resourceData)

  const submitForm: SubmitHandler<UnlinkResourceFormData> = () => {
    const unlinkChildArgs = {
      resourceType: formatResourceTypePluralToSingular(resourceTypePlural),
      resourceId,
      childType: formatResourceTypePluralToSingular(childResourceTypePlural),
      childId: childResourceId,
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
        triggerNotification({
          resourceType: formatTextToSingular(resourceTypePlural),
          operation: 'unlink',
        })
        navigate({ to: pathToRedirect })
      },
      (response) => {
        setFormError(response)
      }
    )
  }

  const onCancel = () => navigate({ to: pathToRedirect })

  const steppers: StepperDataProps[] = [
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
    <Container shouldRemoveTopMargin>
      <FormProvider<UnlinkResourceFormData> {...useFormMethods}>
        <MultiStepForm<UnlinkResourceFormData>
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
          confirmButton={{
            backgroundColor: getColor('red.450'),
            borderColor: getColor('white'),
            value: 'unlink',
          }}
        />
      </FormProvider>
    </Container>
  )
}

export { UnlinkForm }
