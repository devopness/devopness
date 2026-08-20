import React from 'react'
import { Label, FormText as Text } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useResourceList } from 'src/hooks/useResourceList'
import type { getResourceName } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/router-redirect'

type LinkStepFormData = {
  resource: OptionProps<number | 'redirect'>
}

type LinkStepProps = {
  resourceTypePlural: ResourceTypePlural
  resourceTypeToBeLinkedPlural: ResourceTypePlural
  resourceName: ReturnType<typeof getResourceName>
  resourceToBeLinkedList: ReturnType<typeof useResourceList>[Exclude<
    ResourceTypePlural,
    'subnets'
  >]['data']
  environmentBasePath: string
  resourceType: string
  resourceId: number
}

function LinkStep({
  resourceTypePlural,
  resourceTypeToBeLinkedPlural,
  resourceName,
  resourceToBeLinkedList,
  environmentBasePath,
  resourceType,
  resourceId,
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

  if (formValues.resource?.value === 'redirect') {
    return (
      <Redirect
        to={`${environmentBasePath}/${resourceTypeToBeLinkedPlural}/add?linked-resource-type=${formatTextToSingular(resourceType)}&linked-resource-id=${resourceId}`}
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
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export type { LinkStepFormData }
export { LinkStep }
