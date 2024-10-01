import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { useParams } from '@reach/router'

import { Text, Label, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import type {
  ResourceTypePlural,
  formatResourceTypePluralToGetEnvironmentResponse,
} from 'src/constants/resourceTypes'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useEnvironment } from 'src/services/hooks/environment'
import { joinPaths } from 'src/utils/joinPaths'
import type { getResourceName } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/router-redirect'

type LinkStepFormData = {
  resource: OptionProps<number | 'redirect'>
}

type LinkStepProps = {
  resourceTypePlural: ResourceTypePlural
  resourceTypeToBeLinkedPlural: ResourceTypePlural
  resourceName: ReturnType<typeof getResourceName>
  resourceToBeLinkedList: NonNullable<
    ReturnType<typeof useEnvironment>['data']
  >[Exclude<
    ReturnType<typeof formatResourceTypePluralToGetEnvironmentResponse>,
    'subnets'
  >]
}

function LinkStep({
  resourceTypePlural,
  resourceTypeToBeLinkedPlural,
  resourceName,
  resourceToBeLinkedList,
}: LinkStepProps) {
  const { control, formState } = useFormContext<LinkStepFormData>()

  const resourceHumanReadable =
    formatResourceTypePluralToHumanReadable(resourceTypePlural)
  const resourceToBeLinkedHumanReadable =
    formatResourceTypePluralToHumanReadable(resourceTypeToBeLinkedPlural)

  const ADD_NEW_RESOURCE = {
    icon: 'add',
    label: `Create a new ${resourceToBeLinkedHumanReadable.toLowerCase()}`,
    value: 'redirect',
    isCreateLink: true,
  } as const satisfies OptionProps<'redirect'>

  const resourceOptions: OptionProps[] = [
    ...resourceToBeLinkedList.map((relation) => ({
      label: relation.name,
      value: relation.id,
    })),
    ADD_NEW_RESOURCE,
  ]

  const formValues = useFormValues<LinkStepFormData>()
  const params = useParams<Pick<RouteParams, 'resourceType' | 'resourceId'>>()

  if (formValues.resource?.value === 'redirect') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:projectId/environments/:environmentId/:resourceType/:resourceId/linked-resources/link/:resourceTypeToBeLinked',
          '../../../../..',
          resourceTypeToBeLinkedPlural,
          'add',
          `?linked-resource-type=${formatTextToSingular(params.resourceType ?? '')}&linked-resource-id=${params.resourceId}` as const,
        ])}
      />
    )
  }

  return (
    <>
      <Text
        title={`Link a ${resourceToBeLinkedHumanReadable}`}
        subTitle={`Choose a ${resourceToBeLinkedHumanReadable} to link to the ${resourceHumanReadable} "${resourceName}"`}
      />
      <Label value={resourceToBeLinkedHumanReadable} />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={resourceOptions}
            error={formState.errors?.resource}
            placeholder={`Select...`}
            aria-label={resourceToBeLinkedHumanReadable}
            {...controllerProps}
          />
        )}
        key="resource"
        name="resource"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export type { LinkStepFormData }
export { LinkStep }
