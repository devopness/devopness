import React from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, Controller, useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import { Redirect } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  resourceTypeHumanReadable,
  ResourceTypeInAppToResourceTypeInApiMapper,
  resourceTypeMapper,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import { useEnvironments } from 'src/redux/environments'
import useLinkResource from 'src/services/hooks/linkResources'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import { getResourceName } from 'src/utils/resourceType'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

/**
 * TODO: Include ssl-certificates when API is able to list ssl certificates from environment
 *
 * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment getEnvironment}
 */
type LinkableResourceType = Exclude<
  `${SdkModels.ResourceType}s`,
  'deployments' | 'subnets' | 'ssl-certificates'
>

/**
 * Map resource type' name to extract data from getEnvironment API route
 *
 * Remove this mapper after API is updated, to use the newer naming pattern on response
 *
 * TODO: Include ssl-certificates when API is able to list ssl certificates from environment
 *
 * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment getEnvironment}
 */
const ENVIRONMENT_DATA_KEY_MAPPER = {
  cronjobs: 'cron_jobs',
  'ssh-keys': 'ssh_keys',
  'network-rules': 'network_rules',
  applications: 'applications',
  daemons: 'daemons',
  servers: 'servers',
  services: 'services',
  networks: 'networks',
} as const

type RemoveFormProps = {
  resourceType: LinkableResourceType
  resourceId: number
  resourceTypeToBeLinked:
    | LinkableResourceType
    | Omit<string, LinkableResourceType>
  navigate: NavigateFn
}

type FormValues = {
  resource: {
    value: number
    label: string
  }
}

export function LinkResourceForm({
  resourceType,
  resourceId,
  resourceTypeToBeLinked,
  navigate,
}: RemoveFormProps) {
  const { data: staticResourceTypeData, isLoading: isLoadingStaticData } =
    useStaticResourceType(
      ResourceTypeInAppToResourceTypeInApiMapper[resourceType]
    )
  const resources = useResource({
    resourceType: resourceType,
    resourceId: resourceId,
  })
  const {
    data: resourceData,
    isError,
    isLoading: isLoadingResourceData,
  } = resources[resourceType]
  const isLoading = isLoadingResourceData || isLoadingStaticData
  const { notifySuccess, notifyError } = useNotifications()
  const useFormMethods = useForm<FormValues>({
    mode: 'onBlur',
  })
  const { handleSubmit, control, formState } = useFormMethods
  const { openedEnvironment } = useEnvironments()
  const { create: createLinkBetweenResources, isCreating } = useLinkResource()
  const { location } = useLocation()
  const previous_pathname = location.state?.previous_pathname ?? '../..'

  if (
    !isObjectKeyValidator(ENVIRONMENT_DATA_KEY_MAPPER)(resourceTypeToBeLinked)
  ) {
    return <Redirect noThrow to={previous_pathname} />
  }

  if (isError) return <NotFound subject="resource not found" />

  if (
    isLoading ||
    !isDefined(staticResourceTypeData) ||
    !isDefined(openedEnvironment) ||
    openedEnvironment.data === null
  )
    return (
      <Container>
        <Loading />
      </Container>
    )

  if (isDefined(staticResourceTypeData)) {
    const supportedLinkedResources = staticResourceTypeData.can_be_parent_of
      .concat(staticResourceTypeData.can_be_child_of)
      .filter(({ can_be_linked }) => can_be_linked)
      .map(({ resource_type }) => resource_type as ResourceType | undefined)
      .filter(isDefined)
    if (
      !supportedLinkedResources.includes(
        resourceTypeMapper[resourceTypeToBeLinked]
      )
    ) {
      return <Redirect noThrow to={previous_pathname} />
    }
  }

  const resourceName = getResourceName(resourceData)
  const resourceHumanReadable = resourceTypeHumanReadable[resourceType]
  const resourceToBeLinkedHumanReadable =
    resourceTypeHumanReadable[resourceTypeToBeLinked]

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const { value: childId } = data.resource
    const linkChildArgs = {
      resourceType: ResourceTypeInAppToResourceTypeInApiMapper[resourceType],
      resourceId,
      childType:
        ResourceTypeInAppToResourceTypeInApiMapper[resourceTypeToBeLinked],
      childId,
    }
    const linkParentArgs = {
      resourceType: linkChildArgs.childType,
      resourceId: linkChildArgs.childId,
      childType: linkChildArgs.resourceType,
      childId: linkChildArgs.resourceId,
    }
    const isChildLink = staticResourceTypeData.can_be_parent_of
      .map(({ resource_type }) => resource_type as ResourceType | undefined)
      .filter(isDefined)
      .includes(linkChildArgs.childType)

    createLinkBetweenResources(
      isChildLink ? linkChildArgs : linkParentArgs,
      () => {
        notifySuccess(`Resource successfully linked`)
        navigate(previous_pathname)
      },
      (response) => {
        notifyError(response.message)
      }
    )
  }

  const resourceOptions: OptionProps[] = openedEnvironment.data[
    ENVIRONMENT_DATA_KEY_MAPPER[resourceTypeToBeLinked]
  ].map((relation) => ({
    label: relation.name,
    value: relation.id,
  }))

  return (
    <Container>
      <FormProvider {...useFormMethods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title={`Link a ${resourceToBeLinkedHumanReadable} as a dependency`}
            subTitle={`Choose a ${resourceToBeLinkedHumanReadable} to link as a dependency of ${resourceHumanReadable} - ${resourceName}`}
          />
          <Label value={resourceToBeLinkedHumanReadable} />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={resourceOptions ?? []}
                isLoading={resourceOptions === undefined}
                error={formState.errors?.resource}
                placeholder={`Select a ${resourceToBeLinkedHumanReadable}`}
                aria-label={resourceToBeLinkedHumanReadable}
                {...controllerProps}
              />
            )}
            key="resource"
            name="resource"
            rules={{ required: true }}
            defaultValue={null}
          />
          <ButtonsGrid>
            <Button
              key="cancel"
              type="button"
              onClick={() => navigate(previous_pathname)}
              buttonType={ButtonType.OutlinedSecondary}
            >
              Cancel
            </Button>
            <Button
              key="submit"
              type="submit"
              disabled={
                isCreating ||
                formState.isSubmitting ||
                !!formState.errors?.resource
              }
            >
              Link
            </Button>
          </ButtonsGrid>
        </form>
      </FormProvider>
    </Container>
  )
}
